# public.christmas_campaigns

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| email_id | bigint |  | false |  | [public.emails](public.emails.md) |  |
| christmas_2025_email | json |  | true |  |  |  |
| christmas_2025_email_send_status | yes_no_values | 'No'::yes_no_values | false |  |  |  |
| created_at | timestamp with time zone | now() | false |  |  |  |
| updates_at | timestamp with time zone |  | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| christmas_campaigns_email_id_fkey | FOREIGN KEY | FOREIGN KEY (email_id) REFERENCES emails(email_id) |
| christmas_campaigns_pkey | PRIMARY KEY | PRIMARY KEY (email_id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| christmas_campaigns_pkey | CREATE UNIQUE INDEX christmas_campaigns_pkey ON public.christmas_campaigns USING btree (email_id) |

## Relations

![er](public.christmas_campaigns.svg)

---

