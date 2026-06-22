# Food Delivery Project Documentation

## 1. Project Overview
The **Food Delivery Application** is a full-stack web platform that allows users to browse restaurants, view menus, add items to a cart, and place orders. It features a modern, responsive user interface built with React and a robust backend powered by Spring Boot and MySQL.

## 2. Technology Stack

### Frontend
- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS 4, Material UI (MUI), Radix UI
- **Icons**: Lucide React
- **Animations**: Framer Motion (Motion)
- **State Management**: React Context API (CartContext, UserContext)
- **Routing**: React Router Dom v7
- **HTTP Client**: Axios
- **Charts**: Recharts (used for analytics in profile/dashboard)

### Backend
- **Framework**: Spring Boot 3.4.1
- **Language**: Java 17
- **Database**: MySQL
- **ORM**: Spring Data JPA
- **API**: RESTful Services
- **Build Tool**: Maven

---

## 3. Key Features
- **User Authentication**: Secure Login and Registration.
- **Restaurant Discovery**: Browse a variety of restaurants with high-quality images.
- **Menu Management**: Dynamic menu display based on selected restaurants.
- **Shopping Cart**: Add/remove items, update quantities, and persist state via Context.
- **Order Processing**: Review order details and place orders.
- **User Profile**: View personal details and order history.
- **Responsive Design**: Optimized for both desktop and mobile devices.
- **Data Seeding**: Automated database population with sample restaurants and menu items.

---

## 4. System Architecture

### Frontend Architecture
The frontend is structured into several key directories:
- `src/pages`: Contains the main views of the application (Home, Login, Menu, etc.).
- `src/components`: Reusable UI components.
- `src/contexts`: Global state providers for Authentication and Cart management.
- `src/utils`: Helper functions and shared constants (e.g., image paths).
- `src/styles`: CSS and Tailwind configurations.

### Backend Architecture
The backend follows a standard N-tier architecture:
- **Controller Layer**: Handles HTTP requests and returns RESTful responses.
- **Service Layer**: Contains business logic and interacts with repositories.
- **Repository Layer**: Interface for database operations using Spring Data JPA.
- **Entity Layer**: Defines the database schema using JPA annotations.
- **DTO Layer**: Data Transfer Objects for communication between layers.

---

## 5. Database Schema (Entities)
- **User**: ID, Name, Email, Password, Phone, Address.
- **Restaurant**: ID, Name, Cuisine Type, Rating, Image Path, Description.
- **Menu**: ID, Name, Description, Price, Image Path, Category.
- **Order**: ID, User ID, Total Amount, Status, Order Date.
- **OrderItem**: ID, Order ID, Menu ID, Quantity, Price.
- **Cart**: ID, User ID.
- **CartItem**: ID, Cart ID, Menu ID, Quantity.

---

## 6. API Endpoints

### User APIs
- `POST /api/users/register`: Register a new user.
- `POST /api/users/login`: Authenticate a user.
- `GET /api/users/{id}`: Get user profile.

### Restaurant APIs
- `GET /api/restaurants`: Fetch all restaurants.
- `GET /api/restaurants/{id}`: Fetch restaurant details.

### Menu APIs
- `GET /api/menu/restaurant/{id}`: Fetch menu items for a specific restaurant.

### Order APIs
- `POST /api/orders`: Place a new order.
- `GET /api/orders/user/{id}`: Fetch order history for a user.

---

## 7. Setup & Installation

### Prerequisites
- Java 17+
- Node.js & npm
- MySQL Server

### Backend Setup
1. Configure MySQL database in `backend/src/main/resources/application.properties`.
2. Run the Spring Boot application using Maven:
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```
3. The `DataSeeder` will automatically populate the database on the first run.

### Frontend Setup
1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Access the application at `http://localhost:5173`.

---

## 8. Frontend Routing
| Path | Component | Description |
|------|-----------|-------------|
| `/` | `HomePage` | Landing page with restaurant list |
| `/login` | `LoginPage` | User authentication |
| `/register` | `RegisterPage` | New user signup |
| `/menu/:restaurantId` | `MenuPage` | Items available in a restaurant |
| `/cart` | `CartPage` | Current items in the user's cart |
| `/order-summary` | `OrderSummaryPage` | Review before final order |
| `/thank-you` | `ThankYouPage` | Confirmation after successful order |
| `/profile` | `ProfilePage` | User account and history |
