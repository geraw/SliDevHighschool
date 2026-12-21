// One-axis tilt model of a drone, used by the PID slides.
//
//   I · θ'' = u + τ_wind          (I = 1, units: degrees and seconds)
//   u = Kp·e + Ki·∫e dt − Kd·θ'   (e = target − θ; derivative on the
//                                  measurement, so a target step gives no kick)
//
// u is limited to ±U_MAX because the motors cannot spin arbitrarily fast.

export const U_MAX = 250

export function clamp(x, lo, hi) {
  return Math.min(hi, Math.max(lo, x))
}

export function makeState(theta = 0, omega = 0) {
  return { theta, omega, integ: 0, t: 0, u: 0 }
}

export function step(s, gains, target, wind, dt) {
  const e = target - s.theta
  // anti-windup: never let the integral term alone exceed the motor limit
  const iMax = gains.ki > 1e-6 ? U_MAX / gains.ki : 1e6
  s.integ = clamp(s.integ + e * dt, -iMax, iMax)
  const u = clamp(gains.kp * e + gains.ki * s.integ - gains.kd * s.omega, -U_MAX, U_MAX)
  s.omega += (u + wind) * dt
  s.theta += s.omega * dt
  s.t += dt
  s.u = u
  return s
}

// Offline run for the static plots. Returns [[t, θ], ...].
export function simulate(gains, {
  theta0 = 0,
  omega0 = 0,
  target = 0,
  wind = 0,
  windFrom = 0,
  T = 8,
  dt = 0.002,
  every = 0.02,
} = {}) {
  const s = makeState(theta0, omega0)
  const out = [[0, s.theta]]
  let next = every
  while (s.t < T) {
    step(s, gains, target, s.t >= windFrom ? wind : 0, dt)
    if (s.t >= next) {
      out.push([s.t, s.theta])
      next += every
    }
  }
  return out
}
