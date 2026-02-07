/**
 * Model Configuration API
 * Handles API calls for AI service providers and models management
 */

import { makeApiCall } from "../mixinApi/api";
import {
  GetServiceProvidersResponse,
  UpdateModelPayload,
  UpdateModelResponse,
  UpdateServiceProviderPayload,
  UpdateServiceProviderResponse,
} from "./types";

/**
 * Get all AI service providers with their related models
 */
export const getServiceProviders = async (): Promise<GetServiceProvidersResponse> => {
  return makeApiCall<GetServiceProvidersResponse>({
    url: "admin/service-providers",
    method: "GET",
  });
};

/**
 * Update AI model activation status
 * @param modelUuid - Encoded UUID of the model
 * @param payload - Update data with is_active status
 */
export const updateAiModel = async (
  modelUuid: string,
  payload: UpdateModelPayload
): Promise<UpdateModelResponse> => {
  return makeApiCall<UpdateModelResponse>({
    url: `admin/models/${modelUuid}`,
    method: "PUT",
    data: payload,
  });
};

/**
 * Update AI service provider configuration
 * @param providerUuid - Encoded UUID of the service provider
 * @param payload - Update data with optional fields
 */
export const updateServiceProvider = async (
  providerUuid: string,
  payload: UpdateServiceProviderPayload
): Promise<UpdateServiceProviderResponse> => {
  return makeApiCall<UpdateServiceProviderResponse>({
    url: `admin/service-providers/${providerUuid}`,
    method: "PUT",
    data: payload,
  });
};

