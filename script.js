  // Validación del formulario de contacto (patrón estándar de Bootstrap)
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();

    if (!contactForm.checkValidity()) {
      contactForm.classList.add('was-validated');
      return;
    }

    // Simulación de envío exitoso (no hay backend real en este TP)
    formAlert.innerHTML = `
      <div class="alert alert-success alert-dismissible fade show" role="alert">
        <i class="bi bi-check-circle me-2"></i>
        ¡Gracias! Recibimos tu mensaje y te vamos a contactar a la brevedad.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
      </div>`;

    contactForm.reset();
    contactForm.classList.remove('was-validated');
  });

  // Confirmación de la solicitud de demo (modal -> toast)
  const demoSubmitBtn = document.getElementById('demoSubmitBtn');
  const demoToast = new bootstrap.Toast(document.getElementById('demoToast'));
  const demoModalEl = document.getElementById('demoModal');
  const demoModal = bootstrap.Modal.getOrCreateInstance(demoModalEl);

  demoSubmitBtn.addEventListener('click', function () {
    const demoForm = document.getElementById('demoForm');
    if (!demoForm.checkValidity()) {
      demoForm.reportValidity();
      return;
    }
    demoModal.hide();
    demoForm.reset();
    demoToast.show();
  });