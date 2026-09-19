const ROCKETLANE_ORIGIN = "https://rocketlane-governance-case-study.vercel.app";
const PORTFOLIO_PATH = "/rocketlane-governence-agent";
const ROOT_ASSET_PATHS = ["/_next/", "/figma/", "/case-study/"] as const;

function namespaceAssetPaths(html: string) {
  return ROOT_ASSET_PATHS.reduce(
    (document, assetPath) =>
      document
        .replaceAll(`"${assetPath}`, `"${PORTFOLIO_PATH}${assetPath}`)
        .replaceAll(`'${assetPath}`, `'${PORTFOLIO_PATH}${assetPath}`),
    html,
  );
}

async function fetchRocketlane(request: Request) {
  const requestUrl = new URL(request.url);
  const upstreamUrl = new URL("/", ROCKETLANE_ORIGIN);
  upstreamUrl.search = requestUrl.search;

  return fetch(upstreamUrl, {
    headers: {
      accept: request.headers.get("accept") ?? "text/html",
      "accept-language": request.headers.get("accept-language") ?? "en",
    },
    next: { revalidate: 60 },
  });
}

export async function GET(request: Request) {
  const upstreamResponse = await fetchRocketlane(request);
  const html = await upstreamResponse.text();

  return new Response(namespaceAssetPaths(html), {
    status: upstreamResponse.status,
    headers: {
      "content-type": upstreamResponse.headers.get("content-type") ?? "text/html; charset=utf-8",
      "cache-control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}

export async function HEAD(request: Request) {
  const upstreamResponse = await fetchRocketlane(request);

  return new Response(null, {
    status: upstreamResponse.status,
    headers: {
      "content-type": upstreamResponse.headers.get("content-type") ?? "text/html; charset=utf-8",
      "cache-control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
