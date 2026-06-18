let frenchVoices = [];

const voiceSelect = document.getElementById("voiceSelect");

function prepareTextForSpeech(text) {
  return text
    .replace(/-/g, " ")
    .replace(/[’']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  if (!voiceSelect) return;

  const allVoices = speechSynthesis.getVoices();

  frenchVoices = allVoices.filter(
    (voice) =>
      voice.name.includes("Google français") ||
      voice.name.includes("Thomas")
  );

  voiceSelect.innerHTML = "";

  frenchVoices.forEach((voice, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = voice.name;
    voiceSelect.appendChild(option);
  });

  const savedVoiceIndex = localStorage.getItem("selectedFrenchVoice");

  if (savedVoiceIndex !== null && frenchVoices[savedVoiceIndex]) {
    voiceSelect.value = savedVoiceIndex;
    return;
  }

  const googleIndex = frenchVoices.findIndex((voice) =>
    voice.name.includes("Google français")
  );

  if (googleIndex >= 0) {
    voiceSelect.value = googleIndex;
    localStorage.setItem("selectedFrenchVoice", googleIndex);
  }
}

function playQuestion() {
  if (!currentQuestion) {
    statusEl.textContent = "Please get a random question first.";
    return;
  }

  if (!("speechSynthesis" in window)) {
    statusEl.textContent = "Text-to-speech is not supported on this device.";
    return;
  }

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(
    prepareTextForSpeech(currentQuestion.question)
  );

  const selectedVoice = frenchVoices[voiceSelect.value];

  if (selectedVoice) {
    utterance.voice = selectedVoice;
    utterance.lang = selectedVoice.lang;
  } else {
    utterance.lang = "fr-FR";
  }

  utterance.rate = 0.8;
  utterance.pitch = 1.05;
  utterance.volume = 1;

  speechSynthesis.speak(utterance);
}

if (voiceSelect) {
  voiceSelect.addEventListener("change", () => {
    localStorage.setItem("selectedFrenchVoice", voiceSelect.value);
  });
}

window.addEventListener("DOMContentLoaded", loadVoices);

if ("speechSynthesis" in window) {
  speechSynthesis.onvoiceschanged = loadVoices;
}