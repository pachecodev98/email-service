import { Injectable } from '@nestjs/common';

@Injectable()
export class ApplicationService {
  retrieveGreeting(): string {
    return 'Hello World!';
  }
}
