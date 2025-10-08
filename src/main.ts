import { NestFactory } from "@nestjs/core";
import { ApplicationModule } from "./app.module";
import { Transport, MicroserviceOptions } from "@nestjs/microservices";

async function initializeApplication() {
  const microserviceInstance = await NestFactory.createMicroservice(ApplicationModule, {
  transport: Transport.RMQ,
  options: {
    urls: [process.env.RABBITMQ_URL || "amqp://guest:guest@localhost:5672"],
    queue: "mail_queue",
    queueOptions: { durable: true },
  },
});


  await microserviceInstance.listen();
  console.log("📡 Mail Service conectado ao RabbitMQ e ouvindo fila mail_queue");
}

initializeApplication();
