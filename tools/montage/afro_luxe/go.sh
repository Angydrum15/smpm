rm -f seg/*; { echo ok 0 45; echo ok 45 75; echo ok 75 105; echo ok 105 128; echo ok 128 150; echo ok 150 162; echo ok 162 185; echo ok 185 220; echo ok 220 268; echo ok 268 315
echo orig 45 75; echo orig 150 162; echo orig 162 185; echo orig 185 220; echo orig 220 268; echo orig 268 315; } | xargs -P4 -L1 bash -c 'python3 render.py $0 seq $1 $2 seg/$0_$(printf %03d $1).mkv'
echo done
