# Book Rental Website

This project contains **two versions** of the Book Rental website:

## Folder Structure

```
full stack (2)/
│
├── full stack/              ← HTML/CSS/JS Version (Original)
│   ├── index.html
│   ├── Style.css
│   ├── main.js
│   ├── header.html
│   ├── footer.html
│   ├── book-detail.html
│   ├── checkout.html
│   ├── SignIn.html
│   ├── register.html
│   ├── search.html
│   ├── ... (other HTML pages)
│   └── Img/                 ← Images folder
│
├── react-app/               ← React Version
│   ├── public/
│   │   └── Img/             ← Copy images here
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── data/
│   │   └── utils/
│   ├── package.json
│   └── README.md
│
└── README.md                ← This file
```

---

## 1. HTML/CSS/JS Version (`full stack/`)

**Location:** `full stack/` folder

### How to Run:
Simply open `index.html` in your browser.

### Features:
- Pure HTML, CSS, JavaScript
- Bootstrap 5 for styling
- No build process required
- 30 books database
- Form validation
- Responsive design

---

## 2. React Version (`react-app/`)

**Location:** `react-app/` folder

### Setup:

1. **Copy Images:**
   ```
   Copy: full stack/Img/
   To:   react-app/public/Img/
   ```

2. **Install Dependencies:**
   ```bash
   cd react-app
   npm install
   ```

3. **Run Development Server:**
   ```bash
   npm start
   ```
   Opens at `http://localhost:3000`

### Features:
- React 18
- React Router for navigation
- Component-based architecture
- State management with hooks
- Form validation
- Same 30 books database
- Responsive design

---

## Quick Comparison

| Feature | HTML/CSS Version | React Version |
|---------|------------------|---------------|
| Location | `full stack/` | `react-app/` |
| Run | Open HTML file | `npm start` |
| Build Required | No | Yes |
| Routing | Multiple HTML files | React Router |
| State | localStorage + JS | React hooks |
| Components | Shared via fetch() | React components |

---

## Renaming Folders (Optional)

If you want cleaner folder names, you can rename:

- `full stack/` → `html-css-website/`
- `react-app/` → `react-website/`

---

## Technologies Used

### HTML/CSS Version:
- HTML5
- CSS3
- JavaScript (ES6)
- Bootstrap 5
- Font Awesome

### React Version:
- React 18
- React Router DOM
- Bootstrap 5
- Font Awesome
