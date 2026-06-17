import { Injectable } from '@nestjs/common';
import { GenerateContentDto } from './dto/generate-content.dto';
import { GeneratedContentDto } from './dto/generated-content.dto';

@Injectable()
export class GeneratorService {
  // TODO: connect to the LLM provider and the prompt template library.
  generate(dto: GenerateContentDto): Promise<GeneratedContentDto> {
    void dto;
    throw new Error('GeneratorService.generate is not implemented yet');
  }
}
