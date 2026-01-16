import { makeApiCall } from '@/api/mixinApi/api'
import type { UsersRequestParams, UsersResponse } from './types'

export const getUsers = async (params?: UsersRequestParams): Promise<UsersResponse> => {
  return makeApiCall<UsersResponse>({
    url: 'admin/users',
    method: 'GET',
    params,
  })
}
