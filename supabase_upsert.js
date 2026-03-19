import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import { parse } from "csv-parse/sync";
import { stringify } from "csv-stringify/sync";
import "dotenv/config";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error("❌ Missing SUPABASE_URL or SUPABASE_SERVICE_KEY in .env");
  process.exit(1);
}

const TABLE_NAME = "projects";
const UNIQUE_ID_COLUMN = "project_id";
const CSV_FILE_PATH = "./projects.csv";                 // 🔁 Replace
const SKIPPED_OUTPUT_PATH = "./skipped_projects.csv";
const BATCH_SIZE = 100;

// When a company has multiple emails, prefer this status.
// Falls back to any email if no active one is found.
const PREFERRED_EMAIL_STATUS = "active";
// ───────────────────────────────────────────────────────────────────────────
// ─── ENUM MAPS ─────────────────────────────────────────────────────────────

const YES_NO_MAP = {
  "ja": "Yes", "yes": "Yes", "1": "Yes",
  "nein": "No", "no": "No", "0": "No",
  "n/a": null, "na": null, "#n/a": null, "": null,
};

const PROJECT_STATUS_MAP = {
  "0": "Offen",
  "offen": "Offen",
  "rechnung versandt": "Rechnung versandt",
  "rechnung bezahlt": "Rechnung bezahlt",
  "storniert": "Storniert",
  "abgeschlossen": "Abgeschlossen",
  "gratis": "Gratis",
  "gutschein": "Gutschein",
  "offen - rechnung versandt": "offen - Rechnung versandt",
  "teil fehlt - rechnung versandt": "Teil fehlt - Rechnung versandt",
  "projekt vor 2023": "Projekt vor 2023",
  "#n/a": null, "na": null,
};

const PROJECT_TYPE_MAP = {
  "digital makler": "Digital Makler",
  "flat rate": "Flat rate",
  "standard": "Standard",
};

const CONSTRUCTION_TYPE_MAP = {
  "existing": "Existing", "bestand": "Existing",
  "new": "New", "neubau": "New",
};

const PROPERTY_TYPE_MAP = {
  "commercial": "Commercial", "gewerbe": "Commercial",
  "comercial": "Commercial",               // typo variant
  "residential": "Residential", "wohn": "Residential",
};

const PM_TYPE_MAP = {
  "general": "general", "dedicated": "dedicated",
};

const COLUMN_MAPS = {
  questionnaire_received: YES_NO_MAP,
  deposit: YES_NO_MAP,
  project_status: PROJECT_STATUS_MAP,
  project_type: PROJECT_TYPE_MAP,
  construction_type: CONSTRUCTION_TYPE_MAP,
  property_type: PROPERTY_TYPE_MAP,
  pm_type: PM_TYPE_MAP,
};

// ─── COLUMN RULES ──────────────────────────────────────────────────────────

const DATE_COLUMNS = [
  "order_confirmation_date", "invoice_date",
  "delivery_completion_date", "project_completion_date", "invoice_paid_date",
];

const INT_COLUMNS = ["client_id", "email_id", "person_id"];

const STRIP_COLUMNS = ["created_at", "updated_at", "first_or_next_project", "person_id"];
const OMIT_WHEN_NULL = ["email_id"];

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

// ─── EMAIL_ID RESOLVER ─────────────────────────────────────────────────────

async function buildClientToEmailMap(clientIds) {
  const uniqueIds = [...new Set(clientIds.filter(Boolean))];
  if (uniqueIds.length === 0) return new Map();

  console.log(`\n🔍 Resolving email_id for ${uniqueIds.length} unique client_id(s)...`);

  const { data: companies, error: compErr } = await supabase
    .from("companies")
    .select("client_id, company_id")
    .in("client_id", uniqueIds);

  if (compErr) { console.error("   ❌ Failed to fetch companies:", compErr.message); return new Map(); }

  const clientToCompany = new Map(companies.map((c) => [c.client_id, c.company_id]));
  const companyIds = companies.map((c) => c.company_id);

  if (companyIds.length === 0) { console.warn("   ⚠️  No companies found for any client_id"); return new Map(); }

  const { data: emails, error: emailErr } = await supabase
    .from("emails")
    .select("email_id, company_id, email_status")
    .in("company_id", companyIds);

  if (emailErr) { console.error("   ❌ Failed to fetch emails:", emailErr.message); return new Map(); }

  const companyToEmails = new Map();
  for (const email of emails) {
    if (!companyToEmails.has(email.company_id)) companyToEmails.set(email.company_id, []);
    companyToEmails.get(email.company_id).push(email);
  }

  const companyToEmailId = new Map();
  for (const [companyId, emailList] of companyToEmails) {
    const preferred = emailList.find(
      (e) => e.email_status?.toLowerCase() === PREFERRED_EMAIL_STATUS.toLowerCase()
    );
    companyToEmailId.set(companyId, (preferred ?? emailList[0]).email_id);
  }

  const result = new Map();
  let resolved = 0, missing = 0;

  for (const clientId of uniqueIds) {
    const companyId = clientToCompany.get(clientId);
    if (!companyId) { missing++; continue; }
    const emailId = companyToEmailId.get(companyId);
    if (!emailId) { missing++; continue; }
    result.set(clientId, emailId);
    resolved++;
  }

  console.log(`   ✅ Resolved: ${resolved}  |  ⚠️  Unresolvable: ${missing}\n`);
  return result;
}

