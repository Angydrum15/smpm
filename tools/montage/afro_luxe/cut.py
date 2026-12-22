import onnxruntime as ort,cv2,numpy as np,time
t=time.time()
o=ort.SessionOptions();o.intra_op_num_threads=2;o.enable_cpu_mem_arena=False
s=ort.InferenceSession('models/birefnet.onnx',o)
im=cv2.imread('src/flyer.png')
c=im[480:1403,500:1121]
x=cv2.resize(c,(1024,1024),interpolation=cv2.INTER_AREA)[:,:,::-1]/255.
x=((x-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1)[None].astype('f4')
y=s.run(None,{s.get_inputs()[0].name:x})[-1][0,0]
y=1/(1+np.exp(-y)); y=(y-y.min())/(y.max()-y.min())
m=np.zeros(im.shape[:2],'f4');m[480:1403,500:1121]=cv2.resize(y.astype('f4'),(c.shape[1],c.shape[0]),interpolation=cv2.INTER_CUBIC).clip(0,1)
cv2.imwrite('layers/man_a.png',(m*255).astype('u1'))
cv2.imwrite('layers/man_test.jpg',(im*m[...,None]+np.array([200,80,200])*(1-m[...,None])).astype('u1')[480:,500:])
print('cut',time.time()-t)
