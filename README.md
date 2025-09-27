# FoodApp - A Manifest-Powered Application

This is a complete React application for a food discovery platform, built entirely on the Manifest backend.

## Features

- **User Authentication**: Separate login flows for 'customers' and restaurant 'owners'.
- **Restaurant Listings**: Publicly browse all available restaurants.
- **Owner Dashboard**: Restaurant owners can log in to view their restaurant and add new menu items.
- **Dynamic Data**: All content is managed and served by the Manifest backend.
- **Admin Panel**: A pre-built admin interface to manage all users, restaurants, and menu items is available at `/admin`.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Manifest (auto-generated REST API, database, auth)
- **SDK**: `@mnfst/sdk` for all frontend-backend communication

## Getting Started

This application is designed to be deployed on a platform that supports Manifest backends and Vite frontends.

1.  **Deployment**: Deploy this repository to a compatible platform.
The platform will automatically provision the Manifest backend and deploy the React frontend.

2.  **Environment Variables**: The platform will inject the necessary `VITE_BACKEND_URL` and `VITE_APP_ID` environment variables during the build process.

3.  **Admin Access**:
    -   Navigate to `YOUR_DEPLOYED_URL/admin`.
    -   Default login: `admin@manifest.build` / `admin`

4.  **Create Demo Users**:
    - In the admin panel, create two users:
        1.  Email: `owner@example.com`, Password: `password`, Role: `owner`
        2.  Email: `customer@example.com`, Password: `password`, Role: `customer`
    - Create a `Restaurant` and assign it to the `owner@example.com` user.

5.  **Use the App**:
    -   Visit the homepage and use the 'Login as Owner' and 'Login as Customer' buttons to test the application.
