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
  const response = await fetch('/api/wakatime');

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `WakaTime API error: ${response.status}`);
  }

  return response.json();
}
