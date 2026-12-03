# Credits and licenses

## 3D characters (Quaternius, CC0 1.0)

The in-game people use models from the "Ultimate Modular Men" and "Ultimate Modular Women" packs by Quaternius.

- Source: https://quaternius.com/packs/ultimatemodularcharacters.html
- License: CC0 1.0 Universal (public domain dedication), https://creativecommons.org/publicdomain/zero/1.0/
- Quaternius FAQ (free for personal and commercial use, credit optional): https://quaternius.com/faq.html
- License listing used to confirm CC0-1.0 for the men pack: https://github.com/trebeljahr/quaternius-showcase/blob/main/LICENSES.md
- Files in this repo: the `.glb` files under `chars/` (Casual, Casual2, Worker, W_Casual). They are Draco-compressed and the colours are recoloured in code per character.

Credit is not required by CC0. It is given here as thanks.

## Map data

Street layout comes from OpenStreetMap. (c) OpenStreetMap contributors, ODbL: https://www.openstreetmap.org/copyright

## Code libraries (bundled in `lib/`)

- three.js r128 and its example addons (GLTFLoader, SkeletonUtils, DRACOLoader, EffectComposer, RenderPass, ShaderPass, MaskPass, UnrealBloomPass, CopyShader, LuminosityHighPassShader), in `lib/vendor.js`. MIT license, Copyright 2010-2021 three.js Authors: https://github.com/mrdoob/three.js/blob/r128/LICENSE
- Draco decoder (JavaScript build from the three.js r128 examples), in `lib/draco_decoder.js`. Apache License 2.0, Google: https://github.com/google/draco/blob/master/LICENSE
