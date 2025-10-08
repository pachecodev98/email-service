import { Injectable } from "@nestjs/common";
import * as nodemailer from "nodemailer";
import * as pug from "pug";
import { join } from "path";

@Injectable()
export class EmailDispatcherService {
  private mailTransportAgent;

  constructor() {
  console.log("Variáveis carregadas:", {
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS ? "***" : "undefined",
    from: process.env.MAIL_FROM,
  });

  this.mailTransportAgent = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp-relay.brevo.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}


async dispatchWithTemplate(
  recipientAddress: string,
  emailSubject: string,
  templateIdentifier: string,
  templateData: Record<string, any>,
) {
  const viewPath = join(process.cwd(), "src/modules/mail/infrastructure/common/templates", `${templateIdentifier}.pug`);
  const renderedHtml = pug.renderFile(viewPath, templateData);

  try {
    const dispatchResult = await this.mailTransportAgent.sendMail({
      from: `"Library Service" <${process.env.MAIL_FROM}>`,
      to: recipientAddress,
      subject: emailSubject,
      html: renderedHtml,
    });

    console.log("Email enviado:", dispatchResult);
    return dispatchResult;
  } catch (errorInstance) {
    console.error("Erro ao enviar email:", errorInstance);
    throw errorInstance;
  }
}

  }

