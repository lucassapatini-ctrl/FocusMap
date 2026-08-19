document.addEventListener("DOMContentLoaded", () => {
  let currentFontSize = 16;

  const btnIncrease = document.getElementById("btn-font-increase");
  const btnDecrease = document.getElementById("btn-font-decrease");
  const btnReset = document.getElementById("btn-font-reset");
  const btnContrast = document.getElementById("btn-contrast");
  const btnDyslexic = document.getElementById("btn-dyslexic");
  const btnSpeak = document.getElementById("btn-speak");
  const btnStopSpeak = document.getElementById("btn-stop-speak");

  btnIncrease.addEventListener("click", () => {
    if (currentFontSize < 26) {
      currentFontSize += 2;
      document.body.style.fontSize = currentFontSize + "px";
    }
  });

  btnDecrease.addEventListener("click", () => {
    if (currentFontSize > 12) {
      currentFontSize -= 2;
      document.body.style.fontSize = currentFontSize + "px";
    }
  });

  btnReset.addEventListener("click", () => {
    currentFontSize = 16;
    document.body.style.fontSize = "16px";
  });

  btnContrast.addEventListener("click", () => {
    document.body.classList.toggle("high-contrast");
  });

  btnDyslexic.addEventListener("click", () => {
    document.body.classList.toggle("dyslexic-font");
  });

  btnSpeak.addEventListener("click", () => {
    const selectedText = window.getSelection().toString().trim();
    
    if (selectedText) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(selectedText);
      utterance.lang = "pt-BR";
      window.speechSynthesis.speak(utterance);
    } else {
      alert("FocusMap: Por favor, selecione algum texto na página com o mouse para ouvir a leitura!");
    }
  });

  btnStopSpeak.addEventListener("click", () => {
    window.speechSynthesis.cancel();
  });
});