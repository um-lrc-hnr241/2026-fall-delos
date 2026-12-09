(() => {
  document.body.classList.add("page-enter");

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href="headquarters.html"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || new URL(link.href).pathname === window.location.pathname) return;

    event.preventDefault();
    document.body.classList.add("page-exit");
    window.setTimeout(() => {
      window.location.href = link.href;
    }, 450);
  });
})();