// ─── DATE PARSER ───────────────────────────────────────────────────────────

function parseDate(value) {
  if (!value?.trim()) return null;
  const trimmed = value.trim();
  const germanMatch = trimmed.match(/^(\d{1,2})\.(\d{1,2})\.(\d{2}|\d{4})$/);
  if (germanMatch) {
    let [, day, month, year] = germanMatch;
    if (year.length === 2) year = "20" + year;
    const iso = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    return isNaN(new Date(iso).getTime()) ? null : iso;
  }
  const d = new Date(trimmed);
  return isNaN(d.getTime()) ? null : d.toISOString().split("T")[0];
}

// ─── ROW CLEANER ───────────────────────────────────────────────────────────

function mapEnum(column, rawValue, rowIndex, warnings) {
  const map = COLUMN_MAPS[column];
  const key = rawValue.toLowerCase().trim();
  if (key === "") return null;
  if (key in map) return map[key];
  warnings.push(`Row ${rowIndex}: "${column}" = "${rawValue}" has no mapping → null`);
  return null;
}

function cleanRow(row, rowIndex, clientToEmailMap) {
  const warnings = [];
  const cleaned = {};
  let resolvedEmailId = null;

  for (const [key, value] of Object.entries(row)) {
    if (STRIP_COLUMNS.includes(key)) continue;

    const isEmpty = value === "" || value === undefined || value === null;

    if (key === "email_id") {
      if (!isEmpty) {
        const parsed = parseInt(value, 10);
        if (!isNaN(parsed)) { cleaned[key] = parsed; resolvedEmailId = parsed; continue; }
      }
      // Try to resolve from client_id
      const clientId = parseInt(row["client_id"], 10);
      const fromMap = !isNaN(clientId) ? clientToEmailMap.get(clientId) : undefined;
      if (fromMap) { cleaned[key] = fromMap; resolvedEmailId = fromMap; }
      // else: omit key entirely
      continue;
    }

    if (OMIT_WHEN_NULL.includes(key)) {
      if (isEmpty) continue;
      const parsed = parseInt(value, 10);
      if (!isNaN(parsed)) cleaned[key] = parsed;
      continue;
    }

    if (isEmpty) {
      cleaned[key] = key === "project_manager" ? "unknown" : null;
      continue;
    }
    if (key in COLUMN_MAPS) { cleaned[key] = mapEnum(key, value, rowIndex, warnings); continue; }

    if (INT_COLUMNS.includes(key)) {
      const parsed = parseInt(value, 10);
      cleaned[key] = isNaN(parsed) ? null : parsed;
      continue;
    }

    if (DATE_COLUMNS.includes(key)) {
      const parsed = parseDate(value);
      if (parsed === null && value.trim() !== "")
        warnings.push(`Row ${rowIndex}: "${key}" = "${value}" not a valid date → null`);
      cleaned[key] = parsed;
      continue;
    }

    cleaned[key] = value;
  }

  // Fallback: if the CSV has no email_id column, resolve from client_id map
  if (resolvedEmailId === null) {
    const clientId = parseInt(row["client_id"], 10);
    const fromMap = !isNaN(clientId) ? clientToEmailMap.get(clientId) : undefined;
    if (fromMap) {
      cleaned["email_id"] = fromMap;
      resolvedEmailId = fromMap;
    }
  }

  return { cleaned, warnings, hasEmailId: resolvedEmailId !== null };
}

function chunkArray(array, size) {
  return Array.from({ length: Math.ceil(array.length / size) }, (_, i) =>
    array.slice(i * size, i * size + size)
  );
}

function parseCSV(filePath) {
  return parse(fs.readFileSync(filePath, "utf8"), {
    columns: true, skip_empty_lines: true, trim: true,
  });
}

