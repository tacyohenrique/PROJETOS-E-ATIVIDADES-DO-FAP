# Entrada de visitante

Abra login.html e teste com o teclado, no computador e no celular:

1. Envie os campos vazios. Cada campo diz o que falta, e o foco vai para o primeiro.
2. Digite um apelido errado. O aviso mostra qual é o certo.
3. Digite `Visitante` ou `visitante` com espaço no fim e o código `2026`. A entrada funciona e os campos são limpos.

As regras ficam em `regras.js`, com teste em `regras.test.js`. O `login.js` cuida só da tela.
