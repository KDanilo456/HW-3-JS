const imagesObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.src = entry.target.dataset.src;

        imagesObserver.unobserve(entry.target);
      }
    });
  },

  { threshold: 0.5 },
);

const images = document
  .querySelectorAll(".image")
  .forEach((image) => imagesObserver.observe(image));

const sections = document.querySelectorAll(".js-section");
const links = document.querySelectorAll("a");

const btnObserver = document.querySelector(".js-observer");
const btnUnobserver = document.querySelector(".js-unobserver");
const btnDisconnect = document.querySelector(".js-disconnect");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
        const images = entry.target.querySelectorAll(`.image-js`);

        images.forEach((image) => {
          image.src = image.dataset.src;
        });
        links.forEach((link) => link.classList.remove("active"));

        const sectionId = entry.target.id;

        const activeLink = document.querySelector(`a[href="#${sectionId}"]`);

        if (activeLink) {
          activeLink.classList.add("active");
        }
      }
    });
  },
  {
    rootMargin: "15px",
    threshold: 0.5,
  },
);

btnObserver.addEventListener("click", () => {
  sections.forEach((section) => {
    observer.observe(section);
  });
});

btnUnobserver.addEventListener("click", () => {
  sections.forEach((section) => observer.unobserve(section));
});

btnDisconnect.addEventListener("click", () => {
  observer.disconnect();
});
