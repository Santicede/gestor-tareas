document.addEventListener("DOMContentLoaded", function () {
    // VALIDACIÓN DEL FORMULARIO DE PRESUPUESTO
    const form = document.getElementById("presupuesto-form");

    if (form) {
        form.addEventListener("submit", function (event) {
            let nombre = document.getElementById("nombre").value.trim();
            let apellidos = document.getElementById("apellidos").value.trim();
            let telefono = document.getElementById("telefono").value.trim();
            let email = document.getElementById("email").value.trim();

            let nombreRegex = /^[A-Za-zÁáÉéÍíÓóÚúÑñ ]{1,15}$/;
            let apellidosRegex = /^[A-Za-zÁáÉéÍíÓóÚúÑñ ]{1,40}$/;
            let telefonoRegex = /^[0-9]{9}$/;
            let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

            if (!nombreRegex.test(nombre)) {
                alert("El nombre solo puede contener letras y un máximo de 15 caracteres.");
                event.preventDefault();
            }
            if (!apellidosRegex.test(apellidos)) {
                alert("Los apellidos solo pueden contener letras y un máximo de 40 caracteres.");
                event.preventDefault();
            }
            if (!telefonoRegex.test(telefono)) {
                alert("El teléfono debe contener exactamente 9 dígitos numéricos.");
                event.preventDefault();
            }
            if (!emailRegex.test(email)) {
                alert("El correo electrónico no tiene un formato válido.");
                event.preventDefault();
            }
        });
    }
         // CÁLCULO AUTOMÁTICO DEL PRESUPUESTO CON PLAZO
    const productoSelect = document.getElementById("producto");
    const plazoInput = document.getElementById("plazo");
    const extras = document.querySelectorAll("input[name='extras']");
    const presupuestoTotal = document.getElementById("presupuesto-total");

    function calcularPresupuesto() {
        let total = parseFloat(productoSelect.value) || 0; // Precio del producto seleccionado

        // Sumar el valor de los extras seleccionados
        extras.forEach(extra => {
            if (extra.checked) {
                total += parseFloat(extra.value);
            }
        });

        // Aplicar interés según el número de meses
        let plazo = parseInt(plazoInput.value) || 1; // Plazo seleccionado en meses

        // Definir un interés del 2% por mes 
        let tasaInteres = 0.02; 
        let totalConInteres = total * (1 + tasaInteres * plazo);

        // Mostrar el resultado
        presupuestoTotal.innerText = `$${totalConInteres.toFixed(2)}`;
    }

    // Escuchar cambios en los elementos del formulario
    productoSelect.addEventListener("change", calcularPresupuesto);
    plazoInput.addEventListener("input", calcularPresupuesto);
    extras.forEach(extra => extra.addEventListener("change", calcularPresupuesto));

    // Calcular el presupuesto inicial
    calcularPresupuesto();
});

    // Función de desplazamiento suave para los enlaces de la barra de navegación
    const links = document.querySelectorAll('.navbar a');

    links.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            // Verifica si el destino es una sección interna (dentro de la misma página)
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 60,  // Ajuste según la altura de tu barra de navegación
                    behavior: 'smooth'
                });
            } else {
                // Si no existe el elemento (en caso de navegación entre páginas)
                window.location.href = link.getAttribute('href');
            }
        });
    });

    // CARGA DE NOTICIAS DESDE JSON PARA INDEX.HTML
    const newsContainer = document.getElementById("news-container");

    if (newsContainer) {
        fetch("data/noticias.json")
            .then(response => response.json())
            .then(data => {
                newsContainer.innerHTML = ""; // Limpiar contenido previo
                data.noticias.forEach(noticia => {
                    let noticiaElement = document.createElement("div");
                    noticiaElement.classList.add("noticia");
                    noticiaElement.innerHTML = `
                        <h3>${noticia.titulo}</h3>
                        <p>${noticia.descripcion}</p>
                        <a href="${noticia.link}" target="_blank">Leer más</a>
                    `;
                    newsContainer.appendChild(noticiaElement);
                });
            })
            .catch(error => {
                console.error("Error al cargar las noticias:", error);
                newsContainer.innerHTML = "<p>cargando las mejores ofertas en portatiles...</p>";
            });
    }



