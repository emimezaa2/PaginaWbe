document.addEventListener('DOMContentLoaded', () => {
    
    // --- LÓGICA DEL FORMULARIO ---
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('form-success');
    const submitBtn = document.querySelector('.btn-submit');

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault(); 
            
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Enviando...';
            submitBtn.disabled = true;

            const formData = {
                nombre: document.getElementById('nombre').value,
                telefono: document.getElementById('telefono').value,
                mensaje: document.getElementById('mensaje').value
            };

            try {
                // Petición al backend local
                const response = await fetch('http://localhost:3000/api/contacto', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    form.reset();
                    form.classList.add('hidden');
                    successMessage.classList.remove('hidden');
                } else {
                    alert('Hubo un error al enviar tu solicitud. Intenta llamar directamente.');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error de conexión. Por favor, llámanos al número de arriba.');
            } finally {
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // --- LÓGICA DEL ACORDEÓN (FAQ) ---
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const icon = question.querySelector('.icon');
            const answer = question.nextElementSibling;

            if (answer.style.maxHeight) {
                // Si está abierto, lo cerramos
                answer.style.maxHeight = null;
                icon.textContent = '+';
            } else {
                // Si está cerrado, lo abrimos calculando su altura
                answer.style.maxHeight = answer.scrollHeight + "px";
                icon.textContent = '-';
            }
        });
    });
});