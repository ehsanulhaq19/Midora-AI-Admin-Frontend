/**
 * Model Configuration API Types
 * Defines request/response types for AI service providers and models
 */

export interface RelatedModel {
  uuid: string;
  model_name: string;
  is_active: boolean;
}

export interface AiServiceProvider {
  uuid: string;
  name: string;
  api_key: string;
  system_prompt: string | null;
  image_path: string | null;
  is_active: boolean;
  related_models: RelatedModel[];
  created_at: string;
  updated_at: string;
}

export interface GetServiceProvidersResponse {
  success: boolean;
  data: AiServiceProvider[];
}

export interface UpdateModelPayload {
  is_active: boolean;
}

export interface UpdateModelResponse {
  success: boolean;
  data: RelatedModel;
}

export interface UpdateServiceProviderPayload {
  api_key?: string;
  system_prompt?: string;
  is_active?: boolean;
}

export interface UpdateServiceProviderResponse {
  success: boolean;
  data: AiServiceProvider;
}

