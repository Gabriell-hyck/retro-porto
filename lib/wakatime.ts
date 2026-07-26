export interface WakaTimeStats {
  hours: number;
  minutes: number;
  languages: Array<{
    name: string;
    percent: number;
    total_seconds: number;
  }>;
}

export async function fetchWakaTimeStats(): Promise<WakaTimeStats> {
  const apiKey = process.env.WAKATIME_API_KEY;

  if (!apiKey) {
    throw new Error('WAKATIME_API_KEY environment variable is not set');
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
      throw new Error(`WakaTime API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    const totalSeconds = data.data.total_seconds || 0;
    const languages = (data.data.languages || []).slice(0, 5);

    return {
      hours: Math.floor(totalSeconds / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      languages: languages.map((lang: any) => ({
        name: lang.name,
        percent: lang.percent,
        total_seconds: lang.total_seconds,
      })),
    };
  } catch (error) {
    console.error('Failed to fetch WakaTime stats:', error);
    throw error;
  }
}