import onnxruntime as ort,cv2,numpy as np
ort.set_default_logger_severity(3)
im=cv2.imread('src/flyer.png');H,W=im.shape[:2]
# --- personnage + fauteuil
man=cv2.imread('layers/man_a.png',0).astype('f4')/255
P=np.array([(62,1264),(61,900),(61,300),(62,180),(66,160),(76,140),(98,115),(140,90),(190,76),(215,74),(330,60),(470,90),(560,300),(640,900),(920,900),(920,1264)],'f4')/2+[540,770]
P=np.vstack([P[:-2],[[1121,1200],[1121,1402]]])
ch=np.zeros((H*4,W*4),'u1');cv2.fillPoly(ch,[np.round(P*4).astype(int)],255)
ch=cv2.GaussianBlur(cv2.resize(ch,(W,H),interpolation=cv2.INTER_AREA),(0,0),.7)/255.
man=np.maximum(man,ch.astype('f4'));man[1400:]=man[1399]
cv2.imwrite('layers/manchair_a.png',(man*255).astype('u1'))
cv2.imwrite('layers/man_test.jpg',(im*man[...,None]+np.array([200,80,200])*(1-man[...,None])).astype('u1')[480:,500:])
m=np.zeros((H,W),'u1')
def r(x0,y0,x1,y1): cv2.rectangle(m,(x0,y0),(x1,y1),255,-1)
r(66,20,236,212);r(905,30,1055,200)
r(225,140,915,495)
r(100,440,500,1068)
r(45,1045,560,1112);r(145,1108,410,1165);r(35,1155,545,1200);r(100,1190,460,1255);r(50,1265,485,1370)
m|=cv2.dilate((man>.04).astype('u1')*255,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(75,75)))
o=ort.SessionOptions();o.intra_op_num_threads=2
s=ort.InferenceSession('models/lama.onnx',o)
i=cv2.resize(im,(512,512),interpolation=cv2.INTER_AREA)/255.;k=cv2.resize(m,(512,512),interpolation=cv2.INTER_NEAREST)>0
i[k]=0
y=s.run(None,{'image':i.transpose(2,0,1)[None].astype('f4'),'mask':k[None,None].astype('f4')})[0][0].transpose(1,2,0)
print(y.min(),y.max())
if y.max()<2:y=y*255
y=cv2.resize(y,(W,H),interpolation=cv2.INTER_CUBIC).clip(0,255)
a=cv2.GaussianBlur(cv2.dilate(m,np.ones((9,9))),(0,0),4)[...,None]/255.
cv2.imwrite('layers/bg.png',(im*(1-a)+y*a).astype('u1'))
t=cv2.hconcat([cv2.imread('layers/bg.png')[:,:],cv2.copyMakeBorder(cv2.imread('layers/man_test.jpg'),0,480,0,0,cv2.BORDER_CONSTANT)])
cv2.imwrite('t.jpg',t)
