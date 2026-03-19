# public.users

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| id | integer | nextval('users_id_seq'::regclass) | false | [public.team_members](public.team_members.md) |  |  |
| name | varchar(100) |  | true |  |  |  |
| email | varchar(255) |  | false |  |  |  |
| password_hash | text |  | false |  |  |  |
| role | user_role | 'pm'::user_role | false |  |  |  |
| created_at | timestamp without time zone | now() | false |  |  |  |
| updated_at | timestamp without time zone | now() | false |  |  |  |
| deleted_at | timestamp without time zone |  | true |  |  |  |
| avatar_url | text | 'https://grukocsepesmslwfjnpk.supabase.co/storage/v1/object/public/annot8/avatars/sample_avatar.png'::text | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| users_pkey | PRIMARY KEY | PRIMARY KEY (id) |
| users_email_unique | UNIQUE | UNIQUE (email) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| users_pkey | CREATE UNIQUE INDEX users_pkey ON public.users USING btree (id) |
| users_email_unique | CREATE UNIQUE INDEX users_email_unique ON public.users USING btree (email) |

## Relations

![er](public.users.svg)

---

