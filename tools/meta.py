# -*- coding: utf-8 -*-
# Опис усіх практичних: з цього генеруються README і дані звіту
SECTIONS = {
 1: ('Getting Started', 'section-01-getting-started', [
   'Що таке Docker і навіщо потрібні контейнери',
   'Контейнери та віртуальні машини: у чому різниця',
   'Встановлення Docker',
   'Перший застосунок у контейнері',
   'Огляд курсу та інструментів (VS Code, Docker Desktop / Docker Engine)']),
 2: ('Docker Images & Containers: The Core Building Blocks', 'section-02-images-containers', [
   'Образи (images) і контейнери (containers)',
   'Готові образи з Docker Hub (node, python)',
   'Власний образ: Dockerfile (FROM, WORKDIR, COPY, RUN, EXPOSE, CMD)',
   'Шари образу та кешування',
   'Запуск, зупинка, перезапуск: docker run, stop, start, attach, logs',
   'Інтерактивний режим (-it)',
   'Видалення контейнерів і образів, --rm, docker image inspect, docker cp',
   'Імена та теги, docker push / pull']),
 3: ('Managing Data & Working with Volumes', 'section-03-volumes', [
   'Дані застосунку, тимчасові та постійні дані',
   'Anonymous volumes і named volumes',
   'Bind mounts',
   'Комбінування томів, read-only томи',
   'nodemon для автоматичного перезапуску',
   'docker volume ls / inspect / rm / prune',
   '.dockerignore',
   'ARG і ENV, файл .env']),
 4: ('Networking: (Cross-)Container Communication', 'section-04-networking', [
   'Запити з контейнера в інтернет',
   'Запити з контейнера до хоста: host.docker.internal',
   'Зв\'язок між контейнерами',
   'Docker networks: docker network create, --network',
   'Звернення до контейнера за іменем',
   'Мережеві драйвери']),
 5: ('Building Multi-Container Applications with Docker', 'section-05-multi-container', [
   'Демо-застосунок: MongoDB + Node API + React',
   'Контейнер з MongoDB',
   'Контейнер з Node backend',
   'Контейнер з React frontend',
   'Спільна мережа',
   'Збереження даних MongoDB і автентифікація',
   'Live reload коду через bind mount і nodemon']),
 6: ('Docker Compose: Elegant Multi-Container Orchestration', 'section-06-docker-compose', [
   'Що таке Docker Compose',
   'docker-compose.yaml: services, volumes, env_file, depends_on',
   'docker compose up / down',
   'Збірка образів через Compose (build)',
   'Інтерактивні сервіси: stdin_open, tty',
   'Імена контейнерів']),
 7: ('Working with "Utility Containers" & Executing Commands In Containers', 'section-07-utility-containers', [
   'Що таке utility containers',
   'docker exec',
   'Перевизначення CMD при запуску',
   'ENTRYPOINT',
   'docker compose run']),
 8: ('A More Complex Setup: A Laravel & PHP Dockerized Project', 'section-08-laravel', [
   'Цільова схема: Nginx + PHP + MySQL + Composer + Artisan + npm',
   'Сервіс Nginx',
   'Сервіс PHP',
   'Сервіс MySQL',
   'Composer utility container, створення проєкту Laravel',
   'Artisan і npm',
   'Bind mounts і COPY: коли що']),
 9: ('Deploying Docker Containers', 'section-09-deployment', [
   'Розробка і продакшн: що змінюється',
   'Розгортання на AWS EC2 вручну',
   'Мінуси ручного керування сервером',
   'Керований сервіс AWS ECS',
   'Мультиконтейнерний застосунок в ECS, MongoDB Atlas',
   'Multi-stage builds для frontend']),
 10: ('Docker & Containers — A Summary', 'section-10-summary', [
   'Підсумок: образи, контейнери, томи, мережі',
   'Docker Compose',
   'Розробка і розгортання',
   'Основні команди Docker']),
 11: ('Getting Started with Kubernetes', 'section-11-kubernetes-intro', [
   'Проблеми ручного розгортання контейнерів',
   'Що таке Kubernetes',
   'Архітектура: cluster, master node, worker nodes, pods',
   'Що робить Kubernetes, а що треба налаштувати самому',
   'Основні терміни']),
 12: ('Kubernetes in Action — Diving into the Core Concepts', 'section-12-kubernetes-core', [
   'Встановлення kubectl і minikube',
   'Pods, Deployments, Services',
   'Імперативний підхід: kubectl create deployment, kubectl expose',
   'Масштабування, оновлення образу, rollback',
   'Декларативний підхід: YAML, kubectl apply',
   'Labels, selectors, liveness probes']),
 13: ('Managing Data & Volumes with Kubernetes', 'section-13-kubernetes-volumes', [
   'Volumes у Kubernetes',
   'emptyDir і hostPath',
   'Persistent Volumes і Persistent Volume Claims',
   'Storage classes',
   'Змінні оточення і ConfigMap']),
 14: ('Kubernetes Networking', 'section-14-kubernetes-networking', [
   'Зв\'язок контейнерів в одному Pod (localhost)',
   'Зв\'язок між Pods через Service (ClusterIP)',
   'Змінні оточення від Kubernetes і DNS (CoreDNS)',
   'Сервіси LoadBalancer',
   'Frontend у кластері, reverse proxy в nginx']),
 15: ('Kubernetes — Deployment (AWS EKS)', 'section-15-kubernetes-deployment', [
   'Свій кластер чи керований сервіс',
   'AWS EKS: кластер і worker nodes',
   'kubectl для EKS',
   'LoadBalancer у хмарі',
   'Томи з AWS EFS (CSI driver)']),
 16: ('Roundup & Next Steps', 'section-16-roundup', [
   'Підсумок курсу',
   'Що вивчати далі']),
}

