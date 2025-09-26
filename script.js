// Script para o Paradise Mods

document.addEventListener('DOMContentLoaded', function() {
    // Animação suave para os cards de mods
    const modCards = document.querySelectorAll('.mod-card');
    
    modCards.forEach((card, index) => {
        // Adiciona um pequeno atraso para cada card
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        }, index * 150);
    });
    
    // Efeito de hover nos cards
    modCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
            card.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = 'none';
        });
    });
    
    // Animação para o título principal
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(20px)';
        heroTitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 300);
    }
    
    // Animação para a descrição
    const heroDescription = document.querySelector('.hero-description');
    if (heroDescription) {
        heroDescription.style.opacity = '0';
        heroDescription.style.transform = 'translateY(20px)';
        heroDescription.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            heroDescription.style.opacity = '1';
            heroDescription.style.transform = 'translateY(0)';
        }, 500);
    }
    
    // Animação para os botões
    const heroButtons = document.querySelector('.hero-buttons');
    if (heroButtons) {
        heroButtons.style.opacity = '0';
        heroButtons.style.transform = 'translateY(20px)';
        heroButtons.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            heroButtons.style.opacity = '1';
            heroButtons.style.transform = 'translateY(0)';
        }, 700);
    }
    
    // Efeito de scroll suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Adicionar classe ativa ao link de navegação atual
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Modal de login
    const loginBtn = document.querySelector('.btn-login');
    const registerBtn = document.querySelector('.btn-register');
    const heroLoginBtn = document.querySelector('.hero-buttons .btn-primary');
    const heroRegisterBtn = document.querySelector('.hero-buttons .btn-secondary');
    
    // Criar modal de login
    function createLoginModal() {
        // Criar elementos do modal
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';
        
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content';
        
        const modalHeader = document.createElement('div');
        modalHeader.className = 'modal-header';
        
        const modalTitle = document.createElement('h3');
        modalTitle.textContent = 'Entrar';
        
        const closeBtn = document.createElement('button');
        closeBtn.className = 'modal-close';
        closeBtn.innerHTML = '&times;';
        
        const modalBody = document.createElement('div');
        modalBody.className = 'modal-body';
        
        const loginForm = document.createElement('form');
        loginForm.className = 'login-form';
        
        // Criar campos do formulário
        const usernameField = document.createElement('div');
        usernameField.className = 'form-field';
        
        const usernameLabel = document.createElement('label');
        usernameLabel.setAttribute('for', 'username');
        usernameLabel.textContent = 'Usuário:';
        
        const usernameInput = document.createElement('input');
        usernameInput.setAttribute('type', 'text');
        usernameInput.setAttribute('id', 'username');
        usernameInput.setAttribute('name', 'username');
        usernameInput.setAttribute('placeholder', 'Seu nome de usuário');
        usernameInput.required = true;
        
        const passwordField = document.createElement('div');
        passwordField.className = 'form-field';
        
        const passwordLabel = document.createElement('label');
        passwordLabel.setAttribute('for', 'password');
        passwordLabel.textContent = 'Senha:';
        
        const passwordInput = document.createElement('input');
        passwordInput.setAttribute('type', 'password');
        passwordInput.setAttribute('id', 'password');
        passwordInput.setAttribute('name', 'password');
        passwordInput.setAttribute('placeholder', 'Sua senha');
        passwordInput.required = true;
        
        const submitBtn = document.createElement('button');
        submitBtn.setAttribute('type', 'submit');
        submitBtn.className = 'btn btn-primary';
        submitBtn.textContent = 'Entrar';
        
        const forgotPassword = document.createElement('a');
        forgotPassword.setAttribute('href', '#');
        forgotPassword.className = 'forgot-password';
        forgotPassword.textContent = 'Esqueceu sua senha?';
        
        // Montar estrutura do modal
        usernameField.appendChild(usernameLabel);
        usernameField.appendChild(usernameInput);
        
        passwordField.appendChild(passwordLabel);
        passwordField.appendChild(passwordInput);
        
        loginForm.appendChild(usernameField);
        loginForm.appendChild(passwordField);
        loginForm.appendChild(submitBtn);
        loginForm.appendChild(forgotPassword);
        
        modalHeader.appendChild(modalTitle);
        modalHeader.appendChild(closeBtn);
        
        modalBody.appendChild(loginForm);
        
        modalContent.appendChild(modalHeader);
        modalContent.appendChild(modalBody);
        
        modalOverlay.appendChild(modalContent);
        
        document.body.appendChild(modalOverlay);
        
        // Adicionar eventos
        closeBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
            }, 300);
        });
        
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
                setTimeout(() => {
                    document.body.removeChild(modalOverlay);
                }, 300);
            }
        });
        
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulação de login
            const username = usernameInput.value;
            
            // Fechar modal
            modalOverlay.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
                
                // Atualizar interface para usuário logado
                updateUIForLoggedUser(username);
            }, 300);
        });
        
        // Ativar modal com animação
        setTimeout(() => {
            modalOverlay.classList.add('active');
        }, 10);
    }
    
    // Criar modal de registro
    function createRegisterModal() {
        // Criar elementos do modal
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';
        
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content';
        
        const modalHeader = document.createElement('div');
        modalHeader.className = 'modal-header';
        
        const modalTitle = document.createElement('h3');
        modalTitle.textContent = 'Criar conta';
        
        const closeBtn = document.createElement('button');
        closeBtn.className = 'modal-close';
        closeBtn.innerHTML = '&times;';
        
        const modalBody = document.createElement('div');
        modalBody.className = 'modal-body';
        
        const registerForm = document.createElement('form');
        registerForm.className = 'register-form';
        
        // Criar campos do formulário
        const usernameField = document.createElement('div');
        usernameField.className = 'form-field';
        
        const usernameLabel = document.createElement('label');
        usernameLabel.setAttribute('for', 'reg-username');
        usernameLabel.textContent = 'Usuário:';
        
        const usernameInput = document.createElement('input');
        usernameInput.setAttribute('type', 'text');
        usernameInput.setAttribute('id', 'reg-username');
        usernameInput.setAttribute('name', 'username');
        usernameInput.setAttribute('placeholder', 'Escolha um nome de usuário');
        usernameInput.required = true;
        
        const emailField = document.createElement('div');
        emailField.className = 'form-field';
        
        const emailLabel = document.createElement('label');
        emailLabel.setAttribute('for', 'email');
        emailLabel.textContent = 'Email:';
        
        const emailInput = document.createElement('input');
        emailInput.setAttribute('type', 'email');
        emailInput.setAttribute('id', 'email');
        emailInput.setAttribute('name', 'email');
        emailInput.setAttribute('placeholder', 'Seu email');
        emailInput.required = true;
        
        const passwordField = document.createElement('div');
        passwordField.className = 'form-field';
        
        const passwordLabel = document.createElement('label');
        passwordLabel.setAttribute('for', 'reg-password');
        passwordLabel.textContent = 'Senha:';
        
        const passwordInput = document.createElement('input');
        passwordInput.setAttribute('type', 'password');
        passwordInput.setAttribute('id', 'reg-password');
        passwordInput.setAttribute('name', 'password');
        passwordInput.setAttribute('placeholder', 'Crie uma senha');
        passwordInput.required = true;
        
        const submitBtn = document.createElement('button');
        submitBtn.setAttribute('type', 'submit');
        submitBtn.className = 'btn btn-primary';
        submitBtn.textContent = 'Criar conta';
        
        const termsAgreement = document.createElement('div');
        termsAgreement.className = 'terms-agreement';
        termsAgreement.innerHTML = 'Ao criar uma conta, você concorda com nossos <a href="#">Termos de uso</a> e <a href="#">Política de privacidade</a>.';
        
        // Montar estrutura do modal
        usernameField.appendChild(usernameLabel);
        usernameField.appendChild(usernameInput);
        
        emailField.appendChild(emailLabel);
        emailField.appendChild(emailInput);
        
        passwordField.appendChild(passwordLabel);
        passwordField.appendChild(passwordInput);
        
        registerForm.appendChild(usernameField);
        registerForm.appendChild(emailField);
        registerForm.appendChild(passwordField);
        registerForm.appendChild(submitBtn);
        registerForm.appendChild(termsAgreement);
        
        modalHeader.appendChild(modalTitle);
        modalHeader.appendChild(closeBtn);
        
        modalBody.appendChild(registerForm);
        
        modalContent.appendChild(modalHeader);
        modalContent.appendChild(modalBody);
        
        modalOverlay.appendChild(modalContent);
        
        document.body.appendChild(modalOverlay);
        
        // Adicionar eventos
        closeBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
            }, 300);
        });
        
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
                setTimeout(() => {
                    document.body.removeChild(modalOverlay);
                }, 300);
            }
        });
        
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulação de registro
            const username = usernameInput.value;
            
            // Fechar modal
            modalOverlay.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
                
                // Atualizar interface para usuário logado
                updateUIForLoggedUser(username);
            }, 300);
        });
        
        // Ativar modal com animação
        setTimeout(() => {
            modalOverlay.classList.add('active');
        }, 10);
    }
    
    // Atualizar interface para usuário logado
    function updateUIForLoggedUser(username) {
        // Atualizar botões de autenticação
        const authButtons = document.querySelector('.auth-buttons');
        authButtons.innerHTML = '';
        
        const userDropdown = document.createElement('div');
        userDropdown.className = 'user-dropdown';
        
        const userButton = document.createElement('button');
        userButton.className = 'user-button';
        userButton.innerHTML = `<span class="icon icon-user"></span> ${username} <span class="dropdown-arrow">▼</span>`;
        
        const dropdownContent = document.createElement('div');
        dropdownContent.className = 'dropdown-content';
        
        const myPanelLink = document.createElement('a');
        myPanelLink.setAttribute('href', '#');
        myPanelLink.textContent = 'Meu Painel';
        
        const myModsLink = document.createElement('a');
        myModsLink.setAttribute('href', '#');
        myModsLink.textContent = 'Meus Mods';
        
        const logoutLink = document.createElement('a');
        logoutLink.setAttribute('href', '#');
        logoutLink.textContent = 'Sair';
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            resetUIForLoggedOut();
        });
        
        dropdownContent.appendChild(myPanelLink);
        dropdownContent.appendChild(myModsLink);
        dropdownContent.appendChild(logoutLink);
        
        userDropdown.appendChild(userButton);
        userDropdown.appendChild(dropdownContent);
        
        authButtons.appendChild(userDropdown);
        
        // Adicionar evento de toggle para o dropdown
        userButton.addEventListener('click', () => {
            dropdownContent.classList.toggle('show');
        });
        
        // Fechar dropdown ao clicar fora
        window.addEventListener('click', (e) => {
            if (!userButton.contains(e.target)) {
                dropdownContent.classList.remove('show');
            }
        });
        
        // Atualizar botões na hero section
        const heroButtons = document.querySelector('.hero-buttons');
        heroButtons.innerHTML = '';
        
        const accessModsBtn = document.createElement('a');
        accessModsBtn.setAttribute('href', '#');
        accessModsBtn.className = 'btn btn-primary';
        accessModsBtn.textContent = 'Acessar meus mods';
        
        const browseModsBtn = document.createElement('a');
        browseModsBtn.setAttribute('href', '#');
        browseModsBtn.className = 'btn btn-secondary';
        browseModsBtn.textContent = 'Ver catálogo completo';
        
        heroButtons.appendChild(accessModsBtn);
        heroButtons.appendChild(browseModsBtn);
        
        // Mostrar mensagem de boas-vindas
        const welcomeMessage = document.createElement('div');
        welcomeMessage.className = 'welcome-message';
        welcomeMessage.innerHTML = `<p>Bem-vindo de volta, <strong>${username}</strong>! Acesse seu painel para ver seus mods.</p>`;
        welcomeMessage.style.opacity = '0';
        
        const heroContent = document.querySelector('.hero-content');
        heroContent.insertBefore(welcomeMessage, heroContent.firstChild);
        
        setTimeout(() => {
            welcomeMessage.style.transition = 'opacity 0.5s ease';
            welcomeMessage.style.opacity = '1';
        }, 100);
        
        // Atualizar os botões de download nos cards
        const modDownloadLinks = document.querySelectorAll('.mod-download');
        modDownloadLinks.forEach(link => {
            link.textContent = 'Comprar agora';
            link.classList.add('mod-buy');
            
            link.addEventListener('click', function(e) {
                e.preventDefault();
                showPurchaseModal(link.closest('.mod-card').querySelector('.mod-title').textContent);
            });
        });
    }
    
    // Resetar interface para usuário deslogado
    function resetUIForLoggedOut() {
        // Restaurar botões de autenticação
        const authButtons = document.querySelector('.auth-buttons');
        authButtons.innerHTML = '';
        
        const loginBtn = document.createElement('a');
        loginBtn.setAttribute('href', '#');
        loginBtn.className = 'btn btn-login';
        loginBtn.textContent = 'Entrar';
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            createLoginModal();
        });
        
        const registerBtn = document.createElement('a');
        registerBtn.setAttribute('href', '#');
        registerBtn.className = 'btn btn-register';
        registerBtn.textContent = 'Criar conta';
        registerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            createRegisterModal();
        });
        
        authButtons.appendChild(loginBtn);
        authButtons.appendChild(registerBtn);
        
        // Restaurar botões na hero section
        const heroButtons = document.querySelector('.hero-buttons');
        heroButtons.innerHTML = '';
        
        const heroLoginBtn = document.createElement('a');
        heroLoginBtn.setAttribute('href', '#');
        heroLoginBtn.className = 'btn btn-primary';
        heroLoginBtn.textContent = 'Entrar e acessar mods';
        heroLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            createLoginModal();
        });
        
        const heroRegisterBtn = document.createElement('a');
        heroRegisterBtn.setAttribute('href', '#');
        heroRegisterBtn.className = 'btn btn-secondary';
        heroRegisterBtn.textContent = 'Criar conta gratuita';
        heroRegisterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            createRegisterModal();
        });
        
        heroButtons.appendChild(heroLoginBtn);
        heroButtons.appendChild(heroRegisterBtn);
        
        // Remover mensagem de boas-vindas se existir
        const welcomeMessage = document.querySelector('.welcome-message');
        if (welcomeMessage) {
            welcomeMessage.remove();
        }
        
        // Restaurar os botões de download nos cards
        const modDownloadLinks = document.querySelectorAll('.mod-download');
        modDownloadLinks.forEach(link => {
            link.textContent = 'Baixe no painel após a compra';
            link.classList.remove('mod-buy');
            
            // Remover eventos antigos e adicionar novo
            const newLink = link.cloneNode(true);
            link.parentNode.replaceChild(newLink, link);
            
            newLink.addEventListener('click', function(e) {
                e.preventDefault();
                createLoginModal();
            });
        });
    }
    
    // Modal de compra
    function showPurchaseModal(modTitle) {
        // Criar elementos do modal
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';
        
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content purchase-modal';
        
        const modalHeader = document.createElement('div');
        modalHeader.className = 'modal-header';
        
        const modalTitle = document.createElement('h3');
        modalTitle.textContent = 'Comprar Mod';
        
        const closeBtn = document.createElement('button');
        closeBtn.className = 'modal-close';
        closeBtn.innerHTML = '&times;';
        
        const modalBody = document.createElement('div');
        modalBody.className = 'modal-body';
        
        const purchaseInfo = document.createElement('div');
        purchaseInfo.className = 'purchase-info';
        
        const modInfo = document.createElement('div');
        modInfo.className = 'mod-info';
        modInfo.innerHTML = `
            <h4>${modTitle}</h4>
            <p class="mod-price">R$ 29,90</p>
            <p class="mod-details">Acesso vitalício com atualizações gratuitas</p>
        `;
        
        const paymentOptions = document.createElement('div');
        paymentOptions.className = 'payment-options';
        paymentOptions.innerHTML = `
            <h4>Formas de pagamento</h4>
            <div class="payment-methods">
                <label class="payment-method">
                    <input type="radio" name="payment" value="credit" checked>
                    <span class="method-name">Cartão de crédito</span>
                </label>
                <label class="payment-method">
                    <input type="radio" name="payment" value="pix">
                    <span class="method-name">PIX</span>
                </label>
                <label class="payment-method">
                    <input type="radio" name="payment" value="boleto">
                    <span class="method-name">Boleto bancário</span>
                </label>
            </div>
        `;
        
        const purchaseButton = document.createElement('button');
        purchaseButton.className = 'btn btn-primary purchase-button';
        purchaseButton.textContent = 'Finalizar compra';
        
        const purchaseNote = document.createElement('p');
        purchaseNote.className = 'purchase-note';
        purchaseNote.textContent = 'Ao finalizar a compra, você será redirecionado para o ambiente seguro da Nuvemshop.';
        
        // Montar estrutura do modal
        purchaseInfo.appendChild(modInfo);
        purchaseInfo.appendChild(paymentOptions);
        
        modalHeader.appendChild(modalTitle);
        modalHeader.appendChild(closeBtn);
        
        modalBody.appendChild(purchaseInfo);
        modalBody.appendChild(purchaseButton);
        modalBody.appendChild(purchaseNote);
        
        modalContent.appendChild(modalHeader);
        modalContent.appendChild(modalBody);
        
        modalOverlay.appendChild(modalContent);
        
        document.body.appendChild(modalOverlay);
        
        // Adicionar eventos
        closeBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
            }, 300);
        });
        
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
                setTimeout(() => {
                    document.body.removeChild(modalOverlay);
                }, 300);
            }
        });
        
        purchaseButton.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
                showPurchaseSuccess(modTitle);
            }, 300);
        });
        
        // Ativar modal com animação
        setTimeout(() => {
            modalOverlay.classList.add('active');
        }, 10);
    }
    
    // Modal de sucesso na compra
    function showPurchaseSuccess(modTitle) {
        // Criar elementos do modal
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';
        
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content success-modal';
        
        const modalHeader = document.createElement('div');
        modalHeader.className = 'modal-header';
        
        const closeBtn = document.createElement('button');
        closeBtn.className = 'modal-close';
        closeBtn.innerHTML = '&times;';
        
        const modalBody = document.createElement('div');
        modalBody.className = 'modal-body';
        
        const successIcon = document.createElement('div');
        successIcon.className = 'success-icon';
        successIcon.innerHTML = '✓';
        
        const successTitle = document.createElement('h3');
        successTitle.className = 'success-title';
        successTitle.textContent = 'Compra realizada com sucesso!';
        
        const successMessage = document.createElement('p');
        successMessage.className = 'success-message';
        successMessage.textContent = `O mod "${modTitle}" já está disponível no seu painel para download.`;
        
        const actionButtons = document.createElement('div');
        actionButtons.className = 'action-buttons';
        
        const downloadBtn = document.createElement('a');
        downloadBtn.setAttribute('href', '#');
        downloadBtn.className = 'btn btn-primary';
        downloadBtn.textContent = 'Ir para downloads';
        
        const continueBtn = document.createElement('a');
        continueBtn.setAttribute('href', '#');
        continueBtn.className = 'btn btn-secondary';
        continueBtn.textContent = 'Continuar navegando';
        
        // Montar estrutura do modal
        actionButtons.appendChild(downloadBtn);
        actionButtons.appendChild(continueBtn);
        
        modalHeader.appendChild(closeBtn);
        
        modalBody.appendChild(successIcon);
        modalBody.appendChild(successTitle);
        modalBody.appendChild(successMessage);
        modalBody.appendChild(actionButtons);
        
        modalContent.appendChild(modalHeader);
        modalContent.appendChild(modalBody);
        
        modalOverlay.appendChild(modalContent);
        
        document.body.appendChild(modalOverlay);
        
        // Adicionar eventos
        closeBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
            }, 300);
        });
        
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
                setTimeout(() => {
                    document.body.removeChild(modalOverlay);
                }, 300);
            }
        });
        
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modalOverlay.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
                alert('Redirecionando para a página de downloads...');
            }, 300);
        });
        
        continueBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modalOverlay.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
            }, 300);
        });
        
        // Ativar modal com animação
        setTimeout(() => {
            modalOverlay.classList.add('active');
        }, 10);
    }
    
    // Adicionar eventos aos botões de login e registro
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            createLoginModal();
        });
    }
    
    if (registerBtn) {
        registerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            createRegisterModal();
        });
    }
    
    if (heroLoginBtn) {
        heroLoginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            createLoginModal();
        });
    }
    
    if (heroRegisterBtn) {
        heroRegisterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            createRegisterModal();
        });
    }
    
    // Simulação de compra de mods (apenas para demonstração)
    const modDownloadLinks = document.querySelectorAll('.mod-download');
    
    modDownloadLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            createLoginModal();
        });
    });
});
