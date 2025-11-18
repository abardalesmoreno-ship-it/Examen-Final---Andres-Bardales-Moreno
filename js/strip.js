// Capturamos el formulario y los campos
const formulario = document.getElementById('form-contacto');
const nombreInput = formulario.querySelector('input[type="text"]');
const telefonoInput = formulario.querySelector('input[type="tel"]');
const correoInput = formulario.querySelector('input[type="email"]');
const mensajeInput = formulario.querySelector('textarea');
const promoCheckbox = formulario.querySelector('#promo');

// Función para crear o actualizar mensaje de error
function mostrarError(input, mensaje) {
    let error = input.parentElement.querySelector('.error');
    if (!error) {
        error = document.createElement('div');
        error.classList.add('error', 'text-danger', 'small', 'mt-1');
        input.parentElement.appendChild(error);
    }
    error.textContent = mensaje;
}

// Función para limpiar mensaje de error
function limpiarError(input) {
    const error = input.parentElement.querySelector('.error');
    if(error) error.remove();
}

// Función de validación
function validarFormulario() {
    let valido = true;

    [nombreInput, telefonoInput, correoInput, mensajeInput].forEach(limpiarError);

    if(nombreInput.value.trim() === "") {
        mostrarError(nombreInput, "El nombre es obligatorio.");
        valido = false;
    }

    const telefonoPattern = /^[0-9]{8,12}$/;
    if(telefonoInput.value.trim() === "") {
        mostrarError(telefonoInput, "El teléfono es obligatorio.");
        valido = false;
    } else if(!telefonoPattern.test(telefonoInput.value.trim())) {
        mostrarError(telefonoInput, "Número inválido (8 a 12 dígitos).");
        valido = false;
    }

    if(correoInput.value.trim() !== "") {
        const correoPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!correoPattern.test(correoInput.value.trim())) {
            mostrarError(correoInput, "Correo electrónico inválido.");
            valido = false;
        }
    }

    if(mensajeInput.value.trim() === "") {
        mostrarError(mensajeInput, "El mensaje es obligatorio.");
        valido = false;
    }

    return valido;
}

// Evento submit
formulario.addEventListener('submit', function(e) {
    e.preventDefault();

    if(validarFormulario()) {
        let mensajeExito = "¡Formulario enviado correctamente!";
        if(promoCheckbox.checked) {
            mensajeExito += " Gracias por suscribirte a nuestras promociones.";
        }

        const successDiv = document.createElement('div');
        successDiv.classList.add('alert', 'alert-success', 'mt-3');
        successDiv.textContent = mensajeExito;
        formulario.prepend(successDiv);

        setTimeout(() => {
            successDiv.remove();
            formulario.reset();
        }, 3000);
    }
});