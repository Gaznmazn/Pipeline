const overlay = document.getElementById("overlay");
const aside = document.getElementById("aside");
const openButton = document.getElementById("button-aside");
const closeBtn = document.getElementById("closeAside");

function AsideOpen(isOpen: boolean) {
  aside?.classList.toggle("translate-x-full", !isOpen);
  aside?.classList.toggle("translate-x-0", isOpen);

  overlay?.classList.toggle("opacity-0", !isOpen);
  overlay?.classList.toggle("invisible", !isOpen);
  overlay?.classList.toggle("opacity-100", isOpen);
  overlay?.classList.toggle("visible", isOpen);
}

openButton?.addEventListener("click", () => AsideOpen(true));
closeBtn?.addEventListener("click", () => AsideOpen(false));
overlay?.addEventListener("click", () => AsideOpen(false));
