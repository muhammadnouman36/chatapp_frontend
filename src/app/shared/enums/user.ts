export enum UserRole {
  DEFAULT = 'default',
  PREMIUM = 'premium',
  NORMAL = 'normal'
}

// Optional: All roles as array (for dropdowns, validations, etc.)
export const ALL_USER_ROLES: UserRole[] = [
  UserRole.DEFAULT,
  UserRole.PREMIUM,
  UserRole.NORMAL
];