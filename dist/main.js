import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import 'reflect-metadata';
import { VersioningType } from '@nestjs/common';
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.enableVersioning({ type: VersioningType.URI });
    await app.listen(3000);
    app.enableVersioning({
        type: VersioningType.HEADER,
        header: 'X-Api-Version',
    });
}
await bootstrap();
//# sourceMappingURL=main.js.map