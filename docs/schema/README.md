# postgres

## Tables

| Name | Columns | Comment | Type |
| ---- | ------- | ------- | ---- |
| [public.blacklists](public.blacklists.md) | 4 |  | BASE TABLE |
| [public.companies](public.companies.md) | 24 |  | BASE TABLE |
| [public.person_emails](public.person_emails.md) | 4 |  | BASE TABLE |
| [public.emails](public.emails.md) | 7 |  | BASE TABLE |
| [public.persons](public.persons.md) | 7 |  | BASE TABLE |
| [public.shared_domains](public.shared_domains.md) | 3 |  | BASE TABLE |
| [public.christmas_campaigns](public.christmas_campaigns.md) | 5 |  | BASE TABLE |
| [public.first_project_collaboration_campaigns](public.first_project_collaboration_campaigns.md) | 6 |  | BASE TABLE |
| [public.scraped_data](public.scraped_data.md) | 13 |  | BASE TABLE |
| [public.scraping_error_logs](public.scraping_error_logs.md) | 14 |  | BASE TABLE |
| [public.markup_projects](public.markup_projects.md) | 9 |  | BASE TABLE |
| [public.markup_threads](public.markup_threads.md) | 9 |  | BASE TABLE |
| [public.markup_comments](public.markup_comments.md) | 9 |  | BASE TABLE |
| [public.clickup_logs](public.clickup_logs.md) | 4 |  | BASE TABLE |
| [public.client_rating_map](public.client_rating_map.md) | 5 |  | BASE TABLE |
| [public.offers](public.offers.md) | 11 |  | BASE TABLE |
| [public.view_1](public.view_1.md) | 39 |  | VIEW |
| [public.product_codes](public.product_codes.md) | 4 |  | BASE TABLE |
| [public.proposals](public.proposals.md) | 23 |  | BASE TABLE |
| [public.orders](public.orders.md) | 37 |  | BASE TABLE |
| [public.users](public.users.md) | 9 |  | BASE TABLE |
| [public.teams](public.teams.md) | 9 |  | BASE TABLE |
| [public.team_members](public.team_members.md) | 5 |  | BASE TABLE |
| [public.projects](public.projects.md) | 24 |  | BASE TABLE |
| [public.staging_projects](public.staging_projects.md) | 17 |  | BASE TABLE |

## Stored procedures and functions

| Name | ReturnType | Arguments | Type |
| ---- | ------- | ------- | ---- |
| public.classify_blocked_emails_and_domains | trigger |  | FUNCTION |
| public.trg_company_status_changed | trigger |  | FUNCTION |
| public.validate_company_primary_domain | trigger |  | FUNCTION |
| public.trg_email_status_changed | trigger |  | FUNCTION |
| public.validate_company_email | trigger |  | FUNCTION |
| public.validate_blacklists | trigger |  | FUNCTION |
| public.set_primary_company_type | trigger |  | FUNCTION |
| public.update_updated_at_column | trigger |  | FUNCTION |
| public.update_thread_has_attachments | trigger |  | FUNCTION |
| public.insert_markup_payload | uuid | p_scraped_data_id bigint, p_payload jsonb | FUNCTION |
| public.trg_projects_set_first_or_next_fn | trigger |  | FUNCTION |
| public.orders_set_db1 | trigger |  | FUNCTION |
| public.trg_projects_set_person_from_email_fn | trigger |  | FUNCTION |
| public.trg_projects_check_company_client | trigger |  | FUNCTION |
| public.refresh_company_project_collab_dates | void | p_company_id bigint | FUNCTION |
| public.trg_projects_update_company_collab_dates | trigger |  | FUNCTION |
| public.refresh_company_sum_of_revenue | void | p_company_id bigint | FUNCTION |
| public.trg_companies_set_revenue_fn | trigger |  | FUNCTION |
| public.trg_companies_set_loyality_fn | void | p_company_id bigint | FUNCTION |
| public.trg_projects_update_company_loyality_fn | trigger |  | FUNCTION |
| public.trg_companies_set_stability_fn | void | p_company_id bigint | FUNCTION |
| public.trg_projects_update_company_stability_fn | trigger |  | FUNCTION |
| public.recompute_company_stability | void | p_company_id bigint | FUNCTION |
| public.trg_projects_recompute_company_stability | trigger |  | FUNCTION |
| public.recompute_company_loyality | void | p_company_id bigint | FUNCTION |
| public.trg_companies_update_loyality_fn | trigger |  | FUNCTION |
| public.set_updated_at | trigger |  | FUNCTION |
| public.orders_set_product_from_name | trigger |  | FUNCTION |
| public.orders_set_order_id | trigger |  | FUNCTION |
| public.orders_set_financial_fields | trigger |  | FUNCTION |
| public.trg_orders_update_company_revenue | trigger |  | FUNCTION |
| public.orders_set_pm_from_project | trigger |  | FUNCTION |
| public.autofill_order_fields_from_project | trigger |  | FUNCTION |

