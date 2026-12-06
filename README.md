# StoreRater — Full Stack Store Rating Platform

A role-based full-stack web application that allows users to discover registered stores, submit ratings, and manage their rating activity. Store owners can monitor customer feedback, while administrators manage users, stores, and platform activity from a centralized dashboard.

**Repository:** [https://github.com/techiiedev/StoreRater](https://github.com/techiiedev/StoreRater)

---

## Table of Contents

1. [Project Overview](#-project-overview)
2. [Problem Statement](#-problem-statement)
3. [Key Features](#-key-features)
4. [User Roles and Permissions](#-user-roles-and-permissions)
5. [Technology Stack](#-technology-stack)
6. [Application Architecture](#-application-architecture)
7. [Database Design](#-database-design)
8. [API Documentation](#-api-documentation)
9. [Project Structure](#-project-structure)
10. [Prerequisites](#-prerequisites)
11. [Installation and Setup](#-installation-and-setup)
12. [Environment Configuration](#-environment-configuration)
13. [Running the Application](#-running-the-application)
14. [Form Validation](#-form-validation)
15. [Security Implementation](#-security-implementation)
16. [Testing Guide](#-testing-guide)
17. [Deployment Guide](#-deployment-guide)
18. [Future Improvements](#-future-improvements)
19. [Author](#-author)

---

## 1. Project Overview

**StoreRater** is a full-stack web application developed as part of the Roxiler Systems FullStack Intern Coding Challenge.

The application provides a centralized platform where customers can explore registered stores and submit ratings on a scale of 1 to 5.

It implements a single authentication system with role-based access control for three categories of users:

- System Administrator
- Normal User
- Store Owner

Each role receives a dedicated dashboard and access to functionality based on its permissions.

The application follows a modular backend architecture, relational database design, RESTful API principles, and a responsive React-based frontend.

### Project Objectives

- Build a centralized store rating platform.
- Implement secure authentication and role-based authorization.
- Allow customers to discover stores and submit or update ratings.
- Provide store owners with customer rating insights.
- Allow administrators to manage users, stores, and platform activity.
- Maintain a structured, scalable, and maintainable codebase.

---

## 2. Problem Statement

Customers often need a convenient way to explore stores and evaluate their services through ratings. At the same time, store owners need visibility into customer feedback, and administrators need centralized control over platform data.

StoreRater addresses these requirements through a unified application that connects customers, store owners, and administrators.

The platform maintains individual user ratings and calculates store-wide average ratings dynamically.

---

## 3. Key Features

### Authentication and Account Management

- Single login system for all user roles.
- Normal user self-registration.
- Secure password hashing.
- HTTP-only cookie-based authentication.
- Role-based access to protected routes.
- Current-user authentication endpoint.
- Logout functionality.
- Password change functionality for authenticated users.
- Password confirmation and real-time form validation.

### Store Discovery and Rating

- Browse registered stores.
- Search stores by name and address.
- View store information.
- View overall store ratings.
- View the currently logged-in user's submitted rating.
- Submit ratings between 1 and 5.
- Modify previously submitted ratings.
- Automatically calculate average ratings.

### Administrator Dashboard

- Dashboard statistics:
  - Total users
  - Total stores
  - Total submitted ratings
- Create users and administrator accounts.
- Create store-owner accounts.
- Register new stores.
- View registered users.
- View registered stores.
- View individual user details.
- View store-owner rating information.
- Search, filter, sort, and paginate listing data as supported by the dashboard and API.

### Store Owner Dashboard

- View registered store information.
- View average store ratings.
- View total submitted ratings.
- View customers who submitted ratings.
- View customer names and email addresses.
- View individual submitted ratings and rating dates.
- Refresh dashboard information.

### User Interface

- Separate dashboards for each role.
- Responsive navigation.
- Light and dark themes.
- Consistent application styling.
- Interactive rating interface.
- Form validation feedback.
- Loading and error states.
- Reusable React components.

---

## 4. User Roles and Permissions

| Functionality | Administrator | Normal User | Store Owner |
|---|:---:|:---:|:---:|
| Login | Yes | Yes | Yes |
| Self-registration | No | Yes | No |
| View role-specific dashboard | Yes | Yes | Yes |
| Create users | Yes | No | No |
| Create administrator accounts | Yes | No | No |
| Register stores | Yes | No | No |
| Browse stores | Admin listing | Yes | Dashboard stores |
| Search stores | Admin listing | Yes | Dashboard |
| Submit ratings | No | Yes | No |
| Modify submitted ratings | No | Yes | No |
| View overall ratings | Yes | Yes | Yes |
| View customer rating details | User details | Own rating | Yes |
| Change password | Yes | Yes | Yes |
| Logout | Yes | Yes | Yes |

### Role descriptions

**System Administrator**

Manages platform data, users, stores, and overall application activity.

**Normal User**

Registers an account, explores stores, submits ratings, and modifies previously submitted ratings.

**Store Owner**

Views store performance and customer feedback through a dedicated dashboard.

---

## 5. Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Component-based user interface |
| Vite | Frontend development and build tooling |
| JavaScript (ES6+) | Application logic |
| JSX | React component structure |
| React Router DOM | Client-side routing |
| Axios | HTTP requests to backend APIs |
| Context API | Shared authentication and theme state |
| Lucide React | Interface icons |
| CSS3 | Responsive styling and themes |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| MySQL2 | MySQL database connectivity |
| MySQL 8 | Relational database |
| JWT | Authentication token generation and verification |
| bcrypt | Password hashing |
| dotenv | Environment configuration |
| express-validator | Request validation |
| Helmet | HTTP security headers |
| CORS | Cross-origin request configuration |
| express-rate-limit | API rate limiting |
| cookie-parser | Cookie handling |

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Postman
- MySQL Workbench / MySQL CLI
- npm

---

## 6. Application Architecture

StoreRater follows a **modular monolithic architecture**.

The frontend communicates with the backend through RESTful APIs. The backend separates routing, controllers, services, repositories, and database access responsibilities.

### High-Level Architecture

```text
                  CLIENT APPLICATION
                  React + Vite
                       |
             React Router / Context
                       |
                  Axios Client
                       |
                 REST API Calls
                       |
                 EXPRESS SERVER
                       |
              Middleware Layer
                       |
               Authentication
                       |
                Authorization
                       |
                 API ROUTERS
                       |
                 CONTROLLERS
                       |
                  SERVICES
                       |
                 REPOSITORIES
                       |
                  MYSQL 8
                       |
              Relational Database
```

### Backend Architectural Layers

| Layer | Responsibility |
|---|---|
| Routes | Defines API endpoints |
| Controllers | Handles HTTP requests and responses |
| Services | Implements business logic |
| Repositories | Executes database operations |
| Middleware | Authentication, authorization, validation, and error handling |
| Config | Environment and database configuration |

### API Versioning

All application APIs use the following base path:

```text
/api/v1
```

This provides a consistent API structure and allows future API versions to be introduced without disrupting existing clients.

---

## 7. Database Design

The application uses MySQL 8 as its relational database.

**Database name:** `store_rater`

### Database Tables

#### 1. users

Stores authentication information and user profile details.

| Column | Description |
|---|---|
| id | Primary key |
| name | User's full name |
| email | Unique email address |
| password_hash | Hashed password |
| address | User address |
| role | admin, user, or store_owner |
| created_at | Account creation timestamp |
| updated_at | Last update timestamp |

#### 2. stores

Stores registered store information.

| Column | Description |
|---|---|
| id | Primary key |
| owner_user_id | Foreign key referencing users |
| name | Store name |
| email | Unique store email |
| address | Store address |
| created_at | Creation timestamp |
| updated_at | Last update timestamp |

#### 3. ratings

Stores individual customer ratings.

| Column | Description |
|---|---|
| id | Primary key |
| user_id | Foreign key referencing users |
| store_id | Foreign key referencing stores |
| rating | Rating value between 1 and 5 |
| created_at | Rating creation timestamp |
| updated_at | Last rating update timestamp |

### Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ STORES : owns
    USERS ||--o{ RATINGS : submits
    STORES ||--o{ RATINGS : receives

    USERS {
        int id PK
        varchar name
        varchar email UK
        varchar password_hash
        varchar address
        enum role
        timestamp created_at
        timestamp updated_at
    }

    STORES {
        int id PK
        int owner_user_id FK
        varchar name
        varchar email UK
        varchar address
        timestamp created_at
        timestamp updated_at
    }

    RATINGS {
        int id PK
        int user_id FK
        int store_id FK
        tinyint rating
        timestamp created_at
        timestamp updated_at
    }
```

### Database Design Considerations

- Primary keys uniquely identify records.
- Foreign keys maintain relationships between tables.
- Email addresses are unique.
- A user can submit only one rating per store.
- Rating values are restricted to the range of 1–5.
- Passwords are stored as hashes rather than plain text.
- Store average ratings are calculated dynamically instead of being stored as duplicate data.
- Foreign key constraints help maintain referential integrity.

### Rating Calculation

The overall store rating is calculated using:

$$
\text{Average Rating} =
\frac{\text{Sum of All Submitted Ratings}}
{\text{Total Number of Ratings}}
$$

For example, if three customers submit ratings of 4, 5, and 3:

$$
\text{Average Rating} = \frac{4+5+3}{3}=4
$$


---

## 8. API Documentation

**Base URL (local development):**

```text
http://localhost:5000/api/v1
```

Authentication is handled using an HTTP-only cookie.

### 8.1 Health APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API status |
| GET | `/health/database` | Check database connectivity |

### 8.2 Authentication APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/signup` | Register a normal user | Public |
| POST | `/auth/login` | Authenticate a user | Public |
| POST | `/auth/logout` | Logout current user | Authenticated |
| GET | `/auth/me` | Get current user information | Authenticated |
| PATCH | `/auth/password` | Change account password | Authenticated |

### 8.3 Administrator APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/dashboard` | Get dashboard statistics |
| POST | `/admin/users` | Create a user or administrator |
| GET | `/admin/users` | Get user listings |
| GET | `/admin/users/:id` | Get user details |
| POST | `/admin/stores` | Register a store |
| GET | `/admin/stores` | Get store listings |

Administrator APIs require administrator authorization.

### 8.4 Store APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/stores` | Browse and search stores | Normal User |

Supported search parameters include store name and address.

### 8.5 Rating APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| PUT | `/ratings/:storeId` | Submit or update a store rating | Normal User |

The rating value must be an integer between 1 and 5.

The endpoint uses an upsert operation so that an existing user rating is updated instead of creating a duplicate rating.

### 8.6 Store Owner APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/owner/dashboard` | Get store-owner dashboard and rating information | Store Owner |

The dashboard provides store rating statistics and customer rating information.

### API Request Examples

**Register a normal user**

```http
POST /api/v1/auth/signup
Content-Type: application/json
```

```json
{
  "name": "Rahul Singh Yadav",
  "email": "rahul@example.com",
  "address": "Indira Nagar, Lucknow",
  "password": "Rahul@12345"
}
```

**Login**

```http
POST /api/v1/auth/login
Content-Type: application/json
```

```json
{
  "email": "rahul@example.com",
  "password": "Rahul@12345"
}
```

**Submit or update a rating**

```http
PUT /api/v1/ratings/1
Content-Type: application/json
```

```json
{
  "rating": 5
}
```

**Change password**

```http
PATCH /api/v1/auth/password
Content-Type: application/json
```

```json
{
  "currentPassword": "Rahul@12345",
  "newPassword": "Rahul@67890"
}
```

*Note: All protected API requests must include the authentication cookie. The examples use illustrative data only.*

---

## 9. Project Structure

The repository is organized into separate frontend and backend applications.

```text
StoreRater/
│
├── client/
│   ├── public/
│   │
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   │
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   ├── user/
│   │   │   ├── owner/
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── LoadingScreen.jsx
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── UserDashboard.jsx
│   │   │   ├── OwnerDashboard.jsx
│   │   │   └── ChangePassword.jsx
│   │   │
│   │   ├── styles/
│   │   │   ├── admin-navigation.css
│   │   │   ├── user-dashboard.css
│   │   │   ├── owner-dashboard.css
│   │   │   └── ...
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── database/
│   │   └── migrations/
│   │       └── 001_initial_schema.sql
│   │
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── env.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   ├── error.middleware.js
│   │   │   └── not-found.middleware.js
│   │   │
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── admin/
│   │   │   ├── stores/
│   │   │   ├── ratings/
│   │   │   └── owner/
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env.example
│   └── package.json
│
├── docs/
│
├── .gitattributes
├── .gitignore
└── README.md
```

*The structure above highlights the main modules. Individual component and module files are organized within their respective directories.*

---

## 10. Prerequisites

Install the following before running the application:

| Software | Purpose |
|---|---|
| Node.js | Runtime environment |
| npm | Package management |
| MySQL 8 | Database server |
| Git | Version control |
| VS Code | Development environment |

Verify the installations:

```powershell
node --version
npm --version
git --version
mysql --version
```

---

## 11. Installation and Setup

Follow these steps to run StoreRater locally.

### Step 1: Clone the Repository

```powershell
git clone https://github.com/techiiedev/StoreRater.git

cd StoreRater
```

### Step 2: Set Up the MySQL Database

Start your MySQL server and log in:

```powershell
mysql -u root -p
```

Create the database:

```sql
CREATE DATABASE store_rater;
```

Exit the MySQL console:

```sql
EXIT;
```

### Step 3: Apply the Database Migration

From the project root, execute:

```powershell
mysql -u root -p store_rater < server/database/migrations/001_initial_schema.sql
```

This migration creates the initial database tables and relationships.

Do not reapply the initial migration to an already initialized database.

### Step 4: Install Backend Dependencies

```powershell
cd server

npm install
```

### Step 5: Configure Backend Environment Variables

Create a `.env` file inside the `server` directory.

Copy the contents of `.env.example` and update the values according to your local MySQL configuration.

Example:

```env
NODE_ENV=development

PORT=5000

CLIENT_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=store_rater

JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d

BCRYPT_SALT_ROUNDS=12
```

**Important:**

- Replace `your_mysql_password` with your actual MySQL password.
- Use a strong random JWT secret of at least 32 characters.
- Never commit `.env` to GitHub.
- For better security, use a dedicated MySQL application account with only the required database permissions.

### Step 6: Set Up the Frontend

Open a new terminal from the project root:

```powershell
cd client

npm install
```

---

## 12. Environment Configuration

The backend uses environment variables to separate application configuration from source code.

| Variable | Description |
|---|---|
| NODE_ENV | Application environment |
| PORT | Backend server port |
| CLIENT_URL | Frontend origin allowed by CORS |
| DB_HOST | MySQL host |
| DB_PORT | MySQL port |
| DB_USER | Database username |
| DB_PASSWORD | Database password |
| DB_NAME | Database name |
| JWT_SECRET | Secret used for JWT signing |
| JWT_EXPIRES_IN | JWT expiration duration |
| BCRYPT_SALT_ROUNDS | Password hashing cost factor |

The `.env.example` file provides a template for configuration.

---

## 13. Running the Application

The frontend and backend run independently during development.

### Start the Backend

From the `server` directory:

```powershell
npm run dev
```

Expected backend address:

```text
http://localhost:5000
```

Check API health:

```text
http://localhost:5000/api/v1/health
```

### Start the Frontend

Open another terminal:

```powershell
cd client

npm run dev
```

The Vite development server will normally be available at:

```text
http://localhost:5173
```

Open the frontend URL in your browser.

### Development Workflow

```text
Browser
   |
   v
React Frontend
   |
   v
Axios API Client
   |
   v
Express Backend
   |
   v
MySQL Database
```

---

## 14. Form Validation

StoreRater implements validation on both the frontend and backend.

| Field | Validation Rule |
|---|---|
| Name | Minimum 20 and maximum 60 characters |
| Address | Maximum 400 characters |
| Email | Must follow standard email format |
| Password | 8–16 characters |
| Password uppercase | At least one uppercase letter |
| Password special character | At least one special character |
| Rating | Integer between 1 and 5 |

### Frontend Validation

- Real-time input validation.
- Validation feedback when leaving a field.
- Visual indication of valid and invalid inputs.
- Password confirmation validation.
- Submit buttons disabled when required fields are invalid.

### Backend Validation

The backend independently validates incoming data to prevent invalid requests from bypassing frontend checks.

---

## 15. Security Implementation

Security is considered throughout the application architecture.

### Authentication

- JWT-based authentication.
- HTTP-only authentication cookies.
- Database-backed user authentication.
- Protected routes for authenticated users.

### Authorization

- Role-based access control.
- Separate permissions for administrators, normal users, and store owners.
- Backend authorization middleware protects restricted endpoints.
- Public signup creates normal-user accounts only.

### Password Security

- Passwords are hashed using bcrypt.
- Plain-text passwords are not stored in the database.
- Password change requires the current password.
- Password rules are enforced during validation.

### API Security

- Helmet security headers.
- CORS configuration.
- API rate limiting.
- Request validation.
- Centralized error handling.
- Parameterized database queries.

### Database Security

- Foreign key constraints.
- Unique constraints.
- Restricted rating values.
- Unique user-store rating combinations.
- Environment-based database credentials.

---

## 16. Testing Guide

The following scenarios can be used to verify application functionality.

### Authentication Testing

- Register a new normal user.
- Log in using valid credentials.
- Attempt login with incorrect credentials.
- Verify protected routes require authentication.
- Verify logout invalidates the current session.
- Change password using the correct current password.
- Attempt password change using an incorrect current password.

### Administrator Testing

- Open the administrator dashboard.
- Verify dashboard statistics.
- Create normal users.
- Create store-owner accounts.
- Register stores.
- View users and stores.
- Open individual user details.
- Verify store-owner rating information.
- Test listing search, sorting, and pagination where available.

### Normal User Testing

- Register and log in.
- Browse registered stores.
- Search stores by name and address.
- Submit a rating.
- Update an existing rating.
- Verify the overall rating changes accordingly.
- Change password.
- Log out.

### Store Owner Testing

- Log in using store-owner credentials.
- Open the owner dashboard.
- Verify store information.
- Verify average ratings.
- View customers who submitted ratings.
- Verify individual customer rating information.
- Change password.
- Log out.

### Validation Testing

- Submit a name shorter than 20 characters.
- Submit a name longer than 60 characters.
- Submit an invalid email.
- Submit an address longer than 400 characters.
- Submit a password shorter than 8 characters.
- Submit a password without an uppercase letter.
- Submit a password without a special character.
- Attempt to submit a rating outside the 1–5 range.

---

## 17. Deployment Guide

StoreRater is structured as separate frontend and backend applications, making independent deployment possible.

### Frontend Deployment

The React application can be built using:

```powershell
cd client

npm run build
```

The production build is generated in:

```text
client/dist/
```

The frontend can be deployed using a static hosting provider such as Vercel or Netlify.

### Backend Deployment

The Express application can be deployed using a Node.js-compatible hosting provider.

Configure the production environment variables:

- `NODE_ENV`
- `PORT`
- `CLIENT_URL`
- `DB_HOST`
- `DB_PORT`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `BCRYPT_SALT_ROUNDS`

### Database Deployment

Use a managed MySQL-compatible database or a properly secured MySQL server.

Apply the database migrations before starting the backend.

### Production Considerations

- Configure the production frontend origin in CORS.
- Use HTTPS.
- Enable secure authentication cookies.
- Configure cookie SameSite behavior according to the frontend/backend hosting domains.
- Use strong production secrets.
- Restrict database network access.
- Never expose database credentials in frontend code.
- Keep `.env` files out of version control.

---

## 18. Future Improvements

Potential improvements for future versions include:

- Email verification and password recovery.
- Profile management.
- Advanced analytics for store owners.
- Store categories and location-based discovery.
- Rating distribution charts.
- Admin activity logs.
- Automated backend and frontend test suites.
- API documentation using Swagger/OpenAPI.
- Docker-based development and deployment.
- CI/CD integration using GitHub Actions.
- More advanced search and filtering.
- Image uploads for store profiles.

---

## 19. Author

**Devesh Upadhyay**

BCA Student | Full Stack Developer | AI/ML Enthusiast

GitHub: [@techiiedev](https://github.com/techiiedev)

Project Repository: [StoreRater](https://github.com/techiiedev/StoreRater)

---

## License

This project was developed for educational and internship coding challenge purposes.

---

**StoreRater — Discover. Rate. Improve.**