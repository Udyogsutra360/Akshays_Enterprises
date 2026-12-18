import os,requests,json,concurrent.futures
from pathlib import Path
from bs4 import BeautifulSoup
from urllib.parse import urljoin
os.environ['REQUESTS_CA_BUNDLE']='.client-search/ca.pem'
urls={'ahura-alt':'https://www.ahuraaqua.co.in/','nisarg-alt':'https://nisarggreens.in/index.html','sd':'https://www.sdcorp.in/api/media/images/sd-logo.png','geecee':'https://www.geeceeventures.com/','db':'https://www.dbrealty.co.in/'}
def read(item):
 key,url=item
 try:
  r=requests.get(url,timeout=16);Path('.client-search',key+'.response').write_bytes(r.content)
  if key=='sd':return key,(r.status_code,r.headers.get('Content-Type'),len(r.content))
  s=BeautifulSoup(r.text,'html.parser');found=[]
  for im in s.select('img'):
   src=im.get('src') or im.get('data-src') or '';alt=im.get('alt','')
   if 'logo' in (src+' '+alt).lower() and src and not src.startswith('data:'):found.append(urljoin(r.url,src))
  return key,list(dict.fromkeys(found))[:8]
 except Exception as e:return key,str(e)[:80]
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:results=dict(pool.map(read,urls.items()))
print(json.dumps(results,indent=2));Path('.client-search/more.json').write_text(json.dumps(results))
