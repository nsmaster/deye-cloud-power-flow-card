import { describe, expect, it } from 'vitest';
import { INVERTER_GAP, INVERTER_SIZE, LINE_POINTS, NODE_POS, linePoints } from '../src/layout';

const last = <T>(points: readonly T[]): T => points[points.length - 1];

describe('linePoints', () => {
  it('keeps the default layout without a generator', () => {
    expect(linePoints('pv', false)).toBe(LINE_POINTS.pv);
    expect(linePoints('battery', false)).toBe(LINE_POINTS.battery);
  });

  it('gives the generator the middle of the inverter side and spreads PV and battery', () => {
    const inv = NODE_POS.inverter;
    const left = inv.x - INVERTER_SIZE / 2 - INVERTER_GAP;
    expect(last(linePoints('generator', true))).toEqual({ x: left, y: inv.y });
    expect(last(linePoints('pv', true))).toEqual({ x: left, y: inv.y - 12 });
    expect(last(linePoints('battery', true))).toEqual({ x: left, y: inv.y + 12 });
    // The vertical runs keep their x; only the last bend moves.
    expect(linePoints('pv', true)[2].x).toBe(LINE_POINTS.pv[2].x);
    expect(linePoints('grid', true)).toBe(LINE_POINTS.grid);
  });
});
