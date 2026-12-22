rm -f seg/*; { for r in "0 41" "41 70" "70 97" "97 118" "118 138" "138 149" "149 170" "170 205" "205 258" "258 315"; do echo ok $r; done
for r in "41 70" "138 149" "149 170" "170 205" "205 258" "258 315"; do echo orig $r; done; } | xargs -P4 -L1 bash -c 'python3 render.py $0 seq $1 $2 seg/$0_$(printf %03d $1).mkv'
