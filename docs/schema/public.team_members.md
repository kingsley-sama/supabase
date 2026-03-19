# public.team_members

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| id | integer | nextval('team_members_id_seq'::regclass) | false |  |  |  |
| user_id | integer |  | false |  | [public.users](public.users.md) |  |
| team_id | integer |  | false |  | [public.teams](public.teams.md) |  |
| role | varchar(50) |  | false |  |  |  |
| joined_at | timestamp without time zone | now() | false |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| team_members_user_id_users_id_fk | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) |
| team_members_team_id_teams_id_fk | FOREIGN KEY | FOREIGN KEY (team_id) REFERENCES teams(id) |
| team_members_pkey | PRIMARY KEY | PRIMARY KEY (id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| team_members_pkey | CREATE UNIQUE INDEX team_members_pkey ON public.team_members USING btree (id) |

## Relations

![er](public.team_members.svg)

---

