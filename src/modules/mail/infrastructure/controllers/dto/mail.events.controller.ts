import { Controller } from "@nestjs/common";
import { EventPattern, Payload } from "@nestjs/microservices";
import { DispatchLoanVerificationNotificationUseCase } from "src/modules/mail/aplications/use-cases/send-loan-confirmation-email.use-case";
import { DispatchWelcomeNotificationUseCase } from "src/modules/mail/aplications/use-cases/send-welcome-email.use-case";

@Controller()
export class MessageBrokerEventsHandler {
  constructor(
    private readonly dispatchWelcomeNotification: DispatchWelcomeNotificationUseCase,
    private readonly dispatchLoanVerificationNotification: DispatchLoanVerificationNotificationUseCase,
  ) {}

  @EventPattern("user.created")
  async processNewUserEvent(@Payload() eventPayload: any) {
    console.log("📩 Evento user.created recebido:", eventPayload);
    await this.dispatchWelcomeNotification.perform(eventPayload.email, eventPayload.name);
  }

  @EventPattern("loan.created")
  async processNewLoanEvent(@Payload() eventPayload: any) {
    console.log("📩 Evento loan.created recebido:", eventPayload);
    await this.dispatchLoanVerificationNotification.perform(eventPayload.email, eventPayload.bookTitle);
  }
}
