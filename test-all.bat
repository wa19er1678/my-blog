@echo off
setlocal enabledelayedexpansion

echo ============================================
echo    ТЕСТИРОВАНИЕ API MY BLOG
echo ============================================
echo.

:: 1. Регистрация
echo === 1. Регистрация (POST /api/auth/register) ===
curl -s -w " [HTTP %{http_code}]" -X POST http://localhost:3001/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"apitest\",\"email\":\"apitest@test.com\",\"password\":\"123456\"}"
echo.
echo.

:: 2. Вход и сохранение токена
echo === 2. Вход (POST /api/auth/login) ===
for /f "delims=" %%i in ('curl -s -X POST http://localhost:3001/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"apitest@test.com\",\"password\":\"123456\"}"') do set RESPONSE=%%i
echo !RESPONSE!
for /f "tokens=2 delims=:" %%a in ('echo !RESPONSE! ^| findstr /c:"token"') do set TOKEN=%%a
set TOKEN=!TOKEN:" ,=!
set TOKEN=!TOKEN: =!
echo.

:: 3. Получение профиля
echo === 3. Профиль (GET /api/auth/me) ===
curl -s -w " [HTTP %{http_code}]" -X GET http://localhost:3001/api/auth/me ^
  -H "Authorization: Bearer !TOKEN!"
echo.
echo.

:: 4. Выход
echo === 4. Выход (POST /api/auth/logout) ===
curl -s -w " [HTTP %{http_code}]" -X POST http://localhost:3001/api/auth/logout ^
  -H "Authorization: Bearer !TOKEN!"
echo.
echo.

:: 5. Создание поста
echo === 5. Создание поста (POST /api/posts) ===
curl -s -w " [HTTP %{http_code}]" -X POST http://localhost:3001/api/posts ^
  -H "Authorization: Bearer !TOKEN!" ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Тестовый пост\",\"content\":\"Содержимое тестового поста\",\"tags\":[\"test\",\"api\"]}"
echo.
echo.

:: 6. Получение списка постов
echo === 6. Список постов (GET /api/posts) ===
curl -s -w " [HTTP %{http_code}]" http://localhost:3001/api/posts
echo.
echo.

:: 7. Поиск постов
echo === 7. Поиск (GET /api/posts?search=Тест) ===
curl -s -w " [HTTP %{http_code}]" "http://localhost:3001/api/posts?search=Тест"
echo.
echo.

:: 8. Лайк поста
echo === 8. Лайк (POST /api/posts/1/like) ===
curl -s -w " [HTTP %{http_code}]" -X POST http://localhost:3001/api/posts/1/like ^
  -H "Authorization: Bearer !TOKEN!"
echo.
echo.

:: 9. Комментарий
echo === 9. Комментарий (POST /api/posts/1/comments) ===
curl -s -w " [HTTP %{http_code}]" -X POST http://localhost:3001/api/posts/1/comments ^
  -H "Authorization: Bearer !TOKEN!" ^
  -H "Content-Type: application/json" ^
  -d "{\"content\":\"Отличный пост!\"}"
echo.
echo.

:: 10. Получение комментариев
echo === 10. Комментарии поста (GET /api/posts/1/comments) ===
curl -s -w " [HTTP %{http_code}]" http://localhost:3001/api/posts/1/comments
echo.
echo.

echo ============================================
echo    ТЕСТИРОВАНИЕ ЗАВЕРШЕНО
echo ============================================
pause