SECTION_NOTES = {
 9: 'Акаунту AWS у мене немає, тому код курсу (кроки 01-09) лежить як є, а запуск зробив локально: див. практичне завдання № 4.',
 15: 'Акаунту AWS немає, тому EKS і EFS замінив на minikube: практичне завдання № 4. Кроки 01-06 — оригінальний код курсу (паролі від бази прибрані).',
 10: 'Підсумковий розділ, практичних завдань немає.',
 16: 'Підсумковий розділ, практичних завдань немає.',
}

P = []
def add(sec, folder, title, task, steps, show, commands, shots, concl):
    P.append(dict(sec=sec, folder=folder, title=title, task=task, steps=steps, show=show,
                  commands=commands.strip('\n'), shots=shots, concl=concl))

# ---------- 1 ----------
add(1, 'p1-first-demo', 'Перший застосунок у Docker',
 'Запустити простий Node.js застосунок (express) у контейнері.',
 [('01-starting-setup','код без Docker'),('02-dockerized','додано Dockerfile')],
 ['02-dockerized/app.mjs','02-dockerized/Dockerfile'],
 '''cd 02-dockerized
docker build .
docker run -p 3000:3000 <IMAGE_ID>
# http://localhost:3000
docker ps
docker stop <CONTAINER>''',
 [('p1-browser.png','Застосунок у браузері: http://localhost:3000'),('p1-terminal.png','docker build і docker run')],
 'Зібрав перший образ і запустив контейнер. Порт 3000 треба пробросити через -p, інакше застосунок з браузера не відкриється.')

# ---------- 2 ----------
add(2, 'p1-nodejs-app', 'Власний образ для Node.js застосунку',
 'Написати Dockerfile для застосунку «My Course Goal», запустити контейнер, керувати ним.',
 [('01-starting-setup','код застосунку'),('02-first-dockerfile','перший Dockerfile (COPY . /app)'),('03-finished','оптимізований Dockerfile: спочатку package.json і npm install, потім код — працює кеш шарів')],
 ['03-finished/server.js','03-finished/Dockerfile'],
 '''cd 03-finished
docker build -t goals:latest .
docker run -p 3000:80 -d --rm --name goalsapp goals:latest
# http://localhost:3000
docker ps
docker logs goalsapp
docker stop goalsapp
docker image inspect goals:latest''',
 [('p1-browser.png','Застосунок «My Course Goal» у браузері'),('p1-terminal.png','Збірка образу і запуск контейнера')],
 'Порядок інструкцій у Dockerfile важливий: якщо копіювати package.json і робити npm install до копіювання коду, то при зміні коду npm install не виконується повторно (береться з кешу).')

add(2, 'p2-python-app', 'Python застосунок в інтерактивному режимі',
 'Запустити Python скрипт, який генерує випадкове число, в контейнері. Скрипт читає дані з клавіатури.',
 [('01-starting-setup','скрипт rng.py'),('02-finished','Dockerfile')],
 ['02-finished/rng.py','02-finished/Dockerfile'],
 '''cd 02-finished
docker build -t rng .
docker run -it --rm rng
# або перезапуск зупиненого контейнера з підключенням:
docker start -ai <CONTAINER>''',
 [('p2-terminal.png','Python контейнер у режимі -it')],
 'Без -it контейнер не дає ввести дані і одразу падає. -i тримає STDIN відкритим, -t дає термінал.')

add(2, 'p3-assignment', 'Завдання курсу: Dockerize BOTH apps',
 'Створити образи для Node і Python застосунків, запустити контейнери, дати їм імена, зупинити і перезапустити, очистити все, перезібрати образи з тегами і запустити з --rm.',
 [('node-app','Node застосунок + Dockerfile + .dockerignore'),('python-app','Python застосунок (BMI) + Dockerfile'),('instructions.txt','текст завдання')],
 ['node-app/server.js','node-app/Dockerfile','node-app/.dockerignore','python-app/Dockerfile'],
 '''# 1-2
docker build .            # у node-app і в python-app
docker images -a
docker run -p 3000:3000 <NODE_IMAGE>
docker run -it <PY_IMAGE>
# 3
docker run -d -p 3000:3000 --name node-app <NODE_IMAGE>
docker run -it --name bmi-app <PY_IMAGE>
docker stop node-app
docker start node-app
docker start -ai bmi-app
# 4
docker container prune
docker image prune -a
# 5
docker build -t node-hello:1.0 .
docker build -t python-bmi:1.0 .
# 6
docker run -d --rm -p 3000:3000 --name node-app node-hello:1.0
docker run -it --rm --name bmi-app python-bmi:1.0
docker stop node-app
docker ps -a''',
 [('p3-node-browser.png','Крок 2: Node застосунок у браузері (http://localhost:3000)'),
  ('p3-bmi-terminal.png','Крок 3: контейнер bmi-app (Python, режим -it)'),
  ('p3-ps.png','Крок 3: docker ps -a, зупинка і перезапуск контейнерів за іменами'),
  ('p3-rm-browser.png','Крок 6: контейнер з образу node-hello:1.0 (--rm) у браузері')],
 'Node застосунку потрібен проброс порту (-p 3000:3000), Python — режим -it, бо він читає дані через input(). На Docker 29 образи без імені не видно в docker images, треба -a. Node в контейнері не реагує на Ctrl+C, зупиняв через docker stop. Прапорець --rm видаляє контейнер одразу після зупинки.')

