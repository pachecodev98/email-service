import { Module } from '@nestjs/common';
import { MessageBrokerEventsHandler } from './controllers/dto/mail.events.controller';
import { EmailDispatcherService } from '../domain/services/nodemail.service';
import { DispatchWelcomeNotificationUseCase } from '../aplications/use-cases/send-welcome-email.use-case';
import { DispatchLoanVerificationNotificationUseCase } from '../aplications/use-cases/send-loan-confirmation-email.use-case';

@Module({
  controllers: [MessageBrokerEventsHandler],
  providers: [
    EmailDispatcherService,
    DispatchWelcomeNotificationUseCase,
    DispatchLoanVerificationNotificationUseCase,
  ],
})
export class EmailModule {}
