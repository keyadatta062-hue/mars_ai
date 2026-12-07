
function makeVideo() {
  const prompt = document.getElementById("videoPrompt").value;
  const style = document.getElementById("style").value;

  if (!prompt.trim()) {
    alert("Please enter a video prompt");
    return;
  }

  document.getElementById("status").innerText =
    "Video style: " + style +
    ". Connect an AI video API to generate your video.";
}

function makeVoice() {
  const text = document.getElementById("voiceText").value;

  if (!text.trim()) {
    alert("Please enter text");
    return;
  }

  if (!("speechSynthesis" in window)) {
    alert("Voice preview is not supported");
    return;
  }

  speechSynthesis.cancel();

  const voice = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(voice);
}

function makeImageVideo() {
  const image = document.getElementById("image").files[0];
  const prompt = document.getElementById("imagePrompt").value;

  if (!image || !prompt.trim()) {
    alert("Upload an image and enter a prompt");
    return;
  }

  document.getElementById("status").innerText =
    "Image uploaded. Connect an image-to-video AI API to animate it.";
}
