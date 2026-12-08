(() => {
  const video = document.getElementById("camera-video");
  const lens = document.getElementById("lens");
  const shutter = document.getElementById("shutter");
  const startButton = document.getElementById("start-camera");
  const switchButton = document.getElementById("switch-camera");
  const flashToggle = document.getElementById("flash-toggle");
  const flash = document.getElementById("flash");
  const canvas = document.getElementById("capture-canvas");
  const photo = document.getElementById("captured-photo");
  const placeholder = document.getElementById("photo-placeholder");
  const status = document.getElementById("status");
  const download = document.getElementById("download-photo");

  let stream = null;
  let facingMode = "user";

  async function startCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      status.textContent = "Camera access requires HTTPS or localhost in a supported browser.";
      return;
    }
    stopCamera();
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });
      video.srcObject = stream;
      await video.play();
      lens.classList.add("live");
      startButton.innerHTML = "<span>◉</span> CAMERA ON";
      switchButton.disabled = false;
      status.textContent = "Camera ready — press the shutter to capture a photo.";
    } catch (error) {
      const messages = {
        NotAllowedError: "Camera permission was denied. Allow camera access in your browser settings.",
        NotFoundError: "No camera was found on this device.",
        NotReadableError: "Your camera may be in use by another application."
      };
      status.textContent = messages[error.name] || "Unable to start camera. Check permissions and try again.";
    }
  }

  function stopCamera() {
    if (stream) stream.getTracks().forEach(track => track.stop());
    stream = null;
    video.srcObject = null;
    lens.classList.remove("live");
    startButton.innerHTML = "<span>◉</span> START CAMERA";
    switchButton.disabled = true;
  }

  function takePhoto() {
    if (!stream || !video.videoWidth) {
      status.textContent = "Start the camera first, then press the shutter.";
      return;
    }
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (facingMode === "user") {
      context.translate(canvas.width, 0);
      context.scale(-1, 1);
    }
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    if (flashToggle.checked) {
      flash.classList.remove("active");
      void flash.offsetWidth;
      flash.classList.add("active");
    }
    canvas.toBlob(blob => {
      if (!blob) {
        status.textContent = "Photo capture failed. Please try again.";
        return;
      }
      const url = URL.createObjectURL(blob);
      if (photo.src.startsWith("blob:")) URL.revokeObjectURL(photo.src);
      photo.src = url;
      photo.hidden = false;
      placeholder.hidden = true;
      download.href = url;
      download.hidden = false;
      status.textContent = "Photo captured! Use the download link to save it.";
    }, "image/png");
  }

  startButton.addEventListener("click", startCamera);
  shutter.addEventListener("click", takePhoto);
  switchButton.addEventListener("click", async () => {
    facingMode = facingMode === "user" ? "environment" : "user";
    await startCamera();
  });
  window.addEventListener("pagehide", stopCamera);
})();
