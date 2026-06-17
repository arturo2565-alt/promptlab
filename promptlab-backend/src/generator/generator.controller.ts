import { Body, Controller, Post } from '@nestjs/common';
import { GenerateContentDto } from './dto/generate-content.dto';
import { GeneratedContentDto } from './dto/generated-content.dto';
import { GeneratorService } from './generator.service';

@Controller('generator')
export class GeneratorController {
  constructor(private readonly generatorService: GeneratorService) {}

  @Post('generate')
  generate(@Body() dto: GenerateContentDto): Promise<GeneratedContentDto> {
    return this.generatorService.generate(dto);
  }
}
