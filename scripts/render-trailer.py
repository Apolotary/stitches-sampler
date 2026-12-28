#!/usr/bin/env python3
"""Render the Atlas trailer. Requires Python 3, Pillow, ffmpeg and its libx264/AAC encoders.

From a checkout containing dist/ and scripts/, run:
  python3 scripts/render-trailer.py --dist dist --out promo/atlas-film
Only the explicitly credited artwork and recordings below are read. Work files are temporary.
"""
import argparse
import json
import math
from pathlib import Path
import subprocess
import tempfile

from PIL import Image, ImageDraw, ImageFont, ImageOps

W, H, FPS = 1280, 720, 24
INTRO, SHOT, END = 54, 52, 70
PAPER, INK, CORAL, RULE, GREY = '#f2eee2', '#141615', '#ff8261', '#444741', '#b8bcb2'
BASE = Path(__file__).resolve().parent.parent
URL = 'stitches-atlas.bektour.chatgpt.site'

# The short captions describe the specific pictured instrument.
SHOTS = [
    ('stitches', 'Stitches', 'A drum hit cuts the reel.', 'raster.webp', 'performance.mp4'),
    ('av', 'A\\V', 'Two pictures. Four effects.', 'phase.webp', None),
    ('tv', 'TV', 'Play the television signal.', 'raster.webp', 'performance.mp4'),
    ('rig', 'Rig', 'Patch one screen into another.', 'lines.webp', None),
    ('dots', 'Dots', 'Play the grid with your fingertips.', 'live-grid.webp', None),
    ('kastle', 'Kastle', 'Wire two panels across the seam.', 'scope.webp', None),
    ('break', 'Break', 'Chop picture and sound together.', 'cubes.webp', 'sodium-glow.mp4'),
    ('remote-viewing', 'Remote Viewing', 'Fracture a face in monochrome.', 'cover.webp', None),
    ('signal', 'Signal', 'Scan a picture into a score.', 'mask.webp', None),
    ('gaze', 'Gaze', 'Move the guitar into feedback.', 'guitar.webp', None),
    ('desk', 'Desk', 'Set a spinning magnet on strings.', 'lodestone.webp', 'lodestone-film.mp4'),
    ('noise', 'Noise', 'Let a mixer feed itself.', 'no-input.webp', None),
    ('orbit', 'Orbit', 'Slow the tape. Slow the Earth.', 'atoll.webp', None),
    ('omen', 'Omen', 'Cut a reel of moving woodcuts.', 'nuremberg.webp', 'omen-sky.mp4'),
    ('deluxe', 'Deluxe', 'Turn the poster over to patch it.', 'extreme-botanica.webp', None),
    ('sampler', 'Sampler', 'Explore the sampler cloth.', 'cover.webp', None),
]
# These source recordings run continuously across several related pictures.
SCORE = [(0, 'stitches'), (INTRO+3*SHOT, 'rig'), (INTRO+6*SHOT, 'break'),
         (INTRO+9*SHOT, 'gaze'), (INTRO+12*SHOT, 'orbit'), (INTRO+14*SHOT, 'deluxe')]
TOTAL = INTRO + len(SHOTS)*SHOT + END
NAMES = {x[0]:x[1] for x in SHOTS}
RESAMPLE = getattr(Image, 'Resampling', Image)
args = argparse.ArgumentParser(description=__doc__)
args.add_argument('--dist', type=Path, default=BASE/'dist')
args.add_argument('--out', type=Path, default=BASE/'promo'/'atlas-film')
opts = args.parse_args()
dist, out = opts.dist.resolve(), opts.out.resolve()
out.mkdir(exist_ok=True, parents=True)
media = dist/'media'
font_path = dist/'fonts'/'archivo-black.ttf'
fonts = {}
def font(size):
    if size not in fonts: fonts[size] = ImageFont.truetype(str(font_path), size)
    return fonts[size]
def label(draw, xy, text, size, color=PAPER):
    draw.text(xy,text,font=font(size),fill=color,anchor='lt')
def trim_type(draw,xy,text,size,maxw,color=PAPER):
    while size>16 and draw.textlength(text,font=font(size))>maxw: size-=1
    label(draw,xy,text,size,color)
def slashes(draw,x,y,size,color):
    for k in range(4):
        dx=k*size*.29
        draw.line((x+dx,y+size,x+dx+size*.45,y),fill=color,width=max(2,round(size*.12)))
def stitch(draw,x0,y0,x1,y1,color):
    if y0==y1:
        for x in range(x0,x1,10):draw.line((x,y0,min(x+3,x1),y0),fill=color,width=1)
    else:
        for y in range(y0,y1,10):draw.line((x0,y,x0,min(y+3,y1)),fill=color,width=1)
def sound_for(frame):
    return next(k for start,k in reversed(SCORE) if start<=frame)
def audio_index():
    s=(dist/'auditions-data.js').read_text()
    return json.loads(s.split('=',1)[1].strip().rstrip(';'))
