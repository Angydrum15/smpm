# Flyer animé « Afro Luxe » (1080×1350, 30 i/s, 10,5 s)
Flyer dans `src/flyer.png`, modèles dans `models/` (BiRefNet, LaMa ONNX, Real-ESRGAN x4plus), dossier `layers/`, police `@fontsource/inter` dans `fonts/`.
Ordre : `cut.py` (détourage) → `up.py` (agrandissement ×2) → `lama.py` (décor sans texte) → `layers.py` (calques) → `audio.py` (musique) → `go.sh` (rendu) → `mux.sh` (export).
Variantes : `ok` = fautes corrigées, `orig` = textes d'origine.
Musique actuelle : « Maladie » (Mauvais Djo, Cheveux blonds), extrait 115,505 s → 126,005 s, 130 BPM (non inclus en source ; `audio.py` = ancienne boucle).
`music.wav` : `ffmpeg -ss 115.505 -t 10.5 -i titre.mp3 -af "afade=t=in:d=0.04,afade=t=out:st=9.85:d=0.65,volume=-1.5dB" -ar 48000 -ac 2 music.wav`
