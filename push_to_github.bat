@echo off
echo =======================================
echo     GitHub Auto-Pusher Script
echo =======================================
echo.

:: Check if git is installed
where git >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Git is not installed on your computer.
    echo Please install Git from https://git-scm.com/downloads or use the drag-and-drop method on the website.
    pause
    exit /b
)

:: Fix common "Please tell me who you are" error
git config user.name "ProjectTimerUser"
git config user.email "user@local"

:: Initialize if needed
if not exist ".git" (
    echo Initializing new Git repository...
    git init
)

echo Adding files...
git add .

echo Committing files...
git commit -m "Update Project Timer"

echo Setting branch to main...
git branch -M main

echo Setting remote repository...
git remote remove origin >nul 2>&1
git remote add origin https://github.com/cshashank247-jpg/project-time-.git

echo.
echo Pushing to GitHub...
echo (Note: A browser window or popup might appear asking you to sign in to GitHub)
git push -u origin main

echo.
if %ERRORLEVEL% EQU 0 (
    echo SUCCESS: Code pushed to GitHub successfully!
) else (
    echo ERROR: Something went wrong during the push.
    echo Please read the error message above (you might need to log in to GitHub).
)
echo.
pause
