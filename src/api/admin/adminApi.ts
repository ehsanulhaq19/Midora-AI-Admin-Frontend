import { makeApiCall } from "../mixinApi/api";
import { GetAdminQueryParams, GetAdminResponse } from "./adminTypes";

export const getAdmins = async (
  params?: GetAdminQueryParams,
): Promise<GetAdminResponse> => {
  return makeApiCall<GetAdminResponse>({
    url: "admin/admins",
    method: "GET",
    params,
  });
};
