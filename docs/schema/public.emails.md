# public.emails

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| email_id | bigint |  | false | [public.person_emails](public.person_emails.md) [public.christmas_campaigns](public.christmas_campaigns.md) [public.first_project_collaboration_campaigns](public.first_project_collaboration_campaigns.md) [public.offers](public.offers.md) [public.projects](public.projects.md) |  |  |
| company_id | bigint |  | false |  | [public.companies](public.companies.md) |  |
| company_email | text |  | false |  |  |  |
| country | country |  | false |  |  |  |
| created_at | timestamp with time zone | (now() AT TIME ZONE 'utc'::text) | true |  |  |  |
| updated_at | timestamp with time zone |  | true |  |  |  |
| email_status | company_and_email_status |  | false |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| contacts_company_email_check | CHECK | CHECK (((TRIM(BOTH ' '::text FROM company_email) = company_email) AND (company_email = lower(company_email)))) |
| emails_company_id_fkey | FOREIGN KEY | FOREIGN KEY (company_id) REFERENCES companies(company_id) |
| contacts_contact_id_key | UNIQUE | UNIQUE (email_id) |
| contacts_email_key | UNIQUE | UNIQUE (company_email) |
| contacts_pkey | PRIMARY KEY | PRIMARY KEY (email_id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| contacts_contact_id_key | CREATE UNIQUE INDEX contacts_contact_id_key ON public.emails USING btree (email_id) |
| contacts_email_key | CREATE UNIQUE INDEX contacts_email_key ON public.emails USING btree (company_email) |
| contacts_pkey | CREATE UNIQUE INDEX contacts_pkey ON public.emails USING btree (email_id) |

## Triggers

| Name | Definition |
| ---- | ---------- |
| t00_validate_company_email | CREATE TRIGGER t00_validate_company_email BEFORE INSERT OR UPDATE OF company_email ON public.emails FOR EACH ROW EXECUTE FUNCTION validate_company_email() |
| t10_email_status_changed | CREATE TRIGGER t10_email_status_changed BEFORE INSERT OR UPDATE OF email_status ON public.emails FOR EACH ROW EXECUTE FUNCTION trg_email_status_changed() |

## Relations

![er](public.emails.svg)

---

