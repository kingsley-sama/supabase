# public.client_rating_map

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| letter_combinations | text |  | false |  |  |  |
| number | integer |  | false |  |  |  |
| client_rating | client_rating |  | false |  |  |  |
| created_at | timestamp with time zone | now() | false |  |  |  |
| updated_at | timestamp with time zone |  | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| client_rating_map_number_key | UNIQUE | UNIQUE (number) |
| client_rating_map_client_rating_key | UNIQUE | UNIQUE (client_rating) |
| client_rating_map_pkey | PRIMARY KEY | PRIMARY KEY (letter_combinations) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| client_rating_map_number_key | CREATE UNIQUE INDEX client_rating_map_number_key ON public.client_rating_map USING btree (number) |
| client_rating_map_client_rating_key | CREATE UNIQUE INDEX client_rating_map_client_rating_key ON public.client_rating_map USING btree (client_rating) |
| client_rating_map_pkey | CREATE UNIQUE INDEX client_rating_map_pkey ON public.client_rating_map USING btree (letter_combinations) |

## Relations

![er](public.client_rating_map.svg)

---

