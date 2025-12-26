# QuickBite – Online Food Ordering Platform

QuickBite is a real-time online food ordering platform demonstrating scalable full-stack architecture,
real-time updates with WebSockets, and secure payment-ready backend design.

## Tech Stack
Frontend:
- Angular
- TypeScript

Backend:
- Node.js
- Express.js
- Socket.IO
- REST APIs

Database:
- MongoDB

Payments:
- Stripe (integration-ready)

## Architecture
- Angular SPA frontend
- Express REST API backend
- Socket.IO for real-time order updates
- MongoDB for orders, users, and menu data

## Core Features
- User authentication
- Restaurant & menu management
- Real-time order status updates
- Secure payment workflow (Stripe-ready)
- Admin dashboard APIs

## Project Structure
```
quickbite/
 ├── frontend/   # Angular app
 ├── backend/    # Express + Socket.IO
 └── README.md
```

## Setup Instructions

### Backend
```
cd backend
npm install
npm run dev
```

### Frontend
```
cd frontend
npm install
ng serve
```

## Real-Time Flow
- Customer places order
- Backend emits orderPlaced event
- Admin & delivery dashboards receive live updates

## Future Enhancements
- Delivery partner tracking
- Push notifications
- Ratings & reviews
- Order history analytics

## Author
Ashish Tiwari – Senior Full Stack JavaScript Developer
