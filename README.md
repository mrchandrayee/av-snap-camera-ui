# AV SNAP — Camera UI

A responsive camera-themed interface recreated from the supplied 11.1-second video. It includes a working browser-camera flow, not just a static mockup.

## Features
- Purple 3D-inspired camera body with lens, grip, flash and shutter.
- **START CAMERA** requests browser camera permission using `getUserMedia`.
- Live camera preview appears inside the lens.
- Shutter button captures a real frame from the camera.
- Captured image appears in the instant-photo card.
- Download photo link saves the captured PNG.
- Flip button switches between front and rear cameras when the device supports both.
- Flash toggle triggers a visual flash effect when taking a picture.
- Responsive design and accessible control labels.

## Run locally
Camera access is generally restricted to secure contexts. Use localhost:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 and allow camera permission.

For deployment, serve the site over HTTPS.

## Project structure
```text
av-snap-camera-ui/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Important browser notes
- The browser will ask for camera permission. The camera is not accessed until the user clicks **START CAMERA**.
- Camera access requires HTTPS or localhost and a browser/device with a camera.
- The flash control is a UI flash animation; it does not activate a physical device flash/torch.
- The video demonstrates the camera design and photo-taking concept. The small code panels are not fully legible, so this project is a faithful, runnable reconstruction of the visible UI and behavior rather than a byte-for-byte extraction of the original source.
