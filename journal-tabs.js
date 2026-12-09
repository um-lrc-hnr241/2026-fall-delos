(() => {
  const section = document.querySelector('section[aria-labelledby="journals-title"]');
  if (!section) return;

  section.querySelectorAll(":scope > article").forEach((article) => {
    const heading = article.querySelector("h3");
    if (!heading) return;

    const details = document.createElement("details");
    details.className = "member-card journal-card";
    const summary = document.createElement("summary");
    summary.textContent = heading.textContent;
    article.insertBefore(details, heading);
    details.appendChild(summary);
    while (summary.nextSibling) details.appendChild(summary.nextSibling);
    article.remove();
    section.appendChild(details);
  });
})();
