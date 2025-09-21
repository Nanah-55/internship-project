# Planr React

A simple lightweight solution for maintaining a list of field campaigns, implemented with ReactJS.

## Prerequisites
- [React](https://reactjs.org/)
- [Node.js (& npm)](https://nodejs.org)
- [HTML](https://www.learn-html.org/) / [CSS](https://web.dev/learn/css/) / [JavaScript](https://javascript.info/)
- [Bootstrap 5](https://getbootstrap.com)

## Setup

It is expected that you already have a fork of the `exercise-planr` repository. On GitHub, sync your forked repository with the upstream repository by using the `Fetch upstream` feature on GitHub as shown in screenshot below.

![Fetch Upstream](../assets/imgs/gh-fetch-upstream.png)

Furthermore, it is expected that you have a local copy of your forked repository from having worked on the `PlanrJS` task. Sync your local repository to your forked repository (which just got synced in the previous step) by executing the commands outlined below.

```sh
# change into the directory containing your local copy of `exercise-planr`
cd ~/projects/exercise-planr

# switch to main branch
git checkout main

# pull latest changes to the repository
git pull
```

> **`Skip to Step 4 under the Locally section`** if the steps outlined above apply because you already have a fork and worked on `PlanrJS`.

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
   git checkout -b task/planr-react origin/task/planr-react

   # create an isolated branch from the `task/planr-react` branch to host your solution
   git checkout -b planr-react

   # NOTE: the previous steps can be achieve with a single `checkout` as thus
   git checkout -b planr-react origin/task/planr-react
   ```

1. Initialize and install dependencies

   ```sh
   npm install
   ```
