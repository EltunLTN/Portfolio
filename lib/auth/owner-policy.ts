export type VerifiedIdentity = {
  email: string;
  displayName: string;
  fullName: string | null;
};

export type OwnerPolicyResult =
  | { ok: true; user: VerifiedIdentity }
  | { ok: false; status: 401 | 403 | 503; reason: string };

export function normalizeOwnerEmail(value: string | undefined | null): string {
  return value?.trim().toLowerCase() ?? "";
}

export function authorizeOwnerIdentity(
  user: VerifiedIdentity | null,
  configuredOwnerEmail: string | undefined | null,
): OwnerPolicyResult {
  if (!user) {
    return {
      ok: false,
      status: 401,
      reason: "Sign in with the configured owner account to continue.",
    };
  }
  const ownerEmail = normalizeOwnerEmail(configuredOwnerEmail);
  if (!ownerEmail) {
    return {
      ok: false,
      status: 503,
      reason: "Owner access has not been configured.",
    };
  }
  if (normalizeOwnerEmail(user.email) !== ownerEmail) {
    return {
      ok: false,
      status: 403,
      reason: "This account is not permitted to manage the archive.",
    };
  }
  return { ok: true, user };
}

export function canReadArchiveRecord(published: boolean): boolean {
  return published;
}

export function canWriteArchive(
  user: VerifiedIdentity | null,
  configuredOwnerEmail: string | undefined | null,
): boolean {
  return authorizeOwnerIdentity(user, configuredOwnerEmail).ok;
}
