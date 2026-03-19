# public.proposals

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| id | integer | nextval('proposals_id_seq'::regclass) | false |  |  |  |
| client_id | integer |  | true |  | [public.companies](public.companies.md) |  |
| company_name | text |  | true |  |  |  |
| street_no | text |  | true |  |  |  |
| city | text |  | true |  |  |  |
| country | text |  | true |  |  |  |
| postal_code | text |  | true |  |  |  |
| project_number | text |  | true |  |  |  |
| project_name | text |  | true |  |  |  |
| project_type | text |  | true |  |  |  |
| offer_number | text |  | true |  |  |  |
| delivery_time_min | integer |  | true |  |  |  |
| delivery_time_max | integer |  | true |  |  |  |
| services | jsonb |  | true |  |  |  |
| pricing | jsonb |  | true |  |  |  |
| discount_type | text |  | true |  |  |  |
| discount_value | numeric(10,2) |  | true |  |  |  |
| currency | text | 'USD'::text | true |  |  |  |
| total_price | numeric(10,2) |  | true |  |  |  |
| image_urls | jsonb |  | true |  |  |  |
| document_url | text |  | true |  |  |  |
| created_at | timestamp with time zone | now() | true |  |  |  |
| updated_at | timestamp with time zone | now() | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| proposals_discount_type_check | CHECK | CHECK ((discount_type = ANY (ARRAY['percentage'::text, 'fixed'::text]))) |
| proposals_client_id_fkey | FOREIGN KEY | FOREIGN KEY (client_id) REFERENCES companies(client_id) ON DELETE SET NULL |
| proposals_pkey | PRIMARY KEY | PRIMARY KEY (id) |
| proposals_offer_number_key | UNIQUE | UNIQUE (offer_number) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| proposals_pkey | CREATE UNIQUE INDEX proposals_pkey ON public.proposals USING btree (id) |
| proposals_offer_number_key | CREATE UNIQUE INDEX proposals_offer_number_key ON public.proposals USING btree (offer_number) |

## Relations

![er](public.proposals.svg)

---

