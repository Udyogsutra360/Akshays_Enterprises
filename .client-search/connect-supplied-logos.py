from pathlib import Path
import json,re
from html import escape
root=Path('.')
updates={7:'vivarea',23:'orchid-enclave',10:'ahura-aqua-treat',13:'jhunjhunwala-hospital',20:'nisarg-greens',21:'orchid-suburbia',30:'ahuja-prasadam',32:'ekdanta-developers',33:'luv-kush-enterprises'}
inv_path=root/'images/clients/client-list.json';inventory=json.loads(inv_path.read_text(encoding='utf-8'))
sources_path=root/'images/clients/sources.json';sources=json.loads(sources_path.read_text(encoding='utf-8'))
page_path=root/'projects.html';page=page_path.read_text(encoding='utf-8')
count=0
for entry in inventory['entries']:
 number=entry['number'];key=updates.get(number)
 if not key:continue
 logo=f'images/clients/{key}.png'
 if not Path(logo).exists():continue
 entry['logo']=logo;entry['logoSource']='Logo image supplied by user'
 sources[key]={'name':entry['company'],'source':'Logo image supplied by user','path':logo,'processing':'Built-in imagegen background extraction; preserve supplied emblem, lettering, colors and proportions; transparent PNG optimized to at most 200 KB.'}
 def update_card(match):
  card=match[0]
  return re.sub(r'<div class="client-brand-mark"[^>]*>.*?</div>',f'<div class="client-brand-mark"><img alt="{escape(entry["company"],quote=True)} logo" decoding="async" height="82" loading="lazy" src="{logo}" width="164"/></div>',card,count=1,flags=re.S)
 page,n=re.subn(r'<li class="client-brand" data-client-number="'+str(number)+r'">.*?</li>',update_card,page,flags=re.S)
 assert n==2,(number,n)
 count+=1
for path,data in [(inv_path,inventory),(sources_path,sources)]:
 with path.open('w',encoding='utf-8',newline='') as f:f.write(json.dumps(data,ensure_ascii=False,indent=2).replace('\n','\r\n')+'\r\n')
with page_path.open('w',encoding='utf-8',newline='') as f:f.write(page.replace('\n','\r\n'))
print(f'Connected {count} transparent logos in both slider groups and the source inventory.')
