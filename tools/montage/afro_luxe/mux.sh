O=/home/user/smpm/videos/afro_luxe; mkdir -p $O
for v in ok orig; do
 for s in 000 045 075 105 128 150 162 185 220 268; do f=seg/${v}_$s.mkv; [ -f $f ] || f=seg/ok_$s.mkv; echo "file '$PWD/$f'"; done > $v.txt
 n=$([ $v = ok ] && echo afro_luxe_anime || echo afro_luxe_anime_textes_origine)
 ffmpeg -v error -y -f concat -safe 0 -i $v.txt -i music.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -af "loudnorm=I=-14:TP=-1.2:LRA=9,aresample=48000" -c:v libx264 -preset slow -crf 15 -maxrate 22M -bufsize 30M -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart -t 10.5 $O/$n.mp4 &
done; wait
