import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { ApplicationModule } from './../src/app.module';

describe('ApplicationController (e2e)', () => {
  let applicationInstance: INestApplication<App>;

  beforeEach(async () => {
    const testingModuleFixture: TestingModule = await Test.createTestingModule({
      imports: [ApplicationModule],
    }).compile();

    applicationInstance = testingModuleFixture.createNestApplication();
    await applicationInstance.init();
  });

  it('/ (GET)', () => {
    return request(applicationInstance.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });
});
