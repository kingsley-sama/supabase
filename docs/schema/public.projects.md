# public.projects

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| project_id | text |  | false | [public.orders](public.orders.md) |  |  |
| order_confirmation_date | date | CURRENT_DATE | false |  |  |  |
| project_manager | text |  | false |  |  |  |
| invoice_number | text | 'RE nicht erstellt'::text | true |  |  |  |
| invoice_date | date |  | true |  |  |  |
| sales_person | text |  | true |  |  |  |
| project_name | text |  | true |  |  |  |
| project_type | project_type_values |  | true |  |  |  |
| construction_type | construction_type_values |  | true |  |  |  |
| property_type | property_type_values |  | true |  |  |  |
| questionnaire_received | yes_no_values |  | true |  |  |  |
| delivery_completion_date | date |  | true |  |  |  |
| project_completion_date | date |  | true |  |  |  |
| project_status | project_status_values |  | true |  |  |  |
| client_id | bigint |  | true |  |  |  |
| email_id | bigint |  | true |  | [public.emails](public.emails.md) |  |
| person_id | bigint |  | true |  | [public.persons](public.persons.md) |  |
| invoice_paid_date | date |  | true |  |  |  |
| first_or_next_project | first_next_project |  | true |  |  |  |
| deposit | yes_no_values |  | true |  |  |  |
| created_at | timestamp with time zone | now() | false |  |  |  |
| updated_at | timestamp with time zone |  | true |  |  |  |
| pm_type | pm_type |  | true |  |  |  |
| client_contact_name | text |  | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| project_email_id_fkey | FOREIGN KEY | FOREIGN KEY (email_id) REFERENCES emails(email_id) |
| project_person_id_fkey | FOREIGN KEY | FOREIGN KEY (person_id) REFERENCES persons(person_id) |
| Project_pkey | PRIMARY KEY | PRIMARY KEY (project_id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| Project_pkey | CREATE UNIQUE INDEX "Project_pkey" ON public.projects USING btree (project_id) |

## Triggers

| Name | Definition |
| ---- | ---------- |
| trg_projects_check_company_client | CREATE TRIGGER trg_projects_check_company_client BEFORE INSERT OR UPDATE OF email_id ON public.projects FOR EACH ROW EXECUTE FUNCTION trg_projects_check_company_client() |
| trg_projects_recompute_company_stability | CREATE TRIGGER trg_projects_recompute_company_stability AFTER INSERT OR DELETE OR UPDATE OF email_id, order_confirmation_date ON public.projects FOR EACH ROW EXECUTE FUNCTION trg_projects_recompute_company_stability() |
| trg_projects_set_first_or_next | CREATE TRIGGER trg_projects_set_first_or_next BEFORE INSERT OR UPDATE OF email_id ON public.projects FOR EACH ROW EXECUTE FUNCTION trg_projects_set_first_or_next_fn() |
| trg_projects_set_person_from_email | CREATE TRIGGER trg_projects_set_person_from_email BEFORE INSERT OR UPDATE OF email_id ON public.projects FOR EACH ROW EXECUTE FUNCTION trg_projects_set_person_from_email_fn() |
| trg_projects_update_company_collab_dates | CREATE TRIGGER trg_projects_update_company_collab_dates AFTER INSERT OR DELETE OR UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION trg_projects_update_company_collab_dates() |
| trg_projects_update_company_loyality | CREATE TRIGGER trg_projects_update_company_loyality AFTER INSERT OR DELETE OR UPDATE OF email_id ON public.projects FOR EACH ROW EXECUTE FUNCTION trg_projects_update_company_loyality_fn() |
| trg_set_updated_at | CREATE TRIGGER trg_set_updated_at BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION set_updated_at() |

## Relations

![er](public.projects.svg)

---

