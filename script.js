// script.js

// HERO BUTTONS

const projectsBtn = document.getElementById("projectsBtn");
const contactBtn = document.getElementById("contactBtn");

projectsBtn.addEventListener("click", () => {

  document
    .getElementById("projects")
    .scrollIntoView({
      behavior: "smooth"
    });

});

contactBtn.addEventListener("click", () => {

  document
    .getElementById("contact")
    .scrollIntoView({
      behavior: "smooth"
    });

});

// SCROLL REVEAL ANIMATION

const cards = document.querySelectorAll(
  ".skill-card, .project-card, .timeline-content, .info-card, .floating-card"
);

const observer = new IntersectionObserver((entries)=>{

  entries.forEach((entry)=>{

    if(entry.isIntersecting){

      entry.target.style.opacity = "1";

      entry.target.style.transform = "translateY(0px)";
    }

  });

},{
  threshold:0.15
});

cards.forEach((card)=>{

  card.style.opacity = "0";

  card.style.transform = "translateY(40px)";

  card.style.transition = "all 0.8s ease";

  observer.observe(card);

});