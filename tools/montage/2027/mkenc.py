r=lambda f:open(f).read().strip()
Z,X,Y,R,RW,DB,RG=[r(f) for f in ['zexpr.txt','xo.txt','yo.txt','rot.txt','rotw.txt','dblur.txt','rgb.txt']]
vf=(f"[0:v]fps=30,eq=contrast=1.08:saturation=1.12:gamma=1.02:gamma_b=0.98,colorbalance=rs=-0.03:bs=0.03:rh=0.02:bh=-0.02,curves=all='0/0.02 0.5/0.5 1/0.98',vignette=angle=PI/5,"
 f"rotate=a='{R}':c=black:enable='{RW}',avgblur=sizeX=24:sizeY=1:enable='{DB}',"
 f"scale=w='2*trunc(1080*{Z})':h='2*trunc(1920*{Z})':eval=frame:flags=lanczos,"
 f"crop=2160:3840:'clip((iw-2160)/2+{X},0,iw-2160)':'clip((ih-3840)*0.42+{Y},0,ih-3840)',setsar=1,"
 f"rgbashift=rh=-12:bh=12:enable='{RG}',noise=c0s=3:c0f=t+u[b];[b][1:v]overlay=0:0:format=auto,format=yuv420p[v]")
open('enc.sh','w').write(f'ffmpeg -v error -y -i in/v.mp4 -framerate 30 -i ov/o%05d.png -i mix.wav -filter_complex "{vf}" -map "[v]" -map 2:a -frames:v 996 -c:v libx264 -preset medium -crf 17 -maxrate 35M -bufsize 70M -profile:v high -level 5.2 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 320k -movflags +faststart mg_4k.mp4\n')