# ---------- 3 ----------
add(3, 'p1-named-volumes', 'Named volume для збереження відгуків',
 'Застосунок зберігає відгуки у файли в папці feedback. Треба щоб файли не зникали після видалення контейнера.',
 [('01-starting-setup','застосунок feedback'),('02-added-dockerfile','Dockerfile'),('03-adj-node-code','rename замінено на copyFile + unlink (rename не працює між різними томами)')],
 ['03-adj-node-code/server.js','03-adj-node-code/Dockerfile'],
 '''cd 03-adj-node-code
docker build -t feedback-node:volumes .
docker run -d -p 3000:80 --rm --name feedback-app -v feedback:/app/feedback feedback-node:volumes
# http://localhost:3000 -> додати відгук, відкрити /feedback/<title>.txt
docker stop feedback-app
# запускаю знову з тим самим томом - файл на місці
docker run -d -p 3000:80 --rm --name feedback-app -v feedback:/app/feedback feedback-node:volumes
docker volume ls''',
 [('p1-browser.png','Форма відгуку в браузері'),('p1-file.png','Збережений файл /feedback/... після перезапуску контейнера'),('p1-volume-ls.png','docker volume ls')],
 'Anonymous volume видаляється разом з контейнером (якщо --rm), а named volume лишається і його можна підключити до нового контейнера.')

add(3, 'p2-bind-mounts', 'Bind mount, nodemon і анонімні томи',
 'Зробити так, щоб зміни в коді на моєму диску одразу були видні в контейнері, без перезбірки образу.',
 [('04-added-nodemon','додано nodemon (npm start)'),('05-temporary-anonymous-volume','VOLUME ["/temp"] в Dockerfile'),('06-adjusted-dockerfile','VOLUME прибрано, том задається в команді')],
 ['06-adjusted-dockerfile/Dockerfile','06-adjusted-dockerfile/package.json'],
 '''cd 06-adjusted-dockerfile
docker build -t feedback-node:volumes .
docker run -d -p 3000:80 --rm --name feedback-app \\
  -v feedback:/app/feedback \\
  -v "$(pwd):/app:ro" \\
  -v /app/temp \\
  -v /app/node_modules \\
  feedback-node:volumes
docker logs -f feedback-app
# міняю pages/feedback.html -> оновлюю сторінку, зміни видно одразу''',
 [('p2-browser.png','Змінена сторінка без перезбірки образу'),('p2-logs.png','Запуск контейнера з bind mount (:ro) і анонімними томами')],
 'Bind mount (-v "$(pwd):/app") підміняє папку в контейнері моєю. Щоб не затерти node_modules з образу, додається анонімний том -v /app/node_modules (довший шлях має пріоритет). :ro робить bind mount тільки для читання.')

add(3, 'p3-dockerignore-args-env', '.dockerignore, ARG і ENV',
 'Не копіювати зайве в образ і зробити порт налаштовуваним через змінні.',
 [('07-added-dockerignore','.dockerignore'),('08-args-and-env','ARG DEFAULT_PORT, ENV PORT, файл .env')],
 ['08-args-and-env/Dockerfile','08-args-and-env/.dockerignore','08-args-and-env/.env'],
 '''cd 08-args-and-env
docker build -t feedback-node:web-app .
docker build -t feedback-node:dev --build-arg DEFAULT_PORT=8000 .
docker run -d --rm -p 3000:8000 --env-file ./.env --name feedback-app feedback-node:web-app
# або: --env PORT=8000
docker image inspect feedback-node:dev''',
 [('p3-terminal.png','Збірка з --build-arg і запуск з --env-file'),('p3-browser.png','Застосунок на порту з .env')],
 'ARG доступний тільки під час збірки образу, ENV — і в Dockerfile, і в запущеному застосунку. .dockerignore прибирає node_modules і т.д. з контексту збірки.')

