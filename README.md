# Task Manager Full Stack App

A simple full-stack Task Manager application built for a technical assignment.

## Tech Stack

Frontend
- HTML
- CSS
- JavaScript

Backend
- Node.js
- Express

Storage
- JSON file storage

## Features

Core
- View tasks
- Add new tasks
- Mark tasks as completed
- Delete tasks

Bonus
- Task filtering (All / Completed / Pending)
- Persistent storage using JSON file

## API Endpoints

GET /tasks  
Returns all tasks

POST /tasks  
Creates a new task

PATCH /tasks/:id  
Toggle completion

DELETE /tasks/:id  
Delete task

## Run Backend

cd backend  
npm install  
node server.js

Server runs on:

http://localhost:5000

## Run Frontend

Open `frontend/index.html` in your browser.