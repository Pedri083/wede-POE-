// script.js

// ===== Back to Top Button =====
let backToTop = document.createElement("button");
backToTop.id = "backToTop";
backToTop.textContent = "↑ Top";
document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Dynamic Search Filter =====
const searchContainer = document.createElement("div");
searchContainer.style.textAlign = "center";
searchContainer.style.margin = "20px";
searchContainer.innerHTML = `
  <input type="text" id="searchBox" placeholder="Search for a boot..." style="padding:10px; width:80%; max-width:400px; border-radius:5px; border:1px solid #ccc;">
`;
document.querySelector("#products").prepend(searchContainer);

const searchBox = document.getElementById("searchBox");
searchBox.addEventListener("keyup", () => {
  const query = searchBox.value.toLowerCase();
  document.querySelectorAll(".product-card").forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = name.includes(query) ? "block" : "none";
  });
});

// ===== Lightbox for Product Images =====
const productImages = document.querySelectorAll(".product-card img");
const lightbox = document.createElement("div");
lightbox.id = "lightbox";
document.body.appendChild(lightbox);

productImages.forEach(image => {
  image.addEventListener("click", () => {
    lightbox.classList.add("active");
    const img = document.createElement("img");
    img.src = image.src;
    while (lightbox.firstChild) lightbox.removeChild(lightbox.firstChild);
    lightbox.appendChild(img);
  });
});

lightbox.addEventListener("click", () => {
  lightbox.classList.remove("active");
});
