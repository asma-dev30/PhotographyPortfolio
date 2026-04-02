// NAV MENU TOGGLE
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menubtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menubtnIcon.setAttribute("class", navLinks.classList.contains("open") ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menubtnIcon.setAttribute("class","ri-menu-line");
});

// SCROLL REVEAL
const scrollOption = { distance: "50px", origin: "bottom", duration: 1000 };

ScrollReveal().reveal(".about_container .section_header", scrollOption);
ScrollReveal().reveal(".about_container .section_description", { ...scrollOption, delay:500, interval:500 });
ScrollReveal().reveal(".service_container .section_header", scrollOption);
ScrollReveal().reveal(".service_container .section_description", { ...scrollOption, delay:500 });
ScrollReveal().reveal(".service_card", { delay:1000, duration:1000, interval:500 });

// HERO SEARCH FUNCTIONALITY ONLY

const heroInput = document.querySelector(".hero_search input");
const heroButton = document.querySelector(".hero_search button");
const heroSelect = document.querySelector(".hero_search select");

// Button click
heroButton.addEventListener("click", runHeroSearch);

// Enter key support
heroInput.addEventListener("keyup", function (e) {
  if (e.key === "Enter") {
    runHeroSearch();
  }
});

function runHeroSearch() {
  const query = heroInput.value.trim();
  const category = heroSelect.value;

  if (query === "") {
    alert("Please enter a keyword to search");
    return;
  }

  // For now just demo output (later API / gallery connect)
  alert(
    "Search Query: " + query + "\nCategory: " + category
  );

  // Clear input (optional)
  heroInput.value = "";
}


// SWIPER
const swiper = new Swiper(".swiper", {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: { delay: 2000 },
    pagination: { el: ".swiper-pagination", clickable: true }
});


//gallery
function showCategory(category) {
  // Show alert
  alert(category.toUpperCase() + " category selected");

  // Hide all categories
  const allImages = document.querySelectorAll('.category-images .images');
  allImages.forEach(div => div.classList.remove('show'));

  // Show selected category
  const selected = document.querySelector(`.category-images .${category}`);
  if (selected) {
    selected.classList.add('show'); // display:flex via CSS
  }
}

//EDIT PIC

const upload = document.getElementById('upload');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let img = null;  // store uploaded image

upload.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    img = new Image();
    img.src = event.target.result;

    img.onload = function() {
      // Set canvas size proportional to image
      const maxWidth = 600; // max canvas width
      if(img.width > maxWidth){
        canvas.width = maxWidth;
        canvas.height = img.height * (maxWidth / img.width);
      } else {
        canvas.width = img.width;
        canvas.height = img.height;
      }
      // Draw image on canvas
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.filter = 'none'; // reset filters
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
  }
  reader.readAsDataURL(file);
});

// Rotate button
document.getElementById('rotate').addEventListener('click', () => {
  if(!img) return;
  const tempCanvas = document.createElement('canvas');
  const tempCtx = tempCanvas.getContext('2d');
  tempCanvas.width = canvas.height;
  tempCanvas.height = canvas.width;
  tempCtx.translate(tempCanvas.width/2, tempCanvas.height/2);
  tempCtx.rotate(90 * Math.PI / 180);
  tempCtx.drawImage(canvas, -canvas.width/2, -canvas.height/2);
  canvas.width = tempCanvas.width;
  canvas.height = tempCanvas.height;
  ctx.drawImage(tempCanvas, 0, 0);
});

// Filters
function applyFilters() {
  if(!img) return;
  const brightness = document.getElementById('brightness').value;
  const contrast = document.getElementById('contrast').value;
  ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
}

document.getElementById('brightness').addEventListener('input', applyFilters);
document.getElementById('contrast').addEventListener('input', applyFilters);

// Save
document.getElementById('save').addEventListener('click', () => {
  if(!img) return;
  const link = document.createElement('a');
  link.download = 'edited-photo.png';
  link.href = canvas.toDataURL();
  link.click();
});

// Back button clears canvas
document.getElementById('back').addEventListener('click', () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  img = null;
  upload.value = "";
  document.getElementById('brightness').value = 100;
  document.getElementById('contrast').value = 100;
});

