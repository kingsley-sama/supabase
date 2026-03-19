# public.orders

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| id | bigint |  | false |  |  |  |
| project_id | text |  | false |  | [public.projects](public.projects.md) |  |
| net_sum | numeric(10,2) |  | true |  |  |  |
| gross_sum | numeric(10,2) |  | true |  |  |  |
| db_1 | numeric(10,2) |  | true |  |  |  |
| profit_margin | numeric(10,2) |  | true |  |  |  |
| roi | numeric(10,2) |  | true |  |  |  |
| ap_epcs_invoicing | text |  | true |  |  |  |
| comments | text |  | true |  |  |  |
| created_at | timestamp with time zone | now() | false |  |  |  |
| updated_at | timestamp with time zone |  | true |  |  |  |
| order_type | order_type |  | true |  |  |  |
| product_type | product_type |  | true |  |  |  |
| sale_type | sale_type |  | true |  |  |  |
| quantity | integer |  | true |  |  |  |
| product | text |  | true |  |  |  |
| unit_price | numeric(10,2) |  | true |  |  |  |
| supplier | text |  | true |  |  |  |
| order_number | text |  | true |  |  |  |
| cost | numeric |  | true |  |  |  |
| date_information_complete | date |  | true |  |  |  |
| due_delivery_date | date |  | true |  |  |  |
| delivery_1_date | date |  | true |  |  |  |
| delivery_2_date | date |  | true |  |  |  |
| delivery_3_date | date |  | true |  |  |  |
| delivery_4_date | date |  | true |  |  |  |
| delay_first_delivery | integer | 0 | true |  |  |  |
| delay_first_revision | integer | 0 | false |  |  |  |
| delay_second_revision | integer | 0 | false |  |  |  |
| product_name | text |  | true |  | [public.product_codes](public.product_codes.md) |  |
| order_id | text |  | true |  |  |  |
| PM | project_manager |  | true |  |  |  |
| person_id | numeric |  | true |  |  |  |
| company_name | text |  | true |  |  |  |
| client_rating | client_rating |  | true |  |  |  |
| questionnaire_received | yes_no_values |  | true |  |  |  |
| deposit | yes_no_values |  | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| orders_ap_epcs_invoicing_check | CHECK | CHECK ((TRIM(BOTH FROM ap_epcs_invoicing) = ap_epcs_invoicing)) |
| orders_comments_check | CHECK | CHECK ((TRIM(BOTH FROM comments) = comments)) |
| orders_cost_check | CHECK | CHECK ((cost >= (0)::numeric)) |
| orders_delay_first_delivery_check | CHECK | CHECK ((delay_first_delivery >= 0)) |
| orders_delay_revision_1_check | CHECK | CHECK ((delay_first_revision >= 0)) |
| orders_delay_revision_2_check | CHECK | CHECK ((delay_second_revision >= 0)) |
| orders_gross_sum_check | CHECK | CHECK ((gross_sum >= (0)::numeric)) |
| orders_net_sum_check | CHECK | CHECK ((net_sum >= (0)::numeric)) |
| orders_order_number_check | CHECK | CHECK ((TRIM(BOTH FROM order_number) = order_number)) |
| orders_product_check | CHECK | CHECK ((TRIM(BOTH FROM product) = product)) |
| orders_quantity_check | CHECK | CHECK ((quantity >= 0)) |
| orders_supplier_check | CHECK | CHECK ((TRIM(BOTH ' '::text FROM supplier) = supplier)) |
| orders_unit_price_check | CHECK | CHECK ((unit_price >= (0)::numeric)) |
| orders_product_name_fkey | FOREIGN KEY | FOREIGN KEY (product_name) REFERENCES product_codes(name) ON UPDATE CASCADE ON DELETE RESTRICT |
| orders_pkey | PRIMARY KEY | PRIMARY KEY (id) |
| orders_project_id_fkey | FOREIGN KEY | FOREIGN KEY (project_id) REFERENCES projects(project_id) ON UPDATE CASCADE ON DELETE CASCADE |

## Indexes

| Name | Definition |
| ---- | ---------- |
| orders_pkey | CREATE UNIQUE INDEX orders_pkey ON public.orders USING btree (id) |

## Triggers

| Name | Definition |
| ---- | ---------- |
| trg_autofill_person_id | CREATE TRIGGER trg_autofill_person_id BEFORE INSERT OR UPDATE OF project_id ON public.orders FOR EACH ROW EXECUTE FUNCTION autofill_order_fields_from_project() |
| trg_orders_set_financial_fields | CREATE TRIGGER trg_orders_set_financial_fields BEFORE INSERT OR UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION orders_set_financial_fields() |
| trg_orders_set_order_id | CREATE TRIGGER trg_orders_set_order_id BEFORE INSERT OR UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION orders_set_order_id() |
| trg_orders_set_pm_from_project | CREATE TRIGGER trg_orders_set_pm_from_project BEFORE INSERT OR UPDATE OF project_id ON public.orders FOR EACH ROW EXECUTE FUNCTION orders_set_pm_from_project() |
| trg_orders_set_product_from_name | CREATE TRIGGER trg_orders_set_product_from_name BEFORE INSERT OR UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION orders_set_product_from_name() |
| trg_orders_update_company_revenue | CREATE TRIGGER trg_orders_update_company_revenue AFTER INSERT OR DELETE OR UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION trg_orders_update_company_revenue() |
| trg_set_updated_at | CREATE TRIGGER trg_set_updated_at BEFORE UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION set_updated_at() |

## Relations

![er](public.orders.svg)

---

