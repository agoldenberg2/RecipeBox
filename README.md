# RecipeBox

RecipeBox is a React application that helps users find new recipes,
save their favorites, and plan meals throughout the week.

I created this project to make finding recipes and organizing meals
easier without having to search through multiple websites.

## Technologies Used

- React
- JavaScript
- Vite
- React Router
- React Context API
- TheMealDB API
- CSS
- Vitest
- React Testing Library
- LocalStorage

## Features
- Search for recipes by name
- View recipes and pictures
- Save and remove from favorites
- Register, log in, and out
- Save favorites and meals between sessions
- Keep saved recipes for diffrent users
- Access protected pages
- Designed for mobile and desktop


## Installation

- Clone GitHub
- Open is VS Code
- Install dependencies using npm install
- Create a .env file
- Add enviornemnt variable
- Start Application using rpm run dev


## Routes

- Home: Introduction to RecipeBox
- Search Recipes: Search for meals using TheMealDB API
- Favorites: View saved recipes
- Login: Log in to account
- Register: Create a new account
- Meal Planner: Organize meals for the week
- 404 Page: Displays when a page doesn't exist

## Authentication
RecipeBox uses React Contect to manage authentication. Users can create log i and log out. 
I used authentication systems we learned in Week 10. A mock token is cretaed when a user logs in and then it is stored in sessionStorage. This expires after a hour. Passwords are hashed and stored locally. The Favorites and Meal Planner pages are protected and require users to log in before accessing them.

## API

RecipeBox uses TheMealDB API to search for recipes
and display meal information.

# URL

API Website: https://www.themealdb.com/api.php

1. Clone this GitHub repository.
2. Open the project folder in VS Code.
3. Install dependencies:

   npm install

4. Start the application:

   npm run dev

5. Open the local address displayed in the terminal.

## Testing

RecipeBox uses Vitest and React Testing Library.

Tests:
- Home page
- Navigation
- Recipe Search
- Favs
- Meal Planning
- Authentication
- Protected routes
- API responses
- API errors

## Testing results
- Test files passed: 9
- Total tests passed: 34
- Statement coverage: 72.77%
- Branch coverage: 65.82%
- Function coverage: 78.68%
- Line coverage: 72.43%


## Deployment

RecipeBox will be deployed using Vercel.

Website https://recipebox-ten.vercel.app/

## Known Limitations

- Favorites and meal plans reset when the page refreshes.
- User authentication has not been added yet.
- Recipe details and cooking instructions are not displayed yet.

## Screenshots

![Search Page](image-1.png)
![Favorite Page](image-2.png)
![Meal Plan Page](image-3.png)
![Login Page](image-4.png)