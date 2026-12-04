# Moteur de montage Archange (TikTok/Reels 1080×1920)

- `cut3.py` : coupe des silences + carte temporelle (`python3 cut3.py 0.11 0.05 vo_cut2.wav` puis `ffmpeg -af atempo=1.16`).
- `align2.py` : calage des mots sur la voix (sans ASR, pauses + ponctuation).
- `uvr.py` : séparation voix/instrumental UVR MDX-Net (onnxruntime, modèle `UVR_MDXNET_Main.onnx`,
  téléchargé depuis https://github.com/k2-fsa/sherpa-onnx/releases/download/source-separation-models/UVR_MDXNET_Main.onnx).
- `audio.py` : bibliothèque d'effets sonores synthétisés ; `mix2.py` : mixage voix / musique / SFX + loudnorm.
- `index2.html` + `engine.js` + `scenes.js` + `post2.js` : rendu image par image (Playwright, `render2.js`).
- Style « dossier » : fond noir teinté par chapitre, HUD, sous-titres minuscules, polices Inter Tight / JetBrains Mono.
