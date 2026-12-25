# RepoScout
Explore any GitHub user's public projects. Built with React, the GitHub REST API and JSON.

## Run it
- Built with Vite.
- From source: install Node.js 18+, then `npm install` and `npm run dev`.

## API endpoints used (all GET, base https://api.github.com)
| Endpoint | Shows |
|---|---|
| /users/{username} | Profile |
| /users/{username}/repos | Repository list |
| /repos/{owner}/{repo} | Repository details |
| /repos/{owner}/{repo}/languages | Languages |
| /repos/{owner}/{repo}/commits | Latest commits |

## How it works
`api.js` calls the endpoint with `fetch` and turns the JSON response into JavaScript objects. `hooks/useApi.js` tracks loading and errors. The components display the data. The API page shows the raw JSON of each request.

## Limits
Without a token GitHub allows 60 requests an hour per IP address. Opening a repository uses several. Only the 100 most recently updated repositories are listed.
