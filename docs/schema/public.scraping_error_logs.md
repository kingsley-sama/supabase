# public.scraping_error_logs

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| id | bigint | nextval('scraping_error_logs_id_seq'::regclass) | false |  |  |  |
| session_id | uuid |  | true |  |  |  |
| url | text |  | false |  |  |  |
| title | text |  | true |  |  |  |
| error_message | text |  | false |  |  |  |
| number_of_images | integer |  | true |  |  |  |
| error_details | jsonb |  | true |  |  |  |
| options | jsonb |  | true |  |  |  |
| failed_at | timestamp with time zone | now() | true |  |  |  |
| retry_count | integer | 0 | true |  |  |  |
| last_retry_at | timestamp with time zone |  | true |  |  |  |
| status | text | 'failed'::text | true |  |  |  |
| created_at | timestamp with time zone | now() | true |  |  |  |
| updated_at | timestamp with time zone | now() | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| scraping_error_logs_status_check | CHECK | CHECK ((status = ANY (ARRAY['failed'::text, 'retrying'::text, 'resolved'::text]))) |
| scraping_error_logs_pkey | PRIMARY KEY | PRIMARY KEY (id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| scraping_error_logs_pkey | CREATE UNIQUE INDEX scraping_error_logs_pkey ON public.scraping_error_logs USING btree (id) |
| idx_scraping_error_logs_url | CREATE INDEX idx_scraping_error_logs_url ON public.scraping_error_logs USING btree (url) |
| idx_scraping_error_logs_status | CREATE INDEX idx_scraping_error_logs_status ON public.scraping_error_logs USING btree (status) |
| idx_scraping_error_logs_failed_at | CREATE INDEX idx_scraping_error_logs_failed_at ON public.scraping_error_logs USING btree (failed_at) |

## Triggers

| Name | Definition |
| ---- | ---------- |
| update_scraping_error_logs_updated_at | CREATE TRIGGER update_scraping_error_logs_updated_at BEFORE UPDATE ON public.scraping_error_logs FOR EACH ROW EXECUTE FUNCTION update_updated_at_column() |

## Relations

![er](public.scraping_error_logs.svg)

---

