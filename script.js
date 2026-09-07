// Fernwood Books — RSVP form handling
// No backend here: this validates the form and shows an in-page confirmation.

(function () {
  const form = document.getElementById('rsvp-form');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const status = document.getElementById('form-status');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function markTouched(input) {
    input.setAttribute('data-touched', 'true');
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (!value) {
      nameError.textContent = 'Enter your name.';
      return false;
    }
    nameError.textContent = '';
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      emailError.textContent = 'Enter your email.';
      return false;
    }
    if (!emailPattern.test(value)) {
      emailError.textContent = 'That email doesn\u2019t look right.';
      return false;
    }
    emailError.textContent = '';
    return true;
  }

  nameInput.addEventListener('blur', () => {
    markTouched(nameInput);
    validateName();
  });

  emailInput.addEventListener('blur', () => {
    markTouched(emailInput);
    validateEmail();
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    markTouched(nameInput);
    markTouched(emailInput);

    const nameOk = validateName();
    const emailOk = validateEmail();

    if (!nameOk || !emailOk) {
      status.textContent = 'Please fix the fields above and try again.';
      status.className = 'form-status error';
      const firstInvalid = !nameOk ? nameInput : emailInput;
      firstInvalid.focus();
      return;
    }

    const guests = document.getElementById('guests').value;
    const holdBook = document.getElementById('hold-book').checked;
    const firstName = nameInput.value.trim().split(' ')[0];

    let message = `You\u2019re on the list, ${firstName} \u2014 seat${guests > 1 ? 's' : ''} for ${guests} confirmed for October 8.`;
    if (holdBook) {
      message += ' A copy of Low Tide Almanac will be waiting at the register.';
    }

    status.textContent = message;
    status.className = 'form-status success';

    form.reset();
    nameInput.removeAttribute('data-touched');
    emailInput.removeAttribute('data-touched');
  });
})();