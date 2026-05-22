(() => {
  'use strict'; // Best Practice: Enforces safer, stricter JS parsing rules

  const form = document.getElementById('admissionForm');
  const modalElement = document.getElementById('successModal');

  // Guard clause: Prevents script errors if this JS file runs on pages without the form
  if (!form) return;

  // Scalability Note: Initialize the modal once outside the submit listener to avoid memory leaks
  const successModal = modalElement ? new bootstrap.Modal(modalElement) : null;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add('was-validated');
    } else {
      // Trigger the success modal if it exists
      if (successModal) {
        successModal.show();
      }

      form.reset();
      form.classList.remove('was-validated');
    }
  });
})();