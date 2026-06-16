let boton = document.getElementById("enviar")
let error = document.getElementById("error")

boton.onclick = function () {
  let nombre = document.getElementById("nombre").value

  if (nombre.length < 5) {
    error.textContent = "El nombre debe tener al menos 5 caracteres"
    return
  }

  let email = document.getElementById("email").value
  let formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!formatoEmail.test(email)) {
    error.textContent = "El email no tiene un formato válido"
    return
  }

  let edad = Number(document.getElementById("edad").value)

  if (edad < 18 || edad > 60) {
    error.textContent = "La edad debe ser entre 18 y 60 años"
    return
  }

  let pais = document.getElementById("pais").value

  if (pais === "") {
    error.textContent = "Seleccioná un país"
    return
  }

  let terminos = document.getElementById("terminos").checked

  if (!terminos) {
    error.textContent = "Debés aceptar los términos"
    return
  }

  let url = "receptor.html"
    + "?nombre=" + encodeURIComponent(nombre)
    + "&email=" + encodeURIComponent(email)
    + "&edad=" + edad
    + "&pais=" + encodeURIComponent(pais)

  window.location.href = url
}