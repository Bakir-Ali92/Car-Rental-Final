### Requirements & Installation ###

Before running this project, ensure you have the following installed.

1. Node.js (v18.17 or higher)
Node.js is the runtime environment required to run Next.js.

** Windows/macOS ** 
    1.  Go to the official [Node.js Website](https://nodejs.org/).
    2.  Download the **LTS (Long Term Support)** version.
    3.  Run the installer and follow the on-screen prompts.

** Verify Installation **
    Open your terminal/command prompt and run:
    node -v
    *It should print a version number like `v18.17.0` or higher.*

### 2. Package Manager
You need a package manager to install the project dependencies.

** npm **:
 Comes pre-installed with Node.js. You don't need to do anything extra.

** pnpm (Recommended) **:
    This project uses `pnpm` for faster installation.
    To enable it, run this command in your terminal:
    npm install -g pnpm

### Environment Variables ###
This project requires a connection to a MongoDB database. You must configure this **before** running the app.

1. Create a file named `.env.local` in the root directory.
2. Add the following variable:

MONGODB_URI=mongodb+srv://admin:admin123@cluster0.swiemql.mongodb.net/carRental?retryWrites=true&w=majority&appName=Cluster0

After pasting, save the file.

### how to install ###
after creating .env.local file open you project in cmd and type:
npm install
# or if you use pnpm
pnpm install

### how to run ###
after installing, type this in cmd to run your project:
npm run dev

# 🚗 Car Rental System (AusDrive)

A full-stack car rental platform built with Next.js 16 and MongoDB. This application features a complete booking system, user dashboard, and a powerful admin panel for fleet and revenue management.

---

### Links ###

GitHub Repository:
 https://github.com/Bakir-Ali92/Car-Rental-Final

Live Demo:
https://carrentalfinalmidterm.vercel.app/


