from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
im=Image.new("RGB",(1200,630),"#030305")
d=ImageDraw.Draw(im)
for radius in range(430,0,-1):
    t=1-radius/430
    d.ellipse((950-radius,310-radius,950+radius,310+radius),fill=(int(3+18*t),int(3+18*t),int(5+18*t)))
for radius in (110,180,250):
    d.ellipse((950-radius,310-radius,950+radius,310+radius),outline="#666666",width=2)
font="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
d.text((72,70),"IIT MADRAS / DEVELOPER PORTFOLIO",font=ImageFont.truetype(font,25),fill="#ffffff")
d.text((65,150),"PARTH",font=ImageFont.truetype(font,112),fill="#f6f6f6")
d.text((65,270),"SHARMA.",font=ImageFont.truetype(font,112),fill="#f6f6f6")
d.text((72,455),"Open source / Full stack / EdTech",font=ImageFont.truetype(font,28),fill="#b8b8b8")
Path("public/assets").mkdir(parents=True,exist_ok=True)
im.save("public/assets/og.png")
