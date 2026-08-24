@echo off
chcp 65001 > nul
echo ========================================================
echo   Pushing Quora 3D Landing Page to GitHub Repository
echo   Repo: https://github.com/dave755420/seungji-precision-roll
echo   Branch: overnight-autonomous-refinement
echo ========================================================
echo.

cd /d "%~dp0"

echo [1/5] Initializing Git...
git init

echo.
echo [2/5] Adding remote origin...
git remote remove origin >nul 2>&1
git remote add origin https://github.com/dave755420/seungji-precision-roll.git

echo.
echo [3/5] Switching branch to overnight-autonomous-refinement...
git checkout -B overnight-autonomous-refinement

echo.
echo [4/5] Staging files and creating commit...
git add .
git commit -m "feat: Quora 3D landing page with Spline viewer integration"

echo.
echo [5/5] Pushing to GitHub...
git push -u origin overnight-autonomous-refinement

echo.
if %ERRORLEVEL% equ 0 (
    echo ========================================================
    echo   [SUCCESS] Successfully pushed to GitHub!
    echo   Check your repository:
    echo   https://github.com/dave755420/seungji-precision-roll/tree/overnight-autonomous-refinement
    echo ========================================================
) else (
    echo ========================================================
    echo   [NOTICE] If push failed due to authentication,
    echo   please ensure you are logged in to GitHub on your PC.
    echo ========================================================
)
echo.
pause
