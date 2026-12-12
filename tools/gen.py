# -*- coding: utf-8 -*-
import os, json, sys
sys.path.insert(0, os.path.dirname(__file__))
from meta import SECTIONS, SECTION_NOTES, P
PR = sys.argv[1]   # шлях до docker-k8s-practice
RP = sys.argv[2]   # шлях до docker-k8s-report
REPO = 'https://github.com/verkhusha/docker-k8s-practice/tree/main/'

def pdir(p): return os.path.join(SECTIONS[p['sec']][1], p['folder'])

# ---------- README для практичних ----------
by_sec = {}
for p in P: by_sec.setdefault(p['sec'], []).append(p)
for n,(title,folder,topics) in SECTIONS.items():
    ps = by_sec.get(n, [])
    lines = [f'# Розділ {n}. {title}', '']
    if n in SECTION_NOTES: lines += [SECTION_NOTES[n], '']
    lines += ['## Зміст розділу', ''] + [f'- {t}' for t in topics] + ['']
    if ps:
        lines += ['## Практичні завдання', '']
        for i,p in enumerate(ps,1):
            lines.append(f'{i}. [{p["title"]}]({p["folder"]}/)')
        lines.append('')
    os.makedirs(os.path.join(PR,folder), exist_ok=True)
    open(os.path.join(PR,folder,'README.md'),'w',encoding='utf-8').write('\n'.join(lines))
    for i,p in enumerate(ps,1):
        L = [f'# Розділ {n}. Практичне завдання № {i}', '', f'## {p["title"]}', '', p['task'], '', '## Кроки', '']
        for d,desc in p['steps']:
            L.append(f'- `{d}` — {desc}' if d!='.' else f'- {desc}')
        L.append('')
        if p['commands']:
            L += ['## Команди', '', '```bash', p['commands'], '```', '']
        if p['shots']:
            L += ['## Скріншоти для звіту', '', f'Зберегти в `docker-k8s-report/img/s{n:02d}/`:', '']
            L += [f'- `{f}` — {c}' for f,c in p['shots']] + ['']
        L += ['## Висновок', '', p['concl'], '']
        open(os.path.join(PR,pdir(p),'README.md'),'w',encoding='utf-8').write('\n'.join(L))

top = ['# Docker & Kubernetes: The Practical Guide — практичні завдання', '',
 'Дисципліна «Інфраструктура програмного забезпечення Web застосувань», КПІ ім. Ігоря Сікорського (ІПО).',
 'Верхуша Владислав Леонідович, гр. ЗПІ-зп41.', '',
 'Код з курсу (Academind, Maximilian Schwarzmüller) розкладений по розділах, у кожній папці практичного завдання є всі проміжні кроки (01, 02, ...) і README з командами.',
 'Розділи 7 і 11 написав сам. Акаунту AWS немає, тому розділи 9 і 15 додатково запущені локально (docker compose і minikube). Паролі викладача до MongoDB Atlas з коду прибрані.', '',
 'Звіт: https://github.com/verkhusha/docker-k8s-report', '', '## Розділи', '']
for n,(title,folder,_) in SECTIONS.items():
    top.append(f'{n}. [{title}]({folder}/) — практичних: {len(by_sec.get(n,[]))}')
top += ['', '## Що потрібно', '', '- Docker Engine 29, docker compose', '- minikube + kubectl (розділи 11-15)', '']
open(os.path.join(PR,'README.md'),'w',encoding='utf-8').write('\n'.join(top))

# ---------- data.js для звіту ----------
def readf(path):
    try: return open(path,encoding='utf-8').read()
    except Exception as e: return f'(файл не знайдено: {e})'
out = []
for n,(title,folder,topics) in SECTIONS.items():
    sec = dict(title=title, topics=topics, notes=SECTION_NOTES.get(n,''), practicals=[],
               tests=[dict(src=f'img/s{n:02d}/{t}', caption=f'Тест розділу {n}')
                      for t in sorted(os.listdir(os.path.join(RP,'img',f's{n:02d}')))
                      if t.startswith('test') and t.endswith(('.png','.jpg'))]
                     if os.path.isdir(os.path.join(RP,'img',f's{n:02d}')) else [])
    for i,p in enumerate(by_sec.get(n,[]),1):
        files = [dict(name=f, code=readf(os.path.join(PR,pdir(p),f))) for f in p['show']]
        sec['practicals'].append(dict(
            title=p['title'], task=p['task'], repo=REPO+pdir(p),
            steps=[dict(dir=d, desc=s) for d,s in p['steps']],
            files=files, commands=p['commands'],
            screenshots=[dict(src=f'img/s{n:02d}/{f}', caption=c) for f,c in p['shots']],
            conclusion=p['concl']))
    out.append(sec)
cert = dict(number='UC-450e3bf8-6f5e-45bc-a67d-1ad48c00ce84', url='ude.my/UC-450e3bf8-6f5e-45bc-a67d-1ad48c00ce84', date='6 грудня 2026', duration='23,5 год')
js = ('// Файл згенерований з репозиторію docker-k8s-practice (tools/gen.py)\n'
      '// Щоб додати скріншот тесту: додати {src, caption} у tests потрібного розділу\n'
      'const CERT = ' + json.dumps(cert, ensure_ascii=False, indent=2) + ';\n\n'
      'const SECTIONS = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
os.makedirs(os.path.join(RP,'js'), exist_ok=True)
open(os.path.join(RP,'js','data.js'),'w',encoding='utf-8').write(js)
print('ok', len(P))
