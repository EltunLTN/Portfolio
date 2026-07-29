import { getChatGPTUser, type ChatGPTUser } from "@/app/chatgpt-auth";
import { authorizeOwnerIdentity } from "./owner-policy";

export { normalizeOwnerEmail } from "./owner-policy";

export type OwnerAuthorization =
  | { ok: true; user: ChatGPTUser }
  | { ok: false; status: 401 | 403 | 503; reason: string };

export function authorizeOwner(
  user: ChatGPTUser | null,
  configuredOwnerEmail = process.env.ADMIN_OWNER_EMAIL,
): OwnerAuthorization {
  return authorizeOwnerIdentity(user, configuredOwnerEmail) as OwnerAuthorization;
}

export async function getOwnerAuthorization(): Promise<OwnerAuthorization> {
  return authorizeOwner(await getChatGPTUser());
}

export class OwnerAccessError extends Error {
  constructor(
    message: string,
    readonly status: 401 | 403 | 503,
  ) {
    super(message);
    this.name = "OwnerAccessError";
  }
}

export async function requireOwnerMutation(): Promise<ChatGPTUser> {
  const result = await getOwnerAuthorization();
  if (!result.ok) throw new OwnerAccessError(result.reason, result.status);
  return result.user;
}

export async function ownerApiGuard(): Promise<Response | null> {
  const result = await getOwnerAuthorization();
  if (result.ok) return null;
  return Response.json(
    {
      ok: false,
      code:
        result.status === 401
          ? "UNAUTHENTICATED"
          : result.status === 403
            ? "OWNER_ACCESS_DENIED"
            : "OWNER_CONFIGURATION_ERROR",
      message: result.reason,
    },
    { status: result.status },
  );
}
