@echo off
chcp 65001 >nul
echo ============================================
echo     GitHub Project Auto-Upload Tool
echo ============================================
echo.

REM 检查是否是git仓库
if not exist ".git" (
    echo [ERROR] Not a git repository!
    echo Please run this script in the project folder.
    pause
    exit /b 1
)

REM 显示当前状态
echo [1/4] Checking current status...
git status --short
echo.

REM 让用户输入提交信息
echo [2/4] Enter your commit message:
echo (Describe what changes you made)
echo.
set /p commit_message=">>> "

if "%commit_message%"=="" (
    echo [ERROR] Commit message cannot be empty!
    pause
    exit /b 1
)

echo.
echo [3/4] Staging and committing changes...
git add -A
git commit -m "%commit_message%"

if errorlevel 1 (
    echo [WARNING] Nothing to commit or commit failed.
    pause
    exit /b 1
)

echo.
echo [4/4] Pushing to GitHub...
git push origin main

if errorlevel 1 (
    echo [ERROR] Failed to push to GitHub.
    echo Please check your network connection or credentials.
    pause
    exit /b 1
)

echo.
echo ============================================
echo     ✓ Upload successful!
echo ============================================
echo.
echo Press any key to exit...
pause >nul
