import { google } from 'googleapis';

export type AnalyticsRange = '7d' | '30d' | '90d';

export interface Ga4SummaryMetrics {
  totalUsers: number;
  newUsers: number;
  returningUsers: number;
  sessions: number;
  pageViews: number;
  avgEngagementSeconds: number;
  conversions: number;
}

export interface Ga4DailyPoint {
  date: string;
  label: string;
  users: number;
  pageViews: number;
}

export interface Ga4PageRow {
  path: string;
  title: string;
  views: number;
  users: number;
  avgEngagementSeconds: number;
}

export interface Ga4BreakdownRow {
  name: string;
  sessions: number;
  users: number;
  sharePct: number;
}

export interface Ga4EventRow {
  name: string;
  count: number;
  users: number;
}

export interface Ga4NotConfiguredResponse {
  configured: false;
  measurementIdConfigured: boolean;
  missingEnv: string[];
  invalidPropertyId?: boolean;
  message: string;
}

export interface Ga4ConfiguredResponse {
  configured: true;
  measurementIdConfigured: boolean;
  range: AnalyticsRange;
  generatedAt: string;
  summary: Ga4SummaryMetrics;
  daily: Ga4DailyPoint[];
  topPages: Ga4PageRow[];
  trafficSources: Ga4BreakdownRow[];
  devices: Ga4BreakdownRow[];
  countries: Ga4BreakdownRow[];
  events: Ga4EventRow[];
}

export type Ga4AnalyticsResponse = Ga4NotConfiguredResponse | Ga4ConfiguredResponse;

const RANGE_START_MAP: Record<AnalyticsRange, string> = {
  '7d': '7daysAgo',
  '30d': '30daysAgo',
  '90d': '90daysAgo',
};

const GA4_READONLY_SCOPE = 'https://www.googleapis.com/auth/analytics.readonly';
const NUMERIC_PROPERTY_REGEX = /^\d+$/;
const GA4_MEASUREMENT_REGEX = /^G-[A-Z0-9]+$/i;
const CACHE_TTL_MS = 60_000;

const reportCache = new Map<AnalyticsRange, { expiresAt: number; data: Ga4ConfiguredResponse }>();

export function normalizeAnalyticsRange(input: unknown): AnalyticsRange {
  if (input === '7d' || input === '30d' || input === '90d') {
    return input;
  }
  return '30d';
}

export function getGa4ServerConfigStatus() {
  const measurementId = (process.env.VITE_GA4_MEASUREMENT_ID ?? '').trim();
  const propertyId = (process.env.GA4_PROPERTY_ID ?? '').trim();
  const clientEmail = (process.env.GA4_CLIENT_EMAIL ?? '').trim();
  const privateKeyRaw = (process.env.GA4_PRIVATE_KEY ?? '').trim();

  const missingEnv: string[] = [];
  if (!propertyId) missingEnv.push('GA4_PROPERTY_ID');
  if (!clientEmail) missingEnv.push('GA4_CLIENT_EMAIL');
  if (!privateKeyRaw) missingEnv.push('GA4_PRIVATE_KEY');

  const invalidPropertyId = Boolean(propertyId && !NUMERIC_PROPERTY_REGEX.test(propertyId));

  return {
    measurementIdConfigured: GA4_MEASUREMENT_REGEX.test(measurementId),
    propertyId,
    clientEmail,
    privateKey: privateKeyRaw.replace(/\\n/g, '\n'),
    missingEnv,
    invalidPropertyId,
    ready: missingEnv.length === 0 && !invalidPropertyId,
  };
}

function toNum(val: string | null | undefined): number {
  const n = Number(val ?? 0);
  return Number.isFinite(n) ? n : 0;
}

function formatGaDate(yyyymmdd: string): string {
  if (!/^\d{8}$/.test(yyyymmdd)) return yyyymmdd;
  const year = Number(yyyymmdd.slice(0, 4));
  const month = Number(yyyymmdd.slice(4, 6)) - 1;
  const day = Number(yyyymmdd.slice(6, 8));
  const dt = new Date(Date.UTC(year, month, day));
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}

function computeShare(rows: Array<{ name: string; sessions: number; users: number }>): Ga4BreakdownRow[] {
  const totalSessions = rows.reduce((sum, r) => sum + r.sessions, 0) || 1;
  return rows.map((r) => ({
    ...r,
    sharePct: Math.round((r.sessions / totalSessions) * 1000) / 10,
  }));
}