# ---------- 4 ----------
add(4, 'p1-container-network', 'Docker network: Node + MongoDB',
 'Застосунок бере фільми зі swapi.dev (запит в інтернет) і зберігає улюблені в MongoDB, яка працює в окремому контейнері.',
 [('01-starting-setup','MongoDB на localhost'),('02-finished','звертання до бази за іменем контейнера mongodb')],
 ['02-finished/app.js','02-finished/Dockerfile'],
 '''docker network create favorites-net
docker run -d --name mongodb --network favorites-net mongo
cd 02-finished
docker build -t favorites-node .
docker run -d --name favorites --network favorites-net --rm -p 3000:3000 favorites-node
# Postman / curl:
curl localhost:3000/movies
curl localhost:3000/favorites
docker network ls''',
 [('p1-movies.png','GET /movies — запит з контейнера в інтернет'),('p1-favorites.png','GET /favorites — дані з MongoDB'),('p1-network.png','docker network ls і запущені контейнери')],
 'В одній docker network контейнери бачать один одного за іменем: у рядку підключення замість localhost пишу mongodb. До хоста можна звертатись через host.docker.internal (на Linux треба --add-host=host.docker.internal:host-gateway).')

# ---------- 5 ----------
add(5, 'p1-goals-app', 'Мультиконтейнерний застосунок: MongoDB + Node + React',
 'Запустити три контейнери (база, backend, frontend) вручну через docker run, з мережею, томами і паролем для бази.',
 [('01-starting-setup','код без Docker'),('02-finished','Dockerfile для backend і frontend, .dockerignore')],
 ['02-finished/backend/Dockerfile','02-finished/frontend/Dockerfile','02-finished/backend/app.js'],
 '''docker network create goals-net
docker run --name mongodb -v data:/data/db --rm -d --network goals-net \\
  -e MONGO_INITDB_ROOT_USERNAME=root -e MONGO_INITDB_ROOT_PASSWORD=secret mongo

cd 02-finished/backend
docker build -t goals-node .
docker run --name goals-backend -v "$(pwd):/app" -v logs:/app/logs -v /app/node_modules \\
  -e MONGODB_USERNAME=root -d --rm -p 80:80 --network goals-net goals-node

cd ../frontend
docker build -t goals-react .
docker run -v "$(pwd)/src:/app/src" --name goals-frontend --rm -p 3000:3000 -it goals-react
# http://localhost:3000''',
 [('p1-browser.png','Застосунок Goals у браузері (додані цілі)'),('p1-ps.png','docker ps: три контейнери')],
 'Frontend працює в браузері, тому звертається до backend через localhost:80 (опублікований порт), а backend до бази — за іменем контейнера в мережі. Дані бази зберігаються в named volume data.')

# ---------- 6 ----------
add(6, 'p1-goals-compose', 'Той самий застосунок через Docker Compose',
 'Замінити довгі docker run одним файлом docker-compose.yaml.',
 [('01-starting-setup','Dockerfile-и без compose'),('02-finished','docker-compose.yaml, env файли')],
 ['02-finished/docker-compose.yaml','02-finished/env/mongo.env','02-finished/env/backend.env'],
 '''cd 02-finished
docker compose up -d --build
docker compose ps
# http://localhost:3000
docker compose down       # -v щоб видалити і томи''',
 [('p1-up.png','docker compose up -d --build'),('p1-ps.png','docker compose ps: три сервіси mongodb, backend, frontend'),('p1-browser.png','Застосунок у браузері')],
 'Compose сам створює мережу для всіх сервісів, імена сервісів працюють як адреси. depends_on задає порядок запуску. stdin_open і tty — те саме що -it.')

# ---------- 7 ----------
add(7, 'p1-npm-utility', 'Utility container для npm',
 'Створити package.json і встановити пакет, не встановлюючи Node.js на свій комп\'ютер — тільки через контейнер.',
 [('01-docker-exec','docker exec і перевизначення CMD'),('02-node-util','образ з ENTRYPOINT ["npm"]'),('03-compose','те саме через docker compose run')],
 ['02-node-util/Dockerfile','02-node-util/commands.txt','03-compose/docker-compose.yaml','03-compose/commands.txt'],
 '''cd 02-node-util
docker build -t mynpm .
docker run -it --rm -v "$(pwd)":/app mynpm init -y
docker run -it --rm -v "$(pwd)":/app mynpm install express --save
sudo chown -R $USER:$USER .

cd ../03-compose
docker compose run --rm npm init -y''',
 [('p1-exec.png','docker exec у запущеному контейнері node-test'),('p1-init.png','Збірка образу mynpm і npm init через utility container'),('p1-install.png','npm install express через контейнер, package.json на диску, chown'),('p1-compose.png','docker compose run --rm npm init: файл створено від root')],
 'ENTRYPOINT задає команду, а все що після імені образу додається до неї. CMD навпаки замінюється повністю. На Linux файли з контейнера створюються від root — довелось робити chown.')

