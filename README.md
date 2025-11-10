# Programming Practice Tracker - Frontend

A static frontend for tracking programming practice sessions with code snippets.

## Features
- Add programming practice sessions
- Store code snippets with problem names (using localStorage)
- View practice history
- Support for multiple programming languages
- Fully client-side - no backend required

## Tech Stack
- **Frontend**: HTML, CSS, JavaScript
- **Storage**: Browser localStorage
- **Hosting**: GitHub Pages compatible

## Running Locally

Simply open `index.html` in your web browser or serve with any static file server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

## GitHub Pages Deployment

1. Push this frontend folder to a GitHub repository
2. Go to repository Settings > Pages
3. Select source branch (usually `main`)
4. Your site will be available at `https://username.github.io/repository-name`

## Usage

- **Home Page**: View all practice sessions
- **Add Practice**: Create new practice entries with code snippets
- **View Details**: See full code and details for each practice session

All data is stored locally in your browser using localStorage.