import sys
from PIL import Image
names=sys.argv[2:];out=sys.argv[1];cols=2
ims=[Image.open('shots/%s.jpg'%n) for n in names]
w,h=640,360
W=Image.new('RGB',(cols*w,((len(ims)+cols-1)//cols)*h),'white')
for i,im in enumerate(ims): W.paste(im.resize((w,h)),((i%cols)*w,(i//cols)*h))
W.save('shots/%s.jpg'%out,quality=86)
