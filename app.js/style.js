// navbar 
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("navLinks");

toggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});



// FAq section 

const items = document.querySelectorAll(".faq-item");

items.forEach(item => {
  const btn = item.querySelector(".faq-question");

  btn.addEventListener("click", () => {
    const openItem = document.querySelector(".faq-item.active");

    if (openItem && openItem !== item) {
      openItem.classList.remove("active");
      openItem.querySelector(".faq-answer").style.maxHeight = null;
    }

    item.classList.toggle("active");
    const answer = item.querySelector(".faq-answer");

    if (item.classList.contains("active")) {
      answer.style.maxHeight = answer.scrollHeight + "px";
    } else {
      answer.style.maxHeight = null;
    }
  });
});