export async function fetchGa4AnalyticsReport(
  rangeInput: unknown,
  options: { bypassCache?: boolean } = {}
): Promise<Ga4AnalyticsResponse> {
  const range = normalizeAnalyticsRange(rangeInput);
  const cfg = getGa4ServerConfigStatus();

  if (!cfg.ready) {
    return {
      configured: false,
      measurementIdConfigured: cfg.measurementIdConfigured,
      missingEnv: cfg.missingEnv,
      invalidPropertyId: cfg.invalidPropertyId || undefined,
      message: cfg.invalidPropertyId
        ? 'GA4_PROPERTY_ID must be your numeric Google Analytics 4 Property ID (digits only, not the G- Measurement ID).'
        : 'Connect your Google Analytics 4 Data API service account credentials to stream live reports into this dashboard.',
    };
  }

  if (!options.bypassCache) {
    const cached = reportCache.get(range);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }
  }

  const auth = new google.auth.JWT({
    email: cfg.clientEmail,
    key: cfg.privateKey,
    scopes: [GA4_READONLY_SCOPE],
  });

  const analyticsData = google.analyticsdata({ version: 'v1beta', auth });
  const property = `properties/${cfg.propertyId}`;
  const dateRanges = [{ startDate: RANGE_START_MAP[range], endDate: 'today' }];

  const [
    summaryRes,
    dailyRes,
    pagesRes,
    sourcesRes,
    devicesRes,
    countriesRes,
    eventsRes,
  ] = await Promise.all([
    analyticsData.properties.runReport({
      property,
      requestBody: {
        dateRanges,
        metrics: [
          { name: 'totalUsers' },
          { name: 'newUsers' },
          { name: 'sessions' },
          { name: 'screenPageViews' },
          { name: 'userEngagementDuration' },
          { name: 'conversions' },
        ],
      },
    }),
    analyticsData.properties.runReport({
      property,
      requestBody: {
        dateRanges,
        dimensions: [{ name: 'date' }],
        metrics: [{ name: 'totalUsers' }, { name: 'screenPageViews' }],
        orderBys: [{ dimension: { dimensionName: 'date' } }],
        limit: '100',
      },
    }),
    analyticsData.properties.runReport({
      property,
      requestBody: {
        dateRanges,
        dimensions: [{ name: 'pagePath' }, { name: 'pageTitle' }],
        metrics: [
          { name: 'screenPageViews' },
          { name: 'totalUsers' },
          { name: 'userEngagementDuration' },
          { name: 'sessions' },
        ],
        orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
        limit: '12',
      },
    }),
    analyticsData.properties.runReport({
      property,
      requestBody: {
        dateRanges,
        dimensions: [{ name: 'sessionSourceMedium' }],
        metrics: [{ name: 'sessions' }, { name: 'totalUsers' }],
        orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
        limit: '8',
      },
    }),
    analyticsData.properties.runReport({
      property,
      requestBody: {
        dateRanges,
        dimensions: [{ name: 'deviceCategory' }],
        metrics: [{ name: 'sessions' }, { name: 'totalUsers' }],
        orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
        limit: '5',
      },
    }),
    analyticsData.properties.runReport({
      property,
      requestBody: {
        dateRanges,
        dimensions: [{ name: 'country' }],
        metrics: [{ name: 'sessions' }, { name: 'totalUsers' }],
        orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
        limit: '8',
      },
    }),
    analyticsData.properties.runReport({
      property,
      requestBody: {
        dateRanges,
        dimensions: [{ name: 'eventName' }],
        metrics: [{ name: 'eventCount' }, { name: 'totalUsers' }],
        orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
        limit: '12',
      },
    }),
  ]);

  const summaryRow = summaryRes.data.rows?.[0]?.metricValues ?? [];
  const totalUsers = toNum(summaryRow[0]?.value);
  const newUsers = toNum(summaryRow[1]?.value);
  const sessions = toNum(summaryRow[2]?.value);
  const pageViews = toNum(summaryRow[3]?.value);
  const engagementDuration = toNum(summaryRow[4]?.value);
  const conversions = toNum(summaryRow[5]?.value);

  const summary: Ga4SummaryMetrics = {
    totalUsers,
    newUsers,
    returningUsers: Math.max(0, totalUsers - newUsers),
    sessions,
    pageViews,
    avgEngagementSeconds: sessions > 0 ? Math.round(engagementDuration / sessions) : 0,
    conversions,
  };

  const daily: Ga4DailyPoint[] = (dailyRes.data.rows ?? []).map((row) => {
    const rawDate = row.dimensionValues?.[0]?.value ?? '';
    return {
      date: rawDate,
      label: formatGaDate(rawDate),
      users: toNum(row.metricValues?.[0]?.value),
      pageViews: toNum(row.metricValues?.[1]?.value),
    };
  });

  const topPages: Ga4PageRow[] = (pagesRes.data.rows ?? []).map((row) => {
    const rowSessions = toNum(row.metricValues?.[3]?.value);
    const rowEngagement = toNum(row.metricValues?.[2]?.value);
    return {
      path: row.dimensionValues?.[0]?.value || '/',
      title: row.dimensionValues?.[1]?.value || '',
      views: toNum(row.metricValues?.[0]?.value),
      users: toNum(row.metricValues?.[1]?.value),
      avgEngagementSeconds: rowSessions > 0 ? Math.round(rowEngagement / rowSessions) : 0,
    };
  });

  const trafficSources = computeShare(
    (sourcesRes.data.rows ?? []).map((row) => ({
      name: row.dimensionValues?.[0]?.value || '(direct) / (none)',
      sessions: toNum(row.metricValues?.[0]?.value),
      users: toNum(row.metricValues?.[1]?.value),
    }))
  );

  const devices = computeShare(
    (devicesRes.data.rows ?? []).map((row) => ({
      name: row.dimensionValues?.[0]?.value || 'unknown',
      sessions: toNum(row.metricValues?.[0]?.value),
      users: toNum(row.metricValues?.[1]?.value),
    }))
  );

  const countries = computeShare(
    (countriesRes.data.rows ?? []).map((row) => ({
      name: row.dimensionValues?.[0]?.value || 'Unknown',
      sessions: toNum(row.metricValues?.[0]?.value),
      users: toNum(row.metricValues?.[1]?.value),
    }))
  );

  const events: Ga4EventRow[] = (eventsRes.data.rows ?? []).map((row) => ({
    name: row.dimensionValues?.[0]?.value || 'unknown',
    count: toNum(row.metricValues?.[0]?.value),
    users: toNum(row.metricValues?.[1]?.value),
  }));

  const payload: Ga4ConfiguredResponse = {
    configured: true,
    measurementIdConfigured: cfg.measurementIdConfigured,
    range,
    generatedAt: new Date().toISOString(),
    summary,
    daily,
    topPages,
    trafficSources,
    devices,
    countries,
    events,
  };

  reportCache.set(range, { expiresAt: Date.now() + CACHE_TTL_MS, data: payload });
  return payload;
}

export function clearGa4CacheForTests(): void {
  reportCache.clear();
}
