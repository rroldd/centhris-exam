# Centhris Full Stack Developer Exam

Built with **Laravel 12** (API) and **Vue 3 + Vite + TypeScript** (Frontend).

---

## Getting Started

### Backend — runs at `http://localhost:8000`

```bash
cd backend
composer create-project laravel/laravel . "^12.0"
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate
php artisan db:seed
php artisan serve
```

### Frontend — runs at `http://localhost:5173`

```bash
cd frontend
npm install
npm run dev
```

---

## Where to Find Each Task

| Part | Task                     | File                                        |
| ---- | ------------------------ | ------------------------------------------- |
| 1    | Pinia store              | `frontend/src/stores/useEmployeeStore.ts`   |
| 2    | Employee table component | `frontend/src/components/EmployeeTable.vue` |
| 3    | Permission composable    | `frontend/src/composables/usePermission.ts` |
| 4    | Debugging task (fixed)   | `frontend/src/components/DebugFixed.vue`    |
| —    | API client + interceptor | `frontend/src/api/apiClient.ts`             |
| —    | Retry utility            | `frontend/src/utils/retryApi.ts`            |
| —    | Permissions demo page    | `frontend/src/pages/PermissionsPage.vue`    |

---

## Task 4 — Debugging Task

**File:** `frontend/src/components/DebugFixed.vue`

**Issue 1 — `res.data` is undefined**
`fetch()` requires `await res.json()` to parse the response body. Also, the API wraps results under a `data` key, so the correct assignment is `employees.value = json.data`.

**Issue 2 — No error handling**
The `watch` had no `try/catch`. A failed request would crash silently. Fixed by wrapping in `try/catch` and checking `res.ok`.

**Issue 3 — No debounce**
Every keystroke triggered a new API request. Fixed by wrapping the fetch inside a `setTimeout` of 400ms and calling `clearTimeout` on each watch trigger, so the request only fires when the user stops typing.

**Issue 4 — `emp.full_name` does not exist**
The API returns `name`, not `full_name`. Fixed by using `emp.name`.
