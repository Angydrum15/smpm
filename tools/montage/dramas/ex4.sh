ex(){ rm -rf clips/$1; mkdir -p clips/$1; ffmpeg -v error -y -ss $3 -t $4 -i in/$2 -vf "crop=$5:$6:$7:$8,scale=540:960:flags=lanczos,unsharp=5:5:0.6,fps=30" -q:v 3 clips/$1/%04d.jpg; echo $1 $(ls clips/$1|wc -l); }
ex bank v2.mov 9 1.7 326 580 96 125
