(() => {
  document.querySelectorAll(".trivia-card").forEach((card) => {
    const front = card.querySelector(".trivia-front");
    const back = card.querySelector(".trivia-back");
    const button = card.querySelector(".flashcard-toggle");
    if (!front || !back || !button) return;

    button.addEventListener("click", () => {
      const showingAnswer = button.getAttribute("aria-pressed") !== "true";
      front.hidden = showingAnswer;
      back.hidden = !showingAnswer;
      button.setAttribute("aria-pressed", String(showingAnswer));
      button.textContent = showingAnswer ? "Show question" : "Reveal answer";
    });
  });
})();
