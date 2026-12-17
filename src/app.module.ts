import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { configurations } from './config/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmDbConfig } from './config/typeorm-db-config';
import { UserModule } from './modules/user/user.module';
import { CreatorProfileModule } from './modules/creator-profile/creator-profile.module';
import { AuthModule } from './modules/auth/auth.module';
import { SocialPageModule } from './modules/social-page/social-page.module';
import { PageSnapshotModule } from './modules/page-snapshot/page-snapshot.module';
import { ContentItemModule } from './modules/content-item/content-item.module';
import { ContentMetricSnapshotModule } from './modules/content-metric-snapshot/content-metric-snapshot.module';
import { AnalysisRunModule } from './modules/analysis-run/analysis-run.module';
import { MetricResultModule } from './modules/metric-result/metric-result.module';
import { InsightModule } from './modules/insight/insight.module';
import { RecommendationModule } from './modules/recommendation/recommendation.module';
import { RecommendationFeedbackModule } from './modules/recommendation-feedback/recommendation-feedback.module';
import { AdminModule } from './modules/admin/admin.module';
import { AnalysisEngineModule } from './modules/analysis-engine/analysis-engine.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load : configurations
    }),

    TypeOrmModule.forRootAsync({
      useClass: TypeOrmDbConfig,
      inject: [ConfigService],
    }),

    UserModule,

    CreatorProfileModule,

    AuthModule,

    SocialPageModule,

    PageSnapshotModule,

    ContentItemModule,

    ContentMetricSnapshotModule,

    AnalysisRunModule,

    MetricResultModule,

    InsightModule,

    RecommendationModule,

    RecommendationFeedbackModule,

    AdminModule,

    AnalysisEngineModule,

  ],

})
export class AppModule {}
