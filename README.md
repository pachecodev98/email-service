# 📧 Serviço de Notificações por Email

Microsserviço especializado em envio de notificações por email através de mensageria RabbitMQ, construído com NestJS, Nodemailer e templates dinâmicos Pug.

---

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Arquitetura](#arquitetura)
- [Funcionalidades](#funcionalidades)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Execução](#execução)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Eventos Suportados](#eventos-suportados)
- [Personalização de Templates](#personalização-de-templates)

---

## 🎯 Visão Geral

Este é um microsserviço de notificações que escuta eventos através do RabbitMQ e dispara emails automaticamente. Ideal para sistemas distribuídos que precisam notificar usuários sobre ações específicas (cadastros, confirmações, alertas, etc.).

**Principais Características:**
- ✅ Arquitetura limpa com separação de camadas (Domain, Application, Infrastructure)
- ✅ Comunicação assíncrona via RabbitMQ
- ✅ Templates de email elegantes e responsivos
- ✅ Logs detalhados de envio
- ✅ Configurável via variáveis de ambiente
- ✅ Suporte para múltiplos provedores SMTP

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|-----------|--------|-----------|
| **NestJS** | ^11.0.1 | Framework Node.js para aplicações escaláveis |
| **Nodemailer** | ^7.0.6 | Biblioteca para envio de emails |
| **Pug** | ^3.0.3 | Engine de templates para HTML |
| **RabbitMQ** | amqplib ^0.10.9 | Sistema de mensageria assíncrona |
| **TypeScript** | ^5.7.3 | Superset JavaScript com tipagem estática |

---

## 🏗️ Arquitetura

O projeto segue os princípios de **Clean Architecture** e **Domain-Driven Design (DDD)**:

```
src/
├── main.ts                           # Ponto de entrada da aplicação
├── app.module.ts                     # Módulo raiz
└── modules/
    └── mail/
        ├── aplications/              # Camada de aplicação
        │   └── use-cases/            # Casos de uso do domínio
        │       ├── send-welcome-email.use-case.ts
        │       └── send-loan-confirmation-email.use-case.ts
        ├── domain/                   # Camada de domínio
        │   └── services/             # Serviços de domínio
        │       └── nodemail.service.ts
        └── infrastructure/           # Camada de infraestrutura
            ├── controllers/          # Controladores de eventos
            │   └── dto/
            │       └── mail.events.controller.ts
            ├── common/
            │   └── templates/        # Templates de email
            │       ├── welcome.pug
            │       └── loan-confirmation.pug
            └── mail.module.ts        # Módulo de email
```

### Camadas:

1. **Domain**: Lógica de negócio pura (EmailDispatcherService)
2. **Application**: Casos de uso que orquestram o domínio
3. **Infrastructure**: Adaptadores externos (controladores, templates)

---

## ⚡ Funcionalidades

### Eventos Suportados

O serviço escuta os seguintes eventos na fila `mail_queue`:

| Evento | Descrição | Payload |
|--------|-----------|---------|
| `user.created` | Disparado quando um novo usuário se registra | `{ email, name }` |
| `loan.created` | Disparado quando um empréstimo é confirmado | `{ email, bookTitle }` |

### Templates de Email

- **Boas-vindas**: Email personalizado com nome do usuário
- **Confirmação de Empréstimo**: Notificação com título do livro

Todos os templates são responsivos e incluem:
- Design moderno e limpo
- Compatibilidade com clientes de email
- Footer com copyright dinâmico
- Estilos inline para máxima compatibilidade

---

## 📦 Instalação

### Pré-requisitos

- **Node.js** >= 18.x
- **NPM** ou **Yarn**
- **RabbitMQ** rodando localmente ou em Docker
- Conta em um provedor SMTP (Brevo, Gmail, SendGrid, etc.)

### Clonar o Repositório

```bash
git clone <seu-repositorio>
cd mail-service
```

### Instalar Dependências

```bash
npm install
```

ou

```bash
yarn install
```

---

## ⚙️ Configuração

### 1. Configurar RabbitMQ com Docker

Crie um arquivo `docker-compose.yml`:

```yaml
version: "3.9"
services:
  rabbitmq:
    image: rabbitmq:3-management
    container_name: rabbitmq_mail_service
    ports:
      - "5672:5672"       # Porta AMQP
      - "15672:15672"     # Interface de gerenciamento
    environment:
      RABBITMQ_DEFAULT_USER: guest
      RABBITMQ_DEFAULT_PASS: guest
```

Iniciar o container:

```bash
docker-compose up -d
```

Acessar o painel de gerenciamento: http://localhost:15672
- Usuário: `guest`
- Senha: `guest`

### 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# RabbitMQ
RABBITMQ_URL=amqp://guest:guest@localhost:5672

# SMTP - Brevo (Sendinblue)
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=587
SMTP_USER=seu_email@brevo.com
SMTP_PASS=sua_senha_brevo
MAIL_FROM=noreply@biblioteca.com
```

#### Configuração Alternativa - Gmail

Se preferir usar Gmail:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu_email@gmail.com
SMTP_PASS=sua_senha_de_aplicativo
MAIL_FROM=seu_email@gmail.com
```

> ⚠️ **Importante**: Para Gmail, você precisa gerar uma "Senha de App" nas configurações de segurança da sua conta Google.

---

## 🚀 Execução

### Modo Desenvolvimento

```bash
npm run dev
```

ou

```bash
npm run start:debug
```

### Modo Produção

```bash
# Build
npm run build

# Executar
npm run start:prod
```

### Logs Esperados

Ao iniciar, você deve ver:

```
📡 Mail Service conectado ao RabbitMQ e ouvindo fila mail_queue
Variáveis carregadas:
  host: smtp-relay.brevo.com
  port: 587
  user: seu_email@brevo.com
  pass: ***
  from: noreply@biblioteca.com
```

Quando um evento é recebido:

```
📩 Evento user.created recebido: { email: 'usuario@exemplo.com', name: 'João Silva' }
Email enviado: { accepted: [ 'usuario@exemplo.com' ], messageId: '<...>' }
```

---

## 📁 Estrutura do Projeto

```
mail-service/
├── src/
│   ├── main.ts                                    # Bootstrap da aplicação
│   ├── app.module.ts                              # Módulo principal
│   ├── app.controller.ts                          # Controlador HTTP (opcional)
│   ├── app.service.ts                             # Serviço de aplicação
│   └── modules/
│       └── mail/
│           ├── aplications/
│           │   └── use-cases/
│           │       ├── send-welcome-email.use-case.ts
│           │       └── send-loan-confirmation-email.use-case.ts
│           ├── domain/
│           │   └── services/
│           │       └── nodemail.service.ts         # Serviço de envio de email
│           └── infrastructure/
│               ├── controllers/
│               │   └── dto/
│               │       └── mail.events.controller.ts
│               ├── common/
│               │   └── templates/
│               │       ├── welcome.pug
│               │       └── loan-confirmation.pug
│               └── mail.module.ts
├── test/                                          # Testes E2E
├── .env                                           # Variáveis de ambiente
├── package.json                                   # Dependências
├── tsconfig.json                                  # Configuração TypeScript
└── nest-cli.json                                  # Configuração NestJS
```

---

## 📨 Eventos Suportados

### 1. user.created

**Descrição**: Enviado quando um novo usuário se cadastra no sistema.

**Payload:**
```json
{
  "email": "usuario@exemplo.com",
  "name": "João Silva"
}
```

**Template**: `welcome.pug`

**Assunto**: "Bem-vindo à Library-Service"

---

### 2. loan.created

**Descrição**: Enviado quando um empréstimo de livro é confirmado.

**Payload:**
```json
{
  "email": "usuario@exemplo.com",
  "bookTitle": "Clean Code"
}
```

**Template**: `loan-confirmation.pug`

**Assunto**: "Confirmação de Empréstimo"

---

## 🎨 Personalização de Templates

Os templates estão localizados em `src/modules/mail/infrastructure/common/templates/`.

### Exemplo: Criar um Novo Template

1. **Criar o arquivo** `new-template.pug`:

```pug
doctype html
html
  head
    style.
      body {
        font-family: Arial, sans-serif;
        background: #f4f4f4;
      }
      .email-wrapper {
        max-width: 600px;
        margin: 30px auto;
        background: #fff;
        padding: 20px;
        border-radius: 8px;
      }
  body
    .email-wrapper
      h1 Olá, #{userName}!
      p Sua mensagem personalizada aqui.
```

2. **Criar o Use Case** `send-new-notification.use-case.ts`:

```typescript
import { Injectable } from "@nestjs/common";
import { EmailDispatcherService } from "../../domain/services/nodemail.service";

@Injectable()
export class DispatchNewNotificationUseCase {
  constructor(private readonly emailDispatcher: EmailDispatcherService) {}

  async perform(userEmail: string, userName: string) {
    await this.emailDispatcher.dispatchWithTemplate(
      userEmail,
      "Assunto do Email",
      "new-template",
      { userName }
    );
  }
}
```

3. **Registrar no módulo** `mail.module.ts`:

```typescript
import { DispatchNewNotificationUseCase } from '../aplications/use-cases/send-new-notification.use-case';

@Module({
  providers: [
    // ...outros providers
    DispatchNewNotificationUseCase,
  ],
})
export class EmailModule {}
```

4. **Adicionar listener no controller** `mail.events.controller.ts`:

```typescript
@EventPattern("new.event")
async processNewEvent(@Payload() eventPayload: any) {
  console.log("📩 Evento new.event recebido:", eventPayload);
  await this.dispatchNewNotification.perform(eventPayload.email, eventPayload.userName);
}
```

---

## 🧪 Testes

### Executar Testes Unitários

```bash
npm run test
```

### Executar Testes E2E

```bash
npm run test:e2e
```

### Coverage

```bash
npm run test:cov
```

---

## 🐛 Troubleshooting

### Erro: "Connection refused" ao conectar no RabbitMQ

**Solução:**
- Verifique se o RabbitMQ está rodando: `docker ps`
- Confirme a URL no `.env`: `RABBITMQ_URL=amqp://guest:guest@localhost:5672`

### Erro: "Invalid login" ao enviar email

**Solução:**
- Confirme suas credenciais SMTP no `.env`
- Para Gmail, use uma "Senha de App" em vez da senha normal
- Teste suas credenciais SMTP em https://www.smtper.net/

### Emails não estão sendo enviados

**Solução:**
- Verifique os logs do console
- Confirme que os eventos estão chegando na fila `mail_queue`
- Teste manualmente enviando um evento via Postman/Insomnia

---

## 📝 Scripts Disponíveis

```bash
npm run build          # Compilar o projeto
npm run format         # Formatar código com Prettier
npm run start          # Iniciar em modo normal
npm run dev            # Iniciar em modo watch (desenvolvimento)
npm run start:debug    # Iniciar em modo debug
npm run start:prod     # Iniciar em modo produção
npm run lint           # Executar ESLint
npm run test           # Executar testes unitários
npm run test:watch     # Executar testes em modo watch
npm run test:cov       # Gerar relatório de cobertura
npm run test:e2e       # Executar testes end-to-end
```

---

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto está sob a licença UNLICENSED - veja o arquivo LICENSE para mais detalhes.

---

## 👨‍💻 Autor

Desenvolvido com ❤️ para demonstração de arquitetura de microsserviços.

---

## 📚 Recursos Adicionais

- [Documentação NestJS](https://docs.nestjs.com/)
- [Nodemailer](https://nodemailer.com/)
- [RabbitMQ](https://www.rabbitmq.com/documentation.html)
- [Pug Template Engine](https://pugjs.org/)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

---

**Versão:** 0.0.1  
**Última Atualização:** 2025
