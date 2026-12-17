ex(){ rm -rf clips/$1; mkdir -p clips/$1; ffmpeg -v error -y -ss $3 -t $4 -i in/$2 -filter_complex "[0:v]split=3[b][y][z];[y]crop=150:150:426:730,boxblur=14:3[Y];[z]crop=120:140:456:0,boxblur=14:3[Z];[b][Y]overlay=426:730[b2];[b2][Z]overlay=456:0,fps=30,scale=540:960" -q:v 4 clips/$1/%04d.jpg; echo $1 $(ls clips/$1|wc -l); }
ex crowd v1.mp4 12.2 2.8
ex warm v4.mp4 72 3.5
ex jersey v4.mp4 51 6
ex bus v4.mp4 43.5 3.5
ex match v4.mp4 102.5 5.5
ex match2 v4.mp4 93 3
ex train v3.mov 39 6
ex dress v4.mp4 60 4
