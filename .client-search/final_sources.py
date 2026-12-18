import os,requests,re
from pathlib import Path
from bs4 import BeautifulSoup
os.environ['REQUESTS_CA_BUNDLE']='.client-search/ca.pem'
r=requests.get('https://www.dbrealty.co.in/assets/index-CGJ92slE.js',timeout=15);t=r.text;print('DB assets',list(dict.fromkeys(re.findall(r'[^"\s,;]{0,100}(?:logo|Logo)[^"\s,;]{0,100}',t)))[:25])
for key,url in [('nisarg','https://www.nisarggreens.in/index.html'),('ahuja','https://www.ahujagroup.com/images/logo.png')]:
 try:
  r=requests.get(url,timeout=12);print(key,r.status_code)
  if key=='nisarg':
   s=BeautifulSoup(r.text,'html.parser');print([str(x)[:250] for x in s.select('img')[:8]])
  elif r.status_code==200:Path('.client-search/ahuja-image').write_bytes(r.content)
 except Exception as e:print(key,str(e)[:100])
