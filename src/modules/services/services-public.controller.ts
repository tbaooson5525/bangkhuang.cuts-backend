import { Controller, Get } from '@nestjs/common';
import { ServicesService } from './services.service.js';

@Controller('services')
export class ServicesPublicController {
  constructor(private servicesService: ServicesService) {}

  @Get()
  async getAll() {
    const services = await this.servicesService.getAll();
    return services
      .filter((s) => s.isActive)
      .map(({ id, name, description, price }) => ({
        id,
        name,
        description,
        price,
      }));
  }
}
