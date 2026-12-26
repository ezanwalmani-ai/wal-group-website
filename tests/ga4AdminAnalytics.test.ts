import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  normalizeAnalyticsRange,
  getGa4ServerConfigStatus,
  fetchGa4AnalyticsReport,
  clearGa4CacheForTests,
  Ga4NotConfiguredResponse,
} from '../src/server/ga4Service';

const ENV_KEYS = [
  'VITE_GA4_MEASUREMENT_ID',
  'GA4_PROPERTY_ID',
  'GA4_CLIENT_EMAIL',
  'GA4_PRIVATE_KEY',
] as const;

describe('GA4 Admin Analytics Service', () => {
  const originalEnv: Record<string, string | undefined> = {};

  beforeEach(() => {
    for (const key of ENV_KEYS) {
      originalEnv[key] = process.env[key];
      delete process.env[key];
    }
    clearGa4CacheForTests();
  });

  afterEach(() => {
    for (const key of ENV_KEYS) {
      if (originalEnv[key] === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = originalEnv[key];
      }
    }
    clearGa4CacheForTests();
  });

  it('normalizes valid date ranges and falls back to 30d for invalid input', () => {
    expect(normalizeAnalyticsRange('7d')).toBe('7d');
    expect(normalizeAnalyticsRange('30d')).toBe('30d');
    expect(normalizeAnalyticsRange('90d')).toBe('90d');
    expect(normalizeAnalyticsRange('365d')).toBe('30d');
    expect(normalizeAnalyticsRange('../../etc/passwd')).toBe('30d');
    expect(normalizeAnalyticsRange(undefined)).toBe('30d');
    expect(normalizeAnalyticsRange(null)).toBe('30d');
  });

  it('reports unconfigured honestly without mock metrics when env vars are missing', async () => {
    const result = await fetchGa4AnalyticsReport('7d');
    expect(result.configured).toBe(false);
    const unconfigured = result as Ga4NotConfiguredResponse;
    expect(unconfigured.measurementIdConfigured).toBe(false);
    expect(unconfigured.missingEnv).toEqual([
      'GA4_PROPERTY_ID',
      'GA4_CLIENT_EMAIL',
      'GA4_PRIVATE_KEY',
    ]);
    expect(unconfigured.invalidPropertyId).toBeUndefined();
    expect('summary' in result).toBe(false);
  });

  it('recognizes a valid VITE_GA4_MEASUREMENT_ID independently of server credentials', () => {
    process.env.VITE_GA4_MEASUREMENT_ID = 'G-TEST1234AB';
    const status = getGa4ServerConfigStatus();
    expect(status.measurementIdConfigured).toBe(true);
    expect(status.ready).toBe(false);
    expect(status.missingEnv).toHaveLength(3);
  });

  it('rejects non-numeric GA4_PROPERTY_ID values (such as G- Measurement IDs)', async () => {
    process.env.GA4_PROPERTY_ID = 'G-WRONGFORMAT';
    process.env.GA4_CLIENT_EMAIL = 'reader@example.iam.gserviceaccount.com';
    process.env.GA4_PRIVATE_KEY = '-----BEGIN PRIVATE KEY-----\\nfake\\n-----END PRIVATE KEY-----\\n';

    const status = getGa4ServerConfigStatus();
    expect(status.invalidPropertyId).toBe(true);
    expect(status.ready).toBe(false);
    expect(status.privateKey).toContain('\n');

    const result = await fetchGa4AnalyticsReport('30d');
    expect(result.configured).toBe(false);
    const unconfigured = result as Ga4NotConfiguredResponse;
    expect(unconfigured.invalidPropertyId).toBe(true);
    expect(unconfigured.message).toMatch(/numeric/i);
  });
});
