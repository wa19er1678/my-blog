@echo off
echo === Регистрация пользователя ===
curl -X POST http://localhost:3001/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testuser\",\"email\":\"test@example.com\",\"password\":\"123456\"}"
echo.
echo.

echo === Вход ===
curl -X POST http://localhost:3001/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test@example.com\",\"password\":\"123456\"}"
echo.
echo.

echo === Получение списка постов ===
curl http://localhost:3001/api/posts
echo.
echo.

echo === Создание поста (нужен токен) ===
echo Скопируйте токен из ответа на вход и вставьте ниже
set /p TOKEN="Введите ваш токен: "
curl -X POST http://localhost:3001/api/posts ^
  -H "Authorization: Bearer %TOKEN%" ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Мой первый пост\",\"content\":\"Привет, мир!\",\"tags\":[\"test\",\"blog\"]}"
echo.
pause
