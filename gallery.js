const viewer = document.querySelector("#viewer");
let photos = [];
let current = 0;
function displayPhoto(index) {
  current = (index + photos.length) % photos.length;
  const photo = photos[current];
  const image = viewer.querySelector("img");
  image.alt = photo.querySelector("img").alt;
  image.src = photo.href;
  viewer.querySelector("p").textContent = image.alt;
  viewer.querySelector("#position").textContent = current + 1 + " / " + photos.length;
}
for (const link of document.querySelectorAll(".gallery a")) {
  link.addEventListener("click", (event) => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    photos = Array.from(link.parentElement.querySelectorAll("a"));
    displayPhoto(photos.indexOf(link));
    viewer.showModal();
  });
}
viewer.querySelector("#close").onclick = () => viewer.close();
viewer.querySelector("#previous").onclick = () => displayPhoto(current - 1);
viewer.querySelector("#next").onclick = () => displayPhoto(current + 1);
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") displayPhoto(current - 1);
  if (event.key === "ArrowRight") displayPhoto(current + 1);
});
