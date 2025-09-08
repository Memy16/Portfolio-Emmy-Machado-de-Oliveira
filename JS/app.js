document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
});

(function () {
    let script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js";
    script.onload = function () {
        emailjs.init("FmG008SP3grhy5eTg");
    };
    document.head.appendChild(script);
})();

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const statusMessage = document.getElementById("statusMessage");
    const submitBtn = document.getElementById("submitBtn");
    const btnText = submitBtn.querySelector(".btn-text");
    const btnSpinner = submitBtn.querySelector(".btn-spinner");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        btnSpinner.style.display = "inline-block";
        btnText.textContent = "Enviando...";
        submitBtn.disabled = true;
        statusMessage.textContent = "";

        const serviceID = "service_tyfsd1y";
        const templateID = "template_bwj6ipb";

        const nombre = document.getElementById("name").value;
        const asunto = document.getElementById("asunto").value;
        const email = document.getElementById("email").value;
        const mensaje = document.getElementById("message").value;

        emailjs
            .send(serviceID, templateID, {
                from_name: nombre,
                from_email: email,
                subject: nombre + " - " + asunto,
                message: mensaje,
                reply_to: email,
            })
            .then(
                function () {
                    statusMessage.textContent = "¡Mensaje enviado correctamente!";
                    statusMessage.style.color = "green";
                    form.reset();
                },
                function (error) {
                    statusMessage.textContent = "Error al enviar el mensaje. Intenta nuevamente.";
                    statusMessage.style.color = "red";
                    console.error("Error en EmailJS:", error);
                }
            )
            .finally(() => {
                setTimeout(() => {
                    btnSpinner.style.display = "none";
                    btnText.textContent = "Enviar Mensaje";
                    submitBtn.disabled = false;
                }, 3000);
            });
    });
});