# ---------- 8 ----------
add(8, 'p1-laravel', 'Laravel: Nginx + PHP + MySQL + Composer',
 'Підняти середовище для Laravel без встановлення PHP, Composer і MySQL на комп\'ютер.',
 [('01-added-nginx','сервіс nginx'),('02-composer-and-main-app-containers','php, mysql, composer'),('03-finished','artisan, npm, nginx.dockerfile'),('04-fixed','виправлені права (користувач laravel)')],
 ['04-fixed/docker-compose.yaml','04-fixed/dockerfiles/php.dockerfile','04-fixed/dockerfiles/composer.dockerfile','04-fixed/nginx/nginx.conf'],
 '''cd 04-fixed
rm src/.gitkeep        # composer ставить проєкт тільки в порожню папку
# Laravel 9 з курсу новий composer не ставить (пакети з вразливостями),
# тому php.dockerfile оновив до php:8.4 і ставлю актуальний Laravel
docker compose run --rm composer create-project --prefer-dist laravel/laravel .
# налаштування бази в src/.env (за замовчуванням там sqlite)
sed -i -E -e 's/^#? *DB_CONNECTION=.*/DB_CONNECTION=mysql/' -e 's/^#? *DB_HOST=.*/DB_HOST=mysql/' -e 's/^#? *DB_PORT=.*/DB_PORT=3306/' -e 's/^#? *DB_DATABASE=.*/DB_DATABASE=homestead/' -e 's/^#? *DB_USERNAME=.*/DB_USERNAME=homestead/' -e 's/^#? *DB_PASSWORD=.*/DB_PASSWORD=secret/' src/.env
docker compose up -d --build server
docker compose ps
docker compose run --rm artisan migrate
# http://localhost:8000
docker compose down''',
 [('p1-composer.png','composer create-project через utility container'),('p1-ps.png','docker compose up -d --build server і docker compose ps'),('p1-migrate.png','artisan migrate: таблиці створені в MySQL'),('p1-laravel.png','Стартова сторінка Laravel: http://localhost:8000')],
 'Тут два типи контейнерів: застосунок (server, php, mysql) і утиліти (composer, artisan, npm), які запускаються через docker compose run. Код Laravel у папці src підключений bind mount-ом. Laravel 9 з курсу сучасний composer не встановив, бо в його залежностях є відомі вразливості, тому оновив образ PHP до 8.4 і поставив актуальний Laravel 13 — решта конфігурації та сама.')

# ---------- 9 ----------
add(9, 'p1-single-container', 'Один контейнер: підготовка до деплою',
 'У курсі цей застосунок розгортається на AWS EC2. Без AWS запускаю той самий образ локально, як на сервері (без bind mount).',
 [('01-starting-setup','застосунок'),('02-deployed-to-ec2','.dockerignore'),('03-final-single-container-example','фінальний варіант')],
 ['03-final-single-container-example/Dockerfile','03-final-single-container-example/app.js'],
 '''cd 03-final-single-container-example
docker build -t node-dep-example .
docker run -d --rm --name node-dep -p 80:80 node-dep-example
# http://localhost
# в курсі далі: docker push на Docker Hub, на EC2 docker run з цього образу''',
 [('p1-browser.png','Застосунок у браузері'),('p1-terminal.png','Збірка і запуск')],
 'Для продакшну код копіюється в образ (COPY), bind mount не використовується. На сервер переноситься тільки образ.')

add(9, 'p2-multi-container', 'Node + MongoDB (етап ECS)',
 'Backend і MongoDB. В курсі це два контейнери в одному ECS task. Локально запускаю через docker compose.',
 [('04-multi-container-starting-setup','backend + mongodb, compose'),('05-ecs-two-containers-node-mongo','адреса бази через змінну MONGODB_URL')],
 ['05-ecs-two-containers-node-mongo/docker-compose.yaml','05-ecs-two-containers-node-mongo/backend/Dockerfile','05-ecs-two-containers-node-mongo/env/backend.env'],
 '''cd 05-ecs-two-containers-node-mongo
docker compose up -d --build
curl localhost/goals
docker compose down''',
 [('p2-ps.png','docker compose up і docker compose ps: backend і mongodb'),('p2-goals.png','GET /goals у браузері')],
 'Адресу бази винесли в змінну MONGODB_URL: в compose це mongodb, а в ECS контейнери одного task бачать один одного через localhost.')

add(9, 'p3-atlas-and-frontend', 'MongoDB Atlas і frontend (код курсу)',
 'Оригінальні кроки курсу: перехід на MongoDB Atlas, frontend з multi-stage build, деплой у кілька ECS tasks. Паролі викладача від бази прибрав (<USER>, <PASSWORD>, <CLUSTER>). Без AWS і Atlas цей варіант не запускається, локальна версія — завдання № 4.',
 [('06-switched-to-mongodb-atlas','рядок підключення mongodb+srv'),('07-added-frontend-project','frontend'),('08-deployed-to-multiple-tasks','адреса load balancer у frontend'),('09-finished','Dockerfile.prod (multi-stage)')],
 ['09-finished/frontend/Dockerfile.prod','09-finished/env/backend.env'],
 '',
 [],
 'Multi-stage build: на першому етапі node збирає React (npm run build), на другому в образ nginx копіюється тільки папка build. Образ виходить маленький і без node.')

add(9, 'p4-local-run', 'Локальний запуск замість AWS',
 'Зібрати все з кроку 09 і запустити у себе: MongoDB в контейнері замість Atlas, frontend production-збірка в nginx замість ECS.',
 [('.','копія 09-finished з моїми змінами: mongodb:// замість mongodb+srv, localhost замість адреси load balancer, сервіс mongodb у compose')],
 ['docker-compose.yaml','backend/app.js','frontend/Dockerfile.prod'],
 '''cd p4-local-run
docker compose up -d --build
docker compose ps
# frontend: http://localhost:3000  backend: http://localhost/goals
docker compose logs backend
docker compose down''',
 [('p4-browser.png','Production frontend (nginx) у браузері'),('p4-ps.png','docker compose ps: mongodb, backend, frontend')],
 'Так перевірив, що образи для продакшну працюють. Різниця з курсом тільки в тому, де вони запущені: замість ECS — мій комп\'ютер, замість Atlas — контейнер mongo.')

