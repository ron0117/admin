import assert from 'node:assert/strict';
import test from 'node:test';
import { pointPricesPayload } from '../src/utils/point-pricing';

test('Live edits send all four server specs without mixing local and API prices', () => {
  const keys = ['local', 'high', 'medium', 'good'];
  assert.deepEqual(
    pointPricesPayload(
      keys.map(specKey => ({ specKey, unitPoints: 0 })),
      {
        unitLocal: 1,
        unitHigh: 100,
        unitMedium: 100,
        unitGood: 100
      }
    ),
    keys.map(specKey => ({
      specKey,
      unitPoints: specKey === 'local' ? 1 : 100
    }))
  );
});
test('old servers do not receive an unsupported local spec; unknown specs survive edits', () => {
  assert.deepEqual(
    pointPricesPayload(
      [
        { specKey: 'high', unitPoints: 15 },
        { specKey: 'future', unitPoints: 7 }
      ],
      {
        unitHigh: 100,
        unitLocal: 1
      }
    ),
    [
      { specKey: 'high', unitPoints: 100 },
      { specKey: 'future', unitPoints: 7 }
    ]
  );
});
test('image and copy prices accept half-point values, but missing, negative and invalid prices are rejected', () => {
  for (const unitPoints of [10, 3, 1.5, 0.5, 0]) {
    assert.deepEqual(
      pointPricesPayload([{ specKey: 'default', unitPoints: 0 }], {
        unitPoints
      }),
      [{ specKey: 'default', unitPoints }]
    );
  }
  for (const unitLocal of [undefined, -1, 1.234, Number.NaN]) {
    assert.throws(() => pointPricesPayload([{ specKey: 'local', unitPoints: 1 }], { unitLocal }));
  }
});

test('H3 tiers save 15/30/70 and preserve legacy specs when not edited', () => {
  assert.deepEqual(pointPricesPayload([
    { specKey: 'local', unitPoints: 1 }, { specKey: '480p', unitPoints: 0 }, { specKey: '768p', unitPoints: 0 },
    { specKey: '1080p', unitPoints: 75 }, { specKey: '2k', unitPoints: 0 }, { specKey: 'high', unitPoints: 100 }
  ], { unitLocal: 1, unit480p: 15, unit768p: 30, unit2k: 70 }), [
    { specKey: 'local', unitPoints: 1 }, { specKey: '480p', unitPoints: 15 }, { specKey: '768p', unitPoints: 30 },
    { specKey: '1080p', unitPoints: 75 }, { specKey: '2k', unitPoints: 70 }, { specKey: 'high', unitPoints: 100 }
  ]);
});
