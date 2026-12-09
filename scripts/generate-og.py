from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
im=Image.new("RGB",(1200,630),"#080b13")
d=ImageDraw.Draw(im)
for radius in range(430,0,-1):
    t=1-radius/430
    d.ellipse((950-radius,310-radius,950+radius,310+radius),fill=(int(8+18*t),int(11+32*t),int(19+58*t)))
for radius in (110,180,250):
    d.ellipse((950-radius,310-radius,950+radius,310+radius),outline="#344966",width=2)
font="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
d.text((72,70),"IIT MADRAS / DEVELOPER PORTFOLIO",font=ImageFont.truetype(font,25),fill="#a3ffe2")
d.text((65,150),"PARTH",font=ImageFont.truetype(font,112),fill="#edf5ff")
d.text((65,270),"SHARMA.",font=ImageFont.truetype(font,112),fill="#edf5ff")
d.text((72,455),"Open source / Full stack / EdTech",font=ImageFont.truetype(font,28),fill="#b7c5d9")
Path("public/assets").mkdir(parents=True,exist_ok=True)
im.save("public/assets/og.png")
