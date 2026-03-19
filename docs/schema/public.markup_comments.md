# public.markup_comments

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| id | uuid | gen_random_uuid() | false |  |  |  |
| thread_id | uuid |  | false |  | [public.markup_threads](public.markup_threads.md) |  |
| comment_index | integer |  | false |  |  |  |
| pin_number | integer |  | false |  |  |  |
| content | text |  | false |  |  |  |
| user_name | varchar(255) |  | false |  |  |  |
| created_at | timestamp with time zone | now() | true |  |  |  |
| updated_at | timestamp with time zone | now() | true |  |  |  |
| attachments | text[] | '{}'::text[] | true |  |  | Array of attachment URLs associated with this comment |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| markup_comments_thread_id_fkey | FOREIGN KEY | FOREIGN KEY (thread_id) REFERENCES markup_threads(id) ON DELETE CASCADE |
| markup_comments_pkey | PRIMARY KEY | PRIMARY KEY (id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| markup_comments_pkey | CREATE UNIQUE INDEX markup_comments_pkey ON public.markup_comments USING btree (id) |
| idx_markup_comments_thread_id | CREATE INDEX idx_markup_comments_thread_id ON public.markup_comments USING btree (thread_id) |
| idx_markup_comments_user | CREATE INDEX idx_markup_comments_user ON public.markup_comments USING btree (user_name) |
| idx_markup_comments_attachments | CREATE INDEX idx_markup_comments_attachments ON public.markup_comments USING gin (attachments) WHERE (array_length(attachments, 1) > 0) |

## Triggers

| Name | Definition |
| ---- | ---------- |
| trigger_update_thread_has_attachments | CREATE TRIGGER trigger_update_thread_has_attachments AFTER INSERT OR DELETE OR UPDATE OF attachments ON public.markup_comments FOR EACH ROW EXECUTE FUNCTION update_thread_has_attachments() |
| update_markup_comments_updated_at | CREATE TRIGGER update_markup_comments_updated_at BEFORE UPDATE ON public.markup_comments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column() |

## Relations

![er](public.markup_comments.svg)

---

