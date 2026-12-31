import snapshot from "../data/videos.json";

export const channelUrl = "https://www.youtube.com/@kobetutors";

// The channel ID without its "UC" prefix. YouTube keeps automatic playlists
// under the same ID: UULF… holds regular videos and UUSH… holds Shorts.
const CHANNEL = "Ym6A9X1sf7QAo6Ja57Qg8w";
const playlists = { videos: `UULF${CHANNEL}`, shorts: `UUSH${CHANNEL}` };

export type VideoKind = keyof typeof playlists;
export interface Video {
  id: string;
  title: string;
  published: string;
  thumbnail: string;
}

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const decode = (s: string) =>
  s.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (match, hex, dec, name) =>
    hex ? String.fromCodePoint(parseInt(hex, 16))
    : dec ? String.fromCodePoint(Number(dec))
    : entities[name] ?? match);

async function get(url: string, init?: RequestInit, attempts = 3): Promise<Response> {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { ...init, signal: AbortSignal.timeout(10_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
      return res;
    } catch (error) {
      if (i >= attempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * i));
    }
  }
}

/** Full-size thumbnail (portrait for Shorts), or the smaller one every video has. */
async function findThumbnail(id: string, kind: VideoKind): Promise<string> {
  const base = `https://i.ytimg.com/vi/${id}`;
  const best = `${base}/${kind === "shorts" ? "oardefault" : "maxresdefault"}.jpg`;
  try {
    await get(best, { method: "HEAD" }, 1);
    return best;
  } catch {
    return `${base}/hqdefault.jpg`;
  }
}

async function fetchFeed(kind: VideoKind, limit: number): Promise<Video[]> {
  const res = await get(`https://www.youtube.com/feeds/videos.xml?playlist_id=${playlists[kind]}`);
  const entries = (await res.text()).match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  const field = (entry: string, tag: string) =>
    entry.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1] ?? "";

  const videos = entries
    .map((entry) => ({
      id: field(entry, "yt:videoId"),
      title: decode(field(entry, "title")),
      published: field(entry, "published"),
    }))
    .filter((v) => v.id && v.title && v.published)
    .sort((a, b) => Date.parse(b.published) - Date.parse(a.published))
    .slice(0, limit);
  if (videos.length === 0) throw new Error(`No ${kind} found in the YouTube feed`);

  return Promise.all(videos.map(async (v) => ({ ...v, thumbnail: await findThumbnail(v.id, kind) })));
}

/**
 * Newest uploads, fetched while the site builds. If YouTube is unreachable, use
 * the saved copy in src/data/videos.json so the build still succeeds. Scheduled
 * builds set YOUTUBE_STRICT and fail instead, which leaves the live site as is.
 */
export async function getVideos(kind: VideoKind, limit: number): Promise<Video[]> {
  try {
    return await fetchFeed(kind, limit);
  } catch (error) {
    if (process.env.YOUTUBE_STRICT) throw error;
    console.warn(`[youtube] Using saved ${kind}:`, error);
    return snapshot[kind].slice(0, limit);
  }
}
