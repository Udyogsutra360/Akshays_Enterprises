import requests,ssl,certifi,os,json,concurrent.futures
from pathlib import Path
from bs4 import BeautifulSoup
from urllib.parse import urljoin
bundle=Path(certifi.where()).read_text()
for store in ['ROOT','CA']:
 for cert,encoding,trust in ssl.enum_certificates(store):
  if encoding=='x509_asn':bundle+='\n'+ssl.DER_cert_to_PEM_cert(cert)
Path('.client-search/ca.pem').write_text(bundle);os.environ['REQUESTS_CA_BUNDLE']='.client-search/ca.pem'
sites={'ahura':'https://www.ahuraaqua.net/','gurukrupa':'https://gurukrupagroup.com/','nisarg':'https://nisarggreens.in/','icc':'https://bombayrealty.in/','mist':'https://www.themistkarjat.com/','db-realty':'https://www.dbrealty.co.in/','sd-corp':'https://www.sdcorp.in/','ahuja':'https://www.ahujagroup.com/'}
def read(item):
 key,url=item
 try:
  r=requests.get(url,headers={'User-Agent':'Mozilla/5.0'},timeout=18);s=BeautifulSoup(r.text,'html.parser');Path('.client-search',key+'.html').write_text(r.text,encoding='utf-8');found=[]
  for im in s.select('img'):
   src=im.get('src') or im.get('data-src') or '';alt=im.get('alt','')
   if 'logo' in (src+' '+alt).lower() and src and not src.startswith('data:'):found.append(urljoin(r.url,src))
  return key,list(dict.fromkeys(found))[:8]
 except Exception as e:return key,str(e)[:70]
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:results=dict(pool.map(read,sites.items()))
Path('.client-search/candidates.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))
