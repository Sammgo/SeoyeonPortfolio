import type { CSSProperties } from "react";

/*
 * The mobile design is a 360 x 720 canvas (from "Mobile website review.png").
 * Every element is placed with `at(x, y, width)` in those design pixels, so the
 * numbers can be checked directly against the mockup; they're converted to %
 * so the whole page scales as one picture.
 */
export const DESIGN_W = 360;
export const DESIGN_H = 720;

export function at(x: number, y: number, w: number, h?: number): CSSProperties {
  return {
    left: `${(x / DESIGN_W) * 100}%`,
    top: `${(y / DESIGN_H) * 100}%`,
    width: `${(w / DESIGN_W) * 100}%`,
    ...(h !== undefined && { height: `${(h / DESIGN_H) * 100}%` }),
  };
}
