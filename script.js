// Círculo (perfil)
const togglePerfil = document.getElementById("toggleperfil");
const imageModal = document.getElementById("imageModal");

togglePerfil.addEventListener("click", () => {
  imageModal.style.display = "flex"; // muestra la imagen en el centro
});

// Cerrar modal al hacer click fuera
imageModal.addEventListener("click", () => {
  imageModal.style.display = "none";
});
document.addEventListener("DOMContentLoaded", function() {
  const trigger = document.getElementById('trigger');

  if (trigger) {
    trigger.addEventListener('click', function() {
      this.classList.add('fade-out');   // Oculta el overlay
      setTimeout(() => this.style.display = "none", 1000); // lo quita del DOM
    }, { once: true }); // solo una vez
  }
});