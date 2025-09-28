# FeastFinder - A Manifest-Powered Food App

This is a complete food ordering application built with React and a Manifest backend. It provides a platform for customers to browse restaurants and for owners to manage their establishments.

## Features

- **User Authentication**: Secure sign-up and login for customers and restaurant owners.
- **Role-Based Access**: Distinct experiences for Customers, Owners, and Admins.
- **Restaurant Management**: Owners can create and update their restaurant details.
- **Menu Management**: Owners can add, update, and remove menu items.
- **Restaurant Browsing**: Public and logged-in users can browse a list of all available restaurants.
- **100% Manifest Backend**: All backend logic, data storage, and authentication are handled by Manifest.
- **Manifest SDK Integration**: The React frontend communicates exclusively through the official `@mnfst/sdk`.

## Getting Started

### Prerequisites

- Node.js and npm
- Manifest CLI

### Setup

1.  **Clone the repository.**
2.  **Install Frontend Dependencies**: `npm install`
3.  **Run the Backend**: `manifest dev`
4.  **Run the Frontend**: `npm run dev`

The React application will be available at `http://localhost:5173` and the Manifest admin panel at `http://localhost:8080/admin`.

### Default Admin Credentials

- **Email**: `admin@manifest.build`
- **Password**: `admin`
