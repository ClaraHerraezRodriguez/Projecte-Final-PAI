
let botoMostrar = document.getElementById("botoMostrar");
let campContrasenya = document.getElementById("contrasenya");


botoMostrar.addEventListener("click", function () {
  if (campContrasenya.type === "password") {
    campContrasenya.type = "text";
    botoMostrar.textContent = "Ocultar";
  } else {
    campContrasenya.type = "password";
    botoMostrar.textContent = "Mostrar";
  }
});