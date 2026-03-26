# TaskOrbit 
Проект развернут на собственном VDS: https://esketi.ru/react/

## 1. Технологический стек
- Framework: React v19.2.4
- Сборщик: Vite
- Routing: React Router v7.13.12 (настроен basename="/react" для работы на VDS)
- State Management: Zustand
- Анимации: Framer Motion
- Стилизация: CSS Modules
- API: MockAPI (https://69c504b28a5b6e2dec2b9d21.mockapi.io/task)

## 2. Инфраструктура бэка
- Сервер: Ubuntu 22.04 LTS
- Веб-сервер: Nginx (в режиме Reverse-Proxy) в связке с SSL/TLS

## 3. Запуск проекта
1. Клонировать репозиторий.
2. Установить зависимости: npm install
3. Запуск в режиме разработки: npm run dev
4. Сборка для продакшена: npm run build