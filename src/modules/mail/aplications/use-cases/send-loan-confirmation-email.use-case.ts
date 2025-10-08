import { Injectable } from "@nestjs/common";
import { EmailDispatcherService } from "../../domain/services/nodemail.service";

@Injectable()
export class DispatchLoanVerificationNotificationUseCase {
  constructor(private readonly emailDispatcher: EmailDispatcherService) {}

  async perform(recipientEmail: string, itemTitle: string) {
    return this.emailDispatcher.dispatchWithTemplate(
      recipientEmail,
      "Confirmação de Empréstimo",
      "loan-confirmation",
      { bookTitle: itemTitle }
    );
  }
}
