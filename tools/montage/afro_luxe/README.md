# Flyer animé « Afro Luxe » (1080×1350, 30 i/s, 10,5 s)
Flyer dans `src/flyer.png`, modèles dans `models/` (BiRefNet, LaMa ONNX, Real-ESRGAN x4plus), dossier `layers/`, police `@fontsource/inter` dans `fonts/`.
Ordre : `cut.py` (détourage) → `up.py` (agrandissement ×2) → `lama.py` (décor sans texte) → `layers.py` (calques) → `audio.py` (musique) → `go.sh` (rendu) → `mux.sh` (export).
Variantes : `ok` = fautes corrigées, `orig` = textes d'origine.
