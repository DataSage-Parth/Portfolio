from PIL import Image, ImageDraw, ImageFont, ImageFilter
from pathlib import Path
import math
import random

W, H = 1200, 630
rng = random.Random(26)
im = Image.new("RGB", (W,H))
px = im.load()

def mix(a,b,t):
    return tuple(round(x+(y-x)*t) for x,y in zip(a,b))

# A dark sky with a soft teal glow over the horizon.
for y in range(H):
    for x in range(W):
        t = min(1,y/450)
        base = mix((13,20,25),(29,52,54),t)
        glow = .23*math.exp(-((x-947)/360)**2-((y-260)/220)**2)
        px[x,y] = mix(base,(76,127,124),glow)

d = ImageDraw.Draw(im)
for _ in range(82):
    x,y = rng.randrange(30,W-24),rng.randrange(20,344)
    if x<720 and y>90: continue
    r = rng.choice([.7,.8,1,1.25])
    d.ellipse((x-r,y-r,x+r,y+r),fill=rng.choice(["#587475","#8ba7a6","#b4cdca"]))

# Moon with a diffuse halo.
halo=Image.new("RGBA",(W,H))
hd=ImageDraw.Draw(halo)
hd.ellipse((836,43,1088,295),fill=(155,226,212,27))
halo=halo.filter(ImageFilter.GaussianBlur(35))
im=Image.alpha_composite(im.convert("RGBA"),halo)
d=ImageDraw.Draw(im)
d.ellipse((910,113,1014,217),fill="#d8eee4")
d.ellipse((921,126,1004,209),fill="#cce4dc")
d.ellipse((939,144,957,160),fill="#bed8d1")
d.ellipse((970,174,983,187),fill="#c2dcd3")

# Distant islands frame the harbor without competing with the headline.
d.polygon([(690,388),(766,345),(825,358),(879,329),(941,360),(996,348),(1095,318),(1200,357),(1200,450),(690,450)],fill="#233d40")
d.polygon([(780,406),(869,368),(951,393),(1040,361),(1122,378),(1200,354),(1200,460),(780,460)],fill="#203237")

# Lighthouse and the gentle beam crossing the sky.
beam=Image.new("RGBA",(W,H))
bd=ImageDraw.Draw(beam)
bd.polygon([(1065,271),(736,224),(736,305),(1065,283)],fill=(236,240,193,23))
beam=beam.filter(ImageFilter.GaussianBlur(5))
im=Image.alpha_composite(im,beam)
d=ImageDraw.Draw(im)
d.polygon([(1030,415),(1049,293),(1081,293),(1100,415)],fill="#a7b9b2")
d.polygon([(1049,293),(1062,293),(1058,415),(1030,415)],fill="#748f89")
d.polygon([(1043,328),(1086,328),(1090,351),(1039,351)],fill="#47716d")
d.polygon([(1035,380),(1095,380),(1099,400),(1032,400)],fill="#47716d")
d.rectangle((1044,269,1087,293),fill="#203437")
d.rectangle((1051,273,1080,287),fill="#f8dfaa")
d.polygon([(1038,269),(1065,249),(1094,269)],fill="#9bafa6")
d.rectangle((1062,241,1068,251),fill="#b3c4bd")
d.rounded_rectangle((1060,391,1076,417),radius=6,fill="#294445")
d.polygon([(981,431),(1006,408),(1093,404),(1137,420),(1200,414),(1200,475),(981,475)],fill="#293e3d")

# Layered waves; the surface glows like the live water simulation.
def sea(x):
    return 410+13*math.sin(x/155)+5*math.sin(x/58+1.2)

def wave(offset,amp,phase):
    return [(x,round(sea(x)+offset+amp*math.sin(x/97+phase))) for x in range(0,W+1,3)]

back=wave(-12,4,.7)
d.polygon(back+[(W,H),(0,H)],fill="#31595c")
front=wave(0,0,0)
sea_mask=Image.new("L",(W,H))
ImageDraw.Draw(sea_mask).polygon(front+[(W,H),(0,H)],fill=255)
water=Image.new("RGB",(W,H))
wd=ImageDraw.Draw(water)
for y in range(H):
    col=mix((69,126,125),(10,40,46),max(0,min(1,(y-395)/235)))
    wd.line((0,y,W,y),fill=col)
im.paste(water,(0,0),sea_mask)
d=ImageDraw.Draw(im)
d.line(front,fill="#c4eee5",width=3)
d.line(wave(9,2,.7),fill="#6ba8a5",width=2)
for i in range(5):
    points=[(x,round(459+i*34+4*math.sin(x/85+i)+3*math.cos(x/44-i))) for x in range(0,W+1,6)]
    d.line(points,fill=["#4e8383","#386c70","#2c5d62","#24545a","#1f4d54"][i],width=1)

# Moonlight reflections, a tiny sailing boat, and fish silhouettes.
for i in range(13):
    y=435+i*10
    x=962+rng.randrange(-38,39)
    length=rng.randrange(12,45)+i*2
    d.rounded_rectangle((x-length/2,y,x+length/2,y+2),radius=1,fill="#84b5ae" if i<4 else "#467e7f")
bx=817
by=round(sea(bx))
d.polygon([(bx-40,by-5),(bx+47,by-5),(bx+33,by+10),(bx-23,by+10)],fill="#d9e7da")
d.line((bx,by-99,bx,by-5),fill="#c5d9d3",width=3)
d.polygon([(bx-4,by-94),(bx-4,by-13),(bx-45,by-13)],fill="#dceee5")
d.polygon([(bx+5,by-78),(bx+5,by-13),(bx+36,by-13)],fill="#8dbbb2")
for x,y,r,flip in [(92,501,9,1),(137,530,6,1),(1080,535,9,-1),(1118,556,6,-1),(746,566,7,1)]:
    d.ellipse((x-r,y-r*.42,x+r,y+r*.42),fill="#79a6a5")
    d.polygon([(x-flip*r,y),(x-flip*r*1.7,y-r*.5),(x-flip*r*1.7,y+r*.5)],fill="#79a6a5")

# Typography sits in the quiet left sky, large enough for social thumbnails.
bold="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
regular="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
def font(size,heavy=False):
    return ImageFont.truetype(bold if heavy else regular,size)
d.rounded_rectangle((65,47,112,53),radius=3,fill="#a8e5d6")
d.text((127,39),"PARTH SHARMA  /  DEVELOPER PORTFOLIO",font=font(19,True),fill="#b6ded6")
d.text((63,106),"Hey, sailor!",font=font(77,True),fill="#f1f9f5")
d.text((63,195),"Let’s dive in.",font=font(77,True),fill="#bcebe1")
d.text((67,306),"Software, open source & stories",font=font(29),fill="#e1efeb")
d.text((67,344),"from IIT Madras.",font=font(29),fill="#e1efeb")
d.rounded_rectangle((66,551,299,589),radius=19,fill="#17383d",outline="#8bc2bb",width=1)
d.text((81,560),"EXPLORE THE OCEAN  >",font=font(15,True),fill="#e2f4ed")

out=Path("public/assets")
out.mkdir(parents=True,exist_ok=True)
im=im.convert("RGB")
im.save(out/"og-ocean-v1.png",optimize=True)
im.save(out/"og.png",optimize=True)
assert im.size==(1200,630)
