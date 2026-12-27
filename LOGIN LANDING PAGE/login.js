const form = document.querySelector('form');
const aviso = form.querySelector('output');
const campos = [form.apelido, form.codigo];

// Os avisos do navegador saem no idioma dele. Desligados, a página mostra os próprios, em português.
form.noValidate = true;

function marcar(campo, erro) {
  document.getElementById(`erro-${campo.id}`).textContent = erro;
  if (erro) campo.setAttribute('aria-invalid', 'true');
  else campo.removeAttribute('aria-invalid');
}

function avisar(texto, falhou) {
  aviso.classList.toggle('falhou', falhou);
  aviso.textContent = texto;
}

form.addEventListener('input', event => {
  marcar(event.target, '');
  avisar('', false);
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const erros = conferirEntrada(form.apelido.value, form.codigo.value);
  campos.forEach(campo => marcar(campo, erros[campo.id]));
  const errado = campos.find(campo => erros[campo.id]);
  if (errado) {
    avisar('Confira o que está marcado em vermelho.', true);
    errado.focus();
    return;
  }
  form.reset();
  avisar('Entrada simulada com sucesso. Nenhum dado foi salvo.', false);
});
