;; SPDX-License-Identifier: GPL-3.0-or-later
;; Opossum Ride Adventure — Real-Time Spatial, Acoustic & Allometric Physics WebAssembly 1.0 Kernel
;; Pure IEEE-754 f64 compiled compute specification matching SpatialPhysicsWasm.ts

(module
  ;; 1. Sabine RT60 Reverberation Time: clamp((0.161 * V) / max(1e-6, S * alpha), 0.08, 8.0)
  (func (export "sabine_rt60") (param $vol f64) (param $area f64) (param $alpha f64) (result f64)
    (f64.min
      (f64.const 8.0)
      (f64.max
        (f64.const 0.08)
        (f64.div
          (f64.mul (f64.const 0.161) (f64.max (f64.const 1.0) (local.get $vol)))
          (f64.max
            (f64.const 0.000001)
            (f64.mul
              (f64.max (f64.const 1.0) (local.get $area))
              (f64.min (f64.const 0.99) (f64.max (f64.const 0.01) (local.get $alpha)))))))))

  ;; 2. 1D AABB Axis Overlap Depth: max(0, min(maxA, maxB) - max(minA, minB))
  (func (export "aabb_overlap_depth") (param $minA f64) (param $maxA f64) (param $minB f64) (param $maxB f64) (result f64)
    (f64.max
      (f64.const 0.0)
      (f64.sub
        (f64.min (local.get $maxA) (local.get $maxB))
        (f64.max (local.get $minA) (local.get $minB)))))

  ;; 3. Reynolds Boids Inverse-Square Separation Axis Component
  (func (export "boids_sep_inv_sq") (param $delta f64) (param $distSq f64) (param $radiusSq f64) (result f64)
    (select
      (f64.div (local.get $delta) (f64.max (f64.const 0.0001) (local.get $distSq)))
      (f64.const 0.0)
      (f64.lt (local.get $distSq) (local.get $radiusSq))))

  ;; 4. Allometric Froude-Number Stride Frequency (Hz)
  ;; f = v / (h * (1.15 + 0.55 * sqrt(v^2 / (9.80665 * h))))
  (func (export "allometric_stride_hz") (param $shoulderM f64) (param $vel f64) (result f64)
    (local $h f64)
    (local $v f64)
    (local.set $h (f64.max (f64.const 0.3) (local.get $shoulderM)))
    (local.set $v (f64.max (f64.const 0.0) (local.get $vel)))
    (f64.div
      (local.get $v)
      (f64.mul
        (local.get $h)
        (f64.add
          (f64.const 1.15)
          (f64.mul
            (f64.const 0.55)
            (f64.sqrt
              (f64.div
                (f64.mul (local.get $v) (local.get $v))
                (f64.mul (f64.const 9.80665) (local.get $h)))))))))

  ;; 5. Unconditionally Stable Coulomb Kinetic Friction Velocity Update (no zero-crossing oscillation)
  (func (export "coulomb_decel") (param $muK f64) (param $gravity f64) (param $dt f64) (param $vel f64) (result f64)
    (local $mag f64)
    (local $drop f64)
    (local $nextMag f64)
    (local.set $mag (f64.abs (local.get $vel)))
    (local.set $drop (f64.mul (f64.mul (f64.max (f64.const 0.0) (local.get $muK)) (f64.max (f64.const 0.0) (local.get $gravity))) (f64.max (f64.const 0.0) (local.get $dt))))
    (local.set $nextMag (f64.max (f64.const 0.0) (f64.sub (local.get $mag) (local.get $drop))))
    (select
      (local.get $nextMag)
      (f64.neg (local.get $nextMag))
      (f64.ge (local.get $vel) (f64.const 0.0))))

  ;; 6. Equal-Power Stereo Right-Channel Amplitude Gain: sqrt(0.5 * (1 + clamp(pan, -1, 1)))
  (func (export "equal_power_right_gain") (param $pan f64) (result f64)
    (f64.sqrt
      (f64.mul
        (f64.const 0.5)
        (f64.add
          (f64.const 1.0)
          (f64.min (f64.const 1.0) (f64.max (f64.const -1.0) (local.get $pan)))))))
)
