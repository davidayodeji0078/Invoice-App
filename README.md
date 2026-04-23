Invoice Management App


A fully responsive Invoice Management System built with React.
Supports full CRUD operations, filtering, dark mode, invoice items, validation, and persistent storage.

 Live Demo

https://vercel.com/davidayodeji0078s-projects/invoice-app

 Repository

https://github.com/davidayodeji0078/INVOICE-APP.git

 Features
 Core Functionality
Create invoices
Read invoices
Update invoices
Delete invoices
Save as draft
Mark as pending or paid
Filter invoices by status (All / Draft / Pending / Paid)
 Invoice System
Invoice items (name, quantity, price)
Automatic total calculation
Real-time updates
Validation for required fields
 UI / UX
Responsive design (mobile, tablet, desktop)
Dark / Light mode toggle
Status badges (color-coded)
Empty states
Card-based layout
Hover interactions
 Data Persistence
LocalStorage-based persistence
Data survives page reloads
 Tech Stack
 React (Vite)
 React Router DOM
 Context API (State Management)
 CSS (Custom styling)
 LocalStorage
 Project Structure
src/
── components/        # Reusable UI components
   ── InvoiceCard.jsx
   ── Modal.jsx

── context/           # Global state management
   ── InvoiceContext.jsx

── pages/             # Route pages
   ── InvoiceList.jsx
   ── InvoiceDetail.jsx
   ── InvoiceForm.jsx

── styles/            # Global styles    ── index.css

── App.jsx
── main.jsx
── index.css
 Installation & Setup
1. Clone the repo
git clone https://github.com/davidayodeji0078/INVOICE-APP.git
2. Navigate into project
cd invoice-app
3. Install dependencies
npm install
4. Start development server
npm run dev
5. Open in browser
http://localhost:5176
 Architecture Overview
 State Flow
UI (React Pages)
   
Context API (Global State)
   
LocalStorage (Persistence Layer)
 Page Responsibilities
Page	Purpose
InvoiceList	Displays all invoices + filtering
InvoiceDetail	Full invoice view
InvoiceForm	Create + Edit invoices
 Components
Component	Role
InvoiceCard	Displays invoice preview
Modal	Delete confirmation popup
 Trade-offs
 Context API instead of Redux
Simpler setup
Lightweight state management
 LocalStorage instead of backend
Fast development
No server needed
Not scalable for real production
 Custom CSS instead of UI framework
Full design control
More manual styling effort
 Accessibility Notes
 Implemented
Semantic HTML structure
Button elements used properly
Keyboard navigation (basic support)
 Improvements Needed
Modal focus trap not fully implemented
Missing ARIA roles in some components
Some inputs lack <label> tags
 Theme System
Light & Dark mode supported
Stored in localStorage
Applied globally via body class
 Responsive Design

Supports:

 Mobile (320px+)
 Tablet (768px+)
 Desktop (1024px+)

Built using:

Flexbox
Responsive containers
Adaptive layouts
 Improvements Beyond Requirements

Advanced Features
Invoice item system (qty × price)
Auto total calculation
Modal confirmation system
Filtering system
Better Architecture
Feature-based structure
Clean separation of concerns
Reusable components
UX Enhancements
Empty states
Smooth navigation
Better feedback system

 Future Improvements
Backend API (Node.js + Express)
MongoDB database integration
Authentication system (JWT)
PDF invoice export
Email invoice sending
Analytics dashboard

 Author

Built for Frontend Wizards Stage 2 Challenge

Summary

This project demonstrates:

Strong React fundamentals
Real-world CRUD architecture
State management using Context API
Responsive UI design
Production-level frontend structure