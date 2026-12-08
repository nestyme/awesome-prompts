# Frame review for this film: every 0.25 s across the whole film, full-size PNGs,
# 390 px phone sheets per move window, and one full-film 390 px sheet.
import os, subprocess, sys
from PIL import Image, ImageDraw
film, out = sys.argv[1], sys.argv[2]
os.makedirs(f'{out}/full', exist_ok=True)
dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',film]).decode())
subprocess.run(['ffmpeg','-v','error','-y','-i',film,'-vf','fps=4','-start_number','0',f'{out}/full/q%03d.png'],check=True)
n=len([f for f in os.listdir(f'{out}/full') if f.startswith('q')])
times=[i*0.25 for i in range(n)]
def tile(i,w=390):
    im=Image.open(f'{out}/full/q{i:03d}.png').convert('RGB'); h=round(w*im.height/im.width)
    im=im.resize((w,h),Image.LANCZOS); d=ImageDraw.Draw(im); d.rectangle((0,0,64,16),fill=(0,0,0)); d.text((4,3),f'{times[i]:.2f}s',fill=(255,220,0)); return im
def sheet(idx,name,cols=4,w=390):
    ts=[tile(i,w) for i in idx]; h=ts[0].height
    s=Image.new('RGB',(cols*(w+4),((len(ts)+cols-1)//cols)*(h+4)),(70,70,70))
    for k,im in enumerate(ts): s.paste(im,((k%cols)*(w+4),(k//cols)*(h+4)))
    s.save(f'{out}/{name}',quality=90) if name.endswith('.jpg') else s.save(f'{out}/{name}')
WINDOWS=[tuple(map(float,a.split('-'))) for a in sys.argv[3:]] or [(0,dur)]
for a,b in WINDOWS:
    idx=[i for i,t in enumerate(times) if a-1e-6<=t<=b+1e-6]
    sheet(idx,f'phone-{a:05.2f}-{b:05.2f}.png')
sheet(list(range(n)),'phone-all.jpg',cols=8)
sheet(list(range(0,n,2)),'full-contact.jpg',cols=5,w=640)
print(n,'frames;',dur,'s')
