# public.offers

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| offer_id | bigint |  | false |  |  |  |
| date_offer_sent | date |  | true |  |  |  |
| offer_accepted | text |  | true |  |  |  |
| created_at | timestamp with time zone | now() | false |  |  |  |
| updated_at | timestamp with time zone |  | true |  |  |  |
| products | text |  | true |  |  |  |
| comments | text |  | true |  |  |  |
| offer_sent_by | text |  | true |  |  |  |
| offer_recipient | text |  | true |  |  |  |
| phone_call | text |  | true |  |  |  |
| email_id | bigint |  | true |  | [public.emails](public.emails.md) |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| offers_email_id_fkey | FOREIGN KEY | FOREIGN KEY (email_id) REFERENCES emails(email_id) |
| offers_pkey | PRIMARY KEY | PRIMARY KEY (offer_id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| offers_pkey | CREATE UNIQUE INDEX offers_pkey ON public.offers USING btree (offer_id) |

## Relations

![er](public.offers.svg)

---

