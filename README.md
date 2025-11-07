# Conference_Mngmt
Confexia is an intuitive, modern web platform designed to simplify the planning, creation, and management of academic and professional events such as workshops, seminars, hackathons, and paper presentations.
## 🚀 Features

- 🔐 **User Authentication & Authorization** – Secure login and registration using JWT and bcrypt.  
- 🧠 **Role-Based Access** – Separate dashboards for users and admins.  
- 🗓️ **Event Management** – Create, view, and manage events with details like title, type, date, and description.  
- 🧑‍🏫 **Speaker Management** – Add speaker details, including name and photo.  
- 👥 **Attendee Tracking** – Monitor attendee count for each event.  
- 📊 **Dashboard Analytics** – Animated charts and statistics for event insights.  
- 💬 **Testimonials Section** – Display user feedback with interactive hover animations.  
- 🌈 **Modern UI/UX** – Built with React, Tailwind CSS, and Framer Motion for smooth animations.  
- 🌐 **Responsive Design** – Works across all devices (mobile, tablet, and desktop).  

---

## 🏗️ Project Architecture

Confexia/
│
├── conf-mngmt-backend/ # Backend (Node.js + Express + MongoDB)
│ ├── server.js
│ ├── .env
│ ├── /models
│ │ └── User.js
│ │ └── Event.js
│ ├── /controllers
│ │ └── authController.js
│ │ └── eventController.js
│ └── /routes
│ └── auth.js
│ └── events.js
│
└── conf-mngmt-frontend/ # Frontend (React + Vite)
├── /src
│ ├── /components
│ ├── /pages
│ ├── App.jsx
│ └── main.jsx
├── tailwind.config.js
└── vite.config.js

markdown
Copy code

---

## 🧩 Tech Stack

### Frontend:
- ⚛️ **React.js**
- 🎨 **Tailwind CSS**
- 🌀 **Framer Motion**
- 🌐 **React Router DOM**
- ⚙️ **Vite**

### Backend:
- 🟢 **Node.js**
- ⚡ **Express.js**
- 🍃 **MongoDB (Mongoose)**
- 🔒 **JWT & bcrypt.js** for authentication

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository:
```bash
git clone https://github.com/yourusername/confexia.git
cd confexia
2️⃣ Backend Setup:
bash
Copy code
cd conf-mngmt-backend
npm install
Create a .env file with:

env
Copy code
PORT=5000
MONGO_URI=mongodb://localhost:27017/confexia
JWT_SECRET=your_jwt_secret
Run the backend:

bash
Copy code
npm run dev
3️⃣ Frontend Setup:
bash
Copy code
cd ../conf-mngmt-frontend
npm install
npm run dev
Vite will start the app on:
👉 http://localhost:5173

🔁 Proxy Configuration (Frontend to Backend)
In vite.config.js:

js
Copy code
server: {
  proxy: {
    '/api': 'http://localhost:5000',
  },
},
