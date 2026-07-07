// Nos enlazamos al formulario mediante su ID
document.getElementById('form-prioritario').addEventListener('submit', function(e) {
    e.preventDefault(); // Detiene el comportamiento por defecto (evita el '#' en la URL)
    
    // Nos enlazamos al botón y al input dentro de este formulario
    const boton = document.getElementById('btn-unirse');
    const inputCorreo = this.querySelector('input[type="email"]');
    const correo = inputCorreo.value;

    // Cambiamos el estado del botón (Feedback visual)
    boton.disabled = true;
    boton.innerText = "Enviando...";

    // --- Conexión con el Servidor / Backend ---
    // Este fetch es el que se "enlaza" con tu base de datos o servicio de correos
    fetch('https://api.smartbudget.com/v1/prioritario', { 
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: correo })
    })
    .then(response => {
        if (response.ok) {
            boton.innerText = "¡Listo! Acceso Prioritario";
            boton.style.backgroundColor = "#28a745"; // Verde éxito
            inputCorreo.value = ""; // Limpia el campo
        } else {
            throw new Error('Error en el servidor');
        }
    })
    .catch(error => {
        // Si algo falla, revierte el botón para que puedan intentarlo de nuevo
        boton.disabled = false;
        boton.innerText = "Error. Intentar de nuevo";
        boton.style.backgroundColor = "#dc3545"; // Rojo error
    });
});

// Nos enlazamos al formulario de Iniciar Sesión (puedes adaptarlo a su clase o ID real)
// Asumiendo que tu formulario del modal tiene una clase similar o puedes identificarlo así:
const formLogin = document.querySelector('.modal form') || document.querySelector('form:not(.contact-section__form)');

if (formLogin) {
    formLogin.addEventListener('submit', function(e) {
        e.preventDefault(); // Evita que la página se recargue
        
        const botonIngresar = this.querySelector('button[type="submit"]') || this.querySelector('.btn-primary');
        const emailInput = this.querySelector('input[type="email"]');
        
        // Feedback visual
        botonIngresar.disabled = true;
        botonIngresar.innerText = "Verificando...";
        
        // Simulación de autenticación (1 segundo)
        setTimeout(() => {
            botonIngresar.innerText = "¡Bienvenido!";
            botonIngresar.classList.remove('btn-primary');
            botonIngresar.classList.add('btn-success'); // Cambia a verde éxito
            
            // Aquí en un proyecto real usarías: window.location.href = "/dashboard.html";
            alert(`Sesión iniciada correctamente con: ${emailInput.value}`);
        }, 1000);
    });
}