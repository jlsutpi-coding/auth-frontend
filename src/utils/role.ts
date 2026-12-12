export const ROLE = {
  ADMIN: "admin",
  USER: "user",
  GUEST: "guest",
};

export const PERMISSIONS = {
  VIEW_DASHBOARD: "view_dashboard",
  VIEW_USERS: "view_users",
  EDIT_USERS: "edit_users",
  DELETE_USERS: "delete_users",
};

export const ROLE_PERMISSION: Record<string, string[]> = {
  [ROLE.ADMIN]: [
    PERMISSIONS.VIEW_USERS,
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.EDIT_USERS,
    PERMISSIONS.DELETE_USERS,
  ],
  [ROLE.USER]: [PERMISSIONS.VIEW_DASHBOARD],
  [ROLE.GUEST]: [],
};
