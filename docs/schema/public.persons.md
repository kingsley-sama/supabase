# public.persons

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| person_id | bigint |  | false | [public.person_emails](public.person_emails.md) [public.projects](public.projects.md) |  |  |
| person_addressing | text |  | false |  |  |  |
| person_role | text |  | true |  |  |  |
| person_mobile_number | text |  | true |  |  |  |
| person_landline_number | text |  | true |  |  |  |
| created_at | timestamp with time zone | (now() AT TIME ZONE 'utc'::text) | true |  |  |  |
| updated_at | timestamp with time zone |  | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| persons_person_addressing_check | CHECK | CHECK ((TRIM(BOTH FROM person_addressing) = person_addressing)) |
| persons_person_landline_number_check | CHECK | CHECK ((TRIM(BOTH FROM person_landline_number) = person_landline_number)) |
| persons_person_mobile_number_check | CHECK | CHECK ((TRIM(BOTH FROM person_mobile_number) = person_mobile_number)) |
| persons_person_id_key | UNIQUE | UNIQUE (person_id) |
| persons_person_mobile_number_key | UNIQUE | UNIQUE (person_mobile_number) |
| persons_pkey | PRIMARY KEY | PRIMARY KEY (person_id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| persons_person_id_key | CREATE UNIQUE INDEX persons_person_id_key ON public.persons USING btree (person_id) |
| persons_person_mobile_number_key | CREATE UNIQUE INDEX persons_person_mobile_number_key ON public.persons USING btree (person_mobile_number) |
| persons_pkey | CREATE UNIQUE INDEX persons_pkey ON public.persons USING btree (person_id) |

## Relations

![er](public.persons.svg)

---

