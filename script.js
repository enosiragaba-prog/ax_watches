
// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("open");
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
    });
  });
}


// WATCH SEARCH AND CATEGORY FILTERING

const watchSearch = document.getElementById("watchSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const watchCards = document.querySelectorAll("#watchGrid .product-card");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterWatches() {
  if (!watchCards.length) return;

  const searchTerm = watchSearch
    ? watchSearch.value.toLowerCase().trim()
    : "";

  let visibleCount = 0;

  watchCards.forEach(card => {
    const category = card.dataset.category;
    const name = card.dataset.name.toLowerCase();

    const matchesCategory =
      selectedCategory === "all" || category === selectedCategory;

    const matchesSearch = name.includes(searchTerm);

    if (matchesCategory && matchesSearch) {
      card.style.display = "";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  if (noResults) {
    noResults.hidden = visibleCount !== 0;
  }
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));

    button.classList.add("active");
    selectedCategory = button.dataset.filter;

    filterWatches();
  });
});

if (watchSearch) {
  watchSearch.addEventListener("input", filterWatches);
}


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (!name || !email || !subject || !message) {
      formMessage.textContent = "Please complete all required fields.";
      return;
    }

    // Replace with your real business email address.
    const businessEmail = "hello@axwatches.example";

    const emailSubject = encodeURIComponent(
      "AX Watches - " + subject
    );

    const emailBody = encodeURIComponent(
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Enquiry: ${subject}\n\n` +
      `Message:\n${message}`
    );

    formMessage.textContent =
      "Opening your email application. Send the prepared message to complete your enquiry.";

    window.location.href =
      `mailto:${businessEmail}?subject=${emailSubject}&body=${emailBody}`;
  });
}
