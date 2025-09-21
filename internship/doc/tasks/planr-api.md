# Planr API

A RESTful API backend for maintaining and managing field campaign records.

## Contents
- [Prerequisites](#prerequisites)
- [Requirements](#requirements)
- [Setup](#setup)
  - [GitHub](#github)
  - [Locally](#locally)

---
## Prerequisites
- [Node.js (& npm)](https://nodejs.org)
- [JavaScript](https://javascript.info/)
- [ExpressJS](https://expressjs.com/)
- [SQLite](https://sqlite.org/index.html) or [MongoDB](https://www.mongodb.com/)

## Requirements
The built backend should meet the following criteria:
- Run on NodeJS using the Express web framework.
- Provide RESTful (API) endpoints to support operations such as field campaign listing, creation, editing and deletion.
- Power either or both of `PlanrJS` and `PlanrReact`
- Backed by a SQL (SQLite) or NoSQL (MongoDB) database for persistent storage of field campaigns
- Database should have a single table or collection named `campaigns` within the associated SQLite or MongoDB database respectively.
- Requests to unknown endpoints should return `404` error
- Campaign record attributes/fields:

```md
    - name: name          type: string
    - name: type          type: string        options: Routine Immunization, Settlement Tracking Analysis
    - name: startDate     type: date        
    - name: endDate       type: date  
    - name: state         type: string
    - name: lga           type: string
    - name: ward          type: string
    - name: strategy      type: string        options: fixed, outreach, mobile
```

- Validate `id` for requests operating on a specific campaign record. Return `404` error if record does not exist.
- Validate campaign fields for request operations that create new or update existing campaign records. Return `400` error for invalid values such as:
  - Invalid date values
  - Missing field value
  - Duplicate campaign name
  - Campaign `startDate` >= `endDate`

**Target API Endpoints**:

```md
- GET   /api/campaigns              # Retrieve all campaigns
- POST  /api/campaigns              # Create a new campaign
- GET   /api/campaigns/{id}         # Retrieve details campaign identified by `id`
- POST  /api/campaigns/{id}         # Update an existing campaign identified by `id`
- DEL   /api/campaigns/{id}         # Delete an existing campaign identified by `id`
```

## Setup

It is expected that you already have a fork of the `exercise-planr` repository. On GitHub, sync your forked repository with the upstream repository by using the `Fetch upstream` feature on GitHub as shown in screenshot below.

![Fetch Upstream](../assets/imgs/gh-fetch-upstream.png)

Furthermore, it is expected that you have a local copy of your forked repository from having worked on the `PlanrJS` and/or `PlanrReact` task. Sync your local repository to your forked repository (which just got synced in the previous step) by executing the commands outlined below.

```sh
# change into the directory containing your local copy of `exercise-planr`
cd ~/projects/exercise-planr

# switch to main branch
git checkout main

# pull latest changes to the repository
git pull
```

> **`Skip to Step 4 under the Locally section`** if the steps outlined above apply because you already have a fork and worked on either or both of `PlanrJS` and `PlanrReact`.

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
   git checkout -b task/planr-api origin/task/planr-api

   # create an isolated branch from the `task/planr-api` branch to host your solution
   git checkout -b planr-api

   # NOTE: the previous steps can be achieve with a single `checkout` as thus
   git checkout -b planr-api origin/task/planr-api
   ```

1. Initialize and install dependencies

   ```sh
   npm install
   ```
