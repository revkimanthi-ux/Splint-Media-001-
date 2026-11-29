# ADIA Training Centre Portal

Welcome to the ADIA Training Centre local portal. This is a full-stack web application built using **React**, **Vite**, **Tailwind CSS**, and **Express**.

## 🛑 Why is `index.html` blank when double-clicked?
Opening `index.html` directly in your browser using the `file://` protocol will result in a blank page. Modern web browsers block loading React apps and ES modules directly from the local file system for security reasons (CORS policy). 

To view and interact with the application, you must run it through a local development server using the steps below.

---

## 🛠️ Local Setup & Installation

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your computer (v18 or higher is recommended).

### 1. Install Dependencies
Open your terminal (Terminal on macOS/Linux, Command Prompt/PowerShell on Windows), navigate to the project directory, and run:
```bash
npm install
```

### 2. Configure Environment Variables (Optional)
The application has a `.env.example` file. Create a copy named `.env` in the root folder:
```bash
cp .env.example .env
```
*(You can add your Gemini API key in the `.env` file if you want the AI Floating Assistant to be powered by Gemini).*

### 3. Start Development Server
To run the application in development mode, execute:
```bash
npm run dev
```
The server will start, and you can access the application by opening your web browser to:
**[http://localhost:3000](http://localhost:3000)**

---

## 🚀 Building for Production

To compile both the React front-end and the Node.js/Express back-end for production, run:
```bash
npm run build
```
This builds:
1. The static client-side React bundle inside the `dist/` directory.
2. The bundled Express server file inside `dist/server.cjs`.

### Running the Production Server
Once the build is complete, start the production application:
```bash
npm start
```
The server will serve the compiled static assets and API routes on **http://localhost:3000**.

---

## 🔐 Administrative Access
- **CMS Admin Portal**: Click on the "Admin Portal" or go to the `/admin` page.
- **Security Check**: On your first login with the default credentials, the application requires you to update the passcode for administrative safety. Once updated, you can fully edit the home carousel, published news & announcements, and the image gallery.
