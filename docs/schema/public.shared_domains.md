# public.shared_domains

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| domain | text |  | false |  |  |  |
| created_at | timestamp with time zone | now() | false |  |  |  |
| updated_at | timestamp with time zone |  | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| shared_domains_domain_check | CHECK | CHECK (((TRIM(BOTH ' '::text FROM domain) = domain) AND (domain = lower(domain)))) |
| shared_domains_pkey | PRIMARY KEY | PRIMARY KEY (domain) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| shared_domains_pkey | CREATE UNIQUE INDEX shared_domains_pkey ON public.shared_domains USING btree (domain) |

## Relations

![er](public.shared_domains.svg)

---

