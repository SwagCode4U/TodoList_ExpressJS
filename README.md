# Todo List Application with Express.js

## Overview

The **Todo List Application** is a web-based task management tool built using **Node.js** and **Express.js**. This application allows users to create, view, complete, and delete tasks, providing a simple and effective way to manage daily activities.

In addition to leveraging Express.js for server-side functionality, this project also demonstrates how similar functionality can be achieved using **vanilla JavaScript** for client-side operations. This provides a comprehensive understanding of how web applications can be structured using different technologies.

## Project Structure
TodoList_ExpressJS/
├── public/ # Static files (HTML, CSS, JS)
│ ├── index.html # Main HTML file
│ └── style.css # Styles for the application
├── routes/ # Express route handlers
│ └── tasks.js # Task-related routes
├── app.js # Main application file
├── package.json # Project metadata and dependencies
└── README.md # Project documentation
└── vanilla.html  # A Script you can compare
<!-- 
This file serves as an additional resource for students to directly copy and test the functions implemented 
in the Express app. It allows for understanding and comparison between the Express app and a simpler 
vanilla JavaScript implementation, showcasing how both approaches can achieve similar functionality. 
-->

## Features

- **Add Tasks**: Users can input new tasks and have them displayed in the task list.
- **View Tasks**: All tasks are displayed with their respective timestamps, allowing users to track when they were added.
- **Mark as Complete**: Users can mark tasks as completed, visually distinguishing them from pending tasks.
- **Delete Tasks**: Users can remove tasks from their list, keeping their task list relevant.
- **Responsive Design**: The application is designed to be mobile-friendly with a clean and intuitive interface.

## Technologies Used

- **Node.js**: JavaScript runtime for building scalable network applications.
- **Express.js**: Web framework for Node.js that simplifies server-side routing and handling.
- **Vanilla JavaScript**: For client-side interactivity, showing how tasks can be managed without frameworks.

## How It Works

### Server-Side (Express.js)

- The server is built using Express.js, which handles HTTP requests and serves static files.
- Tasks are stored in memory (as an array), allowing for quick retrieval and manipulation.
- The Express routes manage adding, completing, and deleting tasks, responding to client requests appropriately.

### Client-Side (Vanilla JavaScript)

- The client-side code is responsible for interacting with the server and updating the user interface dynamically.
- Using vanilla JavaScript, tasks can be added, marked as complete, or deleted without needing a page refresh.
- The application demonstrates the use of AJAX (via the Fetch API) to communicate with the server and update the UI seamlessly.

## Getting Started

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/yourusername/TodoList_ExpressJS.git
   cd TodoList_ExpressJS

** Three Commands You need to remember while creating :
** Check that your package.json must look similar to this:

  GNU nano 7.2                      package.json                               

{
  "name": "TodoList_ExpressJS",
  "version": "1.0.0",
  "main": "app.js",
  "scripts": {
    "start": "node app.js"
  },
  "dependencies": {
    "express": "^4.21.2"
  }
}

* Run these following commands:
   npm init -y
   npm install express
  
** And then :
   npm start
