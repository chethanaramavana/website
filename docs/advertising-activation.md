# Advertising hold and child protections

Updated 22 December 2026. AdSense publisher: ca-pub-6936397659082527.

## Published state

- Ads remain OFF. `lib/advertising-policy.ts` holds both approval and certified CMP configuration false. No ad loader or ad units are mounted. Root CSP blocks Google ad scripts and frames while preserving existing sign-in and Razorpay checkout. The ownership meta tag and ads.txt remain for verification only.
- All potential educational article ad requests use Google's TFAT CHILD value 1. Personalized advertising, remarketing and Auto ads remain off. Do not collect a child's date of birth to choose this setting.
- Only the nine exact sample-learning/nature article URLs are eligible even after a future activation. No ads on accounts, notes, tests (including free samples), payments, results or teacher pages.
- Optional first-party statistics require a saved, affirmative choice. Default, invalid or unavailable storage means off. Withdrawal clears the tab identifier and stops future events; DNT/GPC override permission. The statistics endpoint ignores requests without the consent header. This is not an advertising CMP and never creates a TCF consent string.
- Footer Privacy choices links to controls on the public privacy page. No advertising consent is assumed from a login, purchase, statistics permission or continued browsing.

## Account blocker observed

AdSense currently reports “Your account wasn't approved”. Its available menu contains Home, Reports, disabled Payments and disabled Account; Privacy & messaging is not exposed. No policy affirmation, resubmission, advertising activation or CMP publication was performed. Account configuration cannot be represented as complete until the real controls become available.

## Before a separate owner-authorised activation

1. Confirm actual approval for ramavanamath.com in the existing publisher account. Approval must never automatically enable ads.
2. Configure and publish a Google-certified CMP through AdSense Privacy & messaging (or another verified certified provider). Provide clear refusal and withdrawal choices, applicable regional notices and a working privacy-options entry point. Do not substitute the first-party statistics controls for a certified CMP.
3. Check account-level child/teen protections, sensitive ad categories, ad technology partners and regional privacy messages. Keep Auto ads disabled. Use TFAT CHILD on every manual educational article unit and explicitly request non-personalized ads using Google's then-current supported API.
4. Implement the provider's real consent event integration. `canRequestAdvertising` requires readiness, storage and Google-vendor consent, no withdrawal and no GPC; no CMP, error, unknown or denied consent must mean no requests. Do not manufacture consent strings or trust localStorage as advertising permission. Account and regional child restrictions may require ads to stay off regardless of consent.
5. Test real network requests before/after refusal, grant, withdrawal, navigation and CMP failure, including applicable European and US messages. Update the policy and controls to describe the actual setup. Preserve exact article exclusions. Only then consider changing both source holds and replacing the approval-hold CSP in a separately reviewed deployment.

Google documentation: https://support.google.com/adsense/answer/9009582 (TFAT), https://support.google.com/adsense/answer/13554020 (certified CMP requirements), https://support.google.com/adsense/answer/9007336 (non-personalized ads still use cookies).
