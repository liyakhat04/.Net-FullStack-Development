# Employee Management Application (Angular)

Role-Based Employee Management Application demonstrating authentication with `localStorage`, protected routes using Angular Route Guards (`authGuard` & `roleGuard`), structural directives (`*ngIf`, `*ngFor`, `ngSwitch`), and Bootstrap 5 styling.

## Demo Credentials

| Email | Password | Role |
| --- | --- | --- |
| `admin@gmail.com` | `Admin@123` | `ADMIN` |
| `employee@gmail.com` | `Employee@123` | `EMPLOYEE` |

## Routes

| Route | Access | Component |
| --- | --- | --- |
| `/login` | Public | `LoginComponent` |
| `/admin/dashboard` | Admin Only | `AdminDashboardComponent` |
| `/admin/employees` | Admin Only | `EmployeeListComponent` |
| `/employee/dashboard` | Employee Only | `EmployeeDashboardComponent` |
| `/unauthorized` | Public | `UnauthorizedComponent` |

## Run Locally

```bash
npm install
npm start
```

Then open `http://localhost:4200` in your browser.
