console.log("JS cargado correctamente");

const slider = document.getElementById("miSlider");
const valorBox = document.getElementById("valorSeleccionado");

if (!slider || !valorBox) {
    console.error("No se encontró slider o recuadro.");
} else {
    // Mostrar valor inicial
    valorBox.textContent = slider.value;

    // Actualizar valor en tiempo real
    slider.addEventListener("input", function () {
        valorBox.textContent = this.value;
        console.log("Valor actualizado:", this.value);
    });
}



