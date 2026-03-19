# public.staging_projects

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| project_id | text |  | false |  |  |  |
| order_confirmation_date | date |  | true |  |  |  |
| project_manager | text |  | true |  |  |  |
| invoice_number | text |  | true |  |  |  |
| invoice_date | date |  | true |  |  |  |
| sales_person | text |  | true |  |  |  |
| project_name | text |  | true |  |  |  |
| project_type | project_type_values |  | true |  |  |  |
| construction_type | construction_type_values |  | true |  |  |  |
| property_type | property_type_values |  | true |  |  |  |
| questionnaire_received | yes_no_values |  | true |  |  |  |
| delivery_completion_date | date |  | true |  |  |  |
| project_completion_date | date |  | true |  |  |  |
| client_id | bigint |  | true |  |  |  |
| invoice_paid_date | date |  | true |  |  |  |
| client_contact_name | text |  | true |  |  |  |
| pm_type | pm_type |  | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| staging_projects_pkey | PRIMARY KEY | PRIMARY KEY (project_id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| staging_projects_pkey | CREATE UNIQUE INDEX staging_projects_pkey ON public.staging_projects USING btree (project_id) |

## Relations

![er](public.staging_projects.svg)

---

