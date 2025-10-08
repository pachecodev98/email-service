import { Injectable } from "@nestjs/common";
import { EmailDispatcherService } from "../../domain/services/nodemail.service";

@Injectable()
export class DispatchWelcomeNotificationUseCase {
  constructor(private readonly emailDispatcher: EmailDispatcherService) {}

  async perform(userEmail: string, userName: string) {
    const htmlContent = `<h1>Bem-vindo, ${userName}!</h1><p>Obrigado por se cadastrar em nossa biblioteca 🚀</p>`;
    await this.emailDispatcher.dispatchWithTemplate(
        userEmail,
    "Bem-vindo à Library-Service",
    "welcome",
    { name: userName }
);

  }
}
