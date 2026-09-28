import { NextResponse } from "next/server";

export const revalidate = 300; // Cache for 5 minutes

interface Activity {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username") || "Douzxy";

  try {
    const res = await fetch(`https://github.com/users/${username}/contributions`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      throw new Error(`GitHub responded with status: ${res.status}`);
    }

    const html = await res.text();

    // 1. Extract total count
    const matchTotal = html.match(/([0-9,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
    const total = matchTotal ? parseInt(matchTotal[1].replace(/,/g, ""), 10) : 0;

    // 2. Map tooltips by id to get exact daily counts
    const tooltipMap = new Map<string, number>();
    const tooltipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
    let tMatch;
    while ((tMatch = tooltipRegex.exec(html)) !== null) {
      const id = tMatch[1];
      const text = tMatch[2];
      const countMatch = text.match(/([0-9,]+)\s+contribution/i);
      const count = countMatch ? parseInt(countMatch[1].replace(/,/g, ""), 10) : 0;
      tooltipMap.set(id, count);
    }

    // 3. Extract days
    const days: Activity[] = [];
    const dayRegex =
      /<td[^>]+data-date="([0-9]{4}-[0-9]{2}-[0-9]{2})"[^>]+id="([^"]+)"[^>]+data-level="([0-4])"[^>]*>|<td[^>]+id="([^"]+)"[^>]+data-date="([0-9]{4}-[0-9]{2}-[0-9]{2})"[^>]+data-level="([0-4])"[^>]*>/g;
    let dMatch;
    while ((dMatch = dayRegex.exec(html)) !== null) {
      const date = dMatch[1] || dMatch[5];
      const id = dMatch[2] || dMatch[4];
      const level = parseInt(dMatch[3] || dMatch[6], 10) as 0 | 1 | 2 | 3 | 4;
      const count = tooltipMap.get(id) ?? (level > 0 ? level : 0);
      days.push({ date, count, level });
    }

    days.sort((a, b) => a.date.localeCompare(b.date));

    return NextResponse.json({
      total,
      contributions: days,
    });
  } catch (error) {
    console.error("Error fetching GitHub contributions directly:", error);

    // Fallback to jogruber API if direct scrape fails
    try {
      const fallbackRes = await fetch(
        `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
        { next: { revalidate: 300 } }
      );
      if (fallbackRes.ok) {
        const fallbackData = await fallbackRes.json();
        return NextResponse.json({
          total: fallbackData.total?.lastYear || 0,
          contributions: fallbackData.contributions || [],
        });
      }
    } catch (fbErr) {
      console.error("Fallback error:", fbErr);
    }

    return NextResponse.json(
      { error: "Failed to fetch contribution data", total: 0, contributions: [] },
      { status: 500 }
    );
  }
}
