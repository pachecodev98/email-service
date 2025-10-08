import { Test, TestingModule } from '@nestjs/testing';
import { ApplicationController } from './app.controller';
import { ApplicationService } from './app.service';

describe('ApplicationController', () => {
  let applicationController: ApplicationController;

  beforeEach(async () => {
    const testModule: TestingModule = await Test.createTestingModule({
      controllers: [ApplicationController],
      providers: [ApplicationService],
    }).compile();

    applicationController = testModule.get<ApplicationController>(ApplicationController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(applicationController.fetchGreetingMessage()).toBe('Hello World!');
    });
  });
});
