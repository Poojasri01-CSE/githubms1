# Warranty and Bill Management Project

A responsive full-stack web application for organizing purchase records, attached bills, warranty periods and upcoming expiry dates.

## Features
- Dashboard for product and warranty summaries
- Add, edit, view, search, filter and delete purchase records
- Automatic warranty end-date calculation
- Active, expiring-soon, expired and no-warranty states
- Attach and preview PDF, JPG and PNG bills (up to 2 MB)
- Download bills and export product details as JSON
- Responsive desktop, tablet and mobile interface
- Express REST API with server-side validation and rate limiting
- Server-side JSON-file persistence

## Technology stack
- Frontend: HTML5, CSS3, Vanilla JavaScript
- Backend: Node.js and Express.js
- Persistence: JSON file on the server
- Security basics: Helmet headers, API rate limiting, input validation and request-size limit

## Requirements
Node.js 18 or newer and npm.

## Run locally
1. Clone or download this repository.
2. Open the project folder in VS Code or a terminal.
3. Install dependencies: `npm install`
4. Start the server: `npm start`
5. Open http://localhost:5000

Do not open `public/index.html` directly as a file; use the server URL.

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Server health |
| GET | `/api/products` | Retrieve products |
| PUT | `/api/products` | Validate and save products |

Data is stored in `data/products.json`, which is created automatically and excluded from Git.

## Project structure
```
public/
  index.html
  style.css
  script.js
server.js
package.json
.env.example
.gitignore
README.md
PROJECT_REVIEW.md
```

## Important limitations
This is a student project/demo, not a production-ready multi-user service. It does not include login, user isolation, encrypted cloud storage, a cloud database, backups or scheduled email/SMS/push notifications. Do not use real sensitive bills on a public deployment.

## Author
Poojasri M.S. — First Year, Computer Science and Engineering
