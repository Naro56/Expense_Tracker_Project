Expense Tracker (MERN)

A simple and user-friendly Expense Tracker application built using the MERN stack.
This app helps users record expenses, categorize spending, and view their expense history in a clean interface.


Features

Frontend
Built with React
Clean and responsive UI
Add, edit, delete expenses
View expenses in a list format
Category-based tracking
Uses React Router for navigation
Uses FontAwesome icons

Backend

Built with Node.js + Express
MongoDB database for storing expenses

REST API endpoints:

POST /expenses → Add expense
GET /expenses → Get all expenses
PUT /expenses/:id → Update expense
DELETE /expenses/:id → Delete expense

Proper error handling

🛠️ Tech Stack
Frontend:

React

React Router

FontAwesome

Backend:

Node.js

Express

MongoDB / Mongoose

📦 Folder Structure
EXPENSE_TRACKER/
│── frontend/       # React app
│── backend/        # Node + Express API
│── README.md

⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/Naro56/Expense_Tracker_Project.git
cd Expense_Tracker_Project

2️⃣ Setup Backend
cd backend
npm install
npm start


Backend will run on http://localhost:5000

3️⃣ Setup Frontend
cd ../frontend
npm install
npm start


Frontend will run on http://localhost:3000

🔗 API Endpoints
Method	Endpoint	Description
POST	/expenses	Add new expense
GET	/expenses	Get all expenses
PUT	/expenses/:id	Update expense
DELETE	/expenses/:id	Delete expense