# VetLab Kaz – Supabase Schema (Laboratory Project)

**Project:** Laboratory  
**API URL:** https://bhcgkvvcpadzqsbxhfnw.supabase.co

## Tables

### User & app data
| Table | Description |
|-------|-------------|
| `profiles` | User profiles (mock auth). Demo: demo@vetlab.kz / demo123, owner@example.com / owner123 |
| `submissions` | Test application submissions with form_data (JSONB), invoice_id, status |
| `user_notifications` | In-app notifications per user |
| `user_vet_bookmarks` | Bookmarked vets per user |

### Reference / catalog (from config)
| Table | Description |
|-------|-------------|
| `registered_vets` | Vets from applicationConfig (REGISTERED_VETS) |
| `vet_directory` | Vet directory profiles with bio, rating, degrees |
| `vet_directory_reviews` | Reviews for vet_directory |
| `vetlab_projects` | Publications projects (VETLAB_PROJECTS) |
| `global_articles` | Publications global articles |
| `vetlab_news` | News articles |
| `vetlab_resources` | Downloadable forms/guides |
| `vetlab_locations` | Lab locations |
| `vetlab_team` | Team members |
| `lab_info` | Single-row lab info (VetLab Kaz) |
| `test_catalog` | Available tests with prices |
| `test_packages` | Test bundles (e.g. basic_blood) |

### Form submissions
| Table | Description |
|-------|-------------|
| `contact_submissions` | Contact form (full_name, clinic_name, email, subject, message) |
| `price_list_requests` | Price list request form |
| `supply_orders` | Consumables orders |
| `supply_order_items` | Line items for supply orders |
| `job_listings` | Career openings |
| `job_applications` | Job applications / expressions of interest |

## Context integration
- **AuthContext**: Login fetches profile from `profiles`; updateProfile writes to Supabase
- **SubmissionsContext**: CRUD on `submissions`
- **NotificationsContext**: CRUD on `user_notifications` (filtered by user_id)
- **BookmarksContext**: CRUD on `user_vet_bookmarks` (filtered by user_id)

Fallback to localStorage when `VITE_SUPABASE_URL` or `VITE_SUPABASE_ANON_KEY` is missing.
