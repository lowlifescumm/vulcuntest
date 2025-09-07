# VulcunCash

VulcunCash is an incentive offer wall site, similar to SwagBucks, that offers users gift cards and other monetary compensations for completing app installs and surveys.

## Tech Used

*   **Database:** MongoDB
*   **Server:** Express
*   **Templating Engine:** Handlebars
*   **JavaScript:** JQuery
*   **Backend:** NodeJS

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   Node.js
*   npm
*   MongoDB

### Installation

1.  Clone the repo
    ```sh
    git clone https://github.com/path/to/VulcunCash.git
    ```
2.  Install NPM packages
    ```sh
    npm install
    ```
3.  Create a `.env` file in the root directory and add the following environment variables:
    ```
    authToken=YOUR_SECRET_KEY
    DB_URL=YOUR_MONGODB_CONNECTION_STRING
    ```

## Usage

To run the application in a development environment, use the following command:

```sh
npm start
```

This will start the server using `nodemon`, which will automatically restart the server when file changes are detected. The application will be available at `http://localhost:3001`.

## Project Structure

*   **`index.js`**: The main entry point of the application. It initializes the Express server, connects to the database, and sets up the routes.
*   **`auth.js`**, **`adminAuth.js`**, **`lpauth.js`**: These files contain middleware for handling user authentication and authorization.
*   **`models/`**: This directory contains the Mongoose schemas for the database models.
    *   `users.js`: The schema for the users collection.
*   **`public/`**: This directory contains all the static assets, such as CSS, JavaScript, and images.
    *   `css/`: Contains the stylesheets for the application, including the Bulma CSS framework.
    *   `images/`: Contains the images used in the application.
    *   `js/`: Contains the client-side JavaScript files.
*   **`routes/`**: This directory contains the route definitions for the application.
    *   `admin.js`: Defines the routes for the admin panel.
    *   `api.js`: Defines the API routes.
*   **`views/`**: This directory contains the Handlebars templates for the application.
    *   `layouts/`: Contains the main layout templates.
    *   `partials/`: Contains the partial templates that are reused across multiple pages.

## Dependencies

*   [axios](https://www.npmjs.com/package/axios): Promise based HTTP client for the browser and node.js
*   [bcryptjs](https://www.npmjs.com/package/bcryptjs): Library for hashing passwords
*   [body-parser](https://www.npmjs.com/package/body-parser): Node.js body parsing middleware
*   [bulma](https://www.npmjs.com/package/bulma): Modern CSS framework based on Flexbox
*   [cookie-parser](https://www.npmjs.com/package/cookie-parser): Parse Cookie header and populate `req.cookies`
*   [dotenv](https://www.npmjs.com/package/dotenv): Loads environment variables from a `.env` file
*   [express](https://www.npmjs.com/package/express): Fast, unopinionated, minimalist web framework for Node.js
*   [express-handlebars](https://www.npmjs.com/package/express-handlebars): Handlebars view engine for Express
*   [express-validator](https://www.npmjs.com/package/express-validator): A set of express.js middlewares that wraps validator.js validator and sanitizer functions.
*   [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken): An implementation of JSON Web Tokens
*   [mongoose](https://www.npmjs.com/package/mongoose): MongoDB object modeling tool designed to work in an asynchronous environment
*   [nodemon](https://www.npmjs.com/package/nodemon): A tool that helps develop node.js based applications by automatically restarting the node application when file changes in the directory are detected.
