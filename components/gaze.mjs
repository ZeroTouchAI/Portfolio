// Cursor offset (-1..1 from the face) -> how far to look (-1..1).
// Fully turned before the screen edge, most responsive near the centre.
export function aim(offset) {
  const u = Math.max(-1, Math.min(1, offset / 0.82));
  return Math.sign(u) * (1 - (1 - Math.abs(u)) ** 1.6);
}

// One step of a critically damped spring: snappy while following the
// cursor, lazier on the way back to eye contact.
export function spring(axis, following, dt) {
  const k = following ? 170 : 55;
  axis.vel += (k * (axis.target - axis.pos) - 2 * Math.sqrt(k) * axis.vel) * dt;
  axis.pos += axis.vel * dt;
}
