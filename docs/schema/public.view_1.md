# public.view_1

## Description

<details>
<summary><strong>Table Definition</strong></summary>

```sql
CREATE VIEW view_1 AS (
 SELECT e.email_id,
    e.company_id,
    e.company_email,
    e.country,
    e.email_status,
    e.created_at AS email_created_at,
    e.updated_at AS email_updated_at,
    c.company_name,
    c.company_status,
    c.client_id,
    c.company_primary_domain,
    c.first_project_collaboration_date,
    c.last_project_collaboration_date,
    c.construction_type,
    c.property_type,
    c.source,
    c.source_details,
    c.primary_company_type,
    c.construction_company,
    c.real_estate_broker,
    c.property_manager,
    c.other_company_types,
    c.sum_of_revenue,
    c.client_rating,
    c.potential,
    c.revenue,
    c.loyality,
    c.stability,
    c.created_at AS company_created_at,
    c.updated_at AS company_updated_at,
    p.person_id,
    p.person_addressing,
    p.person_role,
    p.person_mobile_number,
    p.person_landline_number,
    p.created_at AS person_created_at,
    p.updated_at AS person_updated_at,
    pe.created_at AS person_email_created_at,
    pe.updated_at AS person_email_updated_at
   FROM (((emails e
     FULL JOIN companies c ON ((e.company_id = c.company_id)))
     FULL JOIN person_emails pe ON ((e.email_id = pe.email_id)))
     FULL JOIN persons p ON ((pe.person_id = p.person_id)))
)
```

</details>

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| email_id | bigint |  | true |  |  |  |
| company_id | bigint |  | true |  |  |  |
| company_email | text |  | true |  |  |  |
| country | country |  | true |  |  |  |
| email_status | company_and_email_status |  | true |  |  |  |
| email_created_at | timestamp with time zone |  | true |  |  |  |
| email_updated_at | timestamp with time zone |  | true |  |  |  |
| company_name | text |  | true |  |  |  |
| company_status | company_and_email_status |  | true |  |  |  |
| client_id | bigint |  | true |  |  |  |
| company_primary_domain | text |  | true |  |  |  |
| first_project_collaboration_date | date |  | true |  |  |  |
| last_project_collaboration_date | date |  | true |  |  |  |
| construction_type | company_construction_type |  | true |  |  |  |
| property_type | company_property_type |  | true |  |  |  |
| source | source |  | true |  |  |  |
| source_details | text |  | true |  |  |  |
| primary_company_type | primary_company_type |  | true |  |  |  |
| construction_company | yes_no_values |  | true |  |  |  |
| real_estate_broker | yes_no_values |  | true |  |  |  |
| property_manager | yes_no_values |  | true |  |  |  |
| other_company_types | text |  | true |  |  |  |
| sum_of_revenue | numeric |  | true |  |  |  |
| client_rating | client_rating |  | true |  |  |  |
| potential | potential |  | true |  |  |  |
| revenue | revenue |  | true |  |  |  |
| loyality | loyality |  | true |  |  |  |
| stability | stability |  | true |  |  |  |
| company_created_at | timestamp with time zone |  | true |  |  |  |
| company_updated_at | timestamp with time zone |  | true |  |  |  |
| person_id | bigint |  | true |  |  |  |
| person_addressing | text |  | true |  |  |  |
| person_role | text |  | true |  |  |  |
| person_mobile_number | text |  | true |  |  |  |
| person_landline_number | text |  | true |  |  |  |
| person_created_at | timestamp with time zone |  | true |  |  |  |
| person_updated_at | timestamp with time zone |  | true |  |  |  |
| person_email_created_at | timestamp with time zone |  | true |  |  |  |
| person_email_updated_at | timestamp with time zone |  | true |  |  |  |

## Referenced Tables

| Name | Columns | Comment | Type |
| ---- | ------- | ------- | ---- |
| [public.emails](public.emails.md) | 7 |  | BASE TABLE |
| [public.companies](public.companies.md) | 24 |  | BASE TABLE |
| [public.person_emails](public.person_emails.md) | 4 |  | BASE TABLE |
| [public.persons](public.persons.md) | 7 |  | BASE TABLE |

## Relations

![er](public.view_1.svg)

---

