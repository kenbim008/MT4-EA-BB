const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

const setActivePage = (targetId) => {
  pages.forEach((page) => {
    page.classList.toggle("active", page.id === targetId);
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.target === targetId);
  });
};

const safeTarget = (targetId) => {
  if (!targetId) {
    return "landing";
  }
  const exists = Array.from(pages).some((page) => page.id === targetId);
  return exists ? targetId : "landing";
};

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const target = link.dataset.target;
    setActivePage(target);
    history.replaceState({}, "", `#${target}`);
  });
});

const initialTarget = safeTarget(window.location.hash.replace("#", ""));
setActivePage(initialTarget);
