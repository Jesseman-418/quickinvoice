# QuickInvoice

Full-stack invoice generator and payment tracker built with Next.js 14, TypeScript, and MongoDB.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, Tailwind CSS
- **Backend**: Next.js API Routes (REST)
- **Database**: MongoDB with Mongoose ODM
- **Auth**: Custom JWT with httpOnly cookies, bcrypt password hashing
- **Language**: TypeScript

## Features

- **JWT Authentication** — Signup/login with bcrypt hashing and httpOnly cookie sessions
- **Client Management** — Full CRUD for managing client profiles
- **Invoice Creation** — Line items, tax percentage, flat discount, auto-calculated totals
- **Auto-Numbering** — Sequential invoice numbers (INV-0001, INV-0002...)
- **Payment Tracking** — Mark invoices as paid, partial payment, or sent
- **Overdue Detection** — Visual indicators for past-due invoices
- **Dashboard** — Revenue stats, outstanding balance, status breakdown, recent activity
- **PDF/Print** — Browser print dialog for saving invoices as PDF
- **Responsive Dark UI** — Clean dark theme with Tailwind CSS
- **Protected Routes** — JWT middleware on all authenticated endpoints

## Setup

```bash
git clone https://github.com/Jesseman-418/quickinvoice.git
cd quickinvoice
npm install
```

Create `.env` from the example:

```bash
cp .env.example .env
```

Set your values:

```
MONGODB_URI=mongodb://localhost:27017/quickinvoice
JWT_SECRET=your-secret-key-change-in-production
```

Run:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/signup` | No | Create account |
| POST | `/api/auth/login` | No | Sign in |
| GET | `/api/auth/me` | Yes | Get current user |
| POST | `/api/auth/me` | Yes | Logout (clear cookie) |
| GET | `/api/clients` | Yes | List all clients |
| POST | `/api/clients` | Yes | Create client |
| GET | `/api/clients/:id` | Yes | Get client by ID |
| PUT | `/api/clients/:id` | Yes | Update client |
| DELETE | `/api/clients/:id` | Yes | Delete client |
| GET | `/api/invoices` | Yes | List all invoices |
| POST | `/api/invoices` | Yes | Create invoice |
| GET | `/api/invoices/:id` | Yes | Get invoice by ID |
| PUT | `/api/invoices/:id` | Yes | Update invoice |
| DELETE | `/api/invoices/:id` | Yes | Delete invoice |
| GET | `/api/dashboard/stats` | Yes | Dashboard statistics |

## Data Models

### User
| Field | Type |
|-------|------|
| name | String |
| email | String (unique) |
| passwordHash | String |
| createdAt | Date |

### Client
| Field | Type |
|-------|------|
| userId | ObjectId (ref: User) |
| name | String |
| email | String |
| address | String |
| phone | String |
| createdAt | Date |

### Invoice
| Field | Type |
|-------|------|
| userId | ObjectId (ref: User) |
| clientId | ObjectId (ref: Client) |
| invoiceNumber | String (auto: INV-XXXX) |
| lineItems | Array of { description, quantity, unitPrice, amount } |
| subtotal | Number |
| tax | Number (percentage) |
| discount | Number (flat amount) |
| total | Number |
| status | Enum: draft, sent, paid, partial, overdue |
| dueDate | Date |
| paidAmount | Number |
| notes | String |
| createdAt | Date |

## License

MIT
