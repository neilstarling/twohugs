const envelope = document.querySelector("#envelope");
const card = document.querySelector("#birthday-card");
const openButton = document.querySelector("#open-card");
const replayButton = document.querySelector("#replay-card");

function openCard() {
  envelope.hidden = true;
  card.hidden = false;
  card.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

openButton.addEventListener("click", openCard);
replayButton.addEventListener("click", () => {
  card.hidden = true;
  envelope.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
  openButton.focus({ preventScroll: true });
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("The offline version could not be set up.", error);
    });
  });
}
