import { Injectable } from '@nestjs/common';

import { CreateRecommendationDto } from 'src/modules/recommendation/dto/create-recommendation.dto';
import { RecommendationPriority } from 'src/modules/recommendation/enums/recommendation-priority.enum';

@Injectable()
export class RecommendationOptimizerService {
  private readonly MAX_RECOMMENDATIONS = 8;

  private readonly PRIORITY_WEIGHT: Record<RecommendationPriority, number> = {
    [RecommendationPriority.CRITICAL]: 4,
    [RecommendationPriority.HIGH]: 3,
    [RecommendationPriority.MEDIUM]: 2,
    [RecommendationPriority.LOW]: 1,
  };

  optimize(
    recommendations: CreateRecommendationDto[],
  ): CreateRecommendationDto[] {
    const normalized = recommendations.map((recommendation) => ({
      ...recommendation,
      priority: recommendation.priority ?? RecommendationPriority.MEDIUM,
    }));

    const unique = this.removeDuplicates(normalized);
    const prioritized = this.sortByPriority(unique);
    const filtered = this.removeOverlappingRecommendations(prioritized);

    return filtered.slice(0, this.MAX_RECOMMENDATIONS);
  }

  private removeDuplicates(
    recommendations: CreateRecommendationDto[],
  ): CreateRecommendationDto[] {
    const unique = new Map<string, CreateRecommendationDto>();

    for (const recommendation of recommendations) {
      const key = [
        recommendation.category,
        recommendation.title.trim().toLowerCase(),
      ].join(':');

      const existing = unique.get(key);

      if (
        !existing ||
        this.getPriorityWeight(recommendation.priority) >
          this.getPriorityWeight(existing.priority)
      ) {
        unique.set(key, recommendation);
      }
    }

    return Array.from(unique.values());
  }

  private sortByPriority(
    recommendations: CreateRecommendationDto[],
  ): CreateRecommendationDto[] {
    return [...recommendations].sort(
      (a, b) =>
        this.getPriorityWeight(b.priority) - this.getPriorityWeight(a.priority),
    );
  }

  private removeOverlappingRecommendations(
    recommendations: CreateRecommendationDto[],
  ): CreateRecommendationDto[] {
    const selected: CreateRecommendationDto[] = [];

    const selectedTitles = new Set<string>();

    for (const recommendation of recommendations) {
      const title = recommendation.title.trim().toLowerCase();

      if (selectedTitles.has(title)) {
        continue;
      }

      selected.push(recommendation);
      selectedTitles.add(title);
    }

    return selected;
  }

  private getPriorityWeight(priority?: RecommendationPriority): number {
    return this.PRIORITY_WEIGHT[priority ?? RecommendationPriority.MEDIUM];
  }
}
