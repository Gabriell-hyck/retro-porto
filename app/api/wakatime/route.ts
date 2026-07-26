import { NextResponse } from 'next/server';

export async function GET() {
  const apiKey = process.env.WAKATIME_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: 'WAKATIME_API_KEY environment variable is not set' },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      'https://wakatime.com/api/v1/users/current/stats/last_7_days',
      {
        headers: {
          Authorization: `Basic ${Buffer.from(apiKey).toString('base64')}`,
        },
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: `WakaTime API error: ${response.status} ${response.statusText}` },
        { status: response.status }
      );
    }

    const data = await response.json();

    const totalSeconds = data.data.total_seconds || 0;
    const languages = (data.data.languages || []).slice(0, 5);

    return NextResponse.json({
      hours: Math.floor(totalSeconds / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      languages: languages.map((lang: any) => ({
        name: lang.name,
        percent: lang.percent,
        total_seconds: lang.total_seconds,
      })),
    });
  } catch (error) {
    console.error('Failed to fetch WakaTime stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch WakaTime stats' },
      { status: 500 }
    );
  }
}
