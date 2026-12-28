// End of the published launch offer: 31 December 2026, 23:59:59 in Rome.
export const ADS_OFFER_END = Date.parse("2027-01-01T00:00:00+01:00");
export function isAdsOfferActive(now = Date.now()) {
  return now < ADS_OFFER_END;
}
