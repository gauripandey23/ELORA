# ELORA – Skincare & Beauty Store

**Your Skin, Your Ritual.**

ELORA is a modern skincare and beauty e-commerce web application built to provide a smooth and intuitive online shopping experience. Users can explore skincare products, manage their wishlist and cart, create accounts, and place orders through a clean, responsive interface.

🌐 **Live Website:** https://elora-topaz-chi.vercel.app/

🔗 **Backend API:** https://elora-backend-it5o.onrender.com/

💻 **GitHub Repository:** https://github.com/gauripandey23/ELORA

---

## ✨ Features

- **Home Page:** A welcoming landing page introducing the ELORA brand.
- **Product Browsing:** Explore skincare products fetched dynamically from the backend API.
- **Product Details:** View individual product information, ingredients and benefits.
- **Search & Filtering:** Find products and filter them by category.
- **User Authentication:** Sign up and log in with password hashing and JWT-based authentication.
- **User Profile:** Access profile information.
- **Shopping Cart:** Add, remove and update product quantities with automatic total calculations.
- **Wishlist:** Save and manage favourite products.
- **Checkout:** Enter and validate delivery information.
- **Payment:** Choose between UPI QR (demo) and Cash on Delivery.
- **Order Confirmation:** View order details after checkout.
- **Order Tracking:** View the order status through a demo tracking timeline.


**Note:** UPI payment is implemented as a demo flow and does not process real transactions. Order tracking displays a simulated order-status timeline.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend UI |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive design |
| React Router | Client-side navigation |
| Context API | Global state management |
| Node.js | Backend runtime |
| Express.js | REST API |
| JSON | Product data source |
| bcryptjs | Password hashing |
| JSON Web Token | Authentication |
| localStorage | Client-side data persistence |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## 📁 Project Structure

```text
ELORA/
│
├── public/
│   └── images/
│
├── server/
│   ├── src/
│   │   ├── data/
│   │   │   └── products.json
│   │   ├── routes/
│   │   │   └── auth.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── types/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run ELORA locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/gauripandey23/ELORA.git
cd ELORA
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure frontend environment variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:5001
```

### 4. Start the frontend

```bash
npm run dev
```

### 5. Set up the backend

Open another terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
JWT_SECRET=your_secret_key
PORT=5001
```

### 6. Start the backend

```bash
npm run dev
```

The frontend and backend will now run locally in separate development servers.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check backend status |
| GET | `/api/products` | Fetch all products |
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

## 🏗️ Application Architecture

ELORA follows a frontend-backend architecture:

1. The React frontend handles the user interface and interactions.
2. The frontend communicates with the Express backend through HTTP requests.
3. Express provides REST API endpoints for product retrieval and authentication.
4. Product information is served from a JSON data source.
5. Context API manages shared application state, including authentication, cart and wishlist.
6. localStorage is used to persist selected client-side data across page reloads.

7. - Product data is maintained in a JSON file and served through the Express API.
   - Cart, wishlist, authentication data and orders use browser localStorage for client-side persistence.
   - No external database is used in the current implementation.

### System Architecture

![ELORA Application Flowchart](https://github.com/user-attachments/assets/b0d3dac5-8065-4e94-ac18-9077dc2515e1)


## 🚀 Deployment

- **Frontend:** Deployed on Vercel.
- **Backend:** Deployed on Render.
- **Product Data:** Served through the Express API from a JSON file.

## 📌 Future Improvements

- Database integration for persistent product and user management.
- Admin dashboard for managing products.
- Integration with a real payment gateway.
- Real-time order tracking.

---

**Developed as a full-stack e-commerce project using React, TypeScript and Express.**


<img width="350" height="350" alt="Screenshot 2026-12-08 at 6 57 01 PM" src="https://github.com/user-attachments/assets/2612bba9-9cf8-4eea-961e-23bc4f9d482f" />
<img width="350" height="350" alt="Screenshot 2026-12-08 at 6 59 27 PM" src="https://github.com/user-attachments/assets/32f490f3-6c1e-41ca-8ef7-489916507a75" />
<img width="350" height="350" alt="Screenshot 2026-12-08 at 6 58 59 PM" src="https://github.com/user-attachments/assets/b8ec25e5-5719-4450-a593-746379fee4ab" />
<img width="350" height="350" alt="Screenshot 2026-12-08 at 6 58 41 PM" src="https://github.com/user-attachments/assets/fea267cb-e1c8-4aa2-9ac8-d66490843f81" />
<img width="350" height="350" alt="Screenshot 2026-12-08 at 6 58 12 PM" src="https://github.com/user-attachments/assets/a350b766-c8df-4d2e-b281-78d647c48eb1" />
<img width="350" height="350" alt="Screenshot 2026-12-08 at 6 57 47 PM" src="https://github.com/user-attachments/assets/c75325cc-4885-4267-9cd7-840236420841" />








