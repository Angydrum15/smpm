ex(){ rm -rf clips/$1; mkdir -p clips/$1; ffmpeg -v error -y -ss $3 -t $4 -i in/$2 -vf "crop=$5:$6:$7:$8,scale=540:960:flags=lanczos,unsharp=5:5:0.6,fps=30" -q:v 3 clips/$1/%04d.jpg; echo $1 $(ls clips/$1|wc -l); }
ex rich v2.mov 0.2 6 360 640 108 60
ex bank v2.mov 9 3 338 600 90 90
ex paper v2.mov 67.8 2 388 690 188 0
ex nov5 v1.mp4 62 3 294 522 140 138
