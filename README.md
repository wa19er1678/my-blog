# My Blog - Персональный блог

Веб-приложение блога с полным стеком: React + Node.js + MySQL

## 📋 Описание

Приложение позволяет:
- Регистрироваться и входить в систему
- Создавать, редактировать и удалять посты
- Добавлять лайки к постам
- Оставлять комментарии
- Искать посты по названию и содержимому
- Использовать теги для категоризации

## 🛠 Стек технологий

| Слой | Технология | Назначение |
|------|------------|------------|
| Фронтенд | HTML5 + CSS3 + JavaScript (ES6+) | Структура страниц, стили, интерактивность |
| Фронтенд-фреймворк | React 18 | Компонентный UI, состояние, маршрутизация |
| Бэкенд | Node.js + Express | REST API, бизнес-логика, авторизация |
| База данных | MySQL | Хранение данных |
| Контроль версий | Git + GitHub | Хранение кода, ветки, Pull Request |

## 📁 Структура проекта

```
new-blog/
├── backend/
│   ├── config/
│   │   └── database.js       # Подключение к MySQL
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── post.controller.js
│   │   ├── comment.controller.js
│   │   └── like.controller.js
│   ├── models/
│   │   ├── User.model.js
│   │   ├── Post.model.js
│   │   ├── Comment.model.js
│   │   └── Like.model.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── post.routes.js
│   │   ├── comment.routes.js
│   │   └── like.routes.js
│   ├── middleware/
│   │   └── auth.js           # JWT авторизация
│   ├── .env.example
│   ├── app.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   ├── axios.js
│   │   │   ├── auth.js
│   │   │   ├── posts.js
│   │   │   └── comments.js
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── PostCard.js
│   │   │   ├── Comment.js
│   │   │   └── PrivateRoute.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── PostDetail.js
│   │   │   ├── CreatePost.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── index.html
├── database/
│   └── schema.sql
└── README.md
```

## 🚀 Быстрый старт

### Шаг 1. Клонирование проекта

```bash
git clone https://github.com/ВАШ_АККАУНТ/mcrpo-my-blog-pre.git
cd mcrpo-my-blog-pre
```

### Шаг 2. Создание базы данных

1. Откройте phpMyAdmin (обычно http://localhost/phpmyadmin)
2. Создайте базу данных `my_blog_db` (кодировка utf8mb4_unicode_ci)
3. Выполните файл `database/schema.sql` через вкладку «SQL» или «Импорт»
4. Проверьте, что таблицы созданы: users, posts, comments, likes, tags, post_tags

### Шаг 3. Настройка бэкенда

```bash
cd backend
npm install
```

Создайте файл `.env` на основе `.env.example`:

```env
PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=my_blog_db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

### Шаг 4. Настройка фронтенда

```bash
cd ../frontend
npm install
```

### Шаг 5. Запуск проекта

**Терминал 1 — бэкенд:**
```bash
cd backend
npm run dev
# Бэкенд: http://localhost:3001
```

**Терминал 2 — фронтенд:**
```bash
cd frontend
npm start
# Фронтенд: http://localhost:3000
```

## 📡 API Endpoints

### Авторизация
| Метод | Маршрут | Описание |
|-------|---------|----------|
| POST | /api/auth/register | Регистрация |
| POST | /api/auth/login | Вход |
| GET | /api/auth/me | Профиль (требуется токен) |
| PUT | /api/auth/me | Обновление профиля |

### Посты
| Метод | Маршрут | Описание |
|-------|---------|----------|
| GET | /api/posts | Список постов (с пагинацией) |
| GET | /api/posts?search=... | Поиск по заголовку/содержимому |
| GET | /api/posts?tag=... | Фильтрация по тегу |
| GET | /api/posts/:id | Пост по ID |
| POST | /api/posts | Создать пост |
| PUT | /api/posts/:id | Обновить пост |
| DELETE | /api/posts/:id | Удалить пост |

### Комментарии
| Метод | Маршрут | Описание |
|-------|---------|----------|
| GET | /api/posts/:postId/comments | Список комментариев |
| POST | /api/posts/:postId/comments | Добавить комментарий |
| PUT | /api/posts/:postId/comments/:commentId | Обновить комментарий |
| DELETE | /api/posts/:postId/comments/:commentId | Удалить комментарий |

### Лайки
| Метод | Маршрут | Описание |
|-------|---------|----------|
| POST | /api/posts/:postId/like | Добавить лайк |
| DELETE | /api/posts/:postId/like | Удалить лайк |

## 🧪 Тестирование через curl

```bash
# Регистрация
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"student","email":"test@mail.ru","password":"123456"}'

# Вход
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@mail.ru","password":"123456"}'

# Создать пост (с токеном)
curl -X POST http://localhost:3001/api/posts \
  -H "Authorization: Bearer ВАШ_ТОКЕН" \
  -H "Content-Type: application/json" \
  -d '{"title":"Тест","content":"Текст поста","tags":["тест","react"]}'

# Добавить лайк
curl -X POST http://localhost:3001/api/posts/1/like \
  -H "Authorization: Bearer ВАШ_ТОКЕН"

# Удалить пост
curl -X DELETE http://localhost:3001/api/posts/1 \
  -H "Authorization: Bearer ВАШ_ТОКЕН"
```

## 📤 Сдача работы — Pull Request

1. Убедитесь, что проект компилируется без ошибок
2. Закоммитьте все изменения:
   ```bash
   git add .
   git commit -m "Реализован полный функционал: авторизация, CRUD, лайки, комментарии"
   ```
3. Отправьте ветку в свой форк:
   ```bash
   git checkout -b feature/student-implementation
   git push origin feature/student-implementation
   ```
4. Создайте Pull Request на GitHub:
   - Перейдите на страницу своего форка
   - Нажмите New Pull Request
   - Заголовок: `[ФИО] Выполнение проектной работы`
   - Опишите: что реализовано, что тестировали, есть ли нерешённые проблемы
5. Отправьте ссылку на Pull Request преподавателю

## 🎯 Критерии оценки

| Задача | Баллы |
|--------|-------|
| Регистрация / вход | 5 |
| CRUD постов | 10 |
| Лайки | 5 |
| Комментарии | 10 |
| Поиск | 5 |
| Фронтенд (React) | 10 |
| Работа с Git | 5 |
| **ИТОГО** | **50** |

## 📝 Примечания

- Пароли хешируются с помощью bcrypt
- JWT токены действительны 7 дней
- При удалении поста удаляются все комментарии и связи с тегами
- Теги создаются автоматически при создании поста

## 🚀 Успехов в выполнении задания!
