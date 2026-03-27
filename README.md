# 🚀 User Directory Dashboard

A responsive **User Directory Dashboard** built using React that fetches and displays user data from an external API with search, sorting, and detailed user views.

---

## 📌 Live API

Data is fetched from:
https://jsonplaceholder.typicode.com/users

---

## ✨ Features

* 📊 Display users in a clean table layout
* 🔍 Search users by **name or email**
* ↕️ Sort users by **Name** and **Company**
* 👤 View detailed user information
* ⚡ Fast and responsive UI
* ❌ Error handling for API failures
* ⏳ Loading state for better UX

---

## 🛠️ Tech Stack

* **React.js**
* **React Router DOM**
* **CSS (Custom Styling)**
* **JavaScript (ES6+)**

---

## 📁 Project Structure

```
user-dashboard/
├── src/
│   ├── components/
│   │   ├── UserTable.js
│   │   ├── UserDetail.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
```

---

## ⚙️ Installation & Setup

1. Clone the repository

```
git clone https://github.com/your-username/user-dashboard.git
```

2. Navigate into the project

```
cd user-dashboard
```

3. Install dependencies

```
npm install
```

4. Start the development server

```
npm start
```

---

## 🧠 Implementation Details

### 🔹 Component Structure

* `App.js` → Handles routing and API calls
* `UserTable.js` → Displays user list with search & sorting
* `UserDetail.js` → Displays detailed user information

### 🔹 State Management

* Used **React Hooks (`useState`, `useEffect`)**
* Managed:

  * Users data
  * Loading state
  * Error state
  * Search and sorting logic

### 🔹 API Handling

* Used **async/await** for fetching data
* Implemented **try-catch** for error handling
* Displayed fallback UI for errors
