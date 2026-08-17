# Node Docker Sample

A simple Node.js application integrated with GitHub, Jenkins, and SonarQube.

## Technologies Used

- Node.js
- Express.js
- Git & GitHub
- Jenkins
- SonarQube
- Docker

## Project Structure

- `app.js` - Node.js application
- `package.json` - Project dependencies
- `Jenkinsfile` - Jenkins CI pipeline
- `sonar-project.properties` - SonarQube configuration
- `.gitignore` - Files excluded from Git

## CI Pipeline

GitHub → Jenkins → npm install → SonarQube Analysis → Quality Gate

## SonarQube Result

The project passes the SonarQube Quality Gate with no new vulnerabilities or security hotspots.
