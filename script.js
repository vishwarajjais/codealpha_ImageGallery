// Image data is kept in one array so filtering and lightbox navigation stay simple.
const galleryImages = [
  {
    title: "Misty Forest",
    category: "nature",
    src: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Alpine Lake",
    category: "nature",
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Golden Desert",
    category: "nature",
    src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Curious Fox",
    category: "animals",
    src: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Wild Elephant",
    category: "animals",
    src: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Calm Horse",
    category: "animals",
    src: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Neon Workstation",
    category: "technology",
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Circuit Detail",
    category: "technology",
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Robotics Lab",
    category: "technology",
    src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Venice Canal",
    category: "travel",
    src: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Mountain Road",
    category: "travel",
    src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "City Journey",
    category: "travel",
    src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?auto=format&fit=crop&w=1200&q=80"
  }
];

const gallery = document.querySelector("#gallery");
const filterButtons = document.querySelectorAll(".filter-btn");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxCaption = document.querySelector("#lightboxCaption");
const closeLightboxButton = document.querySelector("#closeLightbox");
const previousButton = document.querySelector("#prevImage");
const nextButton = document.querySelector("#nextImage");
const themeToggle = document.querySelector("#themeToggle");
const themeIcon = document.querySelector(".theme-icon");

let activeImages = [...galleryImages];
let currentIndex = 0;

function createGalleryItem(image, index) {
  const item = document.createElement("article");
  item.className = "gallery-item loading";
  item.dataset.category = image.category;
  item.dataset.index = index;
  item.tabIndex = 0;
  item.style.animationDelay = `${index * 55}ms`;

  item.innerHTML = `
    <img src="${image.src}" alt="${image.title}" loading="lazy" />
    <div class="overlay">
      <h2>${image.title}</h2>
      <p>${image.category}</p>
    </div>
  `;

  // Remove the loading shimmer once the image has finished loading.
  const img = item.querySelector("img");
  img.addEventListener("load", () => item.classList.remove("loading"));
  item.addEventListener("click", () => openLightbox(index));
  item.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      openLightbox(index);
    }
  });

  return item;
}

function renderGallery(images) {
  gallery.innerHTML = "";
  activeImages = images;
  images.forEach((image, index) => {
    gallery.appendChild(createGalleryItem(image, index));
  });
}

function filterGallery(category) {
  // The All filter uses the full array; other filters match the category field.
  const filteredImages = category === "all"
    ? galleryImages
    : galleryImages.filter((image) => image.category === category);

  renderGallery(filteredImages);
}

function openLightbox(index) {
  // Store the selected index so next/previous buttons know where to move.
  currentIndex = index;
  updateLightboxImage();
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

function updateLightboxImage() {
  const image = activeImages[currentIndex];
  lightboxImage.src = image.src;
  lightboxImage.alt = image.title;
  lightboxCaption.textContent = `${image.title} - ${image.category}`;
}

function showPreviousImage() {
  currentIndex = (currentIndex - 1 + activeImages.length) % activeImages.length;
  updateLightboxImage();
}

function showNextImage() {
  currentIndex = (currentIndex + 1) % activeImages.length;
  updateLightboxImage();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    button.classList.add("active");
    filterGallery(button.dataset.filter);
  });
});

closeLightboxButton.addEventListener("click", closeLightbox);
previousButton.addEventListener("click", showPreviousImage);
nextButton.addEventListener("click", showNextImage);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  // Keyboard navigation works only while the modal is open.
  if (!lightbox.classList.contains("open")) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  } else if (event.key === "ArrowLeft") {
    showPreviousImage();
  } else if (event.key === "ArrowRight") {
    showNextImage();
  }
});

themeToggle.addEventListener("click", () => {
  // Toggle dark mode by switching a single class on the body.
  document.body.classList.toggle("dark");
  themeIcon.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
});

renderGallery(galleryImages);