# ---------- 11 ----------
add(11, 'p1-minikube-setup', 'Встановлення minikube і kubectl',
 'Підготувати локальний кластер Kubernetes для наступних розділів.',
 [('.','install.sh і commands.txt')],
 ['install.sh','commands.txt'],
 '''bash install.sh
minikube start --driver=docker
minikube status
kubectl get nodes
minikube dashboard''',
 [('p1-status.png','minikube status і kubectl get nodes'),('p1-dashboard.png','minikube dashboard')],
 'minikube створює кластер з одного вузла всередині Docker, для навчання цього досить. kubectl — програма, через яку я керую кластером.')

# ---------- 12 ----------
add(12, 'p1-imperative', 'Імперативний підхід',
 'Створити deployment і service командами kubectl, масштабувати, оновити образ і відкотити.',
 [('01-starting-setup','застосунок і Dockerfile')],
 ['01-starting-setup/app.js','01-starting-setup/Dockerfile'],
 '''cd 01-starting-setup
docker build -t kub-first-app:1 .
minikube image load kub-first-app:1
kubectl create deployment first-app --image=kub-first-app:1
kubectl get deployments,pods
kubectl expose deployment first-app --type=LoadBalancer --port=8080
minikube service first-app --url
kubectl scale deployment/first-app --replicas=3
docker build -t kub-first-app:2 .
minikube image load kub-first-app:2
kubectl set image deployment/first-app kub-first-app=kub-first-app:2
kubectl rollout status deployment/first-app
kubectl rollout undo deployment/first-app
kubectl rollout history deployment/first-app''',
 [('p1-build.png','Збірка образу і minikube image load'),('p1-get.png','kubectl create deployment / expose, get deployments, pods, services'),('p1-browser.png','Застосунок через minikube service --url'),('p1-error.png','Після /error контейнер падає'),('p1-scale.png','RESTARTS 2: Kubernetes перезапустив под; 3 репліки після scale'),('p1-rollout.png','set image, rollout status, history, undo')],
 'Deployment стежить за подами: якщо под впаде (/error), Kubernetes його перезапустить. Service дає постійну адресу, бо IP подів міняються.')

add(12, 'p2-declarative', 'Декларативний підхід (YAML)',
 'Описати deployment і service у файлах і застосувати їх через kubectl apply.',
 [('02-declarative-approach-basics','deployment.yaml і service.yaml'),('03-merging-config-files','все в одному master-deployment.yaml')],
 ['02-declarative-approach-basics/deployment.yaml','02-declarative-approach-basics/service.yaml'],
 '''kubectl delete deployment first-app; kubectl delete service first-app
cd 02-declarative-approach-basics
docker build -t kub-first-app:2 .
minikube image load kub-first-app:2
kubectl apply -f deployment.yaml -f service.yaml
minikube service backend --url
kubectl delete -f deployment.yaml -f service.yaml''',
 [('p2-apply.png','kubectl apply -f deployment.yaml -f service.yaml'),('p2-browser.png','Застосунок у браузері'),('p2-merged.png','Все в одному master-deployment.yaml')],
 'Перевага YAML: конфігурацію видно і її можна тримати в git. Зміни роблю у файлі і ще раз kubectl apply.')

add(12, 'p3-labels-selectors', 'Labels, selectors і liveness probe',
 'Видаляти ресурси за мітками і налаштувати перевірку живучості контейнера.',
 [('04-more-on-labels-and-selectors','мітка group: example, matchLabels'),('05-finished','livenessProbe, imagePullPolicy')],
 ['05-finished/deployment.yaml','05-finished/service.yaml'],
 '''cd 05-finished
kubectl apply -f deployment.yaml -f service.yaml
kubectl get pods
kubectl delete deployments,services -l group=example''',
 [('p3-pods.png','Вибір і видалення за міткою group=example, liveness probe в describe')],
 'Selector у deployment і service визначає, які поди їм належать. Liveness probe кожні 10 с робить GET / і перезапускає контейнер, якщо він не відповідає.')

# ---------- 13 ----------
add(13, 'p1-deployment-service', 'Застосунок story у Kubernetes',
 'Застосунок пише і читає текст з файлу. Спочатку без томів — дані зникають при перезапуску контейнера.',
 [('01-starting-setup','застосунок, docker-compose.yaml'),('02-deployment-and-service','deployment і service')],
 ['02-deployment-and-service/app.js','02-deployment-and-service/deployment.yaml'],
 '''cd 02-deployment-and-service
docker build -t kub-data-demo:latest .
minikube image load kub-data-demo:latest
kubectl apply -f service.yaml -f deployment.yaml
URL=$(minikube service story-service --url)
curl -X POST $URL/story -H "Content-Type: application/json" -d '{"text":"Hello"}'; echo
curl $URL/story; echo
kubectl delete pod -l app=story''',
 [('p1-postman.png','POST і GET /story; після видалення пода текст зник')],
 'Без томів після перезапуску контейнера (наприклад через /error) текст пропадає.')

