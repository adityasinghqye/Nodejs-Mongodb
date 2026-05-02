### Lab Experiment Question - 10

Title: Connect a NodeJS application to MongoDB and perform CRUD operations on a

sample collection.

Objective: To understand and implement the full-stack development process by building a simple web application that performs CRUD operations (Create, Read, Update, Delete) on a MongoDB database. This application is built using Node.js for the backend and React frontend.

Question: Write MongoDB script following that:

#### Backend (Node.js + MongoDB)

1.  Create a new Node.js project:
    

-   Initialize the project using npm init -y.
    
-   Install Mongoose, CORS, and CONNECT.
    

3.  Set up MongoDB connection:
    

-   Use Mongoose to connect to MongoDB.
    

5.  Create CRUD Operations:
    

-   POST to add items.
    
-   GET to fetch items.
    
-   PUT to update items.
    
-   DELETE to remove items.
    

7.  Enable CORS for frontend-backend communication.
    
8.  Run the backend server on port 3001.
    

#### Frontend (React + Vite)

1.  Create a React project using Vite.
    
2.  Connect to Backend:
    

-   Use fetch to make requests to the Node.js backend (GET, POST, DELETE).
    

4.  Display Data:
    

-   Show the list of items fetched from the backend.
    
-   Add buttons to create, update, and delete items.
    

6.  Run the React app on port 5173.