import { draftMode } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export default async function middleware(request: NextRequest) {
  const response = NextResponse.next();

  const shouldSetDraftMode = request.nextUrl.searchParams.get("draft");

  if (shouldSetDraftMode === "true") {
    (await draftMode()).enable();
  }

  response.headers.set(
    "x-draft-mode",
    (await draftMode()).isEnabled ? "enabled" : "disabled"
  );

  return response;
}

export const runtime = "nodejs";

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|workflow-preview/.*/diff).*)",
  ],
};
