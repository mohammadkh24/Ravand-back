import { PartialType } from '@nestjs/swagger';
import { CreateAnalysisRunDto } from './create-analysis-run.dto';

export class UpdateAnalysisRunDto extends PartialType(CreateAnalysisRunDto) {}
