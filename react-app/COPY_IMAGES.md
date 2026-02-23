# 📸 Copy Images to React App

## Step 1: Copy the Img Folder

You need to copy the `Img` folder from your HTML project to the React app's `public` folder.

### Option 1: Manual Copy (Windows)
1. Navigate to: `full stack (2)\full stack\Img`
2. Copy the entire `Img` folder
3. Paste it into: `full stack (2)\react-app\public\Img`

### Option 2: Using Command Prompt
```bash
# Open Command Prompt in the project root
cd "c:\Users\ASUS\OneDrive\Desktop\full stack (2)"
xcopy "full stack\Img" "react-app\public\Img\" /E /I /Y
```

### Option 3: Using PowerShell
```powershell
# Open PowerShell in the project root
cd "c:\Users\ASUS\OneDrive\Desktop\full stack (2)"
Copy-Item -Path "full stack\Img" -Destination "react-app\public\Img" -Recurse -Force
```

## Step 2: Verify Structure

After copying, your folder structure should look like:
```
react-app/
  public/
    Img/
      logo.png
      carousel/
        carousel1.jpg
        carousel2.jpg
        carousel3.jpg
      books/
        newArrival1.jpg
        newArrival2.jpg
        newArrival3.jpg
        newArrival4.jpg
        mostViewed1.png
        mostViewed2.png
        mostViewed3.jpg
        mostViewed4.jpg
        fiction1.jpg
        fiction2.jpg
        nonfiction1.jpg
        nonfiction2.jpg
        science1.jpg
        science2.jpg
```

## Step 3: Restart React App

After copying images:
1. Stop the React app (Ctrl+C)
2. Restart: `npm start`
3. Refresh your browser

## ✅ All Image Paths Are Already Set

All React components are already configured to use `/Img/...` paths, which will work once you copy the folder to `public/Img/`.
