// Файл згенерований з репозиторію docker-k8s-practice (tools/gen.py)
// Щоб додати скріншот тесту: додати {src, caption} у tests потрібного розділу
const CERT = {
  "number": "UC-450e3bf8-6f5e-45bc-a67d-1ad48c00ce84",
  "url": "ude.my/UC-450e3bf8-6f5e-45bc-a67d-1ad48c00ce84",
  "date": "6 грудня 2026",
  "duration": "23,5 год"
};

const SECTIONS = [
 {
  "title": "Getting Started",
  "topics": [
   "Що таке Docker і навіщо потрібні контейнери",
   "Контейнери та віртуальні машини: у чому різниця",
   "Встановлення Docker",
   "Перший застосунок у контейнері",
   "Огляд курсу та інструментів (VS Code, Docker Desktop / Docker Engine)"
  ],
  "notes": "",
  "practicals": [
   {
    "title": "Перший застосунок у Docker",
    "task": "Запустити простий Node.js застосунок (express) у контейнері.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-01-getting-started/p1-first-demo",
    "steps": [
     {
      "dir": "01-starting-setup",
      "desc": "код без Docker"
     },
     {
      "dir": "02-dockerized",
      "desc": "додано Dockerfile"
     }
    ],
    "files": [
     {
      "name": "02-dockerized/app.mjs",
      "code": "import express from 'express';\n\nimport connectToDatabase from './helpers.mjs'\n\nconst app = express();\n\napp.get('/', (req, res) => {\n  res.send('<h2>Hi there!</h2>');\n});\n\nawait connectToDatabase();\n\napp.listen(3000);\n"
     },
     {
      "name": "02-dockerized/Dockerfile",
      "code": "FROM node:14\n\nWORKDIR /app\n\nCOPY package.json .\n\nRUN npm install\n\nCOPY . .\n\nEXPOSE 3000\n\nCMD [ \"node\", \"app.mjs\" ]"
     }
    ],
    "commands": "cd 02-dockerized\ndocker build .\ndocker run -p 3000:3000 <IMAGE_ID>\n# http://localhost:3000\ndocker ps\ndocker stop <CONTAINER>",
    "screenshots": [
     {
      "src": "img/s01/p1-browser.png",
      "caption": "Застосунок у браузері: http://localhost:3000"
     },
     {
      "src": "img/s01/p1-terminal.png",
      "caption": "docker build і docker run"
     }
    ],
    "conclusion": "Зібрав перший образ і запустив контейнер. Порт 3000 треба пробросити через -p, інакше застосунок з браузера не відкриється."
   }
  ],
  "tests": [
   {
    "src": "img/s01/test1.png",
    "caption": "Тест розділу 1"
   }
  ]
 },
 {
  "title": "Docker Images & Containers: The Core Building Blocks",
  "topics": [
   "Образи (images) і контейнери (containers)",
   "Готові образи з Docker Hub (node, python)",
   "Власний образ: Dockerfile (FROM, WORKDIR, COPY, RUN, EXPOSE, CMD)",
   "Шари образу та кешування",
   "Запуск, зупинка, перезапуск: docker run, stop, start, attach, logs",
   "Інтерактивний режим (-it)",
   "Видалення контейнерів і образів, --rm, docker image inspect, docker cp",
   "Імена та теги, docker push / pull"
  ],
  "notes": "",
  "practicals": [
   {
    "title": "Власний образ для Node.js застосунку",
    "task": "Написати Dockerfile для застосунку «My Course Goal», запустити контейнер, керувати ним.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-02-images-containers/p1-nodejs-app",
    "steps": [
     {
      "dir": "01-starting-setup",
      "desc": "код застосунку"
     },
     {
      "dir": "02-first-dockerfile",
      "desc": "перший Dockerfile (COPY . /app)"
     },
     {
      "dir": "03-finished",
      "desc": "оптимізований Dockerfile: спочатку package.json і npm install, потім код — працює кеш шарів"
     }
    ],
    "files": [
     {
      "name": "03-finished/server.js",
      "code": "const express = require('express');\nconst bodyParser = require('body-parser');\n\nconst app = express();\n\nlet userGoal = 'Learn Docker!';\n\napp.use(\n  bodyParser.urlencoded({\n    extended: false,\n  })\n);\n\napp.use(express.static('public'));\n\napp.get('/', (req, res) => {\n  res.send(`\n    <html>\n      <head>\n        <link rel=\"stylesheet\" href=\"styles.css\">\n      </head>\n      <body>\n        <section>\n          <h2>My Course Goal</h2>\n          <h3>${userGoal}</h3>\n        </section>\n        <form action=\"/store-goal\" method=\"POST\">\n          <div class=\"form-control\">\n            <label>Course Goal</label>\n            <input type=\"text\" name=\"goal\">\n          </div>\n          <button>Set Course Goal</button>\n        </form>\n      </body>\n    </html>\n  `);\n});\n\napp.post('/store-goal', (req, res) => {\n  const enteredGoal = req.body.goal;\n  console.log(enteredGoal);\n  userGoal = enteredGoal;\n  res.redirect('/');\n});\n\napp.listen(80);\n"
     },
     {
      "name": "03-finished/Dockerfile",
      "code": "FROM node:12\n\nWORKDIR /app\n\nCOPY package.json /app\n\nRUN npm install\n\nCOPY . /app\n\nEXPOSE 80\n\nCMD [\"node\", \"server.js\"]"
     }
    ],
    "commands": "cd 03-finished\ndocker build -t goals:latest .\ndocker run -p 3000:80 -d --rm --name goalsapp goals:latest\n# http://localhost:3000\ndocker ps\ndocker logs goalsapp\ndocker stop goalsapp\ndocker image inspect goals:latest",
    "screenshots": [
     {
      "src": "img/s02/p1-browser.png",
      "caption": "Застосунок «My Course Goal» у браузері"
     },
     {
      "src": "img/s02/p1-terminal.png",
      "caption": "Збірка образу і запуск контейнера"
     }
    ],
    "conclusion": "Порядок інструкцій у Dockerfile важливий: якщо копіювати package.json і робити npm install до копіювання коду, то при зміні коду npm install не виконується повторно (береться з кешу)."
   },
   {
    "title": "Python застосунок в інтерактивному режимі",
    "task": "Запустити Python скрипт, який генерує випадкове число, в контейнері. Скрипт читає дані з клавіатури.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-02-images-containers/p2-python-app",
    "steps": [
     {
      "dir": "01-starting-setup",
      "desc": "скрипт rng.py"
     },
     {
      "dir": "02-finished",
      "desc": "Dockerfile"
     }
    ],
    "files": [
     {
      "name": "02-finished/rng.py",
      "code": "from random import randint\n\nmin_number = int(input('Please enter the min number: '))\nmax_number = int(input('Please enter the max number: '))\n\nif (max_number < min_number): \n  print('Invalid input - shutting down...')\nelse:\n  rnd_number = randint(min_number, max_number)\n  print(rnd_number)\n\n"
     },
     {
      "name": "02-finished/Dockerfile",
      "code": "FROM python\n\nWORKDIR /app\n\nCOPY . /app\n\nCMD [ \"python\", \"rng.py\" ]"
     }
    ],
    "commands": "cd 02-finished\ndocker build -t rng .\ndocker run -it --rm rng\n# або перезапуск зупиненого контейнера з підключенням:\ndocker start -ai <CONTAINER>",
    "screenshots": [
     {
      "src": "img/s02/p2-terminal.png",
      "caption": "Python контейнер у режимі -it"
     }
    ],
    "conclusion": "Без -it контейнер не дає ввести дані і одразу падає. -i тримає STDIN відкритим, -t дає термінал."
   },
   {
    "title": "Завдання курсу: Dockerize BOTH apps",
    "task": "Створити образи для Node і Python застосунків, запустити контейнери, дати їм імена, зупинити і перезапустити, очистити все, перезібрати образи з тегами і запустити з --rm.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-02-images-containers/p3-assignment",
    "steps": [
     {
      "dir": "node-app",
      "desc": "Node застосунок + Dockerfile + .dockerignore"
     },
     {
      "dir": "python-app",
      "desc": "Python застосунок (BMI) + Dockerfile"
     },
     {
      "dir": "instructions.txt",
      "desc": "текст завдання"
     }
    ],
    "files": [
     {
      "name": "node-app/server.js",
      "code": "const express = require('express');\n\nconst app = express();\n\napp.get('/', (req, res) => {\n  res.send(`\n    <h1>Hello from inside the very basic Node app!</h1>\n  `);\n})\n\napp.listen(3000);"
     },
     {
      "name": "node-app/Dockerfile",
      "code": "FROM node:20-alpine\nWORKDIR /app\nCOPY package.json .\nRUN npm install\nCOPY . .\nEXPOSE 3000\nCMD [\"node\", \"server.js\"]\n"
     },
     {
      "name": "node-app/.dockerignore",
      "code": "node_modules\nDockerfile\n.dockerignore\n"
     },
     {
      "name": "python-app/Dockerfile",
      "code": "FROM python:3.12-slim\nWORKDIR /app\nCOPY bmi.py .\nCMD [\"python\", \"bmi.py\"]\n"
     }
    ],
    "commands": "# 1-2\ndocker build .            # у node-app і в python-app\ndocker images -a\ndocker run -p 3000:3000 <NODE_IMAGE>\ndocker run -it <PY_IMAGE>\n# 3\ndocker run -d -p 3000:3000 --name node-app <NODE_IMAGE>\ndocker run -it --name bmi-app <PY_IMAGE>\ndocker stop node-app\ndocker start node-app\ndocker start -ai bmi-app\n# 4\ndocker container prune\ndocker image prune -a\n# 5\ndocker build -t node-hello:1.0 .\ndocker build -t python-bmi:1.0 .\n# 6\ndocker run -d --rm -p 3000:3000 --name node-app node-hello:1.0\ndocker run -it --rm --name bmi-app python-bmi:1.0\ndocker stop node-app\ndocker ps -a",
    "screenshots": [
     {
      "src": "img/s02/p3-node-browser.png",
      "caption": "Крок 2: Node застосунок у браузері (http://localhost:3000)"
     },
     {
      "src": "img/s02/p3-bmi-terminal.png",
      "caption": "Крок 3: контейнер bmi-app (Python, режим -it)"
     },
     {
      "src": "img/s02/p3-ps.png",
      "caption": "Крок 3: docker ps -a, зупинка і перезапуск контейнерів за іменами"
     },
     {
      "src": "img/s02/p3-rm-browser.png",
      "caption": "Крок 6: контейнер з образу node-hello:1.0 (--rm) у браузері"
     }
    ],
    "conclusion": "Node застосунку потрібен проброс порту (-p 3000:3000), Python — режим -it, бо він читає дані через input(). На Docker 29 образи без імені не видно в docker images, треба -a. Node в контейнері не реагує на Ctrl+C, зупиняв через docker stop. Прапорець --rm видаляє контейнер одразу після зупинки."
   }
  ],
  "tests": [
   {
    "src": "img/s02/test1.png",
    "caption": "Тест розділу 2"
   }
  ]
 },
 {
  "title": "Managing Data & Working with Volumes",
  "topics": [
   "Дані застосунку, тимчасові та постійні дані",
   "Anonymous volumes і named volumes",
   "Bind mounts",
   "Комбінування томів, read-only томи",
   "nodemon для автоматичного перезапуску",
   "docker volume ls / inspect / rm / prune",
   ".dockerignore",
   "ARG і ENV, файл .env"
  ],
  "notes": "",
  "practicals": [
   {
    "title": "Named volume для збереження відгуків",
    "task": "Застосунок зберігає відгуки у файли в папці feedback. Треба щоб файли не зникали після видалення контейнера.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-03-volumes/p1-named-volumes",
    "steps": [
     {
      "dir": "01-starting-setup",
      "desc": "застосунок feedback"
     },
     {
      "dir": "02-added-dockerfile",
      "desc": "Dockerfile"
     },
     {
      "dir": "03-adj-node-code",
      "desc": "rename замінено на copyFile + unlink (rename не працює між різними томами)"
     }
    ],
    "files": [
     {
      "name": "03-adj-node-code/server.js",
      "code": "const fs = require('fs').promises;\nconst exists = require('fs').exists;\nconst path = require('path');\n\nconst express = require('express');\nconst bodyParser = require('body-parser');\n\nconst app = express();\n\napp.use(bodyParser.urlencoded({ extended: false }));\n\napp.use(express.static('public'));\napp.use('/feedback', express.static('feedback'));\n\napp.get('/', (req, res) => {\n  const filePath = path.join(__dirname, 'pages', 'feedback.html');\n  res.sendFile(filePath);\n});\n\napp.get('/exists', (req, res) => {\n  const filePath = path.join(__dirname, 'pages', 'exists.html');\n  res.sendFile(filePath);\n});\n\napp.post('/create', async (req, res) => {\n  const title = req.body.title;\n  const content = req.body.text;\n\n  const adjTitle = title.toLowerCase();\n\n  const tempFilePath = path.join(__dirname, 'temp', adjTitle + '.txt');\n  const finalFilePath = path.join(__dirname, 'feedback', adjTitle + '.txt');\n\n  await fs.writeFile(tempFilePath, content);\n  exists(finalFilePath, async (exists) => {\n    if (exists) {\n      res.redirect('/exists');\n    } else {\n      await fs.copyFile(tempFilePath, finalFilePath);\n      await fs.unlink(tempFilePath);\n      res.redirect('/');\n    }\n  });\n});\n\napp.listen(80);\n"
     },
     {
      "name": "03-adj-node-code/Dockerfile",
      "code": "FROM node:14\n\nWORKDIR /app\n\nCOPY package.json .\n\nRUN npm install\n\nCOPY . .\n\nEXPOSE 80\n\nCMD [ \"node\", \"server.js\" ]"
     }
    ],
    "commands": "cd 03-adj-node-code\ndocker build -t feedback-node:volumes .\ndocker run -d -p 3000:80 --rm --name feedback-app -v feedback:/app/feedback feedback-node:volumes\n# http://localhost:3000 -> додати відгук, відкрити /feedback/<title>.txt\ndocker stop feedback-app\n# запускаю знову з тим самим томом - файл на місці\ndocker run -d -p 3000:80 --rm --name feedback-app -v feedback:/app/feedback feedback-node:volumes\ndocker volume ls",
    "screenshots": [
     {
      "src": "img/s03/p1-browser.png",
      "caption": "Форма відгуку в браузері"
     },
     {
      "src": "img/s03/p1-file.png",
      "caption": "Збережений файл /feedback/... після перезапуску контейнера"
     },
     {
      "src": "img/s03/p1-volume-ls.png",
      "caption": "docker volume ls"
     }
    ],
    "conclusion": "Anonymous volume видаляється разом з контейнером (якщо --rm), а named volume лишається і його можна підключити до нового контейнера."
   },
   {
    "title": "Bind mount, nodemon і анонімні томи",
    "task": "Зробити так, щоб зміни в коді на моєму диску одразу були видні в контейнері, без перезбірки образу.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-03-volumes/p2-bind-mounts",
    "steps": [
     {
      "dir": "04-added-nodemon",
      "desc": "додано nodemon (npm start)"
     },
     {
      "dir": "05-temporary-anonymous-volume",
      "desc": "VOLUME [\"/temp\"] в Dockerfile"
     },
     {
      "dir": "06-adjusted-dockerfile",
      "desc": "VOLUME прибрано, том задається в команді"
     }
    ],
    "files": [
     {
      "name": "06-adjusted-dockerfile/Dockerfile",
      "code": "FROM node:14\n\nWORKDIR /app\n\nCOPY package.json .\n\nRUN npm install\n\nCOPY . .\n\nEXPOSE 80\n\n# VOLUME [ \"/app/node_modules\" ]\n\nCMD [ \"npm\", \"start\" ]"
     },
     {
      "name": "06-adjusted-dockerfile/package.json",
      "code": "{\n  \"name\": \"data-volume-example\",\n  \"version\": \"1.0.0\",\n  \"description\": \"\",\n  \"main\": \"server.js\",\n  \"author\": \"Maximilian Schwarzmüller / Academind GmbH\",\n  \"license\": \"ISC\",\n  \"scripts\": {\n    \"start\": \"nodemon server.js\"\n  },\n  \"dependencies\": {\n    \"body-parser\": \"^1.19.0\",\n    \"express\": \"^4.17.1\"\n  },\n  \"devDependencies\": {\n    \"nodemon\": \"2.0.4\"\n  }\n}\n"
     }
    ],
    "commands": "cd 06-adjusted-dockerfile\ndocker build -t feedback-node:volumes .\ndocker run -d -p 3000:80 --rm --name feedback-app \\\n  -v feedback:/app/feedback \\\n  -v \"$(pwd):/app:ro\" \\\n  -v /app/temp \\\n  -v /app/node_modules \\\n  feedback-node:volumes\ndocker logs -f feedback-app\n# міняю pages/feedback.html -> оновлюю сторінку, зміни видно одразу",
    "screenshots": [
     {
      "src": "img/s03/p2-browser.png",
      "caption": "Змінена сторінка без перезбірки образу"
     },
     {
      "src": "img/s03/p2-logs.png",
      "caption": "Запуск контейнера з bind mount (:ro) і анонімними томами"
     }
    ],
    "conclusion": "Bind mount (-v \"$(pwd):/app\") підміняє папку в контейнері моєю. Щоб не затерти node_modules з образу, додається анонімний том -v /app/node_modules (довший шлях має пріоритет). :ro робить bind mount тільки для читання."
   },
   {
    "title": ".dockerignore, ARG і ENV",
    "task": "Не копіювати зайве в образ і зробити порт налаштовуваним через змінні.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-03-volumes/p3-dockerignore-args-env",
    "steps": [
     {
      "dir": "07-added-dockerignore",
      "desc": ".dockerignore"
     },
     {
      "dir": "08-args-and-env",
      "desc": "ARG DEFAULT_PORT, ENV PORT, файл .env"
     }
    ],
    "files": [
     {
      "name": "08-args-and-env/Dockerfile",
      "code": "FROM node:14\n\nWORKDIR /app\n\nCOPY package.json .\n\nRUN npm install\n\nCOPY . .\n\nARG DEFAULT_PORT=80\n\nENV PORT $DEFAULT_PORT\n\nEXPOSE $PORT\n\n# VOLUME [ \"/app/node_modules\" ]\n\nCMD [ \"npm\", \"start\" ]"
     },
     {
      "name": "08-args-and-env/.dockerignore",
      "code": "node_modules"
     },
     {
      "name": "08-args-and-env/.env",
      "code": "PORT=8000"
     }
    ],
    "commands": "cd 08-args-and-env\ndocker build -t feedback-node:web-app .\ndocker build -t feedback-node:dev --build-arg DEFAULT_PORT=8000 .\ndocker run -d --rm -p 3000:8000 --env-file ./.env --name feedback-app feedback-node:web-app\n# або: --env PORT=8000\ndocker image inspect feedback-node:dev",
    "screenshots": [
     {
      "src": "img/s03/p3-terminal.png",
      "caption": "Збірка з --build-arg і запуск з --env-file"
     },
     {
      "src": "img/s03/p3-browser.png",
      "caption": "Застосунок на порту з .env"
     }
    ],
    "conclusion": "ARG доступний тільки під час збірки образу, ENV — і в Dockerfile, і в запущеному застосунку. .dockerignore прибирає node_modules і т.д. з контексту збірки."
   }
  ],
  "tests": [
   {
    "src": "img/s03/test1.png",
    "caption": "Тест розділу 3"
   }
  ]
 },
 {
  "title": "Networking: (Cross-)Container Communication",
  "topics": [
   "Запити з контейнера в інтернет",
   "Запити з контейнера до хоста: host.docker.internal",
   "Зв'язок між контейнерами",
   "Docker networks: docker network create, --network",
   "Звернення до контейнера за іменем",
   "Мережеві драйвери"
  ],
  "notes": "",
  "practicals": [
   {
    "title": "Docker network: Node + MongoDB",
    "task": "Застосунок бере фільми зі swapi.dev (запит в інтернет) і зберігає улюблені в MongoDB, яка працює в окремому контейнері.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-04-networking/p1-container-network",
    "steps": [
     {
      "dir": "01-starting-setup",
      "desc": "MongoDB на localhost"
     },
     {
      "dir": "02-finished",
      "desc": "звертання до бази за іменем контейнера mongodb"
     }
    ],
    "files": [
     {
      "name": "02-finished/app.js",
      "code": "const express = require('express');\nconst bodyParser = require('body-parser');\nconst axios = require('axios').default;\nconst mongoose = require('mongoose');\n\nconst Favorite = require('./models/favorite');\n\nconst app = express();\n\napp.use(bodyParser.json());\n\napp.get('/favorites', async (req, res) => {\n  const favorites = await Favorite.find();\n  res.status(200).json({\n    favorites: favorites,\n  });\n});\n\napp.post('/favorites', async (req, res) => {\n  const favName = req.body.name;\n  const favType = req.body.type;\n  const favUrl = req.body.url;\n\n  try {\n    if (favType !== 'movie' && favType !== 'character') {\n      throw new Error('\"type\" should be \"movie\" or \"character\"!');\n    }\n    const existingFav = await Favorite.findOne({ name: favName });\n    if (existingFav) {\n      throw new Error('Favorite exists already!');\n    }\n  } catch (error) {\n    return res.status(500).json({ message: error.message });\n  }\n\n  const favorite = new Favorite({\n    name: favName,\n    type: favType,\n    url: favUrl,\n  });\n\n  try {\n    await favorite.save();\n    res\n      .status(201)\n      .json({ message: 'Favorite saved!', favorite: favorite.toObject() });\n  } catch (error) {\n    res.status(500).json({ message: 'Something went wrong.' });\n  }\n});\n\napp.get('/movies', async (req, res) => {\n  try {\n    const response = await axios.get('https://swapi.dev/api/films');\n    res.status(200).json({ movies: response.data });\n  } catch (error) {\n    res.status(500).json({ message: 'Something went wrong.' });\n  }\n});\n\napp.get('/people', async (req, res) => {\n  try {\n    const response = await axios.get('https://swapi.dev/api/people');\n    res.status(200).json({ people: response.data });\n  } catch (error) {\n    res.status(500).json({ message: 'Something went wrong.' });\n  }\n});\n\nmongoose.connect(\n  'mongodb://mongodb:27017/swfavorites',\n  { useNewUrlParser: true },\n  (err) => {\n    if (err) {\n      console.log(err);\n    } else {\n      app.listen(3000);\n    }\n  }\n);\n"
     },
     {
      "name": "02-finished/Dockerfile",
      "code": "FROM node\n\nWORKDIR /app\n\nCOPY package.json .\n\nRUN npm install\n\nCOPY . .\n\nEXPOSE 3000\n\nCMD [\"node\", \"app.js\"]"
     }
    ],
    "commands": "docker network create favorites-net\ndocker run -d --name mongodb --network favorites-net mongo\ncd 02-finished\ndocker build -t favorites-node .\ndocker run -d --name favorites --network favorites-net --rm -p 3000:3000 favorites-node\n# Postman / curl:\ncurl localhost:3000/movies\ncurl localhost:3000/favorites\ndocker network ls",
    "screenshots": [
     {
      "src": "img/s04/p1-movies.png",
      "caption": "GET /movies — запит з контейнера в інтернет"
     },
     {
      "src": "img/s04/p1-favorites.png",
      "caption": "GET /favorites — дані з MongoDB"
     },
     {
      "src": "img/s04/p1-network.png",
      "caption": "docker network ls і запущені контейнери"
     }
    ],
    "conclusion": "В одній docker network контейнери бачать один одного за іменем: у рядку підключення замість localhost пишу mongodb. До хоста можна звертатись через host.docker.internal (на Linux треба --add-host=host.docker.internal:host-gateway)."
   }
  ],
  "tests": [
   {
    "src": "img/s04/test1.png",
    "caption": "Тест розділу 4"
   }
  ]
 },
 {
  "title": "Building Multi-Container Applications with Docker",
  "topics": [
   "Демо-застосунок: MongoDB + Node API + React",
   "Контейнер з MongoDB",
   "Контейнер з Node backend",
   "Контейнер з React frontend",
   "Спільна мережа",
   "Збереження даних MongoDB і автентифікація",
   "Live reload коду через bind mount і nodemon"
  ],
  "notes": "",
  "practicals": [
   {
    "title": "Мультиконтейнерний застосунок: MongoDB + Node + React",
    "task": "Запустити три контейнери (база, backend, frontend) вручну через docker run, з мережею, томами і паролем для бази.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-05-multi-container/p1-goals-app",
    "steps": [
     {
      "dir": "01-starting-setup",
      "desc": "код без Docker"
     },
     {
      "dir": "02-finished",
      "desc": "Dockerfile для backend і frontend, .dockerignore"
     }
    ],
    "files": [
     {
      "name": "02-finished/backend/Dockerfile",
      "code": "FROM node\n\nWORKDIR /app\n\nCOPY package.json .\n\nRUN npm install\n\nCOPY . .\n\nEXPOSE 80\n\nENV MONGODB_USERNAME=root\nENV MONGODB_PASSWORD=secret\n\nCMD [\"npm\", \"start\"]"
     },
     {
      "name": "02-finished/frontend/Dockerfile",
      "code": "FROM node\n\nWORKDIR /app\n\nCOPY package.json .\n\nRUN npm install\n\nCOPY . .\n\nEXPOSE 3000\n\nCMD [ \"npm\", \"start\" ]"
     },
     {
      "name": "02-finished/backend/app.js",
      "code": "const fs = require('fs');\nconst path = require('path');\n\nconst express = require('express');\nconst mongoose = require('mongoose');\nconst bodyParser = require('body-parser');\nconst morgan = require('morgan');\n\nconst Goal = require('./models/goal');\n\nconst app = express();\n\nconst accessLogStream = fs.createWriteStream(\n  path.join(__dirname, 'logs', 'access.log'),\n  { flags: 'a' }\n);\n\napp.use(morgan('combined', { stream: accessLogStream }));\n\napp.use(bodyParser.json());\n\napp.use((req, res, next) => {\n  res.setHeader('Access-Control-Allow-Origin', '*');\n  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');\n  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');\n  next();\n});\n\napp.get('/goals', async (req, res) => {\n  console.log('TRYING TO FETCH GOALS');\n  try {\n    const goals = await Goal.find();\n    res.status(200).json({\n      goals: goals.map((goal) => ({\n        id: goal.id,\n        text: goal.text,\n      })),\n    });\n    console.log('FETCHED GOALS');\n  } catch (err) {\n    console.error('ERROR FETCHING GOALS');\n    console.error(err.message);\n    res.status(500).json({ message: 'Failed to load goals.' });\n  }\n});\n\napp.post('/goals', async (req, res) => {\n  console.log('TRYING TO STORE GOAL');\n  const goalText = req.body.text;\n\n  if (!goalText || goalText.trim().length === 0) {\n    console.log('INVALID INPUT - NO TEXT');\n    return res.status(422).json({ message: 'Invalid goal text.' });\n  }\n\n  const goal = new Goal({\n    text: goalText,\n  });\n\n  try {\n    await goal.save();\n    res\n      .status(201)\n      .json({ message: 'Goal saved', goal: { id: goal.id, text: goalText } });\n    console.log('STORED NEW GOAL');\n  } catch (err) {\n    console.error('ERROR FETCHING GOALS');\n    console.error(err.message);\n    res.status(500).json({ message: 'Failed to save goal.' });\n  }\n});\n\napp.delete('/goals/:id', async (req, res) => {\n  console.log('TRYING TO DELETE GOAL');\n  try {\n    await Goal.deleteOne({ _id: req.params.id });\n    res.status(200).json({ message: 'Deleted goal!' });\n    console.log('DELETED GOAL');\n  } catch (err) {\n    console.error('ERROR FETCHING GOALS');\n    console.error(err.message);\n    res.status(500).json({ message: 'Failed to delete goal.' });\n  }\n});\n\nmongoose.connect(\n  `mongodb://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@mongodb:27017/course-goals?authSource=admin`,\n  {\n    useNewUrlParser: true,\n    useUnifiedTopology: true,\n  },\n  (err) => {\n    if (err) {\n      console.error('FAILED TO CONNECT TO MONGODB');\n      console.error(err);\n    } else {\n      console.log('CONNECTED TO MONGODB!!');\n      app.listen(80);\n    }\n  }\n);\n"
     }
    ],
    "commands": "docker network create goals-net\ndocker run --name mongodb -v data:/data/db --rm -d --network goals-net \\\n  -e MONGO_INITDB_ROOT_USERNAME=root -e MONGO_INITDB_ROOT_PASSWORD=secret mongo\n\ncd 02-finished/backend\ndocker build -t goals-node .\ndocker run --name goals-backend -v \"$(pwd):/app\" -v logs:/app/logs -v /app/node_modules \\\n  -e MONGODB_USERNAME=root -d --rm -p 80:80 --network goals-net goals-node\n\ncd ../frontend\ndocker build -t goals-react .\ndocker run -v \"$(pwd)/src:/app/src\" --name goals-frontend --rm -p 3000:3000 -it goals-react\n# http://localhost:3000",
    "screenshots": [
     {
      "src": "img/s05/p1-browser.png",
      "caption": "Застосунок Goals у браузері (додані цілі)"
     },
     {
      "src": "img/s05/p1-ps.png",
      "caption": "docker ps: три контейнери"
     }
    ],
    "conclusion": "Frontend працює в браузері, тому звертається до backend через localhost:80 (опублікований порт), а backend до бази — за іменем контейнера в мережі. Дані бази зберігаються в named volume data."
   }
  ],
  "tests": []
 },
 {
  "title": "Docker Compose: Elegant Multi-Container Orchestration",
  "topics": [
   "Що таке Docker Compose",
   "docker-compose.yaml: services, volumes, env_file, depends_on",
   "docker compose up / down",
   "Збірка образів через Compose (build)",
   "Інтерактивні сервіси: stdin_open, tty",
   "Імена контейнерів"
  ],
  "notes": "",
  "practicals": [
   {
    "title": "Той самий застосунок через Docker Compose",
    "task": "Замінити довгі docker run одним файлом docker-compose.yaml.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-06-docker-compose/p1-goals-compose",
    "steps": [
     {
      "dir": "01-starting-setup",
      "desc": "Dockerfile-и без compose"
     },
     {
      "dir": "02-finished",
      "desc": "docker-compose.yaml, env файли"
     }
    ],
    "files": [
     {
      "name": "02-finished/docker-compose.yaml",
      "code": "version: \"3.8\"\nservices:\n  mongodb:\n    image: 'mongo:5' # версія 5, бо mongoose 5 у backend\n    volumes: \n      - data:/data/db\n    # environment: \n    #   MONGO_INITDB_ROOT_USERNAME: max\n    #   MONGO_INITDB_ROOT_PASSWORD: secret\n      # - MONGO_INITDB_ROOT_USERNAME=max\n    env_file: \n      - ./env/mongo.env\n  backend:\n    build: ./backend\n    # build:\n    #   context: ./backend\n    #   dockerfile: Dockerfile\n    #   args:\n    #     some-arg: 1\n    ports:\n      - '80:80'\n    volumes: \n      - logs:/app/logs\n      - ./backend:/app\n      - /app/node_modules\n    env_file: \n      - ./env/backend.env\n    depends_on:\n      - mongodb\n  frontend:\n    build: ./frontend\n    ports: \n      - '3000:3000'\n    volumes: \n      - ./frontend/src:/app/src\n    stdin_open: true\n    tty: true\n    depends_on: \n      - backend\n\nvolumes: \n  data:\n  logs:\n"
     },
     {
      "name": "02-finished/env/mongo.env",
      "code": "MONGO_INITDB_ROOT_USERNAME=max\nMONGO_INITDB_ROOT_PASSWORD=secret"
     },
     {
      "name": "02-finished/env/backend.env",
      "code": "MONGODB_USERNAME=max\nMONGODB_PASSWORD=secret"
     }
    ],
    "commands": "cd 02-finished\ndocker compose up -d --build\ndocker compose ps\n# http://localhost:3000\ndocker compose down       # -v щоб видалити і томи",
    "screenshots": [
     {
      "src": "img/s06/p1-up.png",
      "caption": "docker compose up -d --build"
     },
     {
      "src": "img/s06/p1-ps.png",
      "caption": "docker compose ps: три сервіси mongodb, backend, frontend"
     },
     {
      "src": "img/s06/p1-browser.png",
      "caption": "Застосунок у браузері"
     }
    ],
    "conclusion": "Compose сам створює мережу для всіх сервісів, імена сервісів працюють як адреси. depends_on задає порядок запуску. stdin_open і tty — те саме що -it."
   }
  ],
  "tests": [
   {
    "src": "img/s06/test1.png",
    "caption": "Тест розділу 6"
   }
  ]
 },
 {
  "title": "Working with \"Utility Containers\" & Executing Commands In Containers",
  "topics": [
   "Що таке utility containers",
   "docker exec",
   "Перевизначення CMD при запуску",
   "ENTRYPOINT",
   "docker compose run"
  ],
  "notes": "",
  "practicals": [
   {
    "title": "Utility container для npm",
    "task": "Створити package.json і встановити пакет, не встановлюючи Node.js на свій комп'ютер — тільки через контейнер.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-07-utility-containers/p1-npm-utility",
    "steps": [
     {
      "dir": "01-docker-exec",
      "desc": "docker exec і перевизначення CMD"
     },
     {
      "dir": "02-node-util",
      "desc": "образ з ENTRYPOINT [\"npm\"]"
     },
     {
      "dir": "03-compose",
      "desc": "те саме через docker compose run"
     }
    ],
    "files": [
     {
      "name": "02-node-util/Dockerfile",
      "code": "FROM node:14-alpine\n\nWORKDIR /app\n\n# все що допишу після імені образу піде як аргумент до npm\nENTRYPOINT [ \"npm\" ]\n"
     },
     {
      "name": "02-node-util/commands.txt",
      "code": "docker build -t mynpm .\n\n# bind mount поточної папки, щоб package.json з'явився у мене на диску\ndocker run -it -v \"$(pwd)\":/app mynpm init\ndocker run -it -v \"$(pwd)\":/app mynpm install express --save\n\n# на linux файли створюються від root, тому потім:\nsudo chown -R $USER:$USER .\n"
     },
     {
      "name": "03-compose/docker-compose.yaml",
      "code": "version: \"3.8\"\nservices:\n  npm:\n    build: ./\n    stdin_open: true\n    tty: true\n    volumes:\n      - ./:/app\n"
     },
     {
      "name": "03-compose/commands.txt",
      "code": "# docker compose up тут не підходить, бо треба передати команду\n# --rm щоб контейнер видалився після виконання\ndocker compose run --rm npm init\ndocker compose run --rm npm install express --save\n\nls\nsudo chown -R $USER:$USER .\n"
     }
    ],
    "commands": "cd 02-node-util\ndocker build -t mynpm .\ndocker run -it --rm -v \"$(pwd)\":/app mynpm init -y\ndocker run -it --rm -v \"$(pwd)\":/app mynpm install express --save\nsudo chown -R $USER:$USER .\n\ncd ../03-compose\ndocker compose run --rm npm init -y",
    "screenshots": [
     {
      "src": "img/s07/p1-exec.png",
      "caption": "docker exec у запущеному контейнері node-test"
     },
     {
      "src": "img/s07/p1-init.png",
      "caption": "Збірка образу mynpm і npm init через utility container"
     },
     {
      "src": "img/s07/p1-install.png",
      "caption": "npm install express через контейнер, package.json на диску, chown"
     },
     {
      "src": "img/s07/p1-compose.png",
      "caption": "docker compose run --rm npm init: файл створено від root"
     }
    ],
    "conclusion": "ENTRYPOINT задає команду, а все що після імені образу додається до неї. CMD навпаки замінюється повністю. На Linux файли з контейнера створюються від root — довелось робити chown."
   }
  ],
  "tests": []
 },
 {
  "title": "A More Complex Setup: A Laravel & PHP Dockerized Project",
  "topics": [
   "Цільова схема: Nginx + PHP + MySQL + Composer + Artisan + npm",
   "Сервіс Nginx",
   "Сервіс PHP",
   "Сервіс MySQL",
   "Composer utility container, створення проєкту Laravel",
   "Artisan і npm",
   "Bind mounts і COPY: коли що"
  ],
  "notes": "",
  "practicals": [
   {
    "title": "Laravel: Nginx + PHP + MySQL + Composer",
    "task": "Підняти середовище для Laravel без встановлення PHP, Composer і MySQL на комп'ютер.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-08-laravel/p1-laravel",
    "steps": [
     {
      "dir": "01-added-nginx",
      "desc": "сервіс nginx"
     },
     {
      "dir": "02-composer-and-main-app-containers",
      "desc": "php, mysql, composer"
     },
     {
      "dir": "03-finished",
      "desc": "artisan, npm, nginx.dockerfile"
     },
     {
      "dir": "04-fixed",
      "desc": "виправлені права (користувач laravel)"
     }
    ],
    "files": [
     {
      "name": "04-fixed/docker-compose.yaml",
      "code": "version: '3.8'\n\nservices:\n  server:\n    # image: 'nginx:stable-alpine'\n    build:\n      context: .\n      dockerfile: dockerfiles/nginx.dockerfile\n    ports:\n      - '8000:80'\n    volumes:\n      - ./src:/var/www/html\n      - ./nginx/nginx.conf:/etc/nginx/conf.d/default.conf:ro\n    depends_on:\n      - php\n      - mysql\n  php:\n    build:\n      context: .\n      dockerfile: dockerfiles/php.dockerfile\n    volumes:\n      - ./src:/var/www/html:delegated\n  mysql:\n    image: mysql:5.7\n    env_file:\n      - ./env/mysql.env\n  composer:\n    build:\n      context: ./dockerfiles\n      dockerfile: composer.dockerfile\n    volumes:\n      - ./src:/var/www/html\n  artisan:\n    build:\n      context: .\n      dockerfile: dockerfiles/php.dockerfile\n    volumes:\n      - ./src:/var/www/html\n    entrypoint: ['php', '/var/www/html/artisan']\n  npm:\n    image: node:14\n    working_dir: /var/www/html\n    entrypoint: ['npm']\n    volumes:\n      - ./src:/var/www/html\n"
     },
     {
      "name": "04-fixed/dockerfiles/php.dockerfile",
      "code": "FROM php:8.4-fpm-alpine\n# у курсі php:8.0, але новий Laravel без вразливостей потребує 8.2+\n \nWORKDIR /var/www/html\n \nCOPY src .\n \nRUN docker-php-ext-install pdo pdo_mysql\n \nRUN addgroup -g 1000 laravel && adduser -G laravel -g laravel -s /bin/sh -D laravel\n\nUSER laravel \n \n# RUN chown -R laravel:laravel ."
     },
     {
      "name": "04-fixed/dockerfiles/composer.dockerfile",
      "code": "FROM composer:latest\n \nRUN addgroup -g 1000 laravel && adduser -G laravel -g laravel -s /bin/sh -D laravel\n\nUSER laravel \n\nWORKDIR /var/www/html\n \nENTRYPOINT [ \"composer\", \"--ignore-platform-reqs\" ]"
     },
     {
      "name": "04-fixed/nginx/nginx.conf",
      "code": "server {\n    listen 80;\n    index index.php index.html;\n    server_name localhost;\n    root /var/www/html/public;\n    location / {\n        try_files $uri $uri/ /index.php?$query_string;\n    }\n    location ~ \\.php$ {\n        try_files $uri =404;\n        fastcgi_split_path_info ^(.+\\.php)(/.+)$;\n        fastcgi_pass php:9000;\n        fastcgi_index index.php;\n        include fastcgi_params;\n        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;\n        fastcgi_param PATH_INFO $fastcgi_path_info;\n    }\n}"
     }
    ],
    "commands": "cd 04-fixed\nrm src/.gitkeep        # composer ставить проєкт тільки в порожню папку\n# Laravel 9 з курсу новий composer не ставить (пакети з вразливостями),\n# тому php.dockerfile оновив до php:8.4 і ставлю актуальний Laravel\ndocker compose run --rm composer create-project --prefer-dist laravel/laravel .\n# налаштування бази в src/.env (за замовчуванням там sqlite)\nsed -i -E -e 's/^#? *DB_CONNECTION=.*/DB_CONNECTION=mysql/' -e 's/^#? *DB_HOST=.*/DB_HOST=mysql/' -e 's/^#? *DB_PORT=.*/DB_PORT=3306/' -e 's/^#? *DB_DATABASE=.*/DB_DATABASE=homestead/' -e 's/^#? *DB_USERNAME=.*/DB_USERNAME=homestead/' -e 's/^#? *DB_PASSWORD=.*/DB_PASSWORD=secret/' src/.env\ndocker compose up -d --build server\ndocker compose ps\ndocker compose run --rm artisan migrate\n# http://localhost:8000\ndocker compose down",
    "screenshots": [
     {
      "src": "img/s08/p1-composer.png",
      "caption": "composer create-project через utility container"
     },
     {
      "src": "img/s08/p1-ps.png",
      "caption": "docker compose up -d --build server і docker compose ps"
     },
     {
      "src": "img/s08/p1-migrate.png",
      "caption": "artisan migrate: таблиці створені в MySQL"
     },
     {
      "src": "img/s08/p1-laravel.png",
      "caption": "Стартова сторінка Laravel: http://localhost:8000"
     }
    ],
    "conclusion": "Тут два типи контейнерів: застосунок (server, php, mysql) і утиліти (composer, artisan, npm), які запускаються через docker compose run. Код Laravel у папці src підключений bind mount-ом. Laravel 9 з курсу сучасний composer не встановив, бо в його залежностях є відомі вразливості, тому оновив образ PHP до 8.4 і поставив актуальний Laravel 13 — решта конфігурації та сама."
   }
  ],
  "tests": []
 },
 {
  "title": "Deploying Docker Containers",
  "topics": [
   "Розробка і продакшн: що змінюється",
   "Розгортання на AWS EC2 вручну",
   "Мінуси ручного керування сервером",
   "Керований сервіс AWS ECS",
   "Мультиконтейнерний застосунок в ECS, MongoDB Atlas",
   "Multi-stage builds для frontend"
  ],
  "notes": "Акаунту AWS у мене немає, тому код курсу (кроки 01-09) лежить як є, а запуск зробив локально: див. практичне завдання № 4.",
  "practicals": [
   {
    "title": "Один контейнер: підготовка до деплою",
    "task": "У курсі цей застосунок розгортається на AWS EC2. Без AWS запускаю той самий образ локально, як на сервері (без bind mount).",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-09-deployment/p1-single-container",
    "steps": [
     {
      "dir": "01-starting-setup",
      "desc": "застосунок"
     },
     {
      "dir": "02-deployed-to-ec2",
      "desc": ".dockerignore"
     },
     {
      "dir": "03-final-single-container-example",
      "desc": "фінальний варіант"
     }
    ],
    "files": [
     {
      "name": "03-final-single-container-example/Dockerfile",
      "code": "FROM node:14-alpine\n\nWORKDIR /app\n\nCOPY package.json .\n\nRUN npm install\n\nCOPY . .\n\nEXPOSE 80\n\nCMD [\"node\", \"app.js\"]"
     },
     {
      "name": "03-final-single-container-example/app.js",
      "code": "const path = require('path');\n\nconst express = require('express');\n\nconst app = express();\n\napp.use(express.static('public'));\n\napp.get('/', (req, res) => {\n  const filePath = path.join(__dirname, 'views', 'welcome.html');\n  res.sendFile(filePath);\n});\n\napp.listen(80);\n"
     }
    ],
    "commands": "cd 03-final-single-container-example\ndocker build -t node-dep-example .\ndocker run -d --rm --name node-dep -p 80:80 node-dep-example\n# http://localhost\n# в курсі далі: docker push на Docker Hub, на EC2 docker run з цього образу",
    "screenshots": [
     {
      "src": "img/s09/p1-browser.png",
      "caption": "Застосунок у браузері"
     },
     {
      "src": "img/s09/p1-terminal.png",
      "caption": "Збірка і запуск"
     }
    ],
    "conclusion": "Для продакшну код копіюється в образ (COPY), bind mount не використовується. На сервер переноситься тільки образ."
   },
   {
    "title": "Node + MongoDB (етап ECS)",
    "task": "Backend і MongoDB. В курсі це два контейнери в одному ECS task. Локально запускаю через docker compose.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-09-deployment/p2-multi-container",
    "steps": [
     {
      "dir": "04-multi-container-starting-setup",
      "desc": "backend + mongodb, compose"
     },
     {
      "dir": "05-ecs-two-containers-node-mongo",
      "desc": "адреса бази через змінну MONGODB_URL"
     }
    ],
    "files": [
     {
      "name": "05-ecs-two-containers-node-mongo/docker-compose.yaml",
      "code": "version: '3.8'\nservices:\n  mongodb:\n    image: 'mongo:5' # версія 5, бо mongoose 5 у backend\n    volumes:\n      - data:/data/db\n    env_file:\n      - ./env/mongo.env\n  backend:\n    build: ./backend\n    ports:\n      - '80:80'\n    volumes:\n      - ./backend:/app\n      - /app/node_modules\n    env_file:\n      - ./env/backend.env\n    depends_on:\n      - mongodb\n\nvolumes:\n  data:\n"
     },
     {
      "name": "05-ecs-two-containers-node-mongo/backend/Dockerfile",
      "code": "FROM node\n\nWORKDIR /app\n\nCOPY package.json .\n\nRUN npm install\n\nCOPY . .\n\nEXPOSE 80\n\nENV MONGODB_USERNAME=root\nENV MONGODB_PASSWORD=secret\nENV MONGODB_URL=mongodb\n\nCMD [\"npm\", \"start\"]"
     },
     {
      "name": "05-ecs-two-containers-node-mongo/env/backend.env",
      "code": "MONGODB_USERNAME=max\nMONGODB_PASSWORD=secret\nMONGODB_URL=mongodb"
     }
    ],
    "commands": "cd 05-ecs-two-containers-node-mongo\ndocker compose up -d --build\ncurl localhost/goals\ndocker compose down",
    "screenshots": [
     {
      "src": "img/s09/p2-ps.png",
      "caption": "docker compose up і docker compose ps: backend і mongodb"
     },
     {
      "src": "img/s09/p2-goals.png",
      "caption": "GET /goals у браузері"
     }
    ],
    "conclusion": "Адресу бази винесли в змінну MONGODB_URL: в compose це mongodb, а в ECS контейнери одного task бачать один одного через localhost."
   },
   {
    "title": "MongoDB Atlas і frontend (код курсу)",
    "task": "Оригінальні кроки курсу: перехід на MongoDB Atlas, frontend з multi-stage build, деплой у кілька ECS tasks. Паролі викладача від бази прибрав (<USER>, <PASSWORD>, <CLUSTER>). Без AWS і Atlas цей варіант не запускається, локальна версія — завдання № 4.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-09-deployment/p3-atlas-and-frontend",
    "steps": [
     {
      "dir": "06-switched-to-mongodb-atlas",
      "desc": "рядок підключення mongodb+srv"
     },
     {
      "dir": "07-added-frontend-project",
      "desc": "frontend"
     },
     {
      "dir": "08-deployed-to-multiple-tasks",
      "desc": "адреса load balancer у frontend"
     },
     {
      "dir": "09-finished",
      "desc": "Dockerfile.prod (multi-stage)"
     }
    ],
    "files": [
     {
      "name": "09-finished/frontend/Dockerfile.prod",
      "code": "FROM node:14-alpine as build\n\nWORKDIR /app\n\nCOPY package.json .\n\nRUN npm install\n\nCOPY . .\n\nRUN npm run build\n\nFROM nginx:stable-alpine\n\nCOPY --from=build /app/build /usr/share/nginx/html\n\nEXPOSE 80\n\nCMD [\"nginx\", \"-g\", \"daemon off;\"]\n\n\n\n"
     },
     {
      "name": "09-finished/env/backend.env",
      "code": "MONGODB_USERNAME=<USER>\nMONGODB_PASSWORD=<PASSWORD>\nMONGODB_URL=<CLUSTER>.mongodb.net\nMONGODB_NAME=goals-dev"
     }
    ],
    "commands": "",
    "screenshots": [],
    "conclusion": "Multi-stage build: на першому етапі node збирає React (npm run build), на другому в образ nginx копіюється тільки папка build. Образ виходить маленький і без node."
   },
   {
    "title": "Локальний запуск замість AWS",
    "task": "Зібрати все з кроку 09 і запустити у себе: MongoDB в контейнері замість Atlas, frontend production-збірка в nginx замість ECS.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-09-deployment/p4-local-run",
    "steps": [
     {
      "dir": ".",
      "desc": "копія 09-finished з моїми змінами: mongodb:// замість mongodb+srv, localhost замість адреси load balancer, сервіс mongodb у compose"
     }
    ],
    "files": [
     {
      "name": "docker-compose.yaml",
      "code": "# Локальний запуск замість AWS ECS + MongoDB Atlas\n# (акаунту AWS немає, тому все піднімаю у себе через docker compose)\nversion: '3.8'\nservices:\n  mongodb:\n    image: 'mongo:5'\n    volumes:\n      - data:/data/db\n    env_file:\n      - ./env/mongo.env\n  backend:\n    build: ./backend\n    ports:\n      - '80:80'\n    env_file:\n      - ./env/backend.env\n    depends_on:\n      - mongodb\n  frontend:\n    # production збірка: multi-stage Dockerfile.prod (node -> nginx)\n    build:\n      context: ./frontend\n      dockerfile: Dockerfile.prod\n    ports:\n      - '3000:80'\n    depends_on:\n      - backend\n\nvolumes:\n  data:\n"
     },
     {
      "name": "backend/app.js",
      "code": "const fs = require('fs');\nconst path = require('path');\n\nconst express = require('express');\nconst mongoose = require('mongoose');\nconst bodyParser = require('body-parser');\n\nconst Goal = require('./models/goal');\n\nconst app = express();\n\napp.use(bodyParser.json());\n\napp.use((req, res, next) => {\n  res.setHeader('Access-Control-Allow-Origin', '*');\n  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');\n  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');\n  next();\n});\n\napp.get('/goals', async (req, res) => {\n  console.log('TRYING TO FETCH GOALS!');\n  try {\n    const goals = await Goal.find();\n    res.status(200).json({\n      goals: goals.map((goal) => ({\n        id: goal.id,\n        text: goal.text,\n      })),\n    });\n    console.log('FETCHED GOALS');\n  } catch (err) {\n    console.error('ERROR FETCHING GOALS');\n    console.error(err.message);\n    res.status(500).json({ message: 'Failed to load goals.' });\n  }\n});\n\napp.post('/goals', async (req, res) => {\n  console.log('TRYING TO STORE GOAL');\n  const goalText = req.body.text;\n\n  if (!goalText || goalText.trim().length === 0) {\n    console.log('INVALID INPUT - NO TEXT');\n    return res.status(422).json({ message: 'Invalid goal text.' });\n  }\n\n  const goal = new Goal({\n    text: goalText,\n  });\n\n  try {\n    await goal.save();\n    res\n      .status(201)\n      .json({ message: 'Goal saved', goal: { id: goal.id, text: goalText } });\n    console.log('STORED NEW GOAL');\n  } catch (err) {\n    console.error('ERROR FETCHING GOALS');\n    console.error(err.message);\n    res.status(500).json({ message: 'Failed to save goal.' });\n  }\n});\n\napp.delete('/goals/:id', async (req, res) => {\n  console.log('TRYING TO DELETE GOAL');\n  try {\n    await Goal.deleteOne({ _id: req.params.id });\n    res.status(200).json({ message: 'Deleted goal!' });\n    console.log('DELETED GOAL');\n  } catch (err) {\n    console.error('ERROR FETCHING GOALS');\n    console.error(err.message);\n    res.status(500).json({ message: 'Failed to delete goal.' });\n  }\n});\n\nmongoose.connect(\n  `mongodb://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@${process.env.MONGODB_URL}:27017/${process.env.MONGODB_NAME}?authSource=admin`,\n  {\n    useNewUrlParser: true,\n    useUnifiedTopology: true,\n  },\n  (err) => {\n    if (err) {\n      console.error('FAILED TO CONNECT TO MONGODB');\n      console.error(err);\n    } else {\n      console.log('CONNECTED TO MONGODB!!');\n      app.listen(80);\n    }\n  }\n);\n"
     },
     {
      "name": "frontend/Dockerfile.prod",
      "code": "FROM node:14-alpine as build\n\nWORKDIR /app\n\nCOPY package.json .\n\nRUN npm install\n\nCOPY . .\n\nRUN npm run build\n\nFROM nginx:stable-alpine\n\nCOPY --from=build /app/build /usr/share/nginx/html\n\nEXPOSE 80\n\nCMD [\"nginx\", \"-g\", \"daemon off;\"]\n\n\n\n"
     }
    ],
    "commands": "cd p4-local-run\ndocker compose up -d --build\ndocker compose ps\n# frontend: http://localhost:3000  backend: http://localhost/goals\ndocker compose logs backend\ndocker compose down",
    "screenshots": [
     {
      "src": "img/s09/p4-browser.png",
      "caption": "Production frontend (nginx) у браузері"
     },
     {
      "src": "img/s09/p4-ps.png",
      "caption": "docker compose ps: mongodb, backend, frontend"
     }
    ],
    "conclusion": "Так перевірив, що образи для продакшну працюють. Різниця з курсом тільки в тому, де вони запущені: замість ECS — мій комп'ютер, замість Atlas — контейнер mongo."
   }
  ],
  "tests": []
 },
 {
  "title": "Docker & Containers — A Summary",
  "topics": [
   "Підсумок: образи, контейнери, томи, мережі",
   "Docker Compose",
   "Розробка і розгортання",
   "Основні команди Docker"
  ],
  "notes": "Підсумковий розділ, практичних завдань немає.",
  "practicals": [],
  "tests": []
 },
 {
  "title": "Getting Started with Kubernetes",
  "topics": [
   "Проблеми ручного розгортання контейнерів",
   "Що таке Kubernetes",
   "Архітектура: cluster, master node, worker nodes, pods",
   "Що робить Kubernetes, а що треба налаштувати самому",
   "Основні терміни"
  ],
  "notes": "",
  "practicals": [
   {
    "title": "Встановлення minikube і kubectl",
    "task": "Підготувати локальний кластер Kubernetes для наступних розділів.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-11-kubernetes-intro/p1-minikube-setup",
    "steps": [
     {
      "dir": ".",
      "desc": "install.sh і commands.txt"
     }
    ],
    "files": [
     {
      "name": "install.sh",
      "code": "#!/bin/bash\n# встановлення kubectl і minikube на Ubuntu (docker вже стоїть)\n\n# kubectl\ncurl -LO \"https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl\"\nsudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl\nrm kubectl\nkubectl version --client\n\n# minikube\ncurl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64\nsudo install minikube-linux-amd64 /usr/local/bin/minikube\nrm minikube-linux-amd64\nminikube version\n"
     },
     {
      "name": "commands.txt",
      "code": "# запуск кластера, драйвер docker (віртуалка не потрібна)\nminikube start --driver=docker\n\nminikube status\nkubectl get nodes\nkubectl get pods -A\n\n# веб-інтерфейс кластера, відкривається в браузері\nminikube dashboard\n"
     }
    ],
    "commands": "bash install.sh\nminikube start --driver=docker\nminikube status\nkubectl get nodes\nminikube dashboard",
    "screenshots": [
     {
      "src": "img/s11/p1-status.png",
      "caption": "minikube status і kubectl get nodes"
     },
     {
      "src": "img/s11/p1-dashboard.png",
      "caption": "minikube dashboard"
     }
    ],
    "conclusion": "minikube створює кластер з одного вузла всередині Docker, для навчання цього досить. kubectl — програма, через яку я керую кластером."
   }
  ],
  "tests": [
   {
    "src": "img/s11/test1.png",
    "caption": "Тест розділу 11"
   }
  ]
 },
 {
  "title": "Kubernetes in Action — Diving into the Core Concepts",
  "topics": [
   "Встановлення kubectl і minikube",
   "Pods, Deployments, Services",
   "Імперативний підхід: kubectl create deployment, kubectl expose",
   "Масштабування, оновлення образу, rollback",
   "Декларативний підхід: YAML, kubectl apply",
   "Labels, selectors, liveness probes"
  ],
  "notes": "",
  "practicals": [
   {
    "title": "Імперативний підхід",
    "task": "Створити deployment і service командами kubectl, масштабувати, оновити образ і відкотити.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-12-kubernetes-core/p1-imperative",
    "steps": [
     {
      "dir": "01-starting-setup",
      "desc": "застосунок і Dockerfile"
     }
    ],
    "files": [
     {
      "name": "01-starting-setup/app.js",
      "code": "const express = require('express');\n\nconst app = express();\n\napp.get('/', (req, res) => {\n  res.send(`\n    <h1>Hello from this NodeJS app!</h1>\n    <p>Try sending a request to /error and see what happens</p>\n  `);\n});\n\napp.get('/error', (req, res) => {\n  process.exit(1);\n});\n\napp.listen(8080);\n"
     },
     {
      "name": "01-starting-setup/Dockerfile",
      "code": "FROM node:14-alpine\n\nWORKDIR /app\n\nCOPY package.json .\n\nRUN npm install\n\nCOPY . .\n\nEXPOSE 8080\n\nCMD [ \"node\", \"app.js\" ]"
     }
    ],
    "commands": "cd 01-starting-setup\ndocker build -t kub-first-app:1 .\nminikube image load kub-first-app:1\nkubectl create deployment first-app --image=kub-first-app:1\nkubectl get deployments,pods\nkubectl expose deployment first-app --type=LoadBalancer --port=8080\nminikube service first-app --url\nkubectl scale deployment/first-app --replicas=3\ndocker build -t kub-first-app:2 .\nminikube image load kub-first-app:2\nkubectl set image deployment/first-app kub-first-app=kub-first-app:2\nkubectl rollout status deployment/first-app\nkubectl rollout undo deployment/first-app\nkubectl rollout history deployment/first-app",
    "screenshots": [
     {
      "src": "img/s12/p1-build.png",
      "caption": "Збірка образу і minikube image load"
     },
     {
      "src": "img/s12/p1-get.png",
      "caption": "kubectl create deployment / expose, get deployments, pods, services"
     },
     {
      "src": "img/s12/p1-browser.png",
      "caption": "Застосунок через minikube service --url"
     },
     {
      "src": "img/s12/p1-error.png",
      "caption": "Після /error контейнер падає"
     },
     {
      "src": "img/s12/p1-scale.png",
      "caption": "RESTARTS 2: Kubernetes перезапустив под; 3 репліки після scale"
     },
     {
      "src": "img/s12/p1-rollout.png",
      "caption": "set image, rollout status, history, undo"
     }
    ],
    "conclusion": "Deployment стежить за подами: якщо под впаде (/error), Kubernetes його перезапустить. Service дає постійну адресу, бо IP подів міняються."
   },
   {
    "title": "Декларативний підхід (YAML)",
    "task": "Описати deployment і service у файлах і застосувати їх через kubectl apply.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-12-kubernetes-core/p2-declarative",
    "steps": [
     {
      "dir": "02-declarative-approach-basics",
      "desc": "deployment.yaml і service.yaml"
     },
     {
      "dir": "03-merging-config-files",
      "desc": "все в одному master-deployment.yaml"
     }
    ],
    "files": [
     {
      "name": "02-declarative-approach-basics/deployment.yaml",
      "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: second-app-deployment\nspec:\n  replicas: 1\n  selector:\n    matchLabels:\n      app: second-app\n      tier: backend\n  template:\n    metadata: \n      labels:\n        app: second-app\n        tier: backend\n    spec: \n      containers:\n        - name: second-node\n          image: kub-first-app:2\n          imagePullPolicy: Never\n        # - name: ...\n        #   image: ...\n"
     },
     {
      "name": "02-declarative-approach-basics/service.yaml",
      "code": "apiVersion: v1\nkind: Service\nmetadata:\n  name: backend\nspec:\n  selector: \n    app: second-app\n  ports:\n    - protocol: 'TCP'\n      port: 80\n      targetPort: 8080\n    # - protocol: 'TCP'\n    #   port: 443\n    #   targetPort: 443\n  type: LoadBalancer"
     }
    ],
    "commands": "kubectl delete deployment first-app; kubectl delete service first-app\ncd 02-declarative-approach-basics\ndocker build -t kub-first-app:2 .\nminikube image load kub-first-app:2\nkubectl apply -f deployment.yaml -f service.yaml\nminikube service backend --url\nkubectl delete -f deployment.yaml -f service.yaml",
    "screenshots": [
     {
      "src": "img/s12/p2-apply.png",
      "caption": "kubectl apply -f deployment.yaml -f service.yaml"
     },
     {
      "src": "img/s12/p2-browser.png",
      "caption": "Застосунок у браузері"
     },
     {
      "src": "img/s12/p2-merged.png",
      "caption": "Все в одному master-deployment.yaml"
     }
    ],
    "conclusion": "Перевага YAML: конфігурацію видно і її можна тримати в git. Зміни роблю у файлі і ще раз kubectl apply."
   },
   {
    "title": "Labels, selectors і liveness probe",
    "task": "Видаляти ресурси за мітками і налаштувати перевірку живучості контейнера.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-12-kubernetes-core/p3-labels-selectors",
    "steps": [
     {
      "dir": "04-more-on-labels-and-selectors",
      "desc": "мітка group: example, matchLabels"
     },
     {
      "dir": "05-finished",
      "desc": "livenessProbe, imagePullPolicy"
     }
    ],
    "files": [
     {
      "name": "05-finished/deployment.yaml",
      "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: second-app-deployment\n  labels:\n    group: example\nspec:\n  replicas: 1\n  selector:\n    matchLabels:\n      app: second-app\n      tier: backend\n    # matchExpressions: \n    #   - {key: app, operator: NotIn, values: [second-app, first-app]}\n  template:\n    metadata: \n      labels:\n        app: second-app\n        tier: backend\n    spec: \n      containers:\n        - name: second-node\n          image: kub-first-app:2\n          imagePullPolicy: Never\n          livenessProbe: \n            httpGet:\n              path: /\n              port: 8080\n            periodSeconds: 10\n            initialDelaySeconds: 5\n        # - name: ...\n        #   image: ...\n"
     },
     {
      "name": "05-finished/service.yaml",
      "code": "apiVersion: v1\nkind: Service\nmetadata:\n  name: backend\n  labels:\n    group: example\nspec:\n  selector: \n    app: second-app\n  ports:\n    - protocol: 'TCP'\n      port: 80\n      targetPort: 8080\n    # - protocol: 'TCP'\n    #   port: 443\n    #   targetPort: 443\n  type: LoadBalancer"
     }
    ],
    "commands": "cd 05-finished\nkubectl apply -f deployment.yaml -f service.yaml\nkubectl get pods\nkubectl delete deployments,services -l group=example",
    "screenshots": [
     {
      "src": "img/s12/p3-pods.png",
      "caption": "Вибір і видалення за міткою group=example, liveness probe в describe"
     }
    ],
    "conclusion": "Selector у deployment і service визначає, які поди їм належать. Liveness probe кожні 10 с робить GET / і перезапускає контейнер, якщо він не відповідає."
   }
  ],
  "tests": []
 },
 {
  "title": "Managing Data & Volumes with Kubernetes",
  "topics": [
   "Volumes у Kubernetes",
   "emptyDir і hostPath",
   "Persistent Volumes і Persistent Volume Claims",
   "Storage classes",
   "Змінні оточення і ConfigMap"
  ],
  "notes": "",
  "practicals": [
   {
    "title": "Застосунок story у Kubernetes",
    "task": "Застосунок пише і читає текст з файлу. Спочатку без томів — дані зникають при перезапуску контейнера.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-13-kubernetes-volumes/p1-deployment-service",
    "steps": [
     {
      "dir": "01-starting-setup",
      "desc": "застосунок, docker-compose.yaml"
     },
     {
      "dir": "02-deployment-and-service",
      "desc": "deployment і service"
     }
    ],
    "files": [
     {
      "name": "02-deployment-and-service/app.js",
      "code": "const path = require('path');\nconst fs = require('fs');\n\nconst express = require('express');\nconst bodyParser = require('body-parser');\n\nconst app = express();\n\nconst filePath = path.join(__dirname, 'story', 'text.txt');\n\napp.use(bodyParser.json());\n\napp.get('/story', (req, res) => {\n  fs.readFile(filePath, (err, data) => {\n    if (err) {\n      return res.status(500).json({ message: 'Failed to open file.' });\n    }\n    res.status(200).json({ story: data.toString() });\n  });\n});\n\napp.post('/story', (req, res) => {\n  const newText = req.body.text;\n  if (newText.trim().length === 0) {\n    return res.status(422).json({ message: 'Text must not be empty!' });\n  }\n  fs.appendFile(filePath, newText + '\\n', (err) => {\n    if (err) {\n      return res.status(500).json({ message: 'Storing the text failed.' });\n    }\n    res.status(201).json({ message: 'Text was stored!' });\n  });\n});\n\napp.listen(3000);\n"
     },
     {
      "name": "02-deployment-and-service/deployment.yaml",
      "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: story-deployment\nspec: \n  replicas: 1\n  selector:\n    matchLabels:\n      app: story\n  template:\n    metadata:\n      labels:\n        app: story\n    spec:\n      containers:\n        - name: story\n          image: kub-data-demo:latest\n          imagePullPolicy: Never"
     }
    ],
    "commands": "cd 02-deployment-and-service\ndocker build -t kub-data-demo:latest .\nminikube image load kub-data-demo:latest\nkubectl apply -f service.yaml -f deployment.yaml\nURL=$(minikube service story-service --url)\ncurl -X POST $URL/story -H \"Content-Type: application/json\" -d '{\"text\":\"Hello\"}'; echo\ncurl $URL/story; echo\nkubectl delete pod -l app=story",
    "screenshots": [
     {
      "src": "img/s13/p1-postman.png",
      "caption": "POST і GET /story; після видалення пода текст зник"
     }
    ],
    "conclusion": "Без томів після перезапуску контейнера (наприклад через /error) текст пропадає."
   },
   {
    "title": "emptyDir і hostPath",
    "task": "Підключити том до поду, щоб дані переживали перезапуск контейнера.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-13-kubernetes-volumes/p2-emptydir-hostpath",
    "steps": [
     {
      "dir": "03-first-volume",
      "desc": "emptyDir"
     },
     {
      "dir": "04-hostpath",
      "desc": "hostPath"
     }
    ],
    "files": [
     {
      "name": "03-first-volume/deployment.yaml",
      "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: story-deployment\nspec: \n  replicas: 1\n  selector:\n    matchLabels:\n      app: story\n  template:\n    metadata:\n      labels:\n        app: story\n    spec:\n      containers:\n        - name: story\n          image: kub-data-demo:1\n          imagePullPolicy: Never\n          volumeMounts:\n            - mountPath: /app/story\n              name: story-volume\n      volumes:\n        - name: story-volume\n          emptyDir: {}"
     },
     {
      "name": "04-hostpath/deployment.yaml",
      "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: story-deployment\nspec: \n  replicas: 2\n  selector:\n    matchLabels:\n      app: story\n  template:\n    metadata:\n      labels:\n        app: story\n    spec:\n      containers:\n        - name: story\n          image: kub-data-demo:1\n          imagePullPolicy: Never\n          volumeMounts:\n            - mountPath: /app/story\n              name: story-volume\n      volumes:\n        - name: story-volume\n          hostPath:\n            path: /data\n            type: DirectoryOrCreate"
     }
    ],
    "commands": "cd 04-hostpath\ndocker build -t kub-data-demo:1 .\nminikube image load kub-data-demo:1\nkubectl apply -f deployment.yaml\nminikube service story-service --url",
    "screenshots": [
     {
      "src": "img/s13/p2-story.png",
      "caption": "hostPath: після /error (RESTARTS 1) текст на місці"
     }
    ],
    "conclusion": "emptyDir живе стільки, скільки под, і не спільний для кількох реплік. hostPath — папка на вузлі, спільна для подів на цьому вузлі."
   },
   {
    "title": "Persistent Volume і Persistent Volume Claim",
    "task": "Винести том з поду в окремий ресурс кластера.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-13-kubernetes-volumes/p3-pv-pvc",
    "steps": [
     {
      "dir": "05-pv-and-pvc",
      "desc": "host-pv.yaml, host-pvc.yaml"
     }
    ],
    "files": [
     {
      "name": "05-pv-and-pvc/host-pv.yaml",
      "code": "apiVersion: v1\nkind: PersistentVolume\nmetadata:\n  name: host-pv\nspec:\n  capacity: \n    storage: 1Gi\n  volumeMode: Filesystem\n  storageClassName: standard\n  accessModes:\n    - ReadWriteOnce\n  hostPath:\n    path: /data\n    type: DirectoryOrCreate"
     },
     {
      "name": "05-pv-and-pvc/host-pvc.yaml",
      "code": "apiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: host-pvc\nspec:\n  volumeName: host-pv\n  accessModes:\n    - ReadWriteOnce\n  storageClassName: standard\n  resources:\n    requests: \n      storage: 1Gi"
     },
     {
      "name": "05-pv-and-pvc/deployment.yaml",
      "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: story-deployment\nspec: \n  replicas: 2\n  selector:\n    matchLabels:\n      app: story\n  template:\n    metadata:\n      labels:\n        app: story\n    spec:\n      containers:\n        - name: story\n          image: kub-data-demo:1\n          imagePullPolicy: Never\n          volumeMounts:\n            - mountPath: /app/story\n              name: story-volume\n      volumes:\n        - name: story-volume\n          persistentVolumeClaim:\n            claimName: host-pvc"
     }
    ],
    "commands": "cd 05-pv-and-pvc\nkubectl get sc\nkubectl apply -f host-pv.yaml -f host-pvc.yaml -f deployment.yaml\nkubectl get pv,pvc",
    "screenshots": [
     {
      "src": "img/s13/p3-pv.png",
      "caption": "kubectl get pv,pvc: статус Bound"
     },
     {
      "src": "img/s13/p3-story.png",
      "caption": "Запис і читання через PVC"
     }
    ],
    "conclusion": "PV — це сам том (тут hostPath в minikube), PVC — запит поду на том. Под не залежить від того, де фізично лежать дані."
   },
   {
    "title": "Змінні оточення і ConfigMap",
    "task": "Папку для файлу задати через змінну оточення з ConfigMap.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-13-kubernetes-volumes/p4-env-configmap",
    "steps": [
     {
      "dir": "06-env",
      "desc": "змінна STORY_FOLDER"
     },
     {
      "dir": "07-finished",
      "desc": "ConfigMap data-store-env"
     }
    ],
    "files": [
     {
      "name": "07-finished/environment.yaml",
      "code": "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: data-store-env\ndata:\n  folder: 'story'\n  # key: value.."
     },
     {
      "name": "07-finished/deployment.yaml",
      "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: story-deployment\nspec: \n  replicas: 2\n  selector:\n    matchLabels:\n      app: story\n  template:\n    metadata:\n      labels:\n        app: story\n    spec:\n      containers:\n        - name: story\n          image: kub-data-demo:2\n          imagePullPolicy: Never\n          env:\n            - name: STORY_FOLDER\n              # value: 'story'\n              valueFrom: \n                configMapKeyRef:\n                  name: data-store-env\n                  key: folder\n          volumeMounts:\n            - mountPath: /app/story\n              name: story-volume\n      volumes:\n        - name: story-volume\n          # emptyDir: {}\n          persistentVolumeClaim:\n            claimName: host-pvc"
     }
    ],
    "commands": "cd 07-finished\ndocker build -t kub-data-demo:2 .\nminikube image load kub-data-demo:2\nkubectl apply -f environment.yaml -f deployment.yaml\nkubectl get configmap",
    "screenshots": [
     {
      "src": "img/s13/p4-configmap.png",
      "caption": "kubectl get / describe configmap"
     },
     {
      "src": "img/s13/p4-story.png",
      "caption": "Застосунок з папкою з ConfigMap, дані з тому збереглись"
     }
    ],
    "conclusion": "ConfigMap дозволяє міняти налаштування без перезбірки образу."
   }
  ],
  "tests": []
 },
 {
  "title": "Kubernetes Networking",
  "topics": [
   "Зв'язок контейнерів в одному Pod (localhost)",
   "Зв'язок між Pods через Service (ClusterIP)",
   "Змінні оточення від Kubernetes і DNS (CoreDNS)",
   "Сервіси LoadBalancer",
   "Frontend у кластері, reverse proxy в nginx"
  ],
  "notes": "",
  "practicals": [
   {
    "title": "Users API у кластері",
    "task": "Три сервіси: auth, users, tasks. Спочатку запускаю users з заглушкою замість auth.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-14-kubernetes-networking/p1-users-service",
    "steps": [
     {
      "dir": "01-starting-setup",
      "desc": "три API, docker-compose.yaml"
     },
     {
      "dir": "02-dummy-user-service",
      "desc": "users-deployment і users-service"
     }
    ],
    "files": [
     {
      "name": "02-dummy-user-service/kubernetes/users-deployment.yaml",
      "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: users-deployment\nspec:\n  replicas: 1\n  selector: \n    matchLabels:\n      app: users\n  template:\n    metadata:\n      labels:\n        app: users\n    spec:\n      containers:\n        - name: users\n          image: kub-demo-users:latest\n          imagePullPolicy: Never"
     },
     {
      "name": "02-dummy-user-service/kubernetes/users-service.yaml",
      "code": "apiVersion: v1\nkind: Service\nmetadata:\n  name: users-service\nspec:\n  selector:\n    app: users\n  type: LoadBalancer\n  ports:\n    - protocol: TCP\n      port: 8080\n      targetPort: 8080"
     }
    ],
    "commands": "cd 01-starting-setup && docker compose up -d --build && docker compose down\ncd ../02-dummy-user-service/users-api\ndocker build -t kub-demo-users:latest .\nminikube image load kub-demo-users:latest\ncd ../kubernetes\nkubectl apply -f users-service.yaml -f users-deployment.yaml\nminikube service users-service --url\n# POST /signup, POST /login",
    "screenshots": [
     {
      "src": "img/s14/p1-login.png",
      "caption": "POST /login до users-service"
     }
    ],
    "conclusion": "Спочатку перевірив все через docker compose, потім переніс users у кластер."
   },
   {
    "title": "Два контейнери в одному поді",
    "task": "Auth і users в одному поді спілкуються через localhost.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-14-kubernetes-networking/p2-pod-internal",
    "steps": [
     {
      "dir": "03-pod-internal",
      "desc": "AUTH_ADDRESS=localhost"
     }
    ],
    "files": [
     {
      "name": "03-pod-internal/kubernetes/users-deployment.yaml",
      "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: users-deployment\nspec:\n  replicas: 1\n  selector: \n    matchLabels:\n      app: users\n  template:\n    metadata:\n      labels:\n        app: users\n    spec:\n      containers:\n        - name: users\n          image: kub-demo-users:latest\n          imagePullPolicy: Never\n          env:\n            - name: AUTH_ADDRESS\n              value: localhost\n        - name: auth\n          image: kub-demo-auth:latest\n          imagePullPolicy: Never"
     }
    ],
    "commands": "cd 03-pod-internal\ndocker build -t kub-demo-auth:latest auth-api\nminikube image load kub-demo-auth:latest\ndocker build -t kub-demo-users:latest users-api\nminikube image load kub-demo-users:latest\nkubectl apply -f kubernetes/users-deployment.yaml",
    "screenshots": [
     {
      "src": "img/s14/p2-pod.png",
      "caption": "kubectl get pods: под 2/2 контейнери"
     }
    ],
    "conclusion": "Контейнери одного поду ділять мережу, тому адреса — localhost."
   },
   {
    "title": "Зв'язок між подами через Service і DNS",
    "task": "Кожен API в окремому поді, звертання за доменним іменем сервісу.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-14-kubernetes-networking/p3-dns-names",
    "steps": [
     {
      "dir": "04-automatic-domain-names",
      "desc": "auth-service.default"
     },
     {
      "dir": "05-all-services-connected",
      "desc": "підключено tasks"
     }
    ],
    "files": [
     {
      "name": "05-all-services-connected/kubernetes/users-deployment.yaml",
      "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: users-deployment\nspec:\n  replicas: 1\n  selector: \n    matchLabels:\n      app: users\n  template:\n    metadata:\n      labels:\n        app: users\n    spec:\n      containers:\n        - name: users\n          image: kub-demo-users:latest\n          imagePullPolicy: Never\n          env:\n            - name: AUTH_ADDRESS\n              # value: \"10.99.104.252\"\n              value: \"auth-service.default\""
     },
     {
      "name": "05-all-services-connected/kubernetes/auth-service.yaml",
      "code": "apiVersion: v1\nkind: Service\nmetadata:\n  name: auth-service\nspec:\n  selector:\n    app: auth\n  type: ClusterIP\n  ports:\n    - protocol: TCP\n      port: 80\n      targetPort: 80"
     },
     {
      "name": "05-all-services-connected/kubernetes/tasks-deployment.yaml",
      "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: tasks-deployment\nspec:\n  replicas: 1\n  selector: \n    matchLabels:\n      app: tasks\n  template:\n    metadata:\n      labels:\n        app: tasks\n    spec:\n      containers:\n        - name: tasks\n          image: kub-demo-tasks:latest\n          imagePullPolicy: Never\n          env:\n            - name: AUTH_ADDRESS\n              # value: \"10.99.104.252\"\n              value: \"auth-service.default\"\n            - name: TASKS_FOLDER\n              value: tasks"
     }
    ],
    "commands": "cd 05-all-services-connected\ndocker build -t kub-demo-auth:latest auth-api\nminikube image load kub-demo-auth:latest\ndocker build -t kub-demo-users:latest users-api\nminikube image load kub-demo-users:latest\ndocker build -t kub-demo-tasks:latest tasks-api\nminikube image load kub-demo-tasks:latest\nkubectl apply -f kubernetes/\nT=$(minikube service tasks-service --url)\ncurl -X POST $T/tasks -H \"Content-Type: application/json\" -H \"Authorization: Bearer abc\" -d '{\"title\":\"Learn K8s\",\"text\":\"Networking\"}'; echo\ncurl $T/tasks -H \"Authorization: Bearer abc\"; echo",
    "screenshots": [
     {
      "src": "img/s14/p3-services.png",
      "caption": "kubectl get services"
     },
     {
      "src": "img/s14/p3-tasks.png",
      "caption": "GET /tasks"
     }
    ],
    "conclusion": "Kubernetes створює змінні типу AUTH_SERVICE_SERVICE_HOST, але зручніше DNS: auth-service.default (ім'я сервісу.namespace). auth-service має тип ClusterIP — ззовні недоступний. В архіві курсу не було папки tasks/ для файлу задач (zip не зберігає порожні папки), тому спочатку tasks-api не міг зберегти задачу — додав папку tasks з порожнім tasks.txt і перезібрав образ."
   },
   {
    "title": "Frontend і reverse proxy",
    "task": "React frontend у кластері, nginx перенаправляє /api на tasks-service.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-14-kubernetes-networking/p4-frontend",
    "steps": [
     {
      "dir": "06-added-frontend",
      "desc": "frontend"
     },
     {
      "dir": "07-finished",
      "desc": "frontend-deployment, frontend-service, nginx.conf з proxy_pass"
     }
    ],
    "files": [
     {
      "name": "07-finished/frontend/conf/nginx.conf",
      "code": "server {\n  listen 80;\n\n  location /api/ {\n    proxy_pass http://tasks-service.default:8000/;\n  }\n  \n  location / {\n    root /usr/share/nginx/html;\n    index index.html index.htm;\n    try_files $uri $uri/ /index.html =404;\n  }\n  \n  include /etc/nginx/extra-conf.d/*.conf;\n}"
     },
     {
      "name": "07-finished/frontend/Dockerfile",
      "code": "FROM node:14-alpine as builder\n\nWORKDIR /app\n\nCOPY package.json .\n\nRUN npm install\n\nCOPY . .\n\nRUN npm run build\n\nFROM nginx:1.19-alpine\n\nCOPY --from=builder /app/build /usr/share/nginx/html\n\nCOPY conf/nginx.conf /etc/nginx/conf.d/default.conf\n\nEXPOSE 80\n\nCMD [ \"nginx\", \"-g\", \"daemon off;\" ]"
     },
     {
      "name": "07-finished/kubernetes/frontend-deployment.yaml",
      "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: frontend-deployment\nspec:\n  replicas: 1\n  selector: \n    matchLabels:\n      app: frontend\n  template:\n    metadata:\n      labels:\n        app: frontend\n    spec:\n      containers:\n        - name: frontend\n          image: kub-demo-frontend:latest\n          imagePullPolicy: Never"
     }
    ],
    "commands": "cd 07-finished\ndocker build -t kub-demo-frontend:latest frontend\nminikube image load kub-demo-frontend:latest\nkubectl apply -f kubernetes/\nminikube service frontend-service",
    "screenshots": [
     {
      "src": "img/s14/p4-browser.png",
      "caption": "Frontend з задачами в браузері"
     },
     {
      "src": "img/s14/p4-pods.png",
      "caption": "kubectl get pods,services"
     }
    ],
    "conclusion": "Код frontend виконується в браузері, тому він не знає імен сервісів кластера. Тому запити йдуть на /api того ж nginx, а nginx уже всередині кластера передає їх на tasks-service.default."
   }
  ],
  "tests": []
 },
 {
  "title": "Kubernetes — Deployment (AWS EKS)",
  "topics": [
   "Свій кластер чи керований сервіс",
   "AWS EKS: кластер і worker nodes",
   "kubectl для EKS",
   "LoadBalancer у хмарі",
   "Томи з AWS EFS (CSI driver)"
  ],
  "notes": "Акаунту AWS немає, тому EKS і EFS замінив на minikube: практичне завдання № 4. Кроки 01-06 — оригінальний код курсу (паролі від бази прибрані).",
  "practicals": [
   {
    "title": "Users і auth (код курсу для EKS)",
    "task": "Оригінальний код курсу. Users API використовує MongoDB Atlas. Паролі прибрані.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-15-kubernetes-deployment/p1-users-auth",
    "steps": [
     {
      "dir": "01-starting-setup",
      "desc": "users-api, auth-api, kubernetes/*.yaml"
     }
    ],
    "files": [
     {
      "name": "01-starting-setup/kubernetes/users.yaml",
      "code": "apiVersion: v1\nkind: Service\nmetadata:\n  name: users-service\nspec:\n  selector:\n    app: users\n  type: LoadBalancer\n  ports:\n    - protocol: TCP\n      port: 80\n      targetPort: 3000\n---\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: users-deployment\nspec:\n  replicas: 1\n  selector:\n    matchLabels:\n      app: users\n  template:\n    metadata:\n      labels:\n        app: users\n    spec:\n      containers:\n        - name: users-api\n          image: academind/kub-dep-users:latest\n          env:\n            - name: MONGODB_CONNECTION_URI\n              value: 'mongodb+srv://<USER>:<PASSWORD>@<CLUSTER>.mongodb.net/users?retryWrites=true&w=majority'\n            - name: AUTH_API_ADDRESSS\n              value: 'auth-service.default:3000'\n"
     },
     {
      "name": "01-starting-setup/kubernetes/auth.yaml",
      "code": "apiVersion: v1\nkind: Service\nmetadata:\n  name: auth-service\nspec:\n  selector:\n    app: auth\n  type: ClusterIP\n  ports:\n    - protocol: TCP\n      port: 3000\n      targetPort: 3000\n---\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: auth-deployment\nspec:\n  replicas: 1\n  selector:\n    matchLabels:\n      app: auth\n  template:\n    metadata:\n      labels:\n        app: auth\n    spec:\n      containers:\n        - name: auth-api\n          image: academind/kub-dep-auth:latest\n          env:\n            - name: TOKEN_KEY\n              value: 'shouldbeverysecure'\n"
     }
    ],
    "commands": "",
    "screenshots": [],
    "conclusion": "У курсі це застосовується в кластер AWS EKS через kubectl, LoadBalancer отримує адресу від AWS."
   },
   {
    "title": "Томи з AWS EFS (код курсу)",
    "task": "Оригінальний код курсу: StorageClass efs-sc, PV з CSI драйвером EFS, PVC.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-15-kubernetes-deployment/p2-volumes-efs",
    "steps": [
     {
      "dir": "02-added-efs-volume",
      "desc": "PV/PVC на EFS"
     },
     {
      "dir": "03-read-write-to-fs",
      "desc": "users-api пише лог у /app/users"
     },
     {
      "dir": "04-volumes-finished",
      "desc": "фінал"
     }
    ],
    "files": [
     {
      "name": "04-volumes-finished/kubernetes/users.yaml",
      "code": "kind: StorageClass\napiVersion: storage.k8s.io/v1\nmetadata:\n  name: efs-sc\nprovisioner: efs.csi.aws.com\n---\napiVersion: v1\nkind: PersistentVolume\nmetadata:\n  name: efs-pv\nspec:\n  capacity: \n    storage: 5Gi\n  volumeMode: Filesystem\n  accessModes:\n    - ReadWriteMany\n  storageClassName: efs-sc\n  csi:\n    driver: efs.csi.aws.com\n    volumeHandle: fs-59d14521\n---\napiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: efs-pvc\nspec:\n  accessModes:\n    - ReadWriteMany\n  storageClassName: efs-sc\n  resources:\n    requests:\n      storage: 5Gi\n---\napiVersion: v1\nkind: Service\nmetadata:\n  name: users-service\nspec:\n  selector:\n    app: users\n  type: LoadBalancer\n  ports:\n    - protocol: TCP\n      port: 80\n      targetPort: 3000\n---\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: users-deployment\nspec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: users\n  template:\n    metadata:\n      labels:\n        app: users\n    spec:\n      containers:\n        - name: users-api\n          image: academind/kub-dep-users:latest\n          env:\n            - name: MONGODB_CONNECTION_URI\n              value: 'mongodb+srv://<USER>:<PASSWORD>@<CLUSTER>.mongodb.net/users?retryWrites=true&w=majority'\n            - name: AUTH_API_ADDRESSS\n              value: 'auth-service.default:3000'\n          volumeMounts:\n            - name: efs-vol\n              mountPath: /app/users\n      volumes:\n        - name: efs-vol\n          persistentVolumeClaim: \n            claimName: efs-pvc\n"
     }
    ],
    "commands": "",
    "screenshots": [],
    "conclusion": "EFS — мережевий диск AWS, доступний з усіх вузлів (ReadWriteMany). Локально його замінює hostPath."
   },
   {
    "title": "Tasks service (код курсу)",
    "task": "Оригінальний код курсу з третім сервісом tasks.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-15-kubernetes-deployment/p3-tasks-service",
    "steps": [
     {
      "dir": "05-added-tasks-service",
      "desc": "tasks-api"
     },
     {
      "dir": "06-finished",
      "desc": "фінал"
     }
    ],
    "files": [
     {
      "name": "06-finished/kubernetes/tasks.yaml",
      "code": "apiVersion: v1\nkind: Service\nmetadata:\n  name: tasks-service\nspec:\n  selector:\n    app: task\n  type: LoadBalancer\n  ports:\n    - protocol: TCP\n      port: 80\n      targetPort: 3000\n---\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: tasks-deployment\nspec:\n  replicas: 1\n  selector:\n    matchLabels:\n      app: task\n  template:\n    metadata:\n      labels:\n        app: task\n    spec:\n      containers:\n        - name: tasks-api\n          image: academind/kub-dep-tasks\n          env:\n            - name: MONGODB_CONNECTION_URI\n              value: 'mongodb+srv://<USER>:<PASSWORD>@<CLUSTER>.mongodb.net/users?retryWrites=true&w=majority'\n            - name: AUTH_API_ADDRESS\n              value: 'auth-service.default:3000'\n"
     }
    ],
    "commands": "",
    "screenshots": [],
    "conclusion": "Це фінальна версія для EKS, локальний запуск — завдання № 4."
   },
   {
    "title": "Локальний деплой у minikube замість EKS",
    "task": "Запустити фінальний застосунок розділу у minikube: MongoDB в кластері замість Atlas, hostPath PV замість EFS, образи зібрані в minikube.",
    "repo": "https://github.com/verkhusha/docker-k8s-practice/tree/main/section-15-kubernetes-deployment/p4-local-minikube",
    "steps": [
     {
      "dir": ".",
      "desc": "копія 06-finished з моїми змінами: kubernetes/mongodb.yaml, users.yaml без EFS, imagePullPolicy: Never, локальна база в docker-compose.yaml"
     }
    ],
    "files": [
     {
      "name": "kubernetes/mongodb.yaml",
      "code": "# MongoDB у кластері замість MongoDB Atlas\napiVersion: v1\nkind: Service\nmetadata:\n  name: mongodb-service\nspec:\n  selector:\n    app: mongodb\n  type: ClusterIP\n  ports:\n    - protocol: TCP\n      port: 27017\n      targetPort: 27017\n---\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: mongodb-deployment\nspec:\n  replicas: 1\n  selector:\n    matchLabels:\n      app: mongodb\n  template:\n    metadata:\n      labels:\n        app: mongodb\n    spec:\n      containers:\n        - name: mongodb\n          image: mongo:5\n"
     },
     {
      "name": "kubernetes/users.yaml",
      "code": "# замість AWS EFS використовую hostPath всередині minikube\napiVersion: v1\nkind: PersistentVolume\nmetadata:\n  name: users-pv\nspec:\n  capacity:\n    storage: 1Gi\n  volumeMode: Filesystem\n  accessModes:\n    - ReadWriteOnce\n  storageClassName: standard\n  hostPath:\n    path: /data/users\n    type: DirectoryOrCreate\n---\napiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: users-pvc\nspec:\n  volumeName: users-pv\n  accessModes:\n    - ReadWriteOnce\n  storageClassName: standard\n  resources:\n    requests:\n      storage: 1Gi\n---\napiVersion: v1\nkind: Service\nmetadata:\n  name: users-service\nspec:\n  selector:\n    app: users\n  type: LoadBalancer\n  ports:\n    - protocol: TCP\n      port: 80\n      targetPort: 3000\n---\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: users-deployment\nspec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: users\n  template:\n    metadata:\n      labels:\n        app: users\n    spec:\n      containers:\n        - name: users-api\n          image: kub-dep-users:1\n          imagePullPolicy: Never\n          env:\n            - name: MONGODB_CONNECTION_URI\n              value: 'mongodb://mongodb-service.default:27017/users'\n            - name: AUTH_API_ADDRESS\n              value: 'auth-service.default:3000'\n          volumeMounts:\n            - name: users-vol\n              mountPath: /app/users\n      volumes:\n        - name: users-vol\n          persistentVolumeClaim: \n            claimName: users-pvc\n"
     },
     {
      "name": "kubernetes/tasks.yaml",
      "code": "apiVersion: v1\nkind: Service\nmetadata:\n  name: tasks-service\nspec:\n  selector:\n    app: task\n  type: LoadBalancer\n  ports:\n    - protocol: TCP\n      port: 80\n      targetPort: 3000\n---\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: tasks-deployment\nspec:\n  replicas: 1\n  selector:\n    matchLabels:\n      app: task\n  template:\n    metadata:\n      labels:\n        app: task\n    spec:\n      containers:\n        - name: tasks-api\n          image: kub-dep-tasks:1\n          imagePullPolicy: Never\n          env:\n            - name: MONGODB_CONNECTION_URI\n              value: 'mongodb://mongodb-service.default:27017/users'\n            - name: AUTH_API_ADDRESS\n              value: 'auth-service.default:3000'\n"
     },
     {
      "name": "docker-compose.yaml",
      "code": "# локальна перевірка без MongoDB Atlas: своя база в контейнері\nversion: \"3\"\nservices:\n  mongodb:\n    image: 'mongo:5'\n  auth:\n    build: ./auth-api\n    ports:\n      - '8000:3000'\n    environment:\n      TOKEN_KEY: 'shouldbeverysecure'\n  users:\n    build: ./users-api\n    ports:\n      - '8080:3000'\n    environment:\n      MONGODB_CONNECTION_URI: 'mongodb://mongodb:27017/users'\n      AUTH_API_ADDRESS: 'auth:3000'\n    depends_on:\n      - mongodb\n  tasks:\n    build: ./tasks-api\n    ports:\n      - '3000:3000'\n    environment:\n      MONGODB_CONNECTION_URI: 'mongodb://mongodb:27017/users'\n      AUTH_API_ADDRESS: 'auth:3000'\n    depends_on:\n      - mongodb\n"
     }
    ],
    "commands": "cd p4-local-minikube\ndocker build -t kub-dep-auth:1 auth-api\ndocker build -t kub-dep-users:1 users-api\ndocker build -t kub-dep-tasks:1 tasks-api\nminikube image load kub-dep-auth:1\nminikube image load kub-dep-users:1\nminikube image load kub-dep-tasks:1\nkubectl apply -f kubernetes/\nkubectl get pods,svc,pv,pvc\nU=$(minikube service users-service --url)\nT=$(minikube service tasks-service --url)\ncurl -X POST $U/signup -H \"Content-Type: application/json\" -d '{\"email\":\"vlad@test.com\",\"password\":\"testers123\"}'\nTOKEN=$(curl -s -X POST $U/login -H \"Content-Type: application/json\" -d '{\"email\":\"vlad@test.com\",\"password\":\"testers123\"}' | sed -E 's/.*\"token\":\"([^\"]+)\".*/\\1/')\ncurl -X POST $T/tasks -H \"Content-Type: application/json\" -H \"Authorization: Bearer $TOKEN\" -d '{\"title\":\"Finish course\",\"text\":\"Deployed to minikube\"}'\ncurl $T/tasks -H \"Authorization: Bearer $TOKEN\"\ncurl $U/logs\nkubectl delete -f kubernetes/",
    "screenshots": [
     {
      "src": "img/s15/p4-build.png",
      "caption": "Збірка трьох образів"
     },
     {
      "src": "img/s15/p4-get.png",
      "caption": "kubectl apply і get pods,svc,pv,pvc: PV/PVC Bound"
     },
     {
      "src": "img/s15/p4-signup.png",
      "caption": "POST /signup і /login, JWT токен"
     },
     {
      "src": "img/s15/p4-tasks.png",
      "caption": "POST і GET /tasks з токеном, журнал /logs з постійного тому"
     }
    ],
    "conclusion": "Конфігурація майже та сама, що для EKS. Змінились тільки те, що залежить від AWS: сховище (EFS -> hostPath), база (Atlas -> mongo в кластері) і звідки беруться образи."
   }
  ],
  "tests": []
 },
 {
  "title": "Roundup & Next Steps",
  "topics": [
   "Підсумок курсу",
   "Що вивчати далі"
  ],
  "notes": "Підсумковий розділ, практичних завдань немає.",
  "practicals": [],
  "tests": []
 }
];
