const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const id = tab.dataset.panel;

    panels.forEach(p => {
      p.classList.toggle("oculto", p.id !== id);
    });
  });
});
