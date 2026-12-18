import os,requests,io
from pathlib import Path
from PIL import Image
os.environ['REQUESTS_CA_BUNDLE']='.client-search/ca.pem'
url='https://catalog.wlimg.com/1/233853/other-images/12577-comp-image.png'
try:
 r=requests.get(url,timeout=35);r.raise_for_status();im=Image.open(io.BytesIO(r.content));im.verify();Path('images/clients/ahura.png').write_bytes(r.content);print('Ahura saved',Image.open('images/clients/ahura.png').size)
except Exception as e:print('Ahura unavailable',str(e)[:100])
