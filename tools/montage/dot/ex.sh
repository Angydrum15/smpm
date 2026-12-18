ex(){ rm -rf clips/$1; mkdir -p clips/$1; ml=$(python3 -c "print(max(0,6-$3))"); ffmpeg -v error -y -ss $3 -t $4 -i in/$2 -filter_complex "[0:v]split=3[b][x][y];[x]crop=150:190:0:420,boxblur=16:3[X];[y]crop=160:170:416:720,boxblur=14:3[Y];[b][X]overlay=0:420:enable='lt(t,$ml)'[b1];[b1][Y]overlay=416:720,fps=30,scale=540:960" -q:v 4 clips/$1/%04d.jpg; echo $1 $(ls clips/$1|wc -l); }
ex gifts v2.mp4 0.3 5.2
ex gifts2 v2.mp4 5.5 4
