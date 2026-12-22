export const privacyPreferenceKey = 'rmc_privacy_v1';
export const privacyPreferenceEvent = 'rmc:privacy-change';
export type PrivacyPreferences = { version: 1; analytics: boolean };

export function readPrivacyPreferences(value: string | null): PrivacyPreferences {
  try {
    const parsed = JSON.parse(value ?? 'null');
    return { version: 1, analytics: parsed?.version === 1 && parsed.analytics === true };
  } catch {
    return { version: 1, analytics: false };
  }
}
