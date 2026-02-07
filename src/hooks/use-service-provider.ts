'use client';

import { useState, useCallback } from 'react';
import {
  getServiceProviders,
  updateAiModel,
  updateServiceProvider,
} from '@/api/model-configuration/model-configuration-api';
import {
  AiServiceProvider,
  RelatedModel,
  UpdateServiceProviderPayload,
  UpdateModelPayload,
} from '@/api/model-configuration/types';
import { checkErrorHasMessage } from '@/api/mixinApi/api';

interface UseServiceProviderReturn {
  providers: AiServiceProvider[];
  loading: boolean;
  error: string | null;
  fetchProviders: () => Promise<void>;
  toggleModelStatus: (
    providerUuid: string,
    model: RelatedModel
  ) => Promise<void>;
  updateProvider: (
    uuid: string,
    data: UpdateServiceProviderPayload
  ) => Promise<void>;
}

/**
 * Custom hook for managing AI service providers and models
 * Handles fetching, updating providers and toggling model status
 */
export const useServiceProvider = (): UseServiceProviderReturn => {
  const [providers, setProviders] = useState<AiServiceProvider[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetch all service providers from API
   */
  const fetchProviders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getServiceProviders();

      if (response.success && response.data) {
        setProviders(Array.isArray(response.data) ? response.data : []);
      } else {
        setError('Failed to fetch service providers');
        setProviders([]);
      }
    } catch (err) {
      const message = checkErrorHasMessage(err) ? err.message : 'An error occurred';
      setError(message);
      setProviders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Toggle model activation status
   * Updates the model status and refreshes provider data
   */
  const toggleModelStatus = useCallback(
    async (providerUuid: string, model: RelatedModel) => {
      try {
        setError(null);
        const newStatus = !model.is_active;

        // Call API to update model status
        const response = await updateAiModel(model.uuid, {
          is_active: newStatus,
        });

        if (response.success) {
          // Update local state optimistically
          setProviders((prevProviders) =>
            prevProviders.map((provider) =>
              provider.uuid === providerUuid
                ? {
                    ...provider,
                    related_models: provider.related_models.map((m) =>
                      m.uuid === model.uuid
                        ? { ...m, is_active: newStatus }
                        : m
                    ),
                  }
                : provider
            )
          );
        } else {
          setError('Failed to update model status');
        }
      } catch (err) {
        const message = checkErrorHasMessage(err)
          ? err.message
          : 'Failed to update model status';
        setError(message);
      }
    },
    []
  );

  /**
   * Update service provider configuration
   * Updates provider settings like API key, system prompt, etc.
   */
  const updateProvider = useCallback(
    async (uuid: string, data: UpdateServiceProviderPayload) => {
      try {
        setError(null);
        const response = await updateServiceProvider(uuid, data);

        if (response.success) {
          // Update local state with new provider data
          setProviders((prevProviders) =>
            prevProviders.map((provider) =>
              provider.uuid === uuid
                ? { ...provider, ...data }
                : provider
            )
          );
        } else {
          setError('Failed to update service provider');
        }
      } catch (err) {
        const message = checkErrorHasMessage(err)
          ? err.message
          : 'Failed to update service provider';
        setError(message);
        throw err; // Re-throw for caller to handle
      }
    },
    []
  );

  return {
    providers,
    loading,
    error,
    fetchProviders,
    toggleModelStatus,
    updateProvider,
  };
};

