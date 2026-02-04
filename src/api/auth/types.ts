export type UserRole = 'user' | 'admin' | 'moderator'

export interface User {
    id: string
    email: string
    name: string
    role: UserRole
    avatar?: string
    bio?: string
    isActive: boolean
    emailVerified: boolean
    createdAt: Date
    updatedAt: Date
}

// API Request Types
export interface LoginRequest {
    email: string
    password: string
}

export interface RefreshTokenRequest {
    refresh_token: string
}

// API Response Types
export interface AuthTokens {
    access_token: string
    refresh_token: string
    token_type: string
}

export interface LoginResponse {
    success: boolean
    data: AuthTokens
}

export interface RefreshTokenResponse {
    success: boolean
    data: AuthTokens
}

export interface UserResponse {
    success: boolean
    data: User
}

export interface ForgotPasswordRequest {
    email: string
}

export interface ResetPasswordRequest {
    email: string
    otp_code: string
    new_password: string
}

export interface ForgotPasswordResponse {
    success: boolean
    data: {
        message: string
        email: string
    }
}

