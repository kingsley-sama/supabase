# public.person_emails

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| email_id | bigint |  | false |  | [public.emails](public.emails.md) |  |
| person_id | bigint |  | false |  | [public.persons](public.persons.md) |  |
| created_at | timestamp with time zone | now() | true |  |  |  |
| updated_at | timestamp with time zone |  | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| person_emails_email_id_fkey | FOREIGN KEY | FOREIGN KEY (email_id) REFERENCES emails(email_id) |
| contacts_persons_pkey | PRIMARY KEY | PRIMARY KEY (email_id, person_id) |
| person_emails_person_id_fkey | FOREIGN KEY | FOREIGN KEY (person_id) REFERENCES persons(person_id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| contacts_persons_pkey | CREATE UNIQUE INDEX contacts_persons_pkey ON public.person_emails USING btree (email_id, person_id) |

## Relations

![er](public.person_emails.svg)

---

