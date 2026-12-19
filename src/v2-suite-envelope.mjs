export const FINOPS_SUITE_ENVELOPE_V2 = {
  schema: 'DomainEnvelope/v1',
  moneyScale: 2,
  serializeMoneyAsString: true,
  goldenDatasetGateRequired: true,
};

/**
 * @param {{ passedGoldenDatasets?: boolean | number, openDiscrepancyCount?: number }} input
 */
export function checkFinopsCloseReadiness({ passedGoldenDatasets, openDiscrepancyCount = 0 }) {
  return {
    schema: FINOPS_SUITE_ENVELOPE_V2.schema,
    readyForClose: Boolean(passedGoldenDatasets) && openDiscrepancyCount === 0,
  };
}