add(13, 'p2-emptydir-hostpath', 'emptyDir і hostPath',
 'Підключити том до поду, щоб дані переживали перезапуск контейнера.',
 [('03-first-volume','emptyDir'),('04-hostpath','hostPath')],
 ['03-first-volume/deployment.yaml','04-hostpath/deployment.yaml'],
 '''cd 04-hostpath
docker build -t kub-data-demo:1 .
minikube image load kub-data-demo:1
kubectl apply -f deployment.yaml
minikube service story-service --url''',
 [('p2-story.png','hostPath: після /error (RESTARTS 1) текст на місці')],
 'emptyDir живе стільки, скільки под, і не спільний для кількох реплік. hostPath — папка на вузлі, спільна для подів на цьому вузлі.')

add(13, 'p3-pv-pvc', 'Persistent Volume і Persistent Volume Claim',
 'Винести том з поду в окремий ресурс кластера.',
 [('05-pv-and-pvc','host-pv.yaml, host-pvc.yaml')],
 ['05-pv-and-pvc/host-pv.yaml','05-pv-and-pvc/host-pvc.yaml','05-pv-and-pvc/deployment.yaml'],
 '''cd 05-pv-and-pvc
kubectl get sc
kubectl apply -f host-pv.yaml -f host-pvc.yaml -f deployment.yaml
kubectl get pv,pvc''',
 [('p3-pv.png','kubectl get pv,pvc: статус Bound'),('p3-story.png','Запис і читання через PVC')],
 'PV — це сам том (тут hostPath в minikube), PVC — запит поду на том. Под не залежить від того, де фізично лежать дані.')

add(13, 'p4-env-configmap', 'Змінні оточення і ConfigMap',
 'Папку для файлу задати через змінну оточення з ConfigMap.',
 [('06-env','змінна STORY_FOLDER'),('07-finished','ConfigMap data-store-env')],
 ['07-finished/environment.yaml','07-finished/deployment.yaml'],
 '''cd 07-finished
docker build -t kub-data-demo:2 .
minikube image load kub-data-demo:2
kubectl apply -f environment.yaml -f deployment.yaml
kubectl get configmap''',
 [('p4-configmap.png','kubectl get / describe configmap'),('p4-story.png','Застосунок з папкою з ConfigMap, дані з тому збереглись')],
 'ConfigMap дозволяє міняти налаштування без перезбірки образу.')

# ---------- 14 ----------
add(14, 'p1-users-service', 'Users API у кластері',
 'Три сервіси: auth, users, tasks. Спочатку запускаю users з заглушкою замість auth.',
 [('01-starting-setup','три API, docker-compose.yaml'),('02-dummy-user-service','users-deployment і users-service')],
 ['02-dummy-user-service/kubernetes/users-deployment.yaml','02-dummy-user-service/kubernetes/users-service.yaml'],
 '''cd 01-starting-setup && docker compose up -d --build && docker compose down
cd ../02-dummy-user-service/users-api
docker build -t kub-demo-users:latest .
minikube image load kub-demo-users:latest
cd ../kubernetes
kubectl apply -f users-service.yaml -f users-deployment.yaml
minikube service users-service --url
# POST /signup, POST /login''',
 [('p1-login.png','POST /login до users-service')],
 'Спочатку перевірив все через docker compose, потім переніс users у кластер.')

add(14, 'p2-pod-internal', 'Два контейнери в одному поді',
 'Auth і users в одному поді спілкуються через localhost.',
 [('03-pod-internal','AUTH_ADDRESS=localhost')],
 ['03-pod-internal/kubernetes/users-deployment.yaml'],
 '''cd 03-pod-internal
docker build -t kub-demo-auth:latest auth-api
minikube image load kub-demo-auth:latest
docker build -t kub-demo-users:latest users-api
minikube image load kub-demo-users:latest
kubectl apply -f kubernetes/users-deployment.yaml''',
 [('p2-pod.png','kubectl get pods: под 2/2 контейнери')],
 'Контейнери одного поду ділять мережу, тому адреса — localhost.')

add(14, 'p3-dns-names', 'Зв\'язок між подами через Service і DNS',
 'Кожен API в окремому поді, звертання за доменним іменем сервісу.',
 [('04-automatic-domain-names','auth-service.default'),('05-all-services-connected','підключено tasks')],
 ['05-all-services-connected/kubernetes/users-deployment.yaml','05-all-services-connected/kubernetes/auth-service.yaml','05-all-services-connected/kubernetes/tasks-deployment.yaml'],
 '''cd 05-all-services-connected
docker build -t kub-demo-auth:latest auth-api
minikube image load kub-demo-auth:latest
docker build -t kub-demo-users:latest users-api
minikube image load kub-demo-users:latest
docker build -t kub-demo-tasks:latest tasks-api
minikube image load kub-demo-tasks:latest
kubectl apply -f kubernetes/
T=$(minikube service tasks-service --url)
curl -X POST $T/tasks -H "Content-Type: application/json" -H "Authorization: Bearer abc" -d '{"title":"Learn K8s","text":"Networking"}'; echo
curl $T/tasks -H "Authorization: Bearer abc"; echo''',
 [('p3-services.png','kubectl get services'),('p3-tasks.png','GET /tasks')],
 'Kubernetes створює змінні типу AUTH_SERVICE_SERVICE_HOST, але зручніше DNS: auth-service.default (ім\'я сервісу.namespace). auth-service має тип ClusterIP — ззовні недоступний. В архіві курсу не було папки tasks/ для файлу задач (zip не зберігає порожні папки), тому спочатку tasks-api не міг зберегти задачу — додав папку tasks з порожнім tasks.txt і перезібрав образ.')

