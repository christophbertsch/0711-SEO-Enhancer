
# Product SEO Enricher - Local Deployment Guide

This guide provides step-by-step instructions to set up and run the Product SEO Enricher application on your local machine.

## Architecture Overview

The application consists of two independent parts that must be running at the same time:

1.  **Backend Server**: Your product catalog API server. The frontend is configured to fetch data from `http://localhost:6333`.
2.  **Frontend Application**: The React-based user interface that you interact with in your browser. It is served by a local development server (Vite).

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18.x or later. You can download it from [nodejs.org](https://nodejs.org/).
- **npm**: Node Package Manager, which is included with Node.js.

---

## Step 1: Run the Backend Server

This frontend application requires your product catalog API to be running and accessible.

1.  **Start your API server** that exposes the product data.
2.  **Confirm it is accessible** at `http://localhost:6333/items/etim_products`. You can test this by opening the URL in your browser.
3.  **Ensure CORS is enabled**: Your backend server must be configured to accept requests from the frontend application. The server needs to respond with an `Access-Control-Allow-Origin` header that allows the frontend's origin (e.g., `http://localhost:5173`).

**This step is crucial.** If the backend is not running or CORS is misconfigured, the application will show a "Could not connect" error.

---

## Step 2: Set Up and Run the Frontend Application

Follow these steps to get the frontend running.

### 1. Save the Project Files

Create a new folder for the application on your computer and save all the provided files (`package.json`, `vite.config.ts`, `index.html`, etc.) into it.

### 2. Install Dependencies

Open your terminal, navigate into the project folder you just created, and run the following command. This will download all the necessary libraries defined in `package.json`.

```bash
npm install
```

### 3. Configure Your Gemini API Key

The application needs a Google Gemini API key to enrich product data.

1.  In the root of the project folder, create a new file named `.env.local`.
2.  Open this file and add your API key in the following format:

    ```
    VITE_API_KEY=YOUR_GEMINI_API_KEY_HERE
    ```

    Replace `YOUR_GEMINI_API_KEY_HERE` with your actual key. The `VITE_` prefix is required by the Vite build tool to expose the variable to the application securely.

### 4. Run the Application

Now, start the local development server by running:

```bash
npm run dev
```

Your terminal will show a message indicating that the server is running, usually at `http://localhost:5173`. Open this URL in your web browser to use the application.

---

## Development Scripts

The `package.json` file includes the following scripts:

-   `npm run dev`: Starts the Vite development server with hot-reloading.
-   `npm run build`: Compiles and bundles the application for production.
-   `npm run preview`: Serves the production build locally to test it.
