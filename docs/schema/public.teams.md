# public.teams

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| id | integer | nextval('teams_id_seq'::regclass) | false | [public.team_members](public.team_members.md) |  |  |
| name | varchar(100) |  | false |  |  |  |
| created_at | timestamp without time zone | now() | false |  |  |  |
| updated_at | timestamp without time zone | now() | false |  |  |  |
| stripe_customer_id | text |  | true |  |  |  |
| stripe_subscription_id | text |  | true |  |  |  |
| stripe_product_id | text |  | true |  |  |  |
| plan_name | varchar(50) |  | true |  |  |  |
| subscription_status | varchar(20) |  | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| teams_pkey | PRIMARY KEY | PRIMARY KEY (id) |
| teams_stripe_customer_id_key | UNIQUE | UNIQUE (stripe_customer_id) |
| teams_stripe_subscription_id_key | UNIQUE | UNIQUE (stripe_subscription_id) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| teams_pkey | CREATE UNIQUE INDEX teams_pkey ON public.teams USING btree (id) |
| teams_stripe_customer_id_key | CREATE UNIQUE INDEX teams_stripe_customer_id_key ON public.teams USING btree (stripe_customer_id) |
| teams_stripe_subscription_id_key | CREATE UNIQUE INDEX teams_stripe_subscription_id_key ON public.teams USING btree (stripe_subscription_id) |

## Relations

![er](public.teams.svg)

---

