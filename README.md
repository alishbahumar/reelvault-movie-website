<div align="center">

# 🎬 REELVAULT

### Netflix-style Movie Streaming Website

![Course](https://img.shields.io/badge/Course-Web%20Programming-e50914?style=for-the-badge)
![Type](https://img.shields.io/badge/Project-University%20Project-black?style=for-the-badge)
![Design](https://img.shields.io/badge/Design%20by-Alishba%20Umar-e50914?style=for-the-badge)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=flat-square&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)

**Red & black cinematic design · 76 movies · Hollywood, Bollywood, Lollywood & Classics**

</div>

---

## 📌 1. About the Project

**ReelVault** is a movie website inspired by Netflix. Visitors can browse movies, search and filter them, watch trailers, play free public-domain full movies, create an account, and save movies to a personal **My List**. An admin can add, edit and delete movies and manage users.

The project is built for the **Web Programming** course by **Alishba Umar** (BS Software Engineering, Riphah International University, Islamabad).

> 🧠 **Main rule of this project:** the whole website (pages, design and behaviour) is made with **HTML, CSS and JavaScript**. **PHP and MySQL are used only as the backend** (saving and reading data).

---

## ✨ 2. Features (what the website can do)

| 🎯 Feature | 📖 Explanation |
|---|---|
| 🎞️ **Hero banner** | Big banner on the home page with 5 featured movies. It changes automatically every 14 seconds and has arrows and dots. |
| 🔟 **Top 10 row** | Shows the 10 highest rated movies with big numbers behind the posters, like Netflix. |
| 🧱 **Movie rows** | Rows for My List, Full Movies, Hollywood, Bollywood, Lollywood and every genre. Each row scrolls with arrows. |
| 🔍 **Instant search & filters** | Search by name, filter by industry, genre, rating, year, "Full movies only", and sort. Results change instantly without reloading. |
| ▶️ **Cinema player** | Plays full movies and trailers inside the website in a full-screen popup, with server buttons and a loading spinner. |
| ➕ **My List** | The **+** button on every poster saves a movie to the user's list. A live counter in the menu shows how many are saved. |
| 👤 **Signup / Login / Logout** | Account system. Passwords are stored in encrypted (hashed) form. |
| 🧑‍💼 **Profile page** | Avatar, member since date, statistics (saved movies, average rating, favourite genre and industry) and account settings. |
| 🛠️ **Admin panel** | Admin can add, edit, delete movies and change or delete users. |
| 🖼️ **Real posters** | Real movie posters are loaded from Wikipedia and saved in the browser, so the next visit is instant. |
| ✨ **Animations** | Intro screen, floating stars, glowing cursor, 3D tilt on cards, scroll reveal, pulsing buttons. |
| 📱 **Responsive** | Works on desktop, tablet and phone. |

---

## 🧰 3. Technologies Used

| 🔧 Technology | 🏷️ Role in this project | 📁 Where |
|---|---|---|
| ![HTML5](https://img.shields.io/badge/-HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) | The **structure** of every page (menu, forms, buttons, sections, footer). | `*.html` files |
| ![CSS3](https://img.shields.io/badge/-CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) | The **design**: red/black theme, layout, glass effect, animations, responsive screens. | `css/style.css` |
| ![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) | The **behaviour**: draws movie cards, filters, hero slider, video player, forms, talking to the backend using `fetch()`. | `js/*.js` |
| ![PHP](https://img.shields.io/badge/-PHP-777BB4?style=flat-square&logo=php&logoColor=white) | **Backend only**: login, signup, sessions, security, and sending data as JSON. PHP never makes a web page. | `api/*.php` |
| ![MySQL](https://img.shields.io/badge/-MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white) | **Database only**: stores users, movies and each user's My List. | `database.sql` |

---

## 🔄 4. How the Website Works

```mermaid
flowchart LR
    A["🌐 Browser<br/>HTML + CSS + JavaScript"] -->|"fetch()"| B["⚙️ PHP files<br/>api/ folder"]
    B -->|"SQL query"| C[("🗄️ MySQL<br/>reelvault database")]
    C -->|"data"| B
    B -->|"JSON"| A
    style A fill:#e50914,stroke:#fff,color:#fff
    style B fill:#777BB4,stroke:#fff,color:#fff
    style C fill:#4479A1,stroke:#fff,color:#fff
```

**Simple example (Everyday analogy 🍽️):** the website is like a restaurant.
- **HTML / CSS / JavaScript** = the dining hall and the waiter (what the customer sees and talks to).
- **PHP** = the kitchen manager (takes the order, checks it, passes it on).
- **MySQL** = the store room (keeps all the ingredients, i.e. data).

When you open the home page: JavaScript asks `api/movies.php` for movies → PHP asks MySQL → MySQL gives the movies → PHP sends them back as JSON → JavaScript draws the hero, Top 10 and rows on the screen.

---

## 🗂️ 5. Folder Structure

```
reelvault/
│
├── 📄 index.html          Home page
├── 📄 movies.html         Browse page (search + filters)
├── 📄 movie.html          Single movie page + player
├── 📄 mylist.html         My List page
├── 📄 login.html          Login page
├── 📄 signup.html         Signup page
├── 📄 profile.html        Profile page
├── 📄 admin.html          Admin panel
├── 📄 about.html          About page
│
├── 🎨 css/
│   └── style.css          All the design
│
├── ⚡ js/
│   ├── common.js  fx.js  cards.js  hero.js  watchlist.js  posters.js  forms.js   (shared)
│   └── home.js  movies.js  movie.js  mylist.js  login.js  signup.js  profile.js  admin.js   (one per page)
│
├── ⚙️ api/                 BACKEND (PHP + MySQL)
│   ├── config.php  session.php  movies.php  list.php
│   ├── login.php  register.php  logout.php  profile.php
│   └── admin.php  trailer.php  setup_posters.php
│
├── 🖼️ assets/posters/      Poster images stored in the project
├── 🖼️ assets/backdrops/    Optional big background images for the hero
├── 🎥 videos/              Put your own legal .mp4 files here
└── 🗄️ database.sql         Database tables + all 76 movies
```

---

## 📘 6. Every File Explained

### 🟥 HTML files (pages)

| 📄 File | 📖 What it does | ⚡ JavaScript it uses |
|---|---|---|
| `index.html` | Home page: hero banner, genre buttons, and empty space where JavaScript puts the movie rows. | `hero.js`, `home.js` |
| `movies.html` | Browse page with the search box, industry buttons, genre / rating / year / sort menus, "Full movies only" and Reset. | `movies.js` |
| `movie.html` | One movie: hero with Watch Full Movie, Watch Trailer, My List buttons, "More Like This" row and the cinema popup. | `hero.js`, `movie.js` |
| `mylist.html` | Shows the movies the user saved. Asks to login if not logged in. | `mylist.js` |
| `login.html` | Login form (username or email + password). | `login.js`, `forms.js` |
| `signup.html` | Create account form (username, email, password, confirm password). | `signup.js`, `forms.js` |
| `profile.html` | Profile: avatar, statistics, My List and account settings. | `profile.js`, `forms.js` |
| `admin.html` | Admin form to add / edit movies, movies table, users table. | `admin.js`, `forms.js` |
| `about.html` | Information about the project and the technology stack. | `common.js`, `fx.js` |

Every page has the same **menu bar** at the top and the same **footer**: `© 2026 REELVAULT Movies. All Rights Reserved — Design by Alishba Umar`.

### 🟦 CSS file

| 📄 File | 📖 What it does |
|---|---|
| `css/style.css` | The full design of the website: red and black theme, hero banner, movie cards, Top 10 numbers, filters, forms, profile, admin tables, cinema player, glass effect, animations (keyframes), and responsive rules for phones. |

### 🟨 JavaScript files

**Shared files (used on many pages):**

| 📄 File | 📖 What it does |
|---|---|
| `js/common.js` | Helper functions used everywhere: `$()` to find elements, `toast()` for small messages, `api()` to talk to PHP, `esc()` to make text safe. It also asks PHP "who is logged in?" and draws the menu (Login / Sign Up or Hi, name / Logout / Admin). |
| `js/fx.js` | Animations: moving stars in the background, scroll reveal, 3D tilt on cards, left and right arrows on rows. |
| `js/cards.js` | Builds the movie card and the rows (`card()`, `lane()`, `top10()`), and loads movies from `api/movies.php`. |
| `js/hero.js` | Builds the hero banner and runs the slider (arrows, dots, auto change). |
| `js/watchlist.js` | The **+** button: adds or removes a movie from My List using `api/list.php`. |
| `js/posters.js` | Finds the real poster of every movie from Wikipedia and saves it in the browser. |
| `js/forms.js` | Checks forms (empty fields, wrong email, short password, password match) and shows the "Are you sure?" box. |

**Page files (one for each page):**

| 📄 File | 📖 What it does |
|---|---|
| `js/home.js` | Fills the home page: hero (5 featured movies), Top 10, Full Movies row, industry rows and genre rows. |
| `js/movies.js` | Search and all filters and sorting on the Browse page, working instantly. |
| `js/movie.js` | Movie page: hero, similar movies, trailer search, and the cinema player with server buttons. |
| `js/mylist.js` | Shows saved movies on the My List page. |
| `js/login.js` | Sends login details to PHP and opens the profile (or admin) page. |
| `js/signup.js` | Checks the signup form and sends it to PHP. |
| `js/profile.js` | Draws the profile (avatar, stats, list) and sends account changes to PHP. |
| `js/admin.js` | Admin tables and form: add, edit, delete movies, toggle role, delete users. |

### 🟪 PHP files (backend only)

| 📄 File | 📖 What it does |
|---|---|
| `api/config.php` | Connects to MySQL, starts the session, and has helper functions (run SQL safely, send JSON, check login, check admin, security token). Every other PHP file uses it. |
| `api/session.php` | Tells the browser who is logged in and gives the security token. Never sends the password. |
| `api/movies.php` | Sends all movies (and the user's My List) as JSON. With `?id=` it also sends the playable video sources of that movie. |
| `api/list.php` | Adds or removes one movie from the user's My List. |
| `api/login.php` | Checks username/email and password and logs the user in. |
| `api/register.php` | Checks the signup data and creates a new account with an encrypted password. |
| `api/logout.php` | Logs the user out. |
| `api/profile.php` | Updates username and email. Changing the password needs the **current password**. |
| `api/admin.php` | Admin only. Sends movies and users, and adds / updates / deletes movies and users. |
| `api/trailer.php` | Finds the YouTube trailer of a movie and saves it, so next time it is instant. |
| `api/setup_posters.php` | Optional admin tool to save posters and trailer IDs in the database. |

### 🟦 Database file

| 📄 File | 📖 What it does |
|---|---|
| `database.sql` | Creates the `reelvault` database, its 3 tables, the admin account and all 76 movies. |

---

## 🗄️ 7. Database Design

```mermaid
erDiagram
    USERS ||--o{ WATCHLIST : saves
    MOVIES ||--o{ WATCHLIST : "is saved in"
    USERS {
        int id PK
        string username
        string email
        string password "encrypted"
        string role "user or admin"
        timestamp created_at
    }
    MOVIES {
        int id PK
        string title
        string category "genre"
        string industry "Hollywood, Bollywood, Lollywood, Classic"
        string year
        int duration
        decimal rating
        text description
        string image_url
        string video "full movie source"
        string thumb
        string trailer
        int featured
    }
    WATCHLIST {
        int user_id FK
        int movie_id FK
    }
```

| 🗃️ Table | 📖 Meaning |
|---|---|
| `users` | Everyone who signs up. `role` is `user` or `admin`. The password is stored encrypted using `password_hash`. |
| `movies` | All movies. `featured = 1` means it appears in the hero banner. If `video` is not empty, the movie can be played in full. |
| `watchlist` | Connects a user with the movies they saved (My List). Deleting a user or movie also deletes these links. |

---

## 🔐 8. Security

| 🛡️ Protection | 📖 Meaning |
|---|---|
| **Password hashing** | `password_hash()` and `password_verify()`: real passwords are never saved or shown. |
| **Prepared statements** | Stops SQL injection (hackers writing SQL in forms). |
| **Security token (CSRF)** | Every change request needs a secret token, so other websites cannot send fake requests. |
| **Text escaping** | `esc()` in JavaScript turns dangerous characters into safe text (stops XSS). |
| **Admin-only API** | `api/admin.php` refuses everyone who is not an admin. |
| **Safe profile** | The password is never sent to the browser. Changing it needs the current password. |

---

## 🚀 9. How to Run

1. Install **XAMPP** and start **MySQL** in the XAMPP Control Panel.
2. Import the database (run once, in this folder):
   ```powershell
   cmd /c "C:\xampp\mysql\bin\mysql.exe -u root < database.sql"
   ```
3. Start the PHP server (keep this terminal open):
   ```powershell
   C:\xampp\php\php.exe -S localhost:8000
   ```
4. Open **http://localhost:8000** in Chrome and press **Ctrl + F5**.

| 🔑 Role | 👤 Username | 🔒 Password |
|---|---|---|
| Admin | `admin` | `Admin@123` |

> ⚠️ Internet is needed for real posters, trailers and the free full movies.

---

## 🎥 10. About the Movies

| 🎬 Type | 📖 Explanation |
|---|---|
| **Full movies** | 7 public-domain classics play fully inside the website: *Night of the Living Dead*, *Metropolis*, *The Cabinet of Dr. Caligari*, *The General*, *Dr. Mabuse the Gambler*, *Plan 9 from Outer Space* and *Nosferatu*. They are free and legal (Internet Archive / Wikimedia Commons). |
| **Trailers** | Hollywood, Bollywood and Lollywood movies play their official trailers inside the website. Full copyrighted movies are not included because streaming them without a licence is illegal. |
| **Your own videos** | Put a legal `.mp4` in the `videos/` folder and in the Admin panel set the Video field to `local:filename.mp4`. |

---

## 👩‍💻 11. Author

<div align="center">

**Design by Alishba Umar**
BS Software Engineering · Riphah International University, Islamabad
Course: **Web Programming**

© 2026 REELVAULT Movies. All Rights Reserved.

</div>
