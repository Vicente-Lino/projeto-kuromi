const MAX_TRAIL = 3;
const INTERVAL = 55;

let lastTime = 0;
let trails = [];

function createCursorImg(zIndex, opacity = 1) {
  const img = document.createElement("img");
  img.src = "kuromi-cursor.png"; 
  img.alt = "";
  img.style.position = "fixed";
  img.style.width = "40px";
  img.style.height = "40px";
  img.style.pointerEvents = "none";
  img.style.zIndex = String(zIndex);
  img.style.opacity = String(opacity);
  img.style.transform = "translate(-50%, -50%) scale(1)";
  img.style.willChange = "transform, opacity, left, top";
  document.body.appendChild(img);
  return img;
}

const cursor = createCursorImg(10000, 1); 



document.addEventListener("mousemove", (e) => {
  const now = Date.now();

  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

  if (now - lastTime < INTERVAL) return;
  lastTime = now;

  const trail = createCursorImg(9998, 0.65);
  trail.style.left = e.clientX + "px";
  trail.style.top = e.clientY + "px";
  trail.style.transition = "opacity 0.5s ease, transform 0.5s ease";

  trails.push(trail);

  setTimeout(() => {
    trail.style.opacity = "0";
    trail.style.transform = "translate(-50%, -50%) scale(0.82)";
  }, 10);

  setTimeout(() => {
    trail.remove();
    trails = trails.filter(t => t !== trail);
  }, 600);

  if (trails.length > MAX_TRAIL) {
    trails[0].remove();
    trails.shift();
  }
});


function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  modalBody.innerHTML = "";
  cursor.style.opacity = 1;
  document.body.style.overflow = "auto";  
}

document.addEventListener("click", (e) => {
  const moodBtn = e.target.closest("[data-view]");
  if (moodBtn) {
    setPanel(moodBtn.getAttribute("data-view"));
    return;
  }

  const modalBtn = e.target.closest("[data-modal]");
  if (modalBtn) {
    openModal(modalBtn.getAttribute("data-modal"));
    return;
  }

  if (e.target.matches("[data-close='1']")) closeModal();
});

closeModalBtn.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("show")) closeModal();
});
