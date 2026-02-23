# Book Rental - React Application

This is a complete React conversion of the Book Rental website.

## Features

- ✅ React Router for navigation
- ✅ All pages converted to React components
- ✅ Form validation
- ✅ Book search and filtering
- ✅ Checkout flow with localStorage
- ✅ Responsive design
- ✅ Bootstrap 5 styling
- ✅ Font Awesome icons

## Installation

1. Navigate to the react-app directory:
```bash
cd react-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Project Structure

```
react-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   ├── BookCard.js
│   │   └── ScrollToTop.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── BookDetail.js
│   │   ├── Checkout.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Search.js
│   │   └── ThankYou.js
│   ├── data/
│   │   └── books.js
│   ├── utils/
│   │   └── validator.js
│   ├── App.js
│   ├── App.css
│   └── index.js
└── package.json
```

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests

## Routes

- `/` - Home page
- `/book/:id` - Book detail page
- `/checkout` - Checkout page
- `/login` - Login page
- `/register` - Register page
- `/search` - Search results
- `/thankyou` - Order confirmation

## Notes

- Make sure to copy the `Img` folder from the original project to `public/Img` for images to work
- Update image paths in `src/data/books.js` if needed
- The app uses localStorage for checkout data persistence
