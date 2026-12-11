
const sobre = document.getElementById("sobre");
const botonAbrir = document.getElementById("botonAbrir");

botonAbrir.addEventListener("click", () => {

    sobre.classList.toggle("abierto");

    if (sobre.classList.contains("abierto")) {
        botonAbrir.textContent = "Cerrar mi carta";
    } else {
        botonAbrir.textContent = "Abrir mi carta";
    }

});
