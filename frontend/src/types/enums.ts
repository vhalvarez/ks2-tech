export const HouseStatus = {
  AVAILABLE: 'available',
  SOLD: 'sold'
} as const;

export type HouseStatus = typeof HouseStatus[keyof typeof HouseStatus];

export const UserStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive'
} as const;

export type UserStatus = typeof UserStatus[keyof typeof UserStatus];

export const HOUSE_STATUS_LABELS: Record<string, string> = {
  [HouseStatus.AVAILABLE]: 'Disponible',
  [HouseStatus.SOLD]: 'Vendido'
};

export const USER_STATUS_LABELS: Record<string, string> = {
  [UserStatus.ACTIVE]: 'Activo',
  [UserStatus.INACTIVE]: 'Inactivo'
};
