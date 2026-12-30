# DriveMart — Vehicle Buy & Sell Marketplace

A runnable full-stack marketplace demo for buying and selling cars and motorcycles. Built with **HTML, CSS, JavaScript, Node.js, Express and SQLite**.

## Features
- Browse vehicle listings with search, brand, fuel and price sorting filters.
- View vehicle details, seller information and send buyer inquiries.
- Publish a vehicle listing through the sell form.
- SQLite database is created automatically and seeded with four demo listings on first run.
- Responsive layout for desktop and mobile.

## Requirements
- Node.js 20 or newer (Node.js 22 LTS recommended)
- npm

## Run on Windows PowerShell
1. Extract the ZIP file.
2. Open PowerShell in the extracted `DriveMart` folder (the folder containing `package.json`).
3. Check Node and npm:
   ```powershell
   node -v
   npm -v
   ```
4. Install dependencies:
   ```powershell
   npm install
   ```
5. Start the app:
   ```powershell
   npm start
   ```
6. Open **http://localhost:3000** in Chrome.

Keep the PowerShell window running while using the website. Press `Ctrl + C` to stop the server.

## Project structure
```text
DriveMart/
├── data/                 # SQLite database is generated here
├── public/
│   ├── index.html        # Website pages and forms
│   ├── styles.css        # Responsive styling
│   └── app.js            # Browser-side functionality
├── src/
│   ├── db.js             # SQLite schema and demo seed data
│   └── server.js         # Express API and static server
├── .gitignore
├── package.json
└── README.md
```

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/vehicles` | List and filter available vehicles |
| GET | `/api/vehicles/:id` | Get one vehicle |
| POST | `/api/vehicles` | Create a vehicle listing |
| POST | `/api/inquiries` | Submit a buyer inquiry |
| GET | `/api/brands` | Get available brands |

## Push to your GitHub
Your repository URL: https://github.com/shimu615/DriveMart

1. Sign in to GitHub and create a **new public repository** named `DriveMart`. Do not initialize it with a README, .gitignore or license (this project already has those files).
2. In PowerShell, navigate to the extracted project folder:
   ```powershell
   cd "E:\shimu_project_folder\DriveMart"
   ```
   Change the path if you extracted it somewhere else.
3. Run these commands:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit - DriveMart vehicle marketplace"
   git branch -M main
   git remote add origin https://github.com/shimu615/DriveMart.git
   git push -u origin main
   ```
4. Refresh `https://github.com/shimu615/DriveMart` to see your project.

If Git says `remote origin already exists`, run `git remote set-url origin https://github.com/shimu615/DriveMart.git` and then repeat the push command.

## Important notes before real-world deployment
This is a learning/demo project, not a production-ready marketplace. It does not include user login, seller verification, payment processing, image uploads, moderation, rate limiting or CSRF protection. Buyer inquiries are stored locally in SQLite and there is no seller dashboard yet. Do not enter real sensitive personal information or accept payments through this demo. Add authentication, validation, HTTPS, moderation and secure deployment before public commercial use.
