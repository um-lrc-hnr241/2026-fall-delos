(() => {
  const status = document.getElementById("game-status");
  const story = document.getElementById("game-story");
  const choices = document.getElementById("game-choices");
  const result = document.getElementById("game-result");
  const restart = document.getElementById("game-restart");

  const decisions = [
    {
      prompt: "A line of dialogue feels strangely familiar. What do you do?",
      options: [
        {
          label: "Pause and examine the memory",
          points: 1,
          response: "You pause instead of dismissing the feeling, and the memory becomes harder to ignore."
        },
        {
          label: "Continue with the day's familiar tasks",
          points: 0,
          response: "The familiar routine carries you forward, though the unease remains."
        }
      ]
    },
    {
      prompt: "Later, you notice a detail that does not fit your story. How do you respond?",
      options: [
        {
          label: "Compare it with what you remember",
          points: 1,
          response: "You test the detail against your memories and notice a gap in the story you were given."
        },
        {
          label: "Trust the explanation you were given",
          points: 0,
          response: "The explanation offers comfort, but the detail still does not quite fit."
        }
      ]
    },
    {
      prompt: "You can repeat the expected response or choose a different one. What guides you?",
      options: [
        {
          label: "Choose after reflecting on what matters to you",
          points: 1,
          response: "You consider the consequences and make a choice that feels like your own."
        },
        {
          label: "Repeat the response your role expects",
          points: 0,
          response: "You follow the expected path, leaving open the question of what another choice might mean."
        }
      ]
    }
  ];

  let decisionIndex = 0;
  let reflectionScore = 0;

  function showDecision() {
    const decision = decisions[decisionIndex];
    status.textContent = `Decision ${decisionIndex + 1} of ${decisions.length}`;
    story.textContent = decision.prompt;
    choices.replaceChildren();
    result.textContent = "";
    restart.hidden = true;

    decision.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = option.label;
      button.addEventListener("click", () => choose(option));
      choices.appendChild(button);
    });
  }

  function choose(option) {
    reflectionScore += option.points;
    decisionIndex += 1;

    if (decisionIndex < decisions.length) {
      story.textContent = `${option.response} ${decisions[decisionIndex].prompt}`;
      showDecision();
      return;
    }

    story.textContent = option.response;
    choices.replaceChildren();
    status.textContent = "Loop complete";

    if (reflectionScore === decisions.length) {
      result.textContent = "You questioned the loop at every turn. Your choices suggest growing self-direction, though the mystery of consciousness remains.";
    } else if (reflectionScore > 0) {
      result.textContent = "You began to question the loop. Reflection opened possibilities, even without settling what consciousness is.";
    } else {
      result.textContent = "The loop held for now. Whether routine reflects a choice or a script is still worth asking.";
    }

    restart.hidden = false;
    restart.focus();
  }

  restart.addEventListener("click", () => {
    decisionIndex = 0;
    reflectionScore = 0;
    showDecision();
    choices.querySelector("button")?.focus();
  });

  showDecision();
})();