## Enums

| Name | Values |
| ---- | ------- |
| auth.aal_level | aal1, aal2, aal3 |
| auth.code_challenge_method | plain, s256 |
| auth.factor_status | unverified, verified |
| auth.factor_type | phone, totp, webauthn |
| auth.oauth_authorization_status | approved, denied, expired, pending |
| auth.oauth_client_type | confidential, public |
| auth.oauth_registration_type | dynamic, manual |
| auth.oauth_response_type | code |
| auth.one_time_token_type | confirmation_token, email_change_token_current, email_change_token_new, phone_change_token, reauthentication_token, recovery_token |
| public.blocked_type | Domain, Email |
| public.client_rating | 0, 1 - L, 10 - ULS, 11 - PUL, 12 - PUS, 13 - PULS, 14 - PU, 15 - P, 2 - S, 3 - LS, 4 - PL, 5 - PS, 6 - PLS, 7 - UL, 8 - U, 9 - US |
| public.company_and_email_status | Blacklisted, Is Client, Never Contacted, Not Interested, Not Responded, Partner of Client, Prospect, Unknown, Was Client |
| public.company_construction_type | Existing, New, New and Existing |
| public.company_property_type | Commercial, Residential, Residential and Commercial |
| public.construction_type_values | Existing, New |
| public.country | Austria, Belgium, Germany, Germany/Italy, Italy, Italy (DE), Liechtenstein, Luxembourg (German), Netherlands, Switzerland, USA, United Kingdom, Unknown |
| public.first_next_project | First, Next |
| public.loyality | L |
| public.order_type | Express, Free of Charge, Internal, Revision, Standard |
| public.pm_type | dedicated, general |
| public.potential | P |
| public.primary_company_type | Bank, Construction / Project Developer, Other, Real Estate Broker, Unknown |
| public.product_type | Revision, Standard, Variation |
| public.project_construction_type | Existing, New |
| public.project_manager | Ani, Nesrin, Sonia, Sonia & CH, Sonia und Vivien, Viktoria, Viktoria & Sonia, Viktoria und Vivien, Vivien |
| public.project_property_type | Commercial, Residential |
| public.project_status_values | Abgeschlossen, Gratis, Gutschein, Offen, Projekt vor 2023, Rechnung bezahlt, Rechnung versandt, Storniert, Teil fehlt - Rechnung versandt, offen - Rechnung versandt |
| public.project_type | Digital Makler, Flat rate, Standard |
| public.project_type_values | Digital Makler, Flat rate, Standard |
| public.property_type_values | Commercial, Residential |
| public.revenue | U |
| public.sale_type | PM Upsell, Standard |
| public.sales_person | CH, EP, LB |
| public.source | DTAD Leads, Elevisto Sales, Email Outreach, FB Ads, LBS, Linkedin, Manual Cold Email, Other, Outbound Call, Outbound Email, Partner Project, Personal Acquaintance, Post Outreach, Recommendation, Trade Fair Meeting, Trade Fair Outreach, Unknown, Website |
| public.stability | S |
| public.supplier_type | 3D Sakura, Boris, Khoa, Nhat, Studio98 |
| public.user_role | admin, owner, pm |
| public.yes_no_values | No, Yes |
| realtime.action | DELETE, ERROR, INSERT, TRUNCATE, UPDATE |
| realtime.equality_op | eq, gt, gte, in, lt, lte, neq |
| storage.buckettype | ANALYTICS, STANDARD, VECTOR |

## Relations

![er](schema.svg)

---

> Generated by [tbls](https://github.com/k1LoW/tbls)
