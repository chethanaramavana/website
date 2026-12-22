/** Advertising is deliberately held off in source, not by a visitor cookie or
 * query parameter. Approval alone must not remove the certified-CMP hold.
 * See docs/advertising-activation.md before changing either setting. */
export const advertisingPolicy = Object.freeze({
  approvedByAdSense: false,
  certifiedCmpConfigured: false,
  autoAds: false,
  personalizedAds: false,
  ageTreatment: 1, // Google's TFAT CHILD treatment, including teen lesson readers.
});

// No ad libraries or ad frames can load while the approval/consent hold is in
// place. Keep existing Google sign-in and Razorpay checkout integrations usable.
export const advertisingHoldCsp = [
  "script-src 'self' 'unsafe-inline' https://checkout.razorpay.com https://*.razorpay.com https://accounts.google.com https://apis.google.com" + (import.meta.env.DEV ? " 'unsafe-eval'" : ''),
  "frame-src 'self' https://*.razorpay.com https://accounts.google.com https://www.google.com https://maps.google.com https://www.youtube.com https://www.youtube-nocookie.com",
].join('; ');

export function isAdvertisingArticle(path: string): boolean {
  // Exact article URLs only: never tests, notes, purchases, results or dashboards.
  return /^\/maths-around-us\/[123]\/?$/.test(path)
    || /^\/sample-learning\/(ratios-in-a-recipe|area-and-perimeter|probability-in-a-bag|equivalent-fractions|percentages|simple-equations)\/?$/.test(path);
}

export type CertifiedAdvertisingConsent = {
  cmpReady: boolean;
  storageConsent: boolean;
  googleVendorConsent: boolean;
  withdrawn: boolean;
  globalPrivacyControl: boolean;
};

export function canRequestAdvertising(path: string, consent: CertifiedAdvertisingConsent): boolean {
  return advertisingPolicy.approvedByAdSense
    && advertisingPolicy.certifiedCmpConfigured
    && isAdvertisingArticle(path)
    && consent.cmpReady && consent.storageConsent && consent.googleVendorConsent
    && !consent.withdrawn && !consent.globalPrivacyControl;
}

// Any future manual ad unit must use these attributes, not Auto ads. These
// attributes do not themselves load Google or request an advertisement.
export const childAdAttributes = Object.freeze({
  'data-tag-for-age-treatment': '1',
});
