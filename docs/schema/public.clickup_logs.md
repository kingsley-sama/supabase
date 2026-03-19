# public.clickup_logs

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| id | uuid | uuid_generate_v4() | false |  |  |  |
| task_id | text |  | false |  |  |  |
| error_message | text |  | true |  |  |  |
| created_at | timestamp with time zone | now() | false |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| clickup_logs_pkey | PRIMARY KEY | PRIMARY KEY (id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| clickup_logs_pkey | CREATE UNIQUE INDEX clickup_logs_pkey ON public.clickup_logs USING btree (id) |
| idx_clickup_logs_task_id | CREATE INDEX idx_clickup_logs_task_id ON public.clickup_logs USING btree (task_id) |

## Relations

![er](public.clickup_logs.svg)

---

