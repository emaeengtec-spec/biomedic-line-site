# Biomedic Line — Landing Page

Landing page institucional da **Biomedic Line**, empresa de Engenharia Clínica e Hospitalar.

## 📁 Estrutura

```
langpage will/
├── index.html
├── README.md
├── assets/
│   └── favicon.svg
├── css/
│   ├── reset.css        # Reset CSS moderno
│   ├── variables.css    # Design tokens (cores, fontes, espaçamentos)
│   ├── base.css         # Estilos globais e tipografia
│   ├── components.css   # Botões, formulário, whatsapp float
│   ├── sections.css     # Header, hero, sobre, serviços, etc.
│   └── responsive.css   # Media queries
└── js/
    └── main.js          # Interações (menu, form, animações, máscara tel)
```

## 🚀 Como abrir

Basta abrir o arquivo `index.html` em qualquer navegador moderno.

> Para testar localmente com servidor (recomendado):
> ```bash
> # Python 3
> python -m http.server 8000
>
> # Node (npx)
> npx serve .
> ```
> E acessar `http://localhost:8000`

## ✨ Funcionalidades

- ✅ **Design responsivo** (mobile, tablet, desktop)
- ✅ **Acessibilidade** (skip link, ARIA, foco visível)
- ✅ **SEO** (meta tags, Open Graph, lang pt-BR)
- ✅ **Performance** (CSS modular, defer em JS, fontes preconnect)
- ✅ **Validação de formulário** em tempo real
- ✅ **Máscara automática** de telefone
- ✅ **Fallback WhatsApp** no envio do formulário
- ✅ **Animações sutis** (scroll reveal, hover, pulse)
- ✅ **Header sticky** com blur

## ⚙️ Configuração do Formulário

O formulário, por padrão, gera um link de WhatsApp com os dados preenchidos.
Para configurar envio real via **EmailJS** ou **Formspree**, edite o arquivo
`js/main.js` e preencha a constante `SUBMIT_ENDPOINT`.

### Exemplo com Formspree:
```js
const SUBMIT_ENDPOINT = 'https://formspree.io/f/SEU_ID_AQUI';
```

### Exemplo com EmailJS:
```js
const SUBMIT_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
// (requer inicialização adicional com emailjs.send)
```

## 📞 Contatos (no site)

- **WhatsApp:** https://wa.me/qr/FKGIUO5MKEHZE1
- **E-mail:** Linebiomedic@gmail.com
- **Telefone:** (11) 91545-2430

## 🎨 Paleta

| Cor            | Hex       | Uso                    |
|----------------|-----------|------------------------|
| Azul Escuro    | `#0a2540` | Primária / Header      |
| Azul Brilhante | `#1e3d59` | Primária clara         |
| Dourado        | `#d4a373` | Destaque / CTAs        |
| Verde Menta    | `#1ebd58` | Sucesso                |
| Cinza Fundo    | `#f4f6f9` | Backgrounds suaves     |

## 📝 Licença

© 2026 Biomedic Line. Todos os direitos reservados.
