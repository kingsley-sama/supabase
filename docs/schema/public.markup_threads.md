# public.markup_threads

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| id | uuid | gen_random_uuid() | false | [public.markup_comments](public.markup_comments.md) |  |  |
| project_id | uuid |  | false |  | [public.markup_projects](public.markup_projects.md) |  |
| thread_name | varchar(255) |  | false |  |  |  |
| image_index | integer |  | true |  |  |  |
| image_path | text |  | true |  |  |  |
| image_filename | varchar(255) |  | true |  |  |  |
| created_at | timestamp with time zone | now() | true |  |  |  |
| updated_at | timestamp with time zone | now() | true |  |  |  |
| has_attachments | boolean | false | true |  |  | Indicates if any comment in this thread has attachments |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| markup_threads_project_id_fkey | FOREIGN KEY | FOREIGN KEY (project_id) REFERENCES markup_projects(id) ON DELETE CASCADE |
| markup_threads_pkey | PRIMARY KEY | PRIMARY KEY (id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| markup_threads_pkey | CREATE UNIQUE INDEX markup_threads_pkey ON public.markup_threads USING btree (id) |
| idx_markup_threads_project_id | CREATE INDEX idx_markup_threads_project_id ON public.markup_threads USING btree (project_id) |
| idx_markup_threads_has_attachments | CREATE INDEX idx_markup_threads_has_attachments ON public.markup_threads USING btree (has_attachments) WHERE (has_attachments = true) |

## Triggers

| Name | Definition |
| ---- | ---------- |
| update_markup_threads_updated_at | CREATE TRIGGER update_markup_threads_updated_at BEFORE UPDATE ON public.markup_threads FOR EACH ROW EXECUTE FUNCTION update_updated_at_column() |

## Relations

![er](public.markup_threads.svg)

---

