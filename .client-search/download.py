import os,requests,concurrent.futures,json,io
from pathlib import Path
from PIL import Image,ImageDraw
os.environ['REQUESTS_CA_BUNDLE']='.client-search/ca.pem'
urls={'gurukrupa.png':'https://gurukrupagroup.com/images/logo@2x.png','icc.svg':'https://bombayrealty.in/assets/images/logos/logo-primary.svg','sd-corp.png':'https://www.sdcorp.in/api/media/images/sd-logo.png','ahura.png':'https://catalog.wlimg.com/1/233853/other-images/12577-comp-image.png','geecee.svg':'https://www.geeceeventures.com/src/images/logo-colored.svg','ahuja.png':'https://www.nationaltenders.com/images/users/28572.png'}
def get(item):
 name,url=item
 try:
  r=requests.get(url,timeout=20);r.raise_for_status()
  if name.endswith('.svg'):assert b'<svg' in r.content[:500]
  else:Image.open(io.BytesIO(r.content)).verify()
  Path('images/clients',name).write_bytes(r.content);return name,url
 except Exception as e:print(name,str(e)[:100],flush=True);return None
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:results=dict(x for x in pool.map(get,urls.items()) if x)
Path('.client-search/downloaded.json').write_text(json.dumps(results));print('Saved',list(results))
files=[Path('images/clients',f) for f in results if not f.endswith('.svg')];out=Image.new('RGB',(900,180),'#d6e1ec');d=ImageDraw.Draw(out)
for i,p in enumerate(files):
 im=Image.open(p).convert('RGBA');im.thumbnail((205,140));out.paste(im,(225*i,0),im);d.text((225*i,145),p.name,fill='black')
out.save('.client-search/review.png')
