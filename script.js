const modalBackdrop = document.querySelector("#modalBackdrop");

const selectButtons = document.querySelectorAll(".select-plan-btn");

const modalMessage = document.querySelector("#modalMessage");

const closeButton = document.querySelector("#closeModalBtn");

let lastClickedButton = null;
function openModal(button) {
  lastClickedButton = button;

  const card = button.closest(".pricing-card");
  const planName = card.querySelector("h3").textContent;
  modalMessage.textContent = `You selected the ${planName} plan.`;
  modalBackdrop.classList.add("open");
  closeButton.focus();
}

function closeModal() {
  modalBackdrop.classList.remove("open");
  if (lastClickedButton) lastClickedButton.focus();
}

selectButtons.forEach((button) => {
  button.addEventListener("click", () => openModal(button));
});
closeButton.addEventListener("click", closeModal);

modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});
