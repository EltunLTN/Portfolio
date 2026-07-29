import { ownerApiGuard } from "@/lib/auth/owner";
import { getTmdbMovieDetails } from "@/lib/films/tmdb";
import { ProviderRequestError } from "@/lib/http/server-fetch";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const unauthorized = await ownerApiGuard();
  if (unauthorized) return unauthorized;
  const { id } = await params;
  try {
    return Response.json({ result: await getTmdbMovieDetails(id) });
  } catch (error) {
    const status =
      error instanceof ProviderRequestError && error.status
        ? error.status
        : 502;
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "TMDB details could not be loaded.",
      },
      { status },
    );
  }
}
