# Pet Shop App

## Description
This project enables a pet shop to keep track of pets and the pets customers "like" through the Bookmarks table. Pets are broken down into two categories: General Pets that has information such as species and price as well as Specific Pets that has information such as name and description. 

## Features
This project allows "admin" users/customers to create, read, update, and soft delete General Pet, Specific Pet, Customer, and Bookmark records in the frontend through a graphical user interface. 

It allows regular users/customers with the "user" role to read all records except for Customer records, as well as update and soft delete their user-specific Bookmarks.

Additionally, one can register regular users/customers in the frontend and register "admins" through the backend with software such as Postman. To register an "admin" customer through the backend, use Postman by going to this route: http://localhost:3000/api/auth/adminRegister, and entering something similar to the below inputs in Body.
```
{
    "firstName": "Mahala",
    "lastName": "Covey",
    "email": "mahala.covey@outlook.com",
    "password": "password",
    "role": "admin"
}
```  

## Technologies Used
Technologies used include the following:
- **Visual Studio Code**: Used for building out the frontend and backend of the project
- **Postman**: Used for checking endpoints and creating "admin" users
- **Firefox**: Used for interacting with the frontend and checking console.log statements

## Setup Instructions
1. Clone my backend repository from here: https://github.com/WSU-bjoshi/final-project-backend-sp26-MahalaCovey 
2. Clone my frontend repository from here: https://github.com/WSU-bjoshi/final-project-backend-sp26-MahalaCovey
3. Open the backend code in Visual Studio and run the "npm install" command in the Terminal to install backend dependencies.
4. Open the frontend code in Visual Studio and run the "npm install" command in the Terminal to install frontend dependencies.
5. Open the finalDatabase.sql file in DBeaver or your SQL software of choice from either the backend or frontend repository and run it to populate the database with records.

## How to Run the Frontend and Backend
1. Enter the "npm run dev" command in the backend Terminal.
2. Enter the "npm run dev" command in the frontend Terminal.
3. Go to the localhost that appears in the frontend Terminal to interact with the application.

## Screenshots of the Finished Application
**General Pets page as Admin**
![App General Pets page as Admin](images/appGeneralPetsPage.png)
**Specific Pets page as Admin**
![App Specific Pets page as Admin](images/appSpecificPetsPage.png)
**Customers page as Admin**
![App Customers page as Admin](images/appCustomersPage.png)
**Bookmarks page as User**
![App Bookmarks page as User](images/appBookmarksPage.png)

## Wireframe Images
**Home Page Wireframe**
![Home page wireframe](/images/wireframeHome.png)
**General Pets Page Wireframe****
![General pets page wireframe](/images/wireframeGeneralPets.png)
**Specific Pets Page Wireframe**
![Specific pets page wireframe](/images/wireframeSpecificPets.png)
**Customers Page Wireframe**
![Customers page wireframe](/images/wireframeCustomers.png)
**Bookmarks Page Wireframe**
![Bookmarks page wireframe](/images/wireframeBookmarks.png)
**About Page Wireframe**
![About page wireframe](/images/wireframeAbout.png)
**Login Page Wireframe**
![Login page wireframe](/images/wireframeLogin.png)