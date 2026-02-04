// ===============================
// Pagination Types
// ===============================

export type PaginationData<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
};

export type PaginatedSuccessResponse<T> = {
  success: true;
  data: PaginationData<T>;
};

// ===============================
// User / Admin Types
// ===============================

export type UserType = "admin" | "user";

export type Admin = {
  uuid: string;
  encoded_uuid: string;
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  is_active: boolean;
  is_verified: boolean;
  is_onboarded: boolean;
  deleted_at: string | null;
  user_type: UserType;
  meta_data: Record<string, unknown> | null;
  profile_picture: string | null;
  language: string | null;
  created_at: string; // ISO datetime
  updated_at: string | null;
  active_plan: string | null;
  active_since: string | null;
  total_queries_consumed: number;
  recent_payment: string | null;
  recent_payment_status: string | null;
  active_subscription_status: string | null;
};

// ===============================
// Query Params
// ===============================

export type GetAdminQueryParams = {
  page?: number;
  limit?: number;
  status?: "active" | "inactive";
  order_by?: string; // e.g. "created_at"
};

// ===============================
// API Response
// ===============================

export type GetAdminResponse = PaginatedSuccessResponse<Admin>;
