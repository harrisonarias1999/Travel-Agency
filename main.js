gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".cifra-numero").forEach((el) => {
  const finalValue = parseInt(el.dataset.numero, 10);
  const obj = { val: 0 };

  gsap.to(obj, {
    val: finalValue,
    duration: 2,
    ease: "power1.out",
    scrollTrigger: {
      trigger: el,
      start: "top 80%",
      toggleActions: "play none none none",
    },
    onUpdate: () => {
      el.textContent = `+${Math.floor(obj.val)}`;
    }
  });
});

const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("show");
  });
}