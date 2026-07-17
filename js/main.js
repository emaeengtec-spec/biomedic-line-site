/**
 * Biomedic Line — Landing Page
 * Main JavaScript (vanilla, sem dependências)
 */

(function () {
    'use strict';

    /* ==========================================
       1. MENU MOBILE
       ========================================== */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const headerNav = document.querySelector('.header__nav');

    if (navToggle && headerNav) {
        navToggle.addEventListener('click', () => {
            const isActive = headerNav.classList.toggle('active');
            navToggle.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', isActive);
            navToggle.setAttribute('aria-label', isActive ? 'Fechar menu' : 'Abrir menu');
        });

        // Fechar menu ao clicar em um link
        document.querySelectorAll('.header__link').forEach(link => {
            link.addEventListener('click', () => {
                headerNav.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ==========================================
       2. HEADER SCROLL (sombra ao rolar)
       ========================================== */
    const header = document.getElementById('header');
    let lastScroll = 0;

    const handleScroll = () => {
        const current = window.pageYOffset;
        if (current > 20) {
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
        } else {
            header.style.boxShadow = 'none';
        }
        lastScroll = current;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    /* ==========================================
       3. FORMULÁRIO DE LEAD
       ========================================== */
    const form = document.getElementById('leadForm');
    const submitBtn = document.getElementById('submitBtn');
    const statusAlert = document.getElementById('statusAlert');
    const btnText = submitBtn?.querySelector('.btn__text');
    const btnLoader = submitBtn?.querySelector('.btn__loader');

    /**
     * Validação de campos
     */
    function validateField(input) {
        const value = input.value.trim();
        let isValid = true;

        if (input.required && !value) {
            isValid = false;
        }

        if (input.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(value);
        }

        if (input.type === 'tel' && value) {
            const telRegex = /^[\d\s()+-]{8,}$/;
            isValid = telRegex.test(value);
        }

        input.classList.toggle('error', !isValid);
        return isValid;
    }

    function showAlert(message, type) {
        if (!statusAlert) return;
        statusAlert.textContent = message;
        statusAlert.className = `form__alert form__alert--${type}`;
        statusAlert.style.display = 'block';

        // Auto-hide após 6s para sucesso
        if (type === 'ok') {
            setTimeout(() => {
                statusAlert.style.display = 'none';
            }, 6000);
        }
    }

    function setLoading(loading) {
        if (!submitBtn) return;
        submitBtn.disabled = loading;
        if (btnText) btnText.style.display = loading ? 'none' : 'inline';
        if (btnLoader) btnLoader.style.display = loading ? 'block' : 'none';
    }

    function buildWhatsAppMessage(data) {
        return [
            'Olá! Gostaria de solicitar um orçamento técnico.',
            '',
            `*Nome/Instituição:* ${data.nome}`,
            `*Telefone:* ${data.telefone}`,
            `*E-mail:* ${data.email}`,
            '',
            '*Demanda:*',
            data.mensagem
        ].join('\n');
    }

    /**
     * Envio do formulário:
     * - Tenta enviar via fetch (Formspree, EmailJS, etc.)
     * - Em caso de erro ou indisponibilidade, gera link WhatsApp como fallback
     *
     * Para configurar um endpoint real, altere SUBMIT_ENDPOINT abaixo.
     */
    const SUBMIT_ENDPOINT = ''; // Ex.: 'https://formspree.io/f/SEU_ID'

    async function handleFormSubmit(event) {
        event.preventDefault();

        // Validação
        const fields = form.querySelectorAll('input, textarea');
        let allValid = true;
        fields.forEach(f => {
            if (!validateField(f)) allValid = false;
        });

        if (!allValid) {
            showAlert('Por favor, preencha todos os campos corretamente.', 'error');
            return;
        }

        // Coletar dados
        const data = {
            nome: document.getElementById('nome').value.trim(),
            telefone: document.getElementById('telefone').value.trim(),
            email: document.getElementById('email').value.trim(),
            mensagem: document.getElementById('mensagem').value.trim()
        };

        setLoading(true);

        try {
            if (SUBMIT_ENDPOINT) {
                // Envio real via endpoint configurado
                const response = await fetch(SUBMIT_ENDPOINT, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify(data)
                });

                if (!response.ok) throw new Error('Erro no envio');
                showAlert('✓ Solicitação enviada com sucesso! Retornaremos em até 1 dia útil.', 'ok');
                form.reset();
            } else {
                // Fallback: WhatsApp
                const message = encodeURIComponent(buildWhatsAppMessage(data));
                const whatsappUrl = `https://wa.me/qr/FKGIUO5MKEHZE1?text=${message}`;
                window.open(whatsappUrl, '_blank', 'noopener');
                showAlert('✓ Redirecionamos para o WhatsApp para concluir seu atendimento!', 'ok');
                form.reset();
            }
        } catch (error) {
            console.error('Erro:', error);
            showAlert('✕ Não foi possível enviar agora. Tente novamente ou chame no WhatsApp.', 'error');
        } finally {
            setLoading(false);
        }
    }

    if (form) {
        form.addEventListener('submit', handleFormSubmit);

        // Validação em tempo real
        form.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => {
                if (input.classList.contains('error')) validateField(input);
            });
        });
    }

    /* ==========================================
       4. SCROLL REVEAL (animações suaves)
       ========================================== */
    if ('IntersectionObserver' in window) {
        const revealOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, revealOptions);

        document.querySelectorAll('.servico-card, .diferencial, .equipamento-box, .sobre__highlight').forEach(el => {
            el.classList.add('reveal');
            revealObserver.observe(el);
        });
    }

    /* ==========================================
       5. MÁSCARA DE TELEFONE (simples)
       ========================================== */
    const telInput = document.getElementById('telefone');
    if (telInput) {
        telInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);

            if (value.length > 6) {
                value = value.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1) $2-$3');
            } else if (value.length > 2) {
                value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
            } else if (value.length > 0) {
                value = value.replace(/^(\d{0,2})/, '($1');
            }

            e.target.value = value;
        });
    }

    /* ==========================================
       6. ANO AUTOMÁTICO NO FOOTER
       ========================================== */
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ==========================================
       7. LOG DE INICIALIZAÇÃO
       ========================================== */
    console.log('%cBiomedic Line', 'color:#d4a373;font-weight:bold;font-size:14px', '| Site carregado com sucesso');
})();
