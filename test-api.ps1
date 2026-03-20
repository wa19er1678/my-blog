# Тестирование API My Blog

$baseUrl = "http://localhost:3001/api"

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "   ТЕСТИРОВАНИЕ API MY BLOG" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# 1. Регистрация
Write-Host "=== 1. Регистрация (POST /api/auth/register) ===" -ForegroundColor Yellow
try {
    $register = Invoke-RestMethod -Uri "$baseUrl/auth/register" -Method Post -ContentType "application/json" -Body '{"username":"pstest","email":"pstest@test.com","password":"123456"}'
    Write-Host "Status: 201 Created" -ForegroundColor Green
    Write-Host ($register | ConvertTo-Json -Depth 3)
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}
Write-Host ""

# 2. Вход
Write-Host "=== 2. Вход (POST /api/auth/login) ===" -ForegroundColor Yellow
try {
    $login = Invoke-RestMethod -Uri "$baseUrl/auth/login" -Method Post -ContentType "application/json" -Body '{"email":"pstest@test.com","password":"123456"}'
    Write-Host "Status: 200 OK" -ForegroundColor Green
    $token = $login.token
    Write-Host "Token получен: $($token.Substring(0,50))..."
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
    exit
}
Write-Host ""

# 3. Получение профиля
Write-Host "=== 3. Профиль (GET /api/auth/me) ===" -ForegroundColor Yellow
try {
    $profile = Invoke-RestMethod -Uri "$baseUrl/auth/me" -Method Get -Headers @{Authorization = "Bearer $token"}
    Write-Host "Status: 200 OK" -ForegroundColor Green
    Write-Host ($profile | ConvertTo-Json)
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}
Write-Host ""

# 4. Выход
Write-Host "=== 4. Выход (POST /api/auth/logout) ===" -ForegroundColor Yellow
try {
    $logout = Invoke-RestMethod -Uri "$baseUrl/auth/logout" -Method Post -Headers @{Authorization = "Bearer $token"}
    Write-Host "Status: 200 OK" -ForegroundColor Green
    Write-Host ($logout | ConvertTo-Json)
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}
Write-Host ""

# 5. Создание поста
Write-Host "=== 5. Создание поста (POST /api/posts) ===" -ForegroundColor Yellow
try {
    $createPost = Invoke-RestMethod -Uri "$baseUrl/posts" -Method Post -Headers @{Authorization = "Bearer $token"} -ContentType "application/json" -Body '{"title":"Тестовый пост","content":"Содержимое тестового поста","tags":["test","powershell"]}'
    Write-Host "Status: 201 Created" -ForegroundColor Green
    Write-Host "Post ID: $($createPost.post.id)"
    $postId = $createPost.post.id
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
    $postId = 1
}
Write-Host ""

# 6. Список постов
Write-Host "=== 6. Список постов (GET /api/posts) ===" -ForegroundColor Yellow
try {
    $posts = Invoke-RestMethod -Uri "$baseUrl/posts"
    Write-Host "Status: 200 OK" -ForegroundColor Green
    Write-Host "Всего постов: $($posts.pagination.total)"
    Write-Host "Страница: $($posts.pagination.page)"
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}
Write-Host ""

# 7. Поиск постов
Write-Host "=== 7. Поиск (GET /api/posts?search=Тест) ===" -ForegroundColor Yellow
try {
    $search = Invoke-RestMethod -Uri "$baseUrl/posts?search=Тест"
    Write-Host "Status: 200 OK" -ForegroundColor Green
    Write-Host "Найдено постов: $($search.pagination.total)"
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}
Write-Host ""

# 8. Лайк поста
Write-Host "=== 8. Лайк (POST /api/posts/1/like) ===" -ForegroundColor Yellow
try {
    $like = Invoke-RestMethod -Uri "$baseUrl/posts/1/like" -Method Post -Headers @{Authorization = "Bearer $token"}
    Write-Host "Status: 200 OK" -ForegroundColor Green
    Write-Host "Лайков: $($like.likesCount)"
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}
Write-Host ""

# 9. Добавление комментария
Write-Host "=== 9. Комментарий (POST /api/posts/1/comments) ===" -ForegroundColor Yellow
try {
    $comment = Invoke-RestMethod -Uri "$baseUrl/posts/1/comments" -Method Post -Headers @{Authorization = "Bearer $token"} -ContentType "application/json" -Body '{"content":"Отличный пост!"}'
    Write-Host "Status: 201 Created" -ForegroundColor Green
    Write-Host "Comment ID: $($comment.comment.id)"
    $commentId = $comment.comment.id
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
    $commentId = 1
}
Write-Host ""

# 10. Получение комментариев
Write-Host "=== 10. Комментарии (GET /api/posts/1/comments) ===" -ForegroundColor Yellow
try {
    $comments = Invoke-RestMethod -Uri "$baseUrl/posts/1/comments"
    Write-Host "Status: 200 OK" -ForegroundColor Green
    Write-Host "Всего комментариев: $($comments.comments.Count)"
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}
Write-Host ""

# 11. Обновление комментария
Write-Host "=== 11. Обновление комментария (PUT /api/posts/1/comments/1) ===" -ForegroundColor Yellow
try {
    $updateComment = Invoke-RestMethod -Uri "$baseUrl/posts/1/comments/$commentId" -Method Put -Headers @{Authorization = "Bearer $token"} -ContentType "application/json" -Body '{"content":"Обновлённый комментарий!"}'
    Write-Host "Status: 200 OK" -ForegroundColor Green
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}
Write-Host ""

# 12. Удаление комментария
Write-Host "=== 12. Удаление комментария (DELETE /api/posts/1/comments/$commentId) ===" -ForegroundColor Yellow
try {
    $deleteComment = Invoke-RestMethod -Uri "$baseUrl/posts/1/comments/$commentId" -Method Delete -Headers @{Authorization = "Bearer $token"}
    Write-Host "Status: 200 OK" -ForegroundColor Green
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}
Write-Host ""

# 13. Удаление поста
Write-Host "=== 13. Удаление поста (DELETE /api/posts/1) ===" -ForegroundColor Yellow
try {
    $deletePost = Invoke-RestMethod -Uri "$baseUrl/posts/1" -Method Delete -Headers @{Authorization = "Bearer $token"}
    Write-Host "Status: 200 OK" -ForegroundColor Green
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}
Write-Host ""

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "   ТЕСТИРОВАНИЕ ЗАВЕРШЕНО" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Нажмите любую клавишу для выхода..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
