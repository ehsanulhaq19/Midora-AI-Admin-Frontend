/**
 * useModelConfiguration Hook
 * Manages state and API calls for model configuration
 */

import { useState, useCallback } from "react";
import {
  getServiceProviders,
  updateAiModel,
  updateServiceProvider,
} from "@/api/model-configuration/model-configuration-api";
import { AiServiceProvider, RelatedModel } from "@/api/model-configuration/types";
import { checkErrorHasMessage } from "@/api/mixinApi/api";

interface UseModelConfigurationReturn {
  providers: AiServiceProvider[];
  loading: boolean;
  error: string | null;
  fetchProviders: () => Promise<void>;
  toggleModelStatus: (providerUuid: string, model: RelatedModel) => Promise<void>;
  updateProviderSettings: (uuid: string, data: any) => Promise<void>;
}

export const useModelConfiguration = (): UseModelConfigurationReturn => {
  const [providers, setProviders] = useState<AiServiceProvider[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProviders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getServiceProviders();
      if (response.success && response.data) {
        setProviders(response.data);
      } else {
        setError("Failed to fetch providers");
      }
    } catch (err) {
      const message = checkErrorHasMessage(err)
        ? err.message
        : "An error occurred";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleModelStatus = useCallback(
    async (providerUuid: string, model: RelatedModel) => {
      try {
        setError(null);
        const response = await updateAiModel(model.uuid, {
          is_active: !model.is_active,
        });

        if (response.success) {
          // Update local state
          setProviders((prevProviders) =>
            prevProviders.map((provider) =>
              provider.uuid === providerUuid
                ? {
                    ...provider,
                    related_models: provider.related_models.map((m) =>
                      m.uuid === model.uuid
                        ? { ...m, is_active: !m.is_active }
                        : m
                    ),
                  }
                : provider
            )
          );
        }
      } catch (err) {
        const message = checkErrorHasMessage(err)
          ? err.message
          : "Failed to update model";
        setError(message);
      }
    },
    []
  );

  const updateProviderSettings = useCallback(
    async (uuid: string, data: any) => {
      try {
        setError(null);
        const response = await updateServiceProvider(uuid, data);

        if (response.success) {
          // Update local state
          setProviders((prevProviders) =>
            prevProviders.map((provider) =>
              provider.uuid === uuid ? response.data : provider
            )
          );
        }
      } catch (err) {
        const message = checkErrorHasMessage(err)
          ? err.message
          : "Failed to update provider";
        setError(message);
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
    updateProviderSettings,
  };
};

