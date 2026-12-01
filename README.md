# GaamSetu (ગામસેતુ)

A village community information portal. GaamSetu keeps village announcements and government service guides in one organized, searchable place, so important information does not get lost in a busy WhatsApp group.

GaamSetu does **not** replace WhatsApp. It works as an organized information centre next to it.

*Gaam* means village and *setu* means bridge: a bridge between villagers, information and government services.

## Features

**For villagers (no login needed)**
- Read village announcements with category, date and an "Important" marker
- Search announcements and filter them by category (Events, Notices, Jobs, General Updates)
- Browse government services, each with a document checklist, application steps and an official application link
- Every service shows its source link and a "last verified" date
- Responsive layout that works on mobile phones

**For the admin (login required)**
- Secure login with a hashed password and a JWT token
- Add, edit and delete announcements
- Admin APIs are protected, so only a logged-in admin can publish or change content

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MySQL (raw SQL with `mysql2`) |
| Authentication | bcryptjs, JSON Web Tokens (JWT) |
| Tools | Postman, Git, GitHub |

Plain JavaScript is used throughout (no TypeScript).

## Project structure

```
gaamsetu/
├── server/
│   ├── .env.example
│   └── src/
│       ├── app.js              Express setup and routes
│       ├── server.js           Starts the server
│       ├── config/db.js        MySQL connection pool
│       ├── middleware/         JWT check, error handler
│       ├── routes/             URL to controller mapping
│       ├── controllers/        Request logic and SQL queries
│       └── utils/createAdmin.js  Script to create the admin
└── client/
    └── src/
        ├── api.js              Axios setup (adds the token)
        ├── App.jsx             Page routes
        ├── components/         Navbar, ProtectedRoute
        └── pages/              Updates, Services, ServiceDetail,
                                AdminLogin, AdminAnnouncements
```

## Database

Six tables: `admins`, `categories`, `announcements`, `services`, `service_documents`, `service_steps`.

- An announcement belongs to one category (a category cannot be deleted while announcements use it).
- A service has many documents and many steps (deleting a service deletes both).
- A service can only be published if it has a `last_verified_on` date (enforced by a database `CHECK` constraint).
- The database uses `utf8mb4`, so Gujarati text is stored correctly.

## Getting started

### Requirements
- Node.js 18 or higher
- MySQL Server 8.x
- Git

### 1. Clone the project
```bash
git clone https://github.com/RohitJChauhan/Gaamsetu.git
cd Gaamsetu
```

### 2. Create the database
Run the SQL schema in MySQL (Workbench or the command line) to create the `gaamsetu` database and its six tables. Then add the starting categories:

```sql
USE gaamsetu;
INSERT INTO categories (name_en, name_gu, slug) VALUES
('Events', 'કાર્યક્રમો', 'events'),
('Notices', 'સૂચનાઓ', 'notices'),
('Jobs', 'નોકરીઓ', 'jobs'),
('General Updates', 'સામાન્ય અપડેટ', 'general-updates');
```

### 3. Set up the server
```bash
cd server
npm install
```

Copy `.env.example` to `.env` and fill in your values:

```
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=gaamsetu
JWT_SECRET=a_long_random_string
```

Generate a strong `JWT_SECRET` with:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Create the admin account (the password is hashed before it is stored):
```bash
node src/utils/createAdmin.js "Your Name" "admin@example.com" "YourStrongPassword"
```

Start the server:
```bash
npm run dev
```
The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

### 4. Set up the client
In a second terminal:
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173`. The admin panel is at `http://localhost:5173/admin`.

## API overview

**Public**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Server and database check |
| GET | `/api/categories` | All categories |
| GET | `/api/announcements` | Announcements. Query: `category`, `q`, `important`, `page`, `limit` |
| GET | `/api/announcements/:id` | One announcement |
| GET | `/api/services` | Published services |
| GET | `/api/services/:slug` | One service with documents and steps |

**Authentication**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Returns a JWT token |
| GET | `/api/auth/me` | Shows the logged-in admin (token required) |

**Admin (token required: `Authorization: Bearer <token>`)**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/admin/announcements` | Add an announcement |
| PUT | `/api/admin/announcements/:id` | Edit an announcement |
| DELETE | `/api/admin/announcements/:id` | Delete an announcement |

## Security notes

- Passwords are hashed with bcrypt and never stored as plain text.
- Every SQL query uses parameter placeholders to prevent SQL injection.
- Login failures return one generic message, so attackers cannot find out which emails exist.
- Secrets live in `.env`, which is excluded from Git.
- The app stores **no citizens' personal data or identity documents**. It gives information only.

## Important disclaimer

The government help section provides information and checklists only. Requirements can change, so always confirm them on the official website or with the issuing office. Each service lists its source and the date it was last verified.

## Screenshots

Add your screenshots to a `screenshots/` folder and link them here:

```
![Updates page](screenshots/updates.png)
![Service detail](screenshots/service-detail.png)
![Admin panel](screenshots/admin.png)
```

## Possible future improvements

- Home page with important and recent announcements
- Gujarati / English language toggle across the interface
- Admin screens for managing services and categories
- Pagination on the updates page
- Deployment online

## Author

Built by Rohit J Chauhan as a full-stack portfolio project.