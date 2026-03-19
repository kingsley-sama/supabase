# public.first_project_collaboration_campaigns

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| email_id | bigint |  | false |  | [public.emails](public.emails.md) |  |
| campaign_2025_email_json | jsonb |  | true |  |  |  |
| campaign_2025_email_generation_status | yes_no_values | 'No'::yes_no_values | false |  |  |  |
| campaign_2025_email_send_status | yes_no_values | 'No'::yes_no_values | false |  |  |  |
| created_at | timestamp with time zone | now() | false |  |  |  |
| updated_at | timestamp with time zone |  | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| first_project_collaboration_campaigns_email_id_fkey | FOREIGN KEY | FOREIGN KEY (email_id) REFERENCES emails(email_id) |
| first_project_collaboration_campaigns_pkey | PRIMARY KEY | PRIMARY KEY (email_id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| first_project_collaboration_campaigns_pkey | CREATE UNIQUE INDEX first_project_collaboration_campaigns_pkey ON public.first_project_collaboration_campaigns USING btree (email_id) |

## Relations

![er](public.first_project_collaboration_campaigns.svg)

---

