# String Analyzer API

A RESTful API that analyzes strings and stores their computed properties.

---

## Set up instructions
- step 1: make directory for the project and navigate into it by using the following commands in a terminal
mkdir (project name)
cd (project name)
- npm init -y to create a package.json file
- installation of the following dependencies for the specified project: express, lowdb, nanoite and others dev dependencies
- creation of the folder structures including the server.js file which contains the api servers for the project
- creation of README file to document the necessary process for the project.

## Features
- Compute:
  - `length`
  - `is_palindrome`
  - `unique_characters`
  - `word_count`
  - `sha256_hash`
  - `character_frequency_map`
- Filter and search with query parameters
- Natural language query parsing
- CRUD operations for string entries

---

## Endpoints

### POST /strings
Analyze and store a string.
**Body:**
```json
{ "value": "Hello world" }


## Set up 
```bash
npm install
npm run dev


