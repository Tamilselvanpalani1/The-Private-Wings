import type { Access, FieldAccess, Where } from "payload";

type RoleUser = { role?: string } | null | undefined;
export const isAuthenticated: Access = ({ req }) => Boolean(req.user);
export const canEdit: Access = ({ req }) => {
  const user = req.user as RoleUser;
  return Boolean(user && ["admin", "editor"].includes(user.role || ""));
};
export const isAdmin: Access = ({ req }) =>
  (req.user as RoleUser)?.role === "admin";
export const isAdminField: FieldAccess = ({ req }) =>
  (req.user as RoleUser)?.role === "admin";
export const publishedOrEditor: Access = ({ req }) => {
  const user = req.user as RoleUser;
  return user && ["admin", "editor"].includes(user.role || "")
    ? true
    : { _status: { equals: "published" } };
};
export const publishedFlag: Access = ({ req }) => {
  const user = req.user as RoleUser;
  return user && ["admin", "editor"].includes(user.role || "")
    ? true
    : { published: { equals: true } };
};
export const confirmedEmptyLeg: Access = ({ req }) => {
  const user = req.user as RoleUser;
  return user && ["admin", "editor"].includes(user.role || "")
    ? true
    : {
        and: [
          { status: { equals: "available" } },
          { isIllustrative: { equals: false } },
        ] as Where[],
      };
};
