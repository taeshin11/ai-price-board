import type { AIModel, Provider } from '@/types/tool';
import modelsData from '@/data/models-fallback.json';
import providersData from '@/data/providers-fallback.json';

export function getAllModels(): AIModel[] {
  return modelsData as AIModel[];
}

export function getModelBySlug(slug: string): AIModel | undefined {
  return (modelsData as AIModel[]).find(m => m.slug === slug);
}

export function getModelsByProvider(providerSlug: string): AIModel[] {
  return (modelsData as AIModel[]).filter(m => m.provider === providerSlug);
}

export function getAllProviders(): Provider[] {
  return providersData as Provider[];
}

export function getProviderBySlug(slug: string): Provider | undefined {
  return (providersData as Provider[]).find(p => p.slug === slug);
}
