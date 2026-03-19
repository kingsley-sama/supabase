# public.scraped_data

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| id | bigint | nextval('scraped_data_id_seq'::regclass) | false | [public.markup_projects](public.markup_projects.md) |  |  |
| session_id | uuid | gen_random_uuid() | true |  |  |  |
| url | text |  | false |  |  |  |
| title | text |  | true |  |  |  |
| scraping_timestamp | timestamp with time zone | now() | true |  |  |  |
| number_of_images | integer |  | true |  |  |  |
| screenshot_metadata | jsonb |  | true |  |  |  |
| screenshots_paths | text[] |  | true |  |  |  |
| duration_seconds | numeric |  | true |  |  |  |
| success | boolean | true | true |  |  |  |
| options | jsonb |  | true |  |  |  |
| created_at | timestamp with time zone | now() | true |  |  |  |
| updated_at | timestamp with time zone | now() | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| scraped_data_pkey | PRIMARY KEY | PRIMARY KEY (id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| scraped_data_pkey | CREATE UNIQUE INDEX scraped_data_pkey ON public.scraped_data USING btree (id) |
| idx_scraped_data_session_id | CREATE INDEX idx_scraped_data_session_id ON public.scraped_data USING btree (session_id) |
| idx_scraped_data_timestamp | CREATE INDEX idx_scraped_data_timestamp ON public.scraped_data USING btree (scraping_timestamp) |
| idx_scraped_data_url | CREATE INDEX idx_scraped_data_url ON public.scraped_data USING btree (url) |

## Triggers

| Name | Definition |
| ---- | ---------- |
| update_scraped_data_updated_at | CREATE TRIGGER update_scraped_data_updated_at BEFORE UPDATE ON public.scraped_data FOR EACH ROW EXECUTE FUNCTION update_updated_at_column() |

## Relations

![er](public.scraped_data.svg)

---

