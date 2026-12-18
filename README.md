![PIXCARITAS](docs/logo.png)

# PIXCARITAS

[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-16806b)](LICENSE)
[![Testes públicos](https://github.com/TDAHzeirenses/pixcaritas/actions/workflows/test.yml/badge.svg)](https://github.com/TDAHzeirenses/pixcaritas/actions/workflows/test.yml)

O PIXCARITAS oferece páginas de contribuição, metas, widgets para OBS e uma central de sugestões para streamers. Este repositório contém componentes reutilizáveis da plataforma. [Site oficial](https://pixcaritas.pages.dev/) · [Central de sugestões](https://pixcaritas.pages.dev/dashboard#sugestoes)

O canal piloto recebeu Pix real anteriormente e tem o Modo Democrático publicado. O limite de mensagem acompanha o valor líquido estimado para o criador. A regra para Pix de R$ 1,00 bruto está em homologação. Em testes com Dora, Alex e Santa, o widget reproduziu as mensagens automaticamente no Chromium. A narração automática na transmissão ainda aguarda validação no OBS. [Últimas novidades](CHANGELOG.md) · [Modo Democrático](docs/modo-democratico.md) · [Primeira configuração do criador](docs/FIRST_CUSTOMER_ONBOARDING.md)

## Experimente o widget de meta

![Widget de meta usando um canal fictício](docs/widget-meta-demo.png)

Com Node.js 22 ou mais recente, execute na raiz do repositório:

```sh
npm start
```

Abra [a demonstração local](http://127.0.0.1:4173/widget-meta.html?slug=canal-demo). Para usar no OBS, adicione essa mesma URL como fonte **Navegador**. O servidor local fornece uma meta fictícia e pode ficar em execução durante a transmissão. Os testes locais rodam com `npm test`. [Guia do widget](docs/widget-meta.md)

## Arquitetura

O dashboard oficial inclui [Minha carteira](https://pixcaritas.pages.dev/dashboard#carteira) e [Relatórios e estatísticas](https://pixcaritas.pages.dev/dashboard#relatorios), com histórico, filtros, exportação gerencial e desempenho por transmissão. O saldo da conta continua sob gestão do provedor conectado.

O componente público usa HTML, CSS e JavaScript e consulta uma interface HTTP de meta. A demonstração usa Node.js com dados fictícios. A aplicação oficial usa TypeScript, Cloudflare Pages Functions e D1. O núcleo financeiro, as credenciais e os controles administrativos pertencem ao repositório privado. [Modelo Open Core](OPEN_CORE.md)

| Provedor | Estado no site oficial |
| --- | --- |
| Mercado Pago | Um canal piloto recebeu Pix real com confirmação e alerta no OBS. A aprovação individual de novos canais está em homologação. |
| LivePix | Indisponível em produção. |
| Woovi | Preparada para futura habilitação. |

## Participe

[Contribuições solidárias](docs/contribuicoes-solidarias.md) · [Como contribuir](CONTRIBUTING.md) · [Roadmap](ROADMAP.md) · [Alterações](CHANGELOG.md) · [Relato privado de segurança](SECURITY.md)
