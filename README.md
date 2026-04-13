# Travlr Getaways - Module 6 (IAW Full Stack Guide)

This package is structured to match the CS 465 Full Stack Guide Module 6 flow:
- Angular admin site in `app_admin`
- `trip-listing` component
- `trip-card` component
- `trip-data.service.ts`
- `add-trip` and `edit-trip` components
- Express REST API support for `GET`, `POST`, and `PUT`

## Prerequisites
- Node.js LTS
- MongoDB running locally on `127.0.0.1:27017`

## Install and run

### 1) Install backend dependencies
From the project root:
```bash
npm install
```

### 2) Seed the database
From the project root:
```bash
npm run seed
```

### 3) Start the Express app
From the project root:
```bash
npm start
```
Backend/public site runs on: `http://localhost:3000`

### 4) Install Angular dependencies
Open a second terminal, then:
```bash
cd app_admin
npm install
```

### 5) Start the Angular admin SPA
Still inside `app_admin`:
```bash
npm start
```
Angular admin runs on: `http://localhost:4200`

## API endpoints to verify in Postman
- `GET    http://localhost:3000/api/trips`
- `GET    http://localhost:3000/api/trips/:tripCode`
- `POST   http://localhost:3000/api/trips`
- `PUT    http://localhost:3000/api/trips/:tripCode`

## Screenshots to capture
After both apps are running:
1. **Card Listing** - add a new trip in the Angular admin app, then capture the updated list.
2. **Edit screen** - click **Edit Trip** on an existing trip and capture the form.
3. **Update screen** - save your edits and capture the updated trip card/listing.

## Notes
- The Angular app uses Bootstrap CDN links in `app_admin/src/index.html`.
- The Express API enables CORS for `http://localhost:4200`.
- This package is intended to align with the guide-driven Module 6 structure rather than a custom architecture.
