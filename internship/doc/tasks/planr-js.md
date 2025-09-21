# Planr JS

A simple lightweight solution for maintaining a list of field campaigns, implemented in plain HTML, CSS and JavaScript.

## Prerequisites
- [HTML](https://www.learn-html.org/) / [CSS](https://web.dev/learn/css/) / [JavaScript](https://javascript.info/)
- [Node.js (& npm)](https://nodejs.org)
- [Bootstrap 5](https://getbootstrap.com)
- [jQuery](https://jquery.com)

## Setup

### GitHub

1. Fork the repository to create a copy that resides in your GitHub account.

### Locally

1. Create the `projects` directory (if you haven't already)

   ```sh
   # change to the home directory
   cd ~

   # create the `projects` directory
   mkdir -p projects
   ```

1. Change to the project directory

   ```sh
   cd ~/projects
   ```

1. Clone `exercise-planr` from your account to create a local copy of the repo.

   ```sh
   # be sure to replace <your-github-username> with appropriate value
   git clone git@github.com:<your-github-username>/exercise-planr
   ```

1. Checkout and rename task branch which contains task details and code scaffold

   ```sh
   # checkout the task branch
   git checkout -b task/planr-js origin/task/planr-js

   # create an isolated branch from the `task/planr-js` branch to host your solution
   git checkout -b planr-js

   # NOTE: the previous steps can be achieve with a single `checkout` as thus
   git checkout -b planr-js origin/task/planr-js
   ```

1. Initialize and install dependencies

   ```sh
   npm install
   ```

1. Serve contents of `src/index.html` (automatically reloading changes)

   ```sh
   npm run serve
   ```

1. Open your browser and view served contents at <http://127.0.0.1:3000>