// ─── MAIN ──────────────────────────────────────────────────────────────────

async function upsertCSV() {
  console.log(`\n📂 Reading CSV: ${CSV_FILE_PATH}`);
  const rows = parseCSV(CSV_FILE_PATH);
  console.log(`✅ Parsed ${rows.length} rows`);

  if (rows.length === 0) { console.log("⚠️  CSV is empty."); return; }

  const csvColumns = Object.keys(rows[0]);
  if (!csvColumns.includes(UNIQUE_ID_COLUMN)) {
    console.error(`❌ CSV missing required column: "${UNIQUE_ID_COLUMN}"`); process.exit(1);
  }

  // Collect client_ids that need resolution
  const clientIdsNeedingResolution = rows
    .filter((row) => {
      const hasEmailId = row["email_id"] && !isNaN(parseInt(row["email_id"], 10));
      const hasClientId = row["client_id"] && !isNaN(parseInt(row["client_id"], 10));
      return !hasEmailId && hasClientId;
    })
    .map((row) => parseInt(row["client_id"], 10));

  const clientToEmailMap = await buildClientToEmailMap(clientIdsNeedingResolution);

  // Clean all rows and split into ready vs skipped
  const allWarnings = [];
  const readyRows = [];    // have email_id — safe to upsert
  const skippedRows = [];  // no email_id — export for manual review

  rows.forEach((row, i) => {
    const { cleaned, warnings, hasEmailId } = cleanRow(row, i + 2, clientToEmailMap);
    allWarnings.push(...warnings);
    if (hasEmailId) {
      readyRows.push(cleaned);
    } else {
      // Keep original raw row for the export CSV so nothing is lost
      skippedRows.push({ ...row, skip_reason: "email_id could not be resolved" });
    }
  });

  if (allWarnings.length > 0) {
    console.log(`\n⚠️  Warnings (${allWarnings.length} total):`);
    allWarnings.slice(0, 20).forEach((w) => console.log("   " + w));
    if (allWarnings.length > 20) console.log(`   ... and ${allWarnings.length - 20} more`);
  }

  console.log(`\n📊 Split:`);
  console.log(`   ✅ Ready to upsert : ${readyRows.length} rows`);
  console.log(`   ⏭️  Skipped (no email_id): ${skippedRows.length} rows`);

  // Export skipped rows to CSV for manual review
  if (skippedRows.length > 0) {
    const csvOut = stringify(skippedRows, { header: true });
    fs.writeFileSync(SKIPPED_OUTPUT_PATH, csvOut, "utf8");
    console.log(`\n📁 Skipped rows exported to: ${SKIPPED_OUTPUT_PATH}`);
    console.log(`   Review and fill in the correct email_id or client_id,`);
    console.log(`   then re-run the script pointing CSV_FILE_PATH at that file.\n`);
  }

  if (readyRows.length === 0) {
    console.log("\n⚠️  No rows ready to upsert. Exiting.");
    return;
  }

  // Upsert only ready rows
  const batches = chunkArray(readyRows, BATCH_SIZE);
  console.log(`\n🚀 Upserting ${readyRows.length} rows in ${batches.length} batch(es)...\n`);

  let totalSuccess = 0, totalErrors = 0;
  const failedBatches = [];

  for (let i = 0; i < batches.length; i++) {
    const batch = batches[i];
    process.stdout.write(`   Batch ${i + 1}/${batches.length} (${batch.length} rows)... `);

    const { error } = await supabase
      .from(TABLE_NAME)
      .upsert(batch, { onConflict: UNIQUE_ID_COLUMN, ignoreDuplicates: false });

    if (error) {
      console.log("❌ FAILED");
      console.error(`   → ${error.message}\n`);
      totalErrors += batch.length;
      failedBatches.push({ batchIndex: i + 1, error: error.message });
    } else {
      console.log("✅");
      totalSuccess += batch.length;
    }
  }

  console.log("\n─── Summary ─────────────────────────────────");
  console.log(`✅ Upserted : ${totalSuccess} rows`);
  console.log(`❌ Failed   : ${totalErrors} rows`);
  console.log(`⏭️  Skipped  : ${skippedRows.length} rows → ${SKIPPED_OUTPUT_PATH}`);
  if (failedBatches.length > 0) {
    console.log("\nFailed batches:");
    failedBatches.forEach(({ batchIndex, error }) =>
      console.log(`  Batch ${batchIndex}: ${error}`)
    );
  }
  console.log("─────────────────────────────────────────────\n");
}

upsertCSV().catch((err) => {
  console.error("Unexpected error:", err);
  process.exit(1);
});