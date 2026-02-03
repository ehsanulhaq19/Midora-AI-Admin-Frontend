import { useQuery } from "@tanstack/react-query";
import * as adminApi from "@/api/admin/adminApi";
import type { GetAdminQueryParams, Admin } from "@/api/admin/adminTypes";

/**
 * Fetch payments with optional server-side filtering and pagination (admin only)
 */
export const useAdmins = (params?: GetAdminQueryParams) => {
  console.log("Fetching admins with params:", params);
  return useQuery({
    queryKey: ["admins", params],
    queryFn: async () => {
      const res = await adminApi.getAdmins(params);

      const items: Admin[] = res?.data?.data || [];

      return {
        success: res.success,
        items,
        meta: {
          page: res.data.page,
          limit: res.data.limit,
          total_records: res.data.total,
          total_pages: res.data.total_pages,
        },
      };
    },
    retry: 1,
  });
};
