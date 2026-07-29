import { ownerApiGuard } from "@/lib/auth/owner";
import { searchTmdbMovies } from "@/lib/films/tmdb";
import { ProviderRequestError } from "@/lib/http/server-fetch";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const unauthorized = await ownerApiGuard();
  if (unauthorized) return unauthorized;
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (query.length < 2) {
    return Response.json(
      { error: "Enter at least two characters." },
      { status: 400 },
    );
  }
  try {
    return Response.json({ results: await searchTmdbMovies(query) });
  } catch (error) {
    const status =
      error instanceof ProviderRequestError && error.status === 503 ? 503 : 502;
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "TMDB could not be reached right now.",
      },
      { status },
    );
  }
}
