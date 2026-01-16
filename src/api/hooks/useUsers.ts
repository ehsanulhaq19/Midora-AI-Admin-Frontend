import { useQuery } from "@tanstack/react-query";
import * as usersApi from "@/api/users/usersApi";
import type { UsersRequestParams, UserItem } from "@/api/users/types";

/**
 * Fetch users with optional server params and client-side last-7-days filtering
 */
export const useUsers = (
  params?: UsersRequestParams & { last7days?: boolean }
) => {
  const { last7days, ...apiParams } = params || {};

  return useQuery({
    queryKey: ["users", apiParams, last7days],
    queryFn: async () => {
      const res = await usersApi.getUsers(apiParams);
      let items: UserItem[] = res.data.data;

      return {
        success: res.success,
        items,
        meta: {
          total: res.data.total,
          page: res.data.page,
          limit: res.data.limit,
          total_pages: res.data.total_pages,
        },
      };
    },
    retry: 1,
  });
};
