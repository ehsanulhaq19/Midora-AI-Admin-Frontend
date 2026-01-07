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