AUDIO=audio_index()
def foot(draw,i,frame):
    stitch(draw,44,645,W-44,645,RULE)
    id=sound_for(frame)
    label(draw,(45,672),'Sound  /  '+NAMES[id]+'  ·  '+AUDIO[id]['title'],19,GREY)
    pitch=22
    start=W-44-(len(SHOTS)-1)*pitch
    draw.line((start,682,W-44,682),fill=RULE,width=1)
    for n in range(len(SHOTS)):
        x=start+n*pitch
        draw.rectangle((x-3,679,x+3,685),fill=CORAL if i==n else '#71776c')
def ff(cmd,**kw):
    return subprocess.run(['ffmpeg','-v','error','-nostdin','-y',*cmd],check=True,**kw)
def mix(outpath):
    # Crossfade the supplied excerpts at the picture cuts. Original tempo and pitch are preserved.
    cmd=[];filters=[]; seq=''
    for n,(frame,id) in enumerate(SCORE):
        path=media.parent/AUDIO[id]['path']
        if path.resolve().parent!=(media/id).resolve(): raise ValueError('Unexpected audio path')
        stop=SCORE[n+1][0] if n+1<len(SCORE) else TOTAL
        duration=(stop-frame)/FPS+(.20 if n+1<len(SCORE) else 0)
        if AUDIO[id]['duration']<duration: raise ValueError('Source clip is too short: '+id)
        cmd+=['-i',str(path)]
        filters.append(f'[{n}:a]aresample=48000,atrim=duration={duration:.6f},asetpts=PTS-STARTPTS[a{n}]')
        if n:
            filters.append(f'[{seq}][a{n}]acrossfade=d=0.20:c1=qsin:c2=qsin[m{n}]')
            seq=f'm{n}'
        else: seq='a0'
    filters.append(f'[{seq}]afade=t=in:d=0.22,afade=t=out:st={TOTAL/FPS-.75:.5f}:d=0.75[a]')
    ff([*cmd,'-filter_complex',';'.join(filters),'-map','[a]','-c:a','pcm_s16le',str(outpath)])
def art(id,filename):
    with Image.open(media/id/filename) as im: return im.convert('RGB')
def crop(im,size,p=.5):
    return ImageOps.fit(im,size,method=RESAMPLE.LANCZOS,centering=(p,.46))
def base_shot(i,frame,phase):
    id,name,caption,_,_=SHOTS[i]
    left=i%4 in (0,3)
    canvas=Image.new('RGB',(W,H),INK)
    d=ImageDraw.Draw(canvas)
    title_x=49 if left else 849
    graphic_x=492 if left else 39
    # The thread enters the artwork at the outer edge of the title column.
    sx=title_x+1
    slashes(d,sx,54,22,CORAL)
    label(d,(sx+42,55),'STITCHES ATLAS',22,PAPER)
    stitch(d,title_x,126,title_x+348,126,RULE)
    label(d,(title_x,225),'The original' if id=='stitches' else 'Stitches',28,GREY)
    words=name.split(' ') if id=='remote-viewing' else [name]
    y=280
    for word in words:
        trim_type(d,(title_x-3,y),word,100 if len(words)==1 else 66,375)
        y+=76
    caption_words=caption.split()
    lines=['']
    for word in caption_words:
        cand=(lines[-1]+' '+word).strip()
        if d.textlength(cand,font=font(24))>350:lines.append(word)
        else:lines[-1]=cand
    for n,line in enumerate(lines):label(d,(title_x,493+n*35),line,24,GREY)
    # Aperture and four corner stitches remain visible above dark interface imagery.
    gx,gy,gw,gh=graphic_x,45,748,558
    d.rectangle((gx-1,gy-1,gx+gw,gy+gh),outline=RULE,width=1)
    for cx,cy,s1,s2 in [(gx,gy,1,1),(gx+gw,gy,-1,1),(gx,gy+gh,1,-1),(gx+gw,gy+gh,-1,-1)]:
        d.line((cx,cy,cx+s1*19,cy),fill=CORAL,width=2); d.line((cx,cy,cx,cy+s2*19),fill=CORAL,width=2)
    foot(d,i,frame)
    return canvas,(gx+2,gy+2,gw-3,gh-3)
def wide_title(i):
    # Three full-width inserts break the rhythm of the alternating split screens.
    id,name,caption,_,_=SHOTS[i]
    w,h=1190,558
    fade=Image.new('L',(w,1))
    fade.putdata([round(230*max(0,1-x/(w*.85))**1.5) for x in range(w)])
    shade=Image.new('RGBA',(w,h),(12,14,13,0))
    shade.putalpha(fade.resize((w,h)))
    d=ImageDraw.Draw(shade)
    slashes(d,26,27,23,CORAL)
    label(d,(69,29),'STITCHES ATLAS',21)
    label(d,(34,297),'Stitches',31,PAPER)
    label(d,(27,349),name,108,PAPER)
    label(d,(34,485),caption,27,PAPER)
    return shade

