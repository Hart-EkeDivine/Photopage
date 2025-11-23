// PRELOADER
window.onload = () => {
  document.getElementById("preloader").style.display = "none";
};

const slides = document.querySelectorAll(".slideshow img");
let index = 0;

setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 4000);


const images = [
  "img1.jpg",
  "img2.jpg",
  "img3.jpg",
  "img4.jpg",
  "img5.jpg",
  "img6.jpg"
];

const gallery = document.getElementById("gallery");


images.forEach(img => {
  const image = document.createElement("img");
  image.src = img;
  image.onclick = () => openModal(img);
  gallery.appendChild(image);
});

document.getElementById("searchInput").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  document.querySelectorAll(".gallery img").forEach(img => {
    img.style.display = img.src.toLowerCase().includes(value)
      ? "block"
      : "none";
  });
});


const modal = document.getElementById("modal");
const modalImage = document.getElementById("modalImage");
const downloadBtn = document.getElementById("downloadBtn");

function openModal(src) {
  modal.style.display = "flex";
  modalImage.src = src;
  downloadBtn.href = src;
}

modal.onclick = () => modal.style.display = "none";


document.getElementById("darkToggle").onclick = () => {
  document.body.classList.toggle("dark");
};
