@echo off
echo Copying Img folder to React app...
xcopy "..\full stack\Img" "public\Img\" /E /I /Y
if %errorlevel% equ 0 (
    echo.
    echo Success! Images copied to react-app\public\Img\
    echo.
    echo Please restart your React app (npm start)
) else (
    echo.
    echo Error copying images. Please copy manually:
    echo From: full stack\Img
    echo To: react-app\public\Img
)
pause
