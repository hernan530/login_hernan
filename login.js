document.addEventListener('DOMContentLoaded', () => {
  const login = document.querySelector('#login-form');
  const registro = document.querySelector('#registro-form');

  document.querySelector('#enlace-registro')?.addEventListener('click', e => {
    e.preventDefault();
    login.style.display = 'none';
    registro.style.display = 'block';
  });

  document.querySelector('#enlace-volver')?.addEventListener('click', e => {
    e.preventDefault();
    registro.style.display = 'none';
    login.style.display = 'block';
  });

  document.querySelector('#btn-registrar')?.addEventListener('click', () => {
    const clave = document.querySelector('#registro-clave').value;
    const confirmar = document.querySelector('#registro-confirmacion').value;
    if (clave !== confirmar) alert('Las contraseñas no coinciden');
    else alert('Registro exitoso (simulado)');
  });
});
