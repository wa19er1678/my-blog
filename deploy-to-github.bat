@echo off
echo ============================================
echo   Загрузка проекта на GitHub
echo ============================================
echo.

:: Проверка Git
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git не установлен!
    echo Скачайте и установите: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo [OK] Git найден
echo.

:: Настройка Git (если нужно)
set /p GITHUB_USERNAME="Введите ваш GitHub username: "
set /p GITHUB_EMAIL="Введите ваш email для Git: "
set /p REPO_NAME="Введите название репозитория (например, my-blog): "

git config --global user.name "%GITHUB_USERNAME%"
git config --global user.email "%GITHUB_EMAIL%"

echo.
echo [INFO] Инициализация репозитория...
git init

echo.
echo [INFO] Добавление файлов...
git add .

echo.
echo [INFO] Создание коммита...
git commit -m "Initial commit: My Blog - React + Node.js + MySQL"

echo.
echo [INFO] Переименование ветки в main...
git branch -M main

echo.
echo [INFO] Добавление удалённого репозитория...
git remote remove origin 2>nul
git remote add origin https://github.com/%GITHUB_USERNAME%/%REPO_NAME%.git

echo.
echo ============================================
echo   Следующий шаг:
echo ============================================
echo.
echo 1. Создайте репозиторий на GitHub:
echo    https://github.com/new
echo    Название: %REPO_NAME%
echo.
echo 2. После создания выполните:
echo    git push -u origin main
echo.
echo ============================================
pause
