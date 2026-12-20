import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeHeroCurtainState,
  computeKitchenWipeState,
  computeReelCardFocus,
  computeWordmarkReveal,
} from './parallaxScroll';

test('computeHeroCurtainState rests cleanly at p=0 and fully lands pedestals at p=1', () => {
  const start = computeHeroCurtainState(0);
  assert.equal(start.curtainTranslateYPct, 0);
  assert.equal(start.nearColumnPartPct, 0);
  assert.equal(start.copyOpacity, 1);
  assert.equal(start.navbarIsLight, false);

  const mid = computeHeroCurtainState(0.5);
  assert.ok(mid.curtainTranslateYPct < -30 && mid.curtainTranslateYPct > -90);
  assert.ok(mid.nearColumnPartPct > 30);

  const end = computeHeroCurtainState(1);
  assert.equal(end.curtainTranslateYPct, -108);
  assert.equal(end.navbarIsLight, true);
  assert.equal(end.plinthTitleOpacity, 1);
  assert.equal(end.pedestals.length, 3);
  for (const ped of end.pedestals) {
    assert.equal(ped.translateYPx, 0);
    assert.equal(ped.opacity, 1);
    assert.equal(ped.scale, 1);
  }
});

test('computeHeroCurtainState staggers the three pedestals during descent', () => {
  const frame = computeHeroCurtainState(0.68);
  // First pedestal is closer to resting (0px) than second, which is closer than third
  assert.ok(
    Math.abs(frame.pedestals[0].translateYPx) <
      Math.abs(frame.pedestals[1].translateYPx)
  );
  assert.ok(
    Math.abs(frame.pedestals[1].translateYPx) <
      Math.abs(frame.pedestals[2].translateYPx)
  );
});

test('computeKitchenWipeState peels dark fabric left before sliding gallery track', () => {
  const start = computeKitchenWipeState(0);
  assert.equal(start.curtainTranslateXPct, 0);
  assert.equal(start.horizontalRatio, 0);
  assert.equal(start.navbarIsLight, false);

  const peeled = computeKitchenWipeState(0.32);
  assert.equal(peeled.curtainTranslateXPct, -120);
  assert.equal(peeled.navbarIsLight, true);
  assert.ok(peeled.horizontalRatio > 0 && peeled.horizontalRatio < 0.25);

  const end = computeKitchenWipeState(1);
  assert.equal(end.horizontalRatio, 1);
});

test('computeWordmarkReveal unclips monotonically from right to left', () => {
  const start = computeWordmarkReveal(0);
  const mid = computeWordmarkReveal(0.45);
  const end = computeWordmarkReveal(1);

  assert.equal(start.clipRightPct, 100);
  assert.ok(mid.clipRightPct > 0 && mid.clipRightPct < 100);
  assert.equal(end.clipRightPct, 0);
  assert.equal(end.translateYPx, 0);
});

test('computeReelCardFocus peaks at focus line and attenuates peripheral cards smoothly', () => {
  const vw = 1440;
  const focused = computeReelCardFocus(vw * 0.52, vw, 0.52);
  assert.equal(focused.attenuation, 0);
  assert.equal(focused.opacity, 1);
  assert.equal(focused.scale, 1);
  assert.equal(focused.imageShiftPx, 0);

  const farRight = computeReelCardFocus(vw * 0.95, vw, 0.52);
  const farLeft = computeReelCardFocus(vw * 0.09, vw, 0.52);
  assert.ok(farRight.opacity < 0.85 && farRight.opacity >= 0.55);
  assert.ok(farRight.scale < 1 && farRight.scale >= 0.94);
  assert.ok(farRight.imageShiftPx < 0);
  assert.ok(farLeft.imageShiftPx > 0);
});
