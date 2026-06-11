# InternSpark Task 2 - Frontend SPA with React

This project is a React Single Page Application (SPA) developed as part of the InternSpark internship tasks. The application consumes the REST API built in Task 1 and provides a user interface to perform CRUD operations on products.

## Features

* View all products
* Add a new product
* Edit existing products
* Delete products
* React Router navigation
* Loading and error handling
* Axios integration with backend API
* Responsive and clean user interface

## Technologies Used

* React
* Vite
* React Router DOM
* Axios
* CSS

## Project Structure

```text
src
├── components
│   └── Navbar.jsx
├── pages
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── AddProduct.jsx
│   └── EditProduct.jsx
├── services
│   └── api.js
├── App.jsx
├── main.jsx
└── index.css
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/saisri202/internspark-task2-react.git
```

2. Navigate to the project folder:

```bash
cd internspark-task2-react
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the application in your browser:

```text
http://localhost:5173
```

## Backend Configuration

Update the API base URL in `src/services/api.js`:

```javascript
baseURL: "http://localhost:5000/api"
```

Ensure that the Task 1 backend server is running.

## Author

Gunapalli Chandra Sai Sri