add(14, 'p4-frontend', 'Frontend і reverse proxy',
 'React frontend у кластері, nginx перенаправляє /api на tasks-service.',
 [('06-added-frontend','frontend'),('07-finished','frontend-deployment, frontend-service, nginx.conf з proxy_pass')],
 ['07-finished/frontend/conf/nginx.conf','07-finished/frontend/Dockerfile','07-finished/kubernetes/frontend-deployment.yaml'],
 '''cd 07-finished
docker build -t kub-demo-frontend:latest frontend
minikube image load kub-demo-frontend:latest
kubectl apply -f kubernetes/
minikube service frontend-service''',
 [('p4-browser.png','Frontend з задачами в браузері'),('p4-pods.png','kubectl get pods,services')],
 'Код frontend виконується в браузері, тому він не знає імен сервісів кластера. Тому запити йдуть на /api того ж nginx, а nginx уже всередині кластера передає їх на tasks-service.default.')

# ---------- 15 ----------
add(15, 'p1-users-auth', 'Users і auth (код курсу для EKS)',
 'Оригінальний код курсу. Users API використовує MongoDB Atlas. Паролі прибрані.',
 [('01-starting-setup','users-api, auth-api, kubernetes/*.yaml')],
 ['01-starting-setup/kubernetes/users.yaml','01-starting-setup/kubernetes/auth.yaml'],
 '', [], 'У курсі це застосовується в кластер AWS EKS через kubectl, LoadBalancer отримує адресу від AWS.')

add(15, 'p2-volumes-efs', 'Томи з AWS EFS (код курсу)',
 'Оригінальний код курсу: StorageClass efs-sc, PV з CSI драйвером EFS, PVC.',
 [('02-added-efs-volume','PV/PVC на EFS'),('03-read-write-to-fs','users-api пише лог у /app/users'),('04-volumes-finished','фінал')],
 ['04-volumes-finished/kubernetes/users.yaml'],
 '', [], 'EFS — мережевий диск AWS, доступний з усіх вузлів (ReadWriteMany). Локально його замінює hostPath.')

add(15, 'p3-tasks-service', 'Tasks service (код курсу)',
 'Оригінальний код курсу з третім сервісом tasks.',
 [('05-added-tasks-service','tasks-api'),('06-finished','фінал')],
 ['06-finished/kubernetes/tasks.yaml'],
 '', [], 'Це фінальна версія для EKS, локальний запуск — завдання № 4.')

add(15, 'p4-local-minikube', 'Локальний деплой у minikube замість EKS',
 'Запустити фінальний застосунок розділу у minikube: MongoDB в кластері замість Atlas, hostPath PV замість EFS, образи зібрані в minikube.',
 [('.','копія 06-finished з моїми змінами: kubernetes/mongodb.yaml, users.yaml без EFS, imagePullPolicy: Never, локальна база в docker-compose.yaml')],
 ['kubernetes/mongodb.yaml','kubernetes/users.yaml','kubernetes/tasks.yaml','docker-compose.yaml'],
 '''cd p4-local-minikube
docker build -t kub-dep-auth:1 auth-api
docker build -t kub-dep-users:1 users-api
docker build -t kub-dep-tasks:1 tasks-api
minikube image load kub-dep-auth:1
minikube image load kub-dep-users:1
minikube image load kub-dep-tasks:1
kubectl apply -f kubernetes/
kubectl get pods,svc,pv,pvc
U=$(minikube service users-service --url)
T=$(minikube service tasks-service --url)
curl -X POST $U/signup -H "Content-Type: application/json" -d '{"email":"vlad@test.com","password":"testers123"}'
TOKEN=$(curl -s -X POST $U/login -H "Content-Type: application/json" -d '{"email":"vlad@test.com","password":"testers123"}' | sed -E 's/.*"token":"([^"]+)".*/\\1/')
curl -X POST $T/tasks -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" -d '{"title":"Finish course","text":"Deployed to minikube"}'
curl $T/tasks -H "Authorization: Bearer $TOKEN"
curl $U/logs
kubectl delete -f kubernetes/''',
 [('p4-build.png','Збірка трьох образів'),('p4-get.png','kubectl apply і get pods,svc,pv,pvc: PV/PVC Bound'),('p4-signup.png','POST /signup і /login, JWT токен'),('p4-tasks.png','POST і GET /tasks з токеном, журнал /logs з постійного тому')],
 'Конфігурація майже та сама, що для EKS. Змінились тільки те, що залежить від AWS: сховище (EFS -> hostPath), база (Atlas -> mongo в кластері) і звідки беруться образи.')
