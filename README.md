# ReelVault - Movie Streaming Website (University Project)
Design by Alishba Umar

## Technologies
| Part | Technology | Files |
|---|---|---|
| Pages (structure) | HTML5 | one file per page: `index.html`, `movies.html`, `movie.html`, `mylist.html`, `login.html`, `signup.html`, `profile.html`, `admin.html`, `about.html` |
| Design | CSS3 | `css/style.css` |
| Frontend logic | JavaScript (ES6) | `js/*.js` (one file per page + shared files) |
| Backend only | PHP 8 | `api/*.php` (JSON API, sessions, security) |
| Database only | MySQL | `database.sql` (users, movies, watchlist) |

## Folder structure
```
reelvault/
├── index.html  movies.html  movie.html  mylist.html
├── login.html  signup.html  profile.html  admin.html  about.html
├── css/style.css
├── js/
│   ├── common.js     helpers, toast, session + navbar, footer year (every page)
│   ├── fx.js         starfield, scroll animation, 3D card tilt, row arrows
│   ├── cards.js      builds movie cards / rows, loads data from the API
│   ├── hero.js       hero banner + slider
│   ├── watchlist.js  the + button (My List)
│   ├── posters.js    real posters from Wikipedia
│   ├── forms.js      form validation + "Are you sure?" box
│   └── home.js  movies.js  movie.js  mylist.js  login.js  signup.js  profile.js  admin.js   (one per page)
├── api/              BACKEND (PHP + MySQL)
│   ├── config.php    database connection, sessions, helper functions
│   ├── session.php   who is logged in
│   ├── movies.php    movie data      list.php  My List add/remove
│   ├── login.php  register.php  logout.php  profile.php
│   ├── admin.php     movies CRUD + users (admin only)
│   └── trailer.php   finds trailer id    setup_posters.php  optional poster fetch
├── assets/posters, assets/backdrops, videos/
└── database.sql
```

## How it works (for viva)
Browser (HTML + CSS + JavaScript) -> `fetch()` -> PHP file in `api/` -> MySQL -> JSON -> JavaScript draws the page.
PHP never prints a web page. It only returns JSON.

## Security
Prepared statements (SQL injection), `password_hash` / `password_verify`, CSRF token, output escaping in JS (`esc()`), admin-only API, password never sent to the browser.

## Run
1. Start MySQL in XAMPP, import `database.sql`.
2. In this folder run `php -S localhost:8000`.
3. Open http://localhost:8000. Admin: `admin` / `Admin@123`.

## Media note
Full-length movies are only provided for public-domain titles (Internet Archive / Wikimedia Commons). Other titles play trailers.
