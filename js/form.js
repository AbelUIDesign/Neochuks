function initForm() {
  const form = document.getElementById('orderForm');
  const fields = ['name', 'phone', 'email', 'location'];

  function validEmail(v) {
    return v === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  function validPhone(v) {
    return /^[0-9+()\-\s]{7,}$/.test(v);
  }

  form.addEventListener('submit', function(ev) {
    ev.preventDefault();
    let ok = true;
    fields.forEach(f => {
      const wrap = document.getElementById('f-' + f);
      const input = document.getElementById(f);
      let valid = true;
      if (f !== 'email' && input.hasAttribute('required') && input.value.trim() === '') valid = false;
      if (f === 'email') valid = validEmail(input.value.trim());
      if (f === 'phone' && input.value.trim() !== '') valid = valid && validPhone(input.value.trim());
      wrap.classList.toggle('invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) return;
    document.getElementById('formFields').style.display = 'none';
    document.getElementById('formSuccess').style.display = 'block';
  });
}
