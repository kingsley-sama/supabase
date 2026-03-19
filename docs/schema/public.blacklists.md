# public.blacklists

## Description

## Columns

| Name | Type | Default | Nullable | Children | Parents | Comment |
| ---- | ---- | ------- | -------- | -------- | ------- | ------- |
| blocked | text |  | false |  |  |  |
| blocked_type | blocked_type |  | false |  |  |  |
| created_at | timestamp with time zone | now() | false |  |  |  |
| updated_at | timestamp with time zone |  | true |  |  |  |

## Constraints

| Name | Type | Definition |
| ---- | ---- | ---------- |
| blacklist_blocked_check | CHECK | CHECK (((TRIM(BOTH ' '::text FROM blocked) = blocked) AND (blocked = lower(blocked)))) |
| t00_validate_blacklists | TRIGGER | CREATE CONSTRAINT TRIGGER t00_validate_blacklists AFTER INSERT OR UPDATE OF blocked ON public.blacklists DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION validate_blacklists() |
| blacklist_pkey | PRIMARY KEY | PRIMARY KEY (blocked) |
| blacklist_blocked_key | UNIQUE | UNIQUE (blocked) |

## Indexes

| Name | Definition |
| ---- | ---------- |
| blacklist_pkey | CREATE UNIQUE INDEX blacklist_pkey ON public.blacklists USING btree (blocked) |
| blacklist_blocked_key | CREATE UNIQUE INDEX blacklist_blocked_key ON public.blacklists USING btree (blocked) |

## Triggers

| Name | Definition |
| ---- | ---------- |
| t00_validate_blacklists | CREATE CONSTRAINT TRIGGER t00_validate_blacklists AFTER INSERT OR UPDATE OF blocked ON public.blacklists DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION validate_blacklists() |
| trg_classify_blocked_emails_and_domains | CREATE TRIGGER trg_classify_blocked_emails_and_domains BEFORE INSERT OR UPDATE ON public.blacklists FOR EACH ROW EXECUTE FUNCTION classify_blocked_emails_and_domains() |

## Relations

![er](public.blacklists.svg)

---

