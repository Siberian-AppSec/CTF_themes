# CTFd Themes

Коллекция тем для [CTFd](https://github.com/CTFd/CTFd). Каждая тема хранится в отдельной папке в корне репозитория.

## Установка темы

1. Скопируйте папку нужной темы в каталог тем CTFd:

   ```bash
   cp -r summer /path/to/CTFd/CTFd/themes/
   ```
   Или просто скопируйте репозиторий напрямую в папку
   ```bash
   cd /path/to/CTFd/CTFd/themes/
   git clone https://github.com/Siberian-AppSec/CTF_themes.git
   ```

2. Перезапустите CTFd, если он запущен в Docker или через сервис.
3. В панели администратора откройте **Config → Theme** и выберите тему `summer`.

Для другой темы замените `summer` в команде и при выборе в панели на имя её папки.

## Структура

```text
.
├── summer/
├── <другая-тема>/
└── README.md
```

Новые темы добавляются рядом с `summer/` и должны содержать стандартную структуру темы CTFd, включая каталоги `templates/` и `static/`.

