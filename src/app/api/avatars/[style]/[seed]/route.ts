import { isAvatarStyleName } from "@/lib/avatar-options";
import { generateAvatarSvg } from "@/server/lib/avatar";

type RouteContext = {
  params: Promise<{ style: string; seed: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { style, seed } = await params;

  if (!isAvatarStyleName(style) || seed.length > 64) {
    return Response.json(
      { message: "Invalid avatar parameters" },
      { status: 400 },
    );
  }

  return new Response(generateAvatarSvg(style, seed), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
