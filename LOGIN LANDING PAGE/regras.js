// Confere os dois campos e devolve a mensagem de cada um. Texto vazio quer dizer que está certo.
function conferirEntrada(apelido, codigo) {
  const nome = apelido.trim().toLowerCase();
  const numero = codigo.trim();
  return {
    apelido: !nome ? 'Escreva o apelido.' : nome !== 'visitante' ? 'O apelido de teste é visitante.' : '',
    codigo: !numero ? 'Escreva o código.' : numero !== '2026' ? 'O código de teste é 2026.' : '',
  };
}

if (typeof module !== 'undefined') module.exports = { conferirEntrada };
