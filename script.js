// Versión 13: Sistema integral (Menú automático, Modal, Telemetría y Filtro Dinámico de Productos)

document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Menú dinámico automático ---
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll("nav ul li a");

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === currentPath) {
            link.classList.add("active");
        }
    });

    // --- 2. Crear y añadir la estructura HTML del Modal de forma dinámica ---
    if (!document.getElementById("customModal")) {
        const modalHTML = `
            <div id="customModal" class="modal-overlay" style="display: none;">
                <div class="modal-content">
                    <h3 id="modalTitle">Mensaje</h3>
                    <p id="modalMessage">Texto del mensaje...</p>
                    <button id="modalCloseBtn">Aceptar</button>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    const modal = document.getElementById("customModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalMessage = document.getElementById("modalMessage");
    const modalCloseBtn = document.getElementById("modalCloseBtn");

    function mostrarModal(titulo, mensaje) {
        modalTitle.textContent = titulo;
        modalMessage.textContent = mensaje;
        modal.style.display = "flex";
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    // --- 3. Validación del formulario de contacto ---
    const contactForm = document.querySelector(".contact-form form");

    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const email = document.getElementById("email").value.trim();

            if (nombre === "" || email === "") {
                mostrarModal("Campo Requerido", "Por favor, completa todos los campos obligatorios antes de enviar.");
                return;
            }

            mostrarModal("¡Solicitud Enviada!", `Gracias, ${nombre}. Tu solicitud de admisión ha sido registrada con éxito. Te contactaremos pronto en ${email}.`);
            contactForm.reset();
        });
    }

    // --- 4. Panel de Telemetría en Vivo (index.html) ---
    const statNodes = document.getElementById("statNodes");
    const statTemp = document.getElementById("statTemp");
    const statEfficiency = document.getElementById("statEfficiency");

    if (statNodes && statTemp && statEfficiency) {
        setInterval(() => {
            let randomNodes = Math.floor(Math.random() * (142 - 135 + 1)) + 135;
            let randomTemp = (24 + Math.random() * 1.5).toFixed(1);
            let randomEff = (98.5 + Math.random() * 1.2).toFixed(1);

            statNodes.textContent = randomNodes;
            statTemp.textContent = `${randomTemp} °C`;
            statEfficiency.textContent = `${randomEff} %`;
        }, 3000);
    }

    // --- 5. Selector Interactivo de Laboratorios (index.html) ---
    const labButtons = document.querySelectorAll(".lab-btn");
    const labInfoScreen = document.getElementById("labInfoScreen");

    if (labButtons.length > 0 && labInfoScreen) {
        const labData = {
            "robotica": {
                titulo: "Laboratorio de Cinemática y Autómatas",
                desc: "Espacio dotado de brazos robóticos de 6 grados de libertad, sistemas de visión artificial y plataformas móviles autónomas (AGV).",
                specs: ["Brazos KUKA / ABB", "Cámaras Industriales OpenCV", "Simulación ROS2"]
            },
            "electronica": {
                titulo: "Laboratorio de Circuitos y PCB",
                desc: "Zona de prototipado rápido, fresadoras CNC de precisión para circuitos impresos y estaciones de retrabajo SMD.",
                specs: ["Estaciones Weller SMD", "Osciloscopios Digitales 200MHz", "Fresadoras CNC de Alta Resolución"]
            },
            "iot": {
                titulo: "Centro de Sistemas Embebidos e IoT",
                desc: "Desarrollo de microcontroladores de bajo consumo, pasarelas de comunicación LoRaWAN y redes de sensores industriales.",
                specs: ["Placas ESP32 / STM32", "Analizadores de Red", "Servidores de Pruebas MQTT"]
            }
        };

        labButtons.forEach(button => {
            button.addEventListener("click", () => {
                labButtons.forEach(btn => btn.style.background = "#1e293b");
                button.style.background = "#38bdf8";
                button.style.color = "#0f172a";

                const labKey = button.getAttribute("data-lab");
                const info = labData[labKey];

                labInfoScreen.innerHTML = `
                    <h4 style="color: #38bdf8; font-size: 1.3rem; margin-bottom: 10px;">${info.titulo}</h4>
                    <p style="color: #cbd5e1; margin-bottom: 15px; font-size: 0.95rem;">${info.desc}</p>
                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                        ${info.specs.map(spec => `<span style="background: #0f172a; color: #38bdf8; padding: 5px 10px; border-radius: 4px; font-size: 0.85rem; border: 1px solid #334155;">${spec}</span>`).join('')}
                    </div>
                `;
            });
        });

        labButtons[0].click();
    }

    // --- 6. Filtro y Buscador Dinámico de Productos (productos.html) ---
    const searchInput = document.getElementById("searchProduct");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    if (searchInput || filterButtons.length > 0) {
        function filtrarProductos() {
            const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
            const activeButton = document.querySelector(".filter-btn.active-filter");
            const category = activeButton ? activeButton.getAttribute("data-category") : "all";

            productCards.forEach(card => {
                const title = card.querySelector("h3").textContent.toLowerCase();
                const desc = card.querySelector("p").textContent.toLowerCase();
                const cardCategory = card.getAttribute("data-category");

                const matchesSearch = title.includes(query) || desc.includes(query);
                const matchesCategory = (category === "all" || cardCategory === category);

                if (matchesSearch && matchesCategory) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        }

        if (searchInput) {
            searchInput.addEventListener("input", filtrarProductos);
        }

        filterButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                filterButtons.forEach(b => {
                    b.classList.remove("active-filter");
                    b.style.background = "#1e293b";
                    b.style.color = "#f8fafc";
                });
                btn.classList.add("active-filter");
                btn.style.background = "#38bdf8";
                btn.style.color = "#0f172a";

                filtrarProductos();
            });
        });
    }

});