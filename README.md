# Project Setup Guide

## Prerequisites

Make sure the following are installed on your system:

- PHP
- Composer
- Node.js
- npm
- XAMPP

## Backend Setup (Laravel)

### Step 1: Navigate to Backend Folder

```bash
cd BackEnd
```

### Step 2: Install PHP Dependencies

```bash
composer install
```

### Step 6: Start Laravel Backend Server

```bash
php artisan serve --port=3000
```

---

## Frontend Setup (Vue.js)

### Step 1: Open a New Terminal

Navigate to the frontend folder:

```bash
cd FrontEnd
```

### Step 2: Install Node Dependencies

```bash
npm install
```

### Step 3: Start Development Server

```bash
npm run dev
```

Frontend will be available at:

```
http://localhost:5173
```

---

## Running the Project

Start both servers:

### Backend

```bash
cd BackEnd
php artisan serve --port=3000
```

### Frontend

```bash
cd FrontEnd
npm run dev
```

Open the frontend URL in your browser and ensure the backend server is running.
