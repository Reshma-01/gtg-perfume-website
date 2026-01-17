const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

/*********** IMAGE GALLERY ************/
const liquids = [
  "images/perfumeslide4.png",
  "images/perfumeslide2.png",
  "images/perfumeslide3.png"
];

let galleryIndex = 0;

const liquidImg = document.getElementById("galleryLiquid");
const dotsContainer = document.getElementById("galleryDots");

/* Create dots */
liquids.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.addEventListener("click", () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

function updateGallery() {
  liquidImg.src = liquids[galleryIndex];
  [...dotsContainer.children].forEach((dot, i) =>
    dot.classList.toggle("active", i === galleryIndex)
  );
}

function prevSlide() {
  galleryIndex = (galleryIndex - 1 + liquids.length) % liquids.length;
  updateGallery();
}

function nextSlide() {
  galleryIndex = (galleryIndex + 1) % liquids.length;
  updateGallery();
}

function goToSlide(i) {
  galleryIndex = i;
  updateGallery();
}

/*********** FRAGRANCE RADIO ***********/
document.querySelectorAll('input[name="fragrance"]').forEach(radio => {
  radio.addEventListener("change", e => {
    const map = {
      original: 0,
      lily: 1,
      rose: 2
    };
    galleryIndex = map[e.target.value];
    updateGallery();
  });
});

/*********** SUBSCRIPTION TOGGLE ***********/
/*********** SUBSCRIPTION TOGGLE ***********/
const plans = document.querySelectorAll(".plan");

plans.forEach((plan) => {
  const radio = plan.querySelector("input[type='radio']");
  const body = plan.querySelector(".plan-body");

  radio.addEventListener("change", () => {
    plans.forEach((p) => {
      p.classList.remove("active");
      p.querySelector(".plan-body").style.display = "none";
    });

    plan.classList.add("active");
    body.style.display = "block";
  });
});

/* Show correct plan on page load */
plans.forEach((plan) => {
  const radio = plan.querySelector("input[type='radio']");
  const body = plan.querySelector(".plan-body");
  body.style.display = radio.checked ? "block" : "none";
});

updateGallery();

const counters = document.querySelectorAll(".stat h2");
let hasAnimated = false;

const animateCounters = () => {
  counters.forEach(counter => {
    const target = +counter.dataset.target;
    let count = 0;

    const updateCount = () => {
      const increment = Math.ceil(target / 60); // speed control
      count += increment;

      if (count < target) {
        counter.innerText = count + "%";
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target + "%";
      }
    };

    updateCount();
  });
};

// Trigger when section enters viewport
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !hasAnimated) {
      animateCounters();
      hasAnimated = true;
      observer.disconnect(); // run once
    }
  });
}, { threshold: 0.4 });

observer.observe(document.getElementById("statsBar"));

