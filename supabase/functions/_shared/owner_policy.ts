// Fail-closed owner resolution shared by Ses Merkezi admin Edge Functions.
export async function soleOwnerUserId(db: any): Promise<string | null> {
  const { data, error } = await db.from("org_memberships")
    .select("user_id,role:org_roles!org_memberships_role_id_fkey(code,is_admin_role,active)")
    .eq("active", true);
  if (error || !Array.isArray(data)) return null;
  const owners = [...new Set((data ?? []).filter((row: any) => {
    const role = Array.isArray(row.role) ? row.role[0] : row.role;
    return typeof row.user_id === "string"
      && role?.code === "owner"
      && role?.is_admin_role === true
      && role?.active === true;
  }).map((row: any) => String(row.user_id)))];
  return owners.length === 1 ? owners[0] : null;
}
export async function isOwner(db: any, userId: string): Promise<boolean> {
  return !!userId && (await soleOwnerUserId(db)) === userId;
}
