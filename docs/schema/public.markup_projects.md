# public.markup_projects

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| id | uuid | gen_random_uuid() | false | [public.markup_threads](public.markup_threads.md) |  |  |
| scraped_data_id | bigint |  | true |  | [public.scraped_data](public.scraped_data.md) |  |
| project_name | varchar(255) |  | false |  |  |  |
| markup_url | text |  | true |  |  |  |
| total_threads | integer | 0 | true |  |  |  |
| total_screenshots | integer | 0 | true |  |  |  |
| extraction_timestamp | timestamp with time zone |  | true |  |  |  |
| created_at | timestamp with time zone | now() | true |  |  |  |
| updated_at | timestamp with time zone | now() | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| markup_projects_scraped_data_id_fkey | FOREIGN KEY | FOREIGN KEY (scraped_data_id) REFERENCES scraped_data(id) ON DELETE CASCADE |
| markup_projects_pkey | PRIMARY KEY | PRIMARY KEY (id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| markup_projects_pkey | CREATE UNIQUE INDEX markup_projects_pkey ON public.markup_projects USING btree (id) |
| idx_markup_projects_scraped_data | CREATE INDEX idx_markup_projects_scraped_data ON public.markup_projects USING btree (scraped_data_id) |
| idx_markup_projects_name | CREATE INDEX idx_markup_projects_name ON public.markup_projects USING btree (project_name) |

## Triggers

| Name | Definition |
| ---- | ---------- |
| update_markup_projects_updated_at | CREATE TRIGGER update_markup_projects_updated_at BEFORE UPDATE ON public.markup_projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column() |

## Relations

![er](public.markup_projects.svg)

---

