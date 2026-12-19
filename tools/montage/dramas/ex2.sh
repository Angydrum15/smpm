# name src start dur cropw croph x y
ex(){ rm -rf clips/$1; mkdir -p clips/$1; ffmpeg -v error -y -ss $3 -t $4 -i in/$2 -vf "crop=$5:$6:$7:$8,scale=540:960:flags=lanczos,unsharp=5:5:0.6,fps=30" -q:v 3 clips/$1/%04d.jpg; echo $1 $(ls clips/$1|wc -l); }
ex nov1 v1.mp4 4 3 294 522 83 138
ex nov2 v1.mp4 8.5 2.5 294 522 183 138
ex nov3 v1.mp4 25.5 3 294 522 33 138
ex nov4 v1.mp4 53.5 3.5 294 522 123 138
ex rich v2.mov 0.2 6 388 690 94 0
ex bank v2.mov 9 3 354 630 82 60
ex wide v2.mov 25.5 3 388 690 94 0
ex card v2.mov 30.5 3.5 388 690 94 0
ex humil v2.mov 44 3 388 690 94 0
ex clock v2.mov 59.5 2.5 388 690 94 0
ex bankx v2.mov 62 2 388 690 94 0
ex paper v2.mov 67.5 2.5 388 690 188 0
