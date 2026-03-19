# public.product_codes

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| id | bigint |  | false |  |  |  |
| name | text |  | false | [public.orders](public.orders.md) |  |  |
| abbreviation | text |  | false |  |  |  |
| created_at | timestamp with time zone | now() | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| product_codes_pkey | PRIMARY KEY | PRIMARY KEY (id) |
| product_codes_name_key | UNIQUE | UNIQUE (name) |
| product_codes_abbreviation_key | UNIQUE | UNIQUE (abbreviation) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| product_codes_pkey | CREATE UNIQUE INDEX product_codes_pkey ON public.product_codes USING btree (id) |
| product_codes_name_key | CREATE UNIQUE INDEX product_codes_name_key ON public.product_codes USING btree (name) |
| product_codes_abbreviation_key | CREATE UNIQUE INDEX product_codes_abbreviation_key ON public.product_codes USING btree (abbreviation) |

## Relations

![er](public.product_codes.svg)

---

