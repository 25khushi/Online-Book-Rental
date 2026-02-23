# Setup Instructions

## Step 1: Copy Images Folder

**IMPORTANT:** You need to copy the `Img` folder from your original project to the React app's `public` folder.

1. Copy the entire `Img` folder from:
   ```
   full stack/Img/
   ```

2. Paste it into:
   ```
   react-app/public/Img/
   ```

Your folder structure should look like:
```
react-app/
├── public/
│   ├── Img/
│   │   ├── books/
│   │   ├── carousel/
│   │   └── logo.png
│   └── index.html
```

## Step 2: Install Dependencies

Open terminal in the `react-app` folder and run:

```bash
npm install
```

## Step 3: Start Development Server

```bash
npm start
```

The app will automatically open at `http://localhost:3000`

## Step 4: Build for Production

To create a production build:

```bash
npm run build
```

The build folder will contain the optimized production files.

## Troubleshooting

### Images not showing?
- Make sure the `Img` folder is in `react-app/public/Img/`
- Check that image paths in `src/data/books.js` start with `/Img/`

### Port already in use?
- Change the port by setting `PORT=3001` in your environment or:
```bash
PORT=3001 npm start
```

### Dependencies issues?
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
