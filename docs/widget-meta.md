# Widget de meta no OBS

Execute `npm start` e acesse a página `/widget-meta.html?slug=canal-demo` no servidor local. O widget é uma página transparente para usar como fonte Navegador do OBS.

A interface de demonstração `GET /api/creators/:slug` responde com `creator.display_name` e `creator.goal`. Uma meta contém `title`, `description`, `targetAmountCents` e `raisedAmountCents`. Use centavos inteiros em BRL. Com `goal: null`, o widget exibe o estado sem meta. O exemplo não depende de autenticação.
