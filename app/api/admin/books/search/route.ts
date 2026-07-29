import { ownerApiGuard } from "@/lib/auth/owner";
import { searchBooks } from "@/lib/books/search-books";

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
    return Response.json(await searchBooks(query));
  } catch {
    return Response.json(
      { error: "Book providers could not be reached right now." },
      { status: 502 },
    );
  }
}
