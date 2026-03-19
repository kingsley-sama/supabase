# public.companies

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| company_id | bigint |  | false | [public.emails](public.emails.md) |  |  |
| company_name | text |  | false |  |  |  |
| company_status | company_and_email_status |  | false |  |  |  |
| client_id | bigint |  | true | [public.proposals](public.proposals.md) |  |  |
| company_primary_domain | text |  | false |  |  |  |
| created_at | timestamp with time zone | (now() AT TIME ZONE 'utc'::text) | true |  |  |  |
| updated_at | timestamp with time zone |  | true |  |  |  |
| first_project_collaboration_date | date |  | true |  |  |  |
| last_project_collaboration_date | date |  | true |  |  |  |
| construction_type | company_construction_type |  | false |  |  |  |
| property_type | company_property_type |  | false |  |  |  |
| source | source |  | false |  |  |  |
| source_details | text |  | true |  |  |  |
| primary_company_type | primary_company_type |  | false |  |  |  |
| construction_company | yes_no_values |  | false |  |  |  |
| real_estate_broker | yes_no_values |  | false |  |  |  |
| property_manager | yes_no_values |  | false |  |  |  |
| other_company_types | text | 'No'::text | false |  |  |  |
| sum_of_revenue | numeric |  | true |  |  |  |
| client_rating | client_rating |  | true |  |  |  |
| potential | potential |  | true |  |  |  |
| revenue | revenue |  | true |  |  |  |
| loyality | loyality |  | true |  |  |  |
| stability | stability |  | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| companies_client_id_check | CHECK | CHECK (((client_id >= 10000) AND (client_id <= 99999))) |
| companies_company_domain_check | CHECK | CHECK (((TRIM(BOTH ' '::text FROM company_primary_domain) = company_primary_domain) AND (company_primary_domain = lower(company_primary_domain)))) |
| companies_company_name_check | CHECK | CHECK ((TRIM(BOTH FROM company_name) = company_name)) |
| companies_other_company_types_check | CHECK | CHECK ((TRIM(BOTH ' '::text FROM other_company_types) = other_company_types)) |
| companies_source_details_check | CHECK | CHECK ((TRIM(BOTH ' '::text FROM source_details) = source_details)) |
| companies_client_id_key | UNIQUE | UNIQUE (client_id) |
| companies_company_id_key | UNIQUE | UNIQUE (company_id) |
| companies_company_name_key | UNIQUE | UNIQUE (company_name) |
| companies_pkey | PRIMARY KEY | PRIMARY KEY (company_id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| companies_client_id_key | CREATE UNIQUE INDEX companies_client_id_key ON public.companies USING btree (client_id) |
| companies_company_id_key | CREATE UNIQUE INDEX companies_company_id_key ON public.companies USING btree (company_id) |
| companies_company_name_key | CREATE UNIQUE INDEX companies_company_name_key ON public.companies USING btree (company_name) |
| companies_pkey | CREATE UNIQUE INDEX companies_pkey ON public.companies USING btree (company_id) |

## Triggers

| Name | Definition |
| ---- | ---------- |
| t00_validate_company_primary_domain | CREATE TRIGGER t00_validate_company_primary_domain BEFORE INSERT OR UPDATE OF company_primary_domain ON public.companies FOR EACH ROW EXECUTE FUNCTION validate_company_primary_domain() |
| t10_company_status_changed | CREATE TRIGGER t10_company_status_changed BEFORE INSERT OR UPDATE OF company_status ON public.companies FOR EACH ROW EXECUTE FUNCTION trg_company_status_changed() |
| trg_companies_0_set_revenue | CREATE TRIGGER trg_companies_0_set_revenue BEFORE INSERT OR UPDATE OF sum_of_revenue, first_project_collaboration_date, last_project_collaboration_date ON public.companies FOR EACH ROW EXECUTE FUNCTION trg_companies_set_revenue_fn() |
| trg_companies_update_loyality | CREATE TRIGGER trg_companies_update_loyality AFTER INSERT OR UPDATE OF first_project_collaboration_date ON public.companies FOR EACH ROW EXECUTE FUNCTION trg_companies_update_loyality_fn() |
| trg_set_primary_company_type | CREATE TRIGGER trg_set_primary_company_type BEFORE INSERT OR UPDATE OF construction_company, other_company_types, real_estate_broker, primary_company_type ON public.companies FOR EACH ROW EXECUTE FUNCTION set_primary_company_type() |

## Relations

![er](public.companies.svg)

---

