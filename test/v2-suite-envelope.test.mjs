import test from 'node:test';
import assert from 'node:assert/strict';
import { checkFinopsCloseReadiness } from '../src/v2-suite-envelope.mjs';

test('checkFinopsCloseReadiness requires golden datasets pass and zero open discrepancies', () => {
  assert.equal(checkFinopsCloseReadiness({ passedGoldenDatasets: true, openDiscrepancyCount: 0 }).readyForClose, true);
  assert.equal(checkFinopsCloseReadiness({ passedGoldenDatasets: true, openDiscrepancyCount: 2 }).readyForClose, false);
});
