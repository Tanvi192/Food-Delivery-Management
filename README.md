# Food Delivery Management System

A full-stack Food Delivery Management System developed using React, Node.js, Express.js and MySQL. The application is containerized using Docker and deployed on AWS EC2.

## Project Overview

This project allows users to browse food items, add products to the cart, manage quantities and place food orders.

The backend handles API requests and stores order information in a MySQL database.

## Technologies Used

- **Frontend:** React.js, Vite, CSS
- **Backend:** Node.js, Express.js
- **Database:** MySQL 8.0
- **Containerization:** Docker, Docker Hub
- **Cloud Platform:** AWS EC2
- **Web Server:** Nginx
- **Version Control:** Git and GitHub

## Project Features

- Display food items with images and prices.
- Add food items to cart.
- Increase and decrease item quantities.
- Remove items from cart.
- Checkout and place orders.
- Store customer order details in MySQL.
- REST API integration between frontend and backend.

## Project Architecture

```text
                 User
                   |
                   v
             React Frontend
              (Nginx)
                   |
                   v
           Node.js / Express
                Backend
                   |
                   v
              MySQL 8.0
               Database
```

## Project Structure

```text
Food-Delivery-Management/
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── package.json
│   └── Dockerfile
│
├── src/
│   ├── App.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── App.css
│   └── index.css
│
├── public/
│   └── images/
│
├── nginx/
│   └── default.conf
│
├── Dockerfile
├── package.json
├── README.md
└── .gitignore
```

## Docker Implementation

The application is containerized using Docker.

Docker containers used:

- Frontend container
- Backend container
- MySQL database container

Docker images are published on Docker Hub.

## AWS EC2 Deployment

The application is deployed on an AWS EC2 Ubuntu instance.

Deployment steps:

1. Launch an EC2 instance.
2. Install Docker on EC2.
3. Pull frontend and backend images from Docker Hub.
4. Configure the MySQL database container.
5. Create a Docker network.
6. Run frontend, backend and database containers.
7. Access the application through the EC2 public IP.

## Project Screenshots

Screenshots of the application, source code, Docker implementation and AWS deployment will be added here.

## Learning Outcomes

- Hands-on experience with React frontend development.
- Backend API development using Node.js and Express.
- MySQL database connectivity.
- Docker image creation and container management.
- Docker Hub image publishing.
- AWS EC2 deployment.
- Git and GitHub version control.

## Author

**Tanvi192**

GitHub: https://github.com/Tanvi192

