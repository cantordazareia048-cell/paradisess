# Paradise Mods - Site de Vendas de Mods para ETS2

## 🚀 Site Online

**URL de Produção**: https://dyh6i3c0omz6.manus.space

## 📋 Sobre o Projeto

Paradise Mods é uma plataforma completa para venda de mods do Euro Truck Simulator 2 (ETS2). O site oferece um sistema completo de e-commerce com autenticação de usuários, sistema de pagamentos e painel personalizado para download dos mods comprados.

## 🎨 Novo Design Implementado

O site foi redesenhado seguindo fielmente a referência visual fornecida, com as seguintes características:

- **Paleta de cores**: Tons de azul escuro, roxo e ciano
- **Tipografia**: Fonte Inter (Google Fonts)
- **Elementos visuais**: Cards com efeito de glassmorphism, gradientes, ícones personalizados
- **Interatividade**: Animações suaves, modais interativos, efeitos de hover
- **Layout**: Design moderno com seções bem definidas e cards de produtos destacados

### 📱 Interface Responsiva
- Layout adaptável para diferentes tamanhos de tela
- Navegação otimizada para dispositivos móveis
- Elementos visuais responsivos

### 🖼️ Elementos de Design
- Cards de mods com efeito de gradiente
- Botões com efeitos de hover
- Modais interativos para login, registro e compra
- Mensagens de boas-vindas personalizadas
- Ícones SVG personalizados

## ✨ Funcionalidades Implementadas

### 🔐 Sistema de Autenticação
- Registro de novos usuários com validação
- Login seguro com hash de senhas
- Sistema de sessões
- Painel personalizado do usuário

### 🛒 Sistema de E-commerce
- Catálogo de mods disponíveis
- Sistema de compras integrado
- Integração com Mercado Pago para pagamentos
- Webhooks para confirmação automática de pagamentos

### 👤 Painel do Cliente
- Visualização de informações pessoais
- Lista de mods comprados
- Sistema de download dos arquivos
- Histórico de compras

## 🛠️ Tecnologias Utilizadas

### Backend
- **Flask** - Framework web Python
- **SQLAlchemy** - ORM para banco de dados
- **SQLite** - Banco de dados
- **Flask-CORS** - Suporte a CORS
- **Werkzeug** - Hash de senhas
- **Requests** - Integração com APIs externas

### Frontend
- **HTML5** - Estrutura das páginas
- **CSS3** - Estilização e responsividade
- **JavaScript** - Interatividade e AJAX
- **Fetch API** - Comunicação com backend

### Integrações
- **Mercado Pago** - Gateway de pagamentos
- **Nuvemshop API** - Plataforma de e-commerce (documentado)

## 📁 Estrutura do Projeto

```
paradise-mods/
├── src/
│   ├── main.py              # Aplicação principal Flask
│   ├── models/
│   │   └── user.py          # Modelos do banco de dados
│   ├── routes/
│   │   ├── user.py          # Rotas de autenticação
│   │   ├── mod.py           # Rotas de mods
│   │   ├── purchase.py      # Rotas de compras
│   │   └── payment.py       # Rotas de pagamento
│   ├── static/
│   │   ├── index.html       # Página principal
│   │   └── app.js           # JavaScript principal
│   ├── index.html           # Nova página principal (design atualizado)
│   ├── styles.css           # Estilos principais
│   ├── icons.css            # Ícones personalizados em SVG
│   ├── modal.css            # Estilos para os modais
│   ├── script.js            # Funcionalidades JavaScript
│   └── database/
│       └── app.db           # Banco de dados SQLite
├── venv/                    # Ambiente virtual Python
├── requirements.txt         # Dependências Python
├── README.md               # Este arquivo
├── relatorio_testes.md     # Relatório de testes
├── integracao_nuvemshop.md # Documentação da API Nuvemshop
├── analise-design.md       # Análise do design de referência
└── arquitetura.md          # Arquitetura do sistema
```

## 🚀 Como Usar

### Para Clientes

1. **Acesse o site**: https://dyh6i3c0omz6.manus.space
2. **Registre-se**: Clique em "Registrar" e preencha seus dados
3. **Faça login**: Use suas credenciais para acessar
4. **Navegue pelos mods**: Veja os mods disponíveis
5. **Compre mods**: Selecione e compre os mods desejados
6. **Acesse seu painel**: Baixe os mods comprados

### Para Administradores

#### Adicionar Novos Mods
```bash
# Via API REST
curl -X POST https://dyh6i3c0omz6.manus.space/api/mods \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Nome do Mod",
    "description": "Descrição do mod",
    "price": 15.99,
    "file_url": "url_do_arquivo"
  }'
```

#### Gerenciar Usuários
```bash
# Listar usuários
curl https://dyh6i3c0omz6.manus.space/api/users

# Ver compras de um usuário
curl https://dyh6i3c0omz6.manus.space/api/purchases?user_id=1
```

## 💳 Sistema de Pagamentos

### Mercado Pago
O sistema está integrado com o Mercado Pago para processar pagamentos:

- **Sandbox**: Configurado para testes
- **Webhooks**: Confirmação automática de pagamentos
- **Segurança**: Verificação HMAC dos webhooks

### Configuração
Para usar em produção, configure as variáveis de ambiente:
```bash
export MERCADO_PAGO_ACCESS_TOKEN="seu_token_aqui"
```

## 🔧 APIs Disponíveis

### Autenticação
- `POST /api/register` - Registrar usuário
- `POST /api/login` - Fazer login
- `POST /api/logout` - Fazer logout
- `GET /api/profile` - Ver perfil

### Mods
- `GET /api/mods` - Listar mods
- `POST /api/mods` - Criar mod (admin)
- `PUT /api/mods/{id}` - Atualizar mod (admin)
- `DELETE /api/mods/{id}` - Deletar mod (admin)

### Compras
- `GET /api/my-mods` - Mods do usuário
- `POST /api/purchase` - Comprar mod
- `GET /api/purchases` - Histórico de compras

### Pagamentos
- `POST /api/payment/create-payment` - Criar pagamento
- `POST /api/payment/webhook` - Webhook Mercado Pago
- `GET /api/payment/check-payment/{id}` - Verificar status

## 🧪 Testes Realizados

### ✅ Funcionalidades Testadas
- Registro e login de usuários
- Navegação entre páginas
- Painel do usuário
- Responsividade do design
- APIs REST básicas
- Fluxo de compra com modais interativos
- Interface responsiva em diferentes tamanhos de tela

## 🔒 Segurança

### Implementado
- Hash de senhas com Werkzeug
- Validação de entrada de dados
- Proteção CSRF via sessões
- Verificação HMAC de webhooks

### Recomendações para Produção
- Configurar HTTPS (já implementado no deploy)
- Usar variáveis de ambiente para secrets
- Implementar rate limiting
- Adicionar logs de auditoria

## 📞 Suporte

Para dúvidas ou problemas:
- **Email**: admin@paradisemods.com
- **Site**: https://dyh6i3c0omz6.manus.space

## 📄 Licença

Este projeto foi desenvolvido para demonstração de capacidades de desenvolvimento web full-stack com Flask e integração de sistemas de pagamento.

---

**Desenvolvido com ❤️ para a comunidade ETS2**