def video_frames(id,filename,size):
    w,h=size
    scale=f'fps={FPS},scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h}'
    proc=subprocess.Popen(['ffmpeg','-v','error','-nostdin','-ss','0.85','-i',str(media/id/filename),'-an',
                           '-vf',scale,'-frames:v',str(SHOT),'-pix_fmt','rgb24','-f','rawvideo','pipe:1'],stdout=subprocess.PIPE)
    try:
        for _ in range(SHOT):
            buf=proc.stdout.read(w*h*3)
            if len(buf)!=w*h*3: raise RuntimeError('Short video capture: '+id)
            yield Image.frombytes('RGB',(w,h),buf)
    finally:
        proc.stdout.close()
        if proc.wait():raise RuntimeError('ffmpeg could not read '+id)
def hero(frame,last=False):
    im=Image.new('RGB',(W,H),INK);d=ImageDraw.Draw(im)
    tiles=[('stitches','raster.webp'),('orbit','atoll.webp'),('signal','mask.webp'),('deluxe','extreme-botanica.webp')]
    t=frame/max(1,END-1 if last else INTRO-1)
    x0=728
    enter=1 if last else min(1,t*4.4)
    entry_dx=round(24*(1-enter)**3)
    for idx,(pid,f) in enumerate(tiles):
        x=x0+(idx%2)*249;y=48+(idx//2)*267
        reveal=1 if last else min(1,max(0,(frame-idx*2+3)/12))
        shown=round(238*(1-(1-reveal)**3))
        if shown: im.paste(hero_tiles[idx].crop((0,0,shown,250)),(x,y))
        d.line((x,y,x+20,y),fill=CORAL,width=2)
    slashes(d,46,54,29,CORAL)
    label(d,(105,55),'AUDIO-VISUAL INSTRUMENTS',23,PAPER)
    label(d,(44+entry_dx,201 if last else 195),'Stitches',132,PAPER)
    label(d,(43+entry_dx,351 if last else 345),'Atlas.',146,CORAL)
    label(d,(50,563),'Explore the patch map.' if last else '16 instruments for sound and picture.',25,PAPER)
    stitch(d,43,644,W-43,644,RULE)
    label(d,(50,675),URL,22,PAPER)
    d.line((752,683,1207,683),fill=RULE,width=2)
    x=752+int(455*t);d.ellipse((x-5,678,x+5,688),fill=CORAL)
    return im
hero_tiles=[crop(art(id,f),(238,250)) for id,f in [('stitches','raster.webp'),('orbit','atoll.webp'),('signal','mask.webp'),('deluxe','extreme-botanica.webp')]]
def render():
    if len(SHOTS)!=16 or len({s[0] for s in SHOTS})!=16:raise ValueError('Expected the sixteen approved projects')
    for id,name,caption,f,v in SHOTS:
        for source in (f,v):
            if source and not (media/id/source).is_file():raise FileNotFoundError(media/id/source)
    with tempfile.TemporaryDirectory(prefix='atlas-film-',dir=out) as td:
        tmp=Path(td);wave=tmp/'sound.wav';mix(wave)
        film=tmp/'trailer.mp4'
        enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}',
            '-r',str(FPS),'-i','pipe:0','-i',str(wave),'-c:v','libx264','-preset','veryfast','-crf','20','-maxrate','3100k',
            '-bufsize','5800k','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart',str(film)],stdin=subprocess.PIPE)
        def emit(im):enc.stdin.write(im.tobytes())
        try:
            for j in range(INTRO):emit(hero(j))
            for i,(id,name,caption,f,v) in enumerate(SHOTS):
                first,box=base_shot(i,INTRO+i*SHOT,0)
                overlay=None
                if i in (2,8,14):
                    first=Image.new('RGB',(W,H),INK);foot(ImageDraw.Draw(first),i,INTRO+i*SHOT)
                    box=(45,45,1190,558);overlay=wide_title(i)
                x,y,w,h=box
                # Slow camera drift over original stills. Performance inserts use their own frames.
                if v:
                    frames=video_frames(id,v,(w,h))
                else:
                    still=crop(art(id,f),(w+46,h+24))
                for j in range(SHOT):
                    phase=j/(SHOT-1)
                    if v:picture=next(frames)
                    else:
                        off=round(46*(phase if i%2 else 1-phase))
                        picture=still.crop((off,12,off+w,12+h))
                    im=first.copy();im.paste(picture,(x,y))
                    if overlay:im.paste(overlay,(x,y),overlay)
                    d=ImageDraw.Draw(im)
                    # A mechanical scan line tracks each cut along its lower frame.
                    d.line((x,y+h+11,x+int(w*phase),y+h+11),fill=CORAL,width=2)
                    emit(im)
                if v:frames.close()
                print(name,flush=True)
            for j in range(END):emit(hero(j,True))
        finally:
            enc.stdin.close();status=enc.wait()
        if status:raise RuntimeError('Video encoding failed')
        if film.stat().st_size>=20_000_000:raise RuntimeError('Video exceeds 20 MB')
        film.replace(out/'trailer.mp4')
        hero(18).save(out/'trailer-poster.jpg',quality=92,optimize=True)
if __name__=='__main__':render()
