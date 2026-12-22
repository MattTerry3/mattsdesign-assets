# https://mattsdesign.com 2026-12-22T09:31:15.427Z
Note: runner has no GPU (WebGL is software rendered), so absolute WebGL costs are inflated; compare relative.

## desktop /
```
{
 "page": "/",
 "mode": "desktop",
 "loadMs": 560,
 "fcp": 507,
 "lcp": 695,
 "domContentLoaded": 438,
 "cls": 0.002,
 "longTasks8s": 44,
 "blocking8s": 4825,
 "canvases": 2,
 "domNodes": 864,
 "kbTotal": 8790,
 "kbByType": {
  "script": 523,
  "document": 41,
  "font": 413,
  "ping": 0,
  "fetch": 7813
 },
 "idleTop": {
  "frames": 44,
  "fps": 11.4,
  "p50": 83.4,
  "p95": 100.1,
  "slow": 100,
  "main": {
   "Task": "98%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 1,
   "styles": 48
  },
  "rafCallsPerSec": 48
 },
 "scroll": {
  "frames": 162,
  "fps": 12.6,
  "p50": 83.3,
  "p95": 100,
  "slow": 100,
  "main": {
   "Task": "96%",
   "Script": "2%",
   "Layout": "0%",
   "RecalcStyle": "1%",
   "layouts": 20,
   "styles": 399
  },
  "secs": 13.1
 },
 "hover": {
  "frames": 112,
  "fps": 12.3,
  "p50": 83.3,
  "p95": 100,
  "slow": 100,
  "main": {
   "Task": "95%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "1%",
   "layouts": 14,
   "styles": 239
  }
 },
 "chevronClose": {
  "settleMs": 463,
  "wallMs": 934,
  "frames": 10,
  "fps": 12.8,
  "p50": 83.3,
  "p95": 83.4,
  "slow": 100
 },
 "chevronOpen": {
  "settleMs": 555,
  "wallMs": 802,
  "frames": 8,
  "fps": 12.6,
  "p50": 83.3,
  "p95": 83.4,
  "slow": 100
 }
}
```
Biggest downloads:
- 7784KB framerusercontent.com/assets/Mjvy0UipWjkVrqPMXGqi1BToQUc.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 12973ms  (native)
- 67ms  /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 61ms  /
- 31ms  /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 31ms  /sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs
- 27ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs
- 17ms  /script
- 15ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs
- 12ms  /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 8ms  m5n/mNo9J81g6HVTm9VU5rXn8j7zq8b8el-iwat1fznkmOg.DHoN8-PI.mjs
- 4ms  m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.C391aOeP.mjs

CPU during scroll, by function:
- 12269ms  (program) @ (native):-1
- 609ms  (idle) @ (native):-1
- 53ms  onScroll @ /:336
- 29ms  (garbage collector) @ (native):-1
- 14ms  m @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0
- 13ms  replaceState @ (native):-1
- 11ms  scrollTo @ (native):-1
- 11ms  ge @ /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs:0
- 8ms  requestAnimationFrame @ (native):-1
- 7ms  (anon) @ /script:0
- 6ms  updateMatrixWorld @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:175
- 6ms  t @ /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs:0
- 6ms  renderBufferDirect @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:3829
- 6ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:3829

## desktop /about
```
{
 "page": "/about",
 "mode": "desktop",
 "loadMs": 265,
 "fcp": 258,
 "lcp": 573,
 "domContentLoaded": 188,
 "cls": 0.011,
 "longTasks8s": 21,
 "blocking8s": 5798,
 "canvases": 2,
 "domNodes": 666,
 "kbTotal": 8712,
 "kbByType": {
  "document": 33,
  "script": 523,
  "font": 374,
  "ping": 0,
  "fetch": 7782
 },
 "idleTop": {
  "frames": 18,
  "fps": 4.8,
  "p50": 216.6,
  "p95": 216.7,
  "slow": 100,
  "main": {
   "Task": "103%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 20
  },
  "rafCallsPerSec": 21
 },
 "scroll": {
  "frames": 114,
  "fps": 4.5,
  "p50": 216.7,
  "p95": 250,
  "slow": 100,
  "main": {
   "Task": "100%",
   "Script": "6%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 1,
   "styles": 1162
  },
  "secs": 26.3
 }
}
```
Biggest downloads:
- 7784KB framerusercontent.com/assets/Mjvy0UipWjkVrqPMXGqi1BToQUc.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 26003ms  (native)
- 278ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs
- 66ms  /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 44ms  /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 42ms  /about
- 19ms  /sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs
- 8ms  /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 7ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs
- 7ms  /script
- 4ms  m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.C391aOeP.mjs
- 2ms  m5n/l2pbkaZkS7S1i_2sVLshYSZvPwHJRmJ9EHcJmsyzU_A.BVwGdJtA.mjs
- 1ms  /sites/xZfp1869ppDjBHROOjm5n/script_main.DbiTaCdx.mjs

CPU during scroll, by function:
- 24739ms  (program) @ (native):-1
- 999ms  elementsFromPoint @ (native):-1
- 246ms  y @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0
- 74ms  getBoundingClientRect @ (native):-1
- 45ms  (idle) @ (native):-1
- 38ms  (garbage collector) @ (native):-1
- 31ms  onScroll @ /about:336
- 20ms  getComputedStyle @ (native):-1
- 18ms  m @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0
- 16ms  replaceState @ (native):-1
- 10ms  querySelector @ (native):-1
- 10ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0
- 7ms  scrollTo @ (native):-1
- 7ms  apply @ /about:317

## desktop /projects
```
{
 "page": "/projects",
 "mode": "desktop",
 "loadMs": 306,
 "fcp": 268,
 "lcp": 389,
 "domContentLoaded": 146,
 "cls": 0.002,
 "longTasks8s": 24,
 "blocking8s": 5355,
 "canvases": 2,
 "domNodes": 482,
 "kbTotal": 9014,
 "kbByType": {
  "document": 28,
  "script": 534,
  "font": 413,
  "fetch": 7813,
  "ping": 0,
  "image": 226
 },
 "idleTop": {
  "frames": 18,
  "fps": 5,
  "p50": 200,
  "p95": 216.7,
  "slow": 100,
  "main": {
   "Task": "99%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 20
  },
  "rafCallsPerSec": 21
 },
 "scroll": {
  "frames": 179,
  "fps": 4.7,
  "p50": 216.6,
  "p95": 233.4,
  "slow": 100,
  "main": {
   "Task": "98%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 597
  },
  "secs": 38.7
 }
}
```
Biggest downloads:
- 7784KB framerusercontent.com/assets/Mjvy0UipWjkVrqPMXGqi1BToQUc.glb
- 190KB framerusercontent.com/images/QAg5U6AZtsXdK1jlqR1rPKvITUA.png?scale-down-to=1024&width=2559
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs

CPU during scroll, by file:
- 38976ms  (native)
- 83ms  /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 47ms  /projects
- 43ms  /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 30ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs
- 17ms  /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 13ms  /sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs
- 12ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs
- 11ms  /script

CPU during scroll, by function:
- 37697ms  (program) @ (native):-1
- 1105ms  (idle) @ (native):-1
- 39ms  elementsFromPoint @ (native):-1
- 35ms  replaceState @ (native):-1
- 33ms  (garbage collector) @ (native):-1
- 30ms  m @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0
- 27ms  onScroll @ /projects:336
- 12ms  updateMatrixWorld @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:175
- 9ms  scrollTo @ (native):-1
- 8ms  apply @ /projects:317
- 7ms  Mr @ /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs:49
- 6ms  e @ /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs:0
- 5ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:3829
- 5ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs:11

## desktop /fun-facts
```
{
 "page": "/fun-facts",
 "mode": "desktop",
 "loadMs": 274,
 "fcp": 263,
 "lcp": 578,
 "domContentLoaded": 186,
 "cls": 0.016,
 "longTasks8s": 55,
 "blocking8s": 4039,
 "canvases": 2,
 "domNodes": 332,
 "kbTotal": 8766,
 "kbByType": {
  "document": 28,
  "font": 413,
  "script": 541,
  "ping": 0,
  "fetch": 7783
 },
 "idleTop": {
  "frames": 53,
  "fps": 13.6,
  "p50": 66.7,
  "p95": 83.4,
  "slow": 100,
  "main": {
   "Task": "96%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 55
  },
  "rafCallsPerSec": 56
 },
 "scroll": {
  "frames": 84,
  "fps": 12.7,
  "p50": 83.3,
  "p95": 83.4,
  "slow": 100,
  "main": {
   "Task": "95%",
   "Script": "2%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 2,
   "styles": 209
  },
  "secs": 6.9
 }
}
```
Biggest downloads:
- 7784KB framerusercontent.com/assets/Mjvy0UipWjkVrqPMXGqi1BToQUc.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 6912ms  (native)
- 37ms  /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 23ms  /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 16ms  /fun-facts
- 13ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs
- 11ms  /sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs
- 8ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs
- 8ms  /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 7ms  /script
- 2ms  m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.C391aOeP.mjs

CPU during scroll, by function:
- 6519ms  (program) @ (native):-1
- 358ms  (idle) @ (native):-1
- 13ms  m @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0
- 9ms  onScroll @ /fun-facts:336
- 6ms  scrollTo @ (native):-1
- 6ms  replaceState @ (native):-1
- 6ms  (garbage collector) @ (native):-1
- 5ms  (anon) @ /script:0
- 4ms  renderBufferDirect @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:3829
- 4ms  updateMatrixWorld @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:175
- 4ms  set @ /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs:11
- 3ms  B @ /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs:0
- 3ms  evaluate @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:3829
- 3ms  lt @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:3829

## desktop /work/payment-approvals-app
```
{
 "page": "/work/payment-approvals-app",
 "mode": "desktop",
 "loadMs": 330,
 "fcp": 304,
 "lcp": 304,
 "domContentLoaded": 189,
 "cls": 0.017,
 "longTasks8s": 23,
 "blocking8s": 5020,
 "canvases": 2,
 "domNodes": 466,
 "kbTotal": 8800,
 "kbByType": {
  "document": 33,
  "script": 541,
  "font": 441,
  "ping": 0,
  "fetch": 7785
 },
 "idleTop": {
  "frames": 18,
  "fps": 4.9,
  "p50": 200,
  "p95": 233.4,
  "slow": 100,
  "main": {
   "Task": "110%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 21
  },
  "rafCallsPerSec": 22
 },
 "scroll": {
  "frames": 257,
  "fps": 4.9,
  "p50": 200,
  "p95": 216.7,
  "slow": 100,
  "main": {
   "Task": "99%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 13,
   "styles": 901
  },
  "secs": 53.4
 }
}
```
Biggest downloads:
- 7784KB framerusercontent.com/assets/Mjvy0UipWjkVrqPMXGqi1BToQUc.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 53220ms  (native)
- 126ms  /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 108ms  /sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs
- 35ms  /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 34ms  /work/payment-approvals-app
- 29ms  /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 19ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs
- 16ms  /script
- 16ms  m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.C391aOeP.mjs
- 7ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs

CPU during scroll, by function:
- 52172ms  (program) @ (native):-1
- 796ms  (idle) @ (native):-1
- 66ms  replaceState @ (native):-1
- 39ms  (garbage collector) @ (native):-1
- 36ms  elementsFromPoint @ (native):-1
- 28ms  getClientRects @ (native):-1
- 15ms  getBoundingClientRect @ (native):-1
- 14ms  updateMatrixWorld @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:175
- 11ms  onScroll @ /work/payment-approvals-app:336
- 11ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:3829
- 11ms  Mr @ /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs:49
- 10ms  (anon) @ /script:0
- 9ms  querySelector @ (native):-1
- 9ms  St @ m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.C391aOeP.mjs:17

## phone /
```
{
 "page": "/",
 "mode": "phone",
 "loadMs": 185,
 "fcp": 122,
 "lcp": 260,
 "domContentLoaded": 94,
 "cls": 0,
 "longTasks8s": 8,
 "blocking8s": 2844,
 "canvases": 2,
 "domNodes": 795,
 "kbTotal": 8801,
 "kbByType": {
  "document": 43,
  "script": 532,
  "font": 413,
  "fetch": 7813,
  "ping": 0
 },
 "idleTop": {
  "frames": 106,
  "fps": 27,
  "p50": 33.4,
  "p95": 50,
  "slow": 23.6,
  "main": {
   "Task": "102%",
   "Script": "2%",
   "Layout": "0%",
   "RecalcStyle": "1%",
   "layouts": 1,
   "styles": 111
  },
  "rafCallsPerSec": 84
 },
 "scroll": {
  "frames": 201,
  "fps": 21,
  "p50": 50,
  "p95": 50.1,
  "slow": 81.6,
  "main": {
   "Task": "89%",
   "Script": "2%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 2,
   "styles": 256
  },
  "secs": 9.6
 },
 "chevronClose": {
  "settleMs": 340,
  "wallMs": 1013,
  "frames": 22,
  "fps": 23.6,
  "p50": 50,
  "p95": 50.1,
  "slow": 54.5
 },
 "chevronOpen": {
  "settleMs": 445,
  "wallMs": 1087,
  "frames": 23,
  "fps": 23.4,
  "p50": 49.9,
  "p95": 50.1,
  "slow": 56.5
 }
}
```
Biggest downloads:
- 7784KB framerusercontent.com/assets/Mjvy0UipWjkVrqPMXGqi1BToQUc.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 9781ms  (native)
- 75ms  /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 17ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs
- 16ms  /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 11ms  /script
- 6ms  /
- 6ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs
- 5ms  /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 5ms  m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.C391aOeP.mjs
- 1ms  /sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs

CPU during scroll, by function:
- 8664ms  (program) @ (native):-1
- 1063ms  (idle) @ (native):-1
- 11ms  replaceState @ (native):-1
- 9ms  updateMatrixWorld @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:175
- 7ms  (garbage collector) @ (native):-1
- 6ms  m @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0
- 6ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:3829
- 6ms  elementsFromPoint @ (native):-1
- 6ms  ge @ /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs:0
- 4ms  multiplyMatrices @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:175
- 4ms  (anon) @ m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.C391aOeP.mjs:17
- 4ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:175
- 4ms  Dl.updateAndNotify @ /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs:11
- 4ms  texSubImage2D @ (native):-1

## phone /about
```
{
 "page": "/about",
 "mode": "phone",
 "loadMs": 173,
 "fcp": 135,
 "lcp": 439,
 "domContentLoaded": 75,
 "cls": 0,
 "longTasks8s": 24,
 "blocking8s": 5848,
 "canvases": 2,
 "domNodes": 642,
 "kbTotal": 8712,
 "kbByType": {
  "document": 33,
  "script": 523,
  "font": 374,
  "ping": 0,
  "fetch": 7782
 },
 "idleTop": {
  "frames": 20,
  "fps": 5.4,
  "p50": 183.3,
  "p95": 200,
  "slow": 100,
  "main": {
   "Task": "111%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 24
  },
  "rafCallsPerSec": 19
 },
 "scroll": {
  "frames": 149,
  "fps": 5.1,
  "p50": 200,
  "p95": 233.3,
  "slow": 100,
  "main": {
   "Task": "99%",
   "Script": "3%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 2,
   "styles": 1099
  },
  "secs": 29.9
 }
}
```
Biggest downloads:
- 7784KB framerusercontent.com/assets/Mjvy0UipWjkVrqPMXGqi1BToQUc.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 29917ms  (native)
- 166ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs
- 72ms  /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 26ms  /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 16ms  /about
- 11ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs
- 8ms  /sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs
- 5ms  /script
- 3ms  /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 2ms  m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.C391aOeP.mjs
- 1ms  m5n/l2pbkaZkS7S1i_2sVLshYSZvPwHJRmJ9EHcJmsyzU_A.BVwGdJtA.mjs

CPU during scroll, by function:
- 28939ms  (program) @ (native):-1
- 628ms  elementsFromPoint @ (native):-1
- 162ms  (idle) @ (native):-1
- 132ms  y @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0
- 63ms  getBoundingClientRect @ (native):-1
- 48ms  (garbage collector) @ (native):-1
- 15ms  m @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0
- 14ms  replaceState @ (native):-1
- 12ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs:11
- 12ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0
- 9ms  onScroll @ /about:336
- 9ms  getComputedStyle @ (native):-1
- 6ms  uniformMatrix4fv @ (native):-1
- 6ms  c @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0

## phone /projects
```
{
 "page": "/projects",
 "mode": "phone",
 "loadMs": 201,
 "fcp": 121,
 "lcp": 121,
 "domContentLoaded": 79,
 "cls": 0,
 "longTasks8s": 30,
 "blocking8s": 5787,
 "canvases": 2,
 "domNodes": 459,
 "kbTotal": 8862,
 "kbByType": {
  "document": 30,
  "font": 249,
  "script": 543,
  "fetch": 7815,
  "image": 226,
  "ping": 0
 },
 "idleTop": {
  "frames": 25,
  "fps": 6.6,
  "p50": 150,
  "p95": 166.6,
  "slow": 100,
  "main": {
   "Task": "114%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 30
  },
  "rafCallsPerSec": 23
 },
 "scroll": {
  "frames": 170,
  "fps": 6.3,
  "p50": 150.1,
  "p95": 166.8,
  "slow": 100,
  "main": {
   "Task": "99%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 3,
   "styles": 335
  },
  "secs": 27.4
 }
}
```
Biggest downloads:
- 7785KB framerusercontent.com/assets/Mjvy0UipWjkVrqPMXGqi1BToQUc.glb
- 190KB framerusercontent.com/images/QAg5U6AZtsXdK1jlqR1rPKvITUA.png?scale-down-to=1024&width=2559
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 27661ms  (native)
- 68ms  /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 54ms  /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 21ms  /projects
- 11ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs
- 11ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs
- 10ms  /script
- 5ms  /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 3ms  m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.C391aOeP.mjs
- 2ms  /sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs

CPU during scroll, by function:
- 27130ms  (program) @ (native):-1
- 444ms  (idle) @ (native):-1
- 42ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs:11
- 25ms  (garbage collector) @ (native):-1
- 15ms  elementsFromPoint @ (native):-1
- 10ms  replaceState @ (native):-1
- 9ms  m @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0
- 8ms  updateMatrixWorld @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:175
- 7ms  onScroll @ /projects:336
- 6ms  behind @ /projects:260
- 6ms  querySelectorAll @ (native):-1
- 5ms  setup @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:6
- 5ms  lt @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:3829
- 5ms  apply @ /projects:317

## phone /fun-facts
```
{
 "page": "/fun-facts",
 "mode": "phone",
 "loadMs": 164,
 "fcp": 119,
 "lcp": 381,
 "domContentLoaded": 72,
 "cls": 0,
 "longTasks8s": 5,
 "blocking8s": 2754,
 "canvases": 2,
 "domNodes": 308,
 "kbTotal": 8767,
 "kbByType": {
  "document": 28,
  "script": 541,
  "font": 413,
  "ping": 0,
  "fetch": 7785
 },
 "idleTop": {
  "frames": 107,
  "fps": 27.1,
  "p50": 33.4,
  "p95": 50,
  "slow": 23.4,
  "main": {
   "Task": "102%",
   "Script": "2%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 112
  },
  "rafCallsPerSec": 84
 },
 "scroll": {
  "frames": 184,
  "fps": 21.3,
  "p50": 50,
  "p95": 50.1,
  "slow": 78.8,
  "main": {
   "Task": "90%",
   "Script": "2%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 6,
   "styles": 247
  },
  "secs": 8.8
 }
}
```
Biggest downloads:
- 7786KB framerusercontent.com/assets/Mjvy0UipWjkVrqPMXGqi1BToQUc.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 8880ms  (native)
- 61ms  /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 26ms  /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 20ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs
- 11ms  /fun-facts
- 7ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs
- 4ms  /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 3ms  /sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs
- 2ms  m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.C391aOeP.mjs
- 1ms  /script
- 1ms  m5n/gUWBZlnazbVSZpjUmmP6JrCEUYzJUckxQmX9gAtRP9E.fUSZMpqq.mjs

CPU during scroll, by function:
- 7947ms  (program) @ (native):-1
- 882ms  (idle) @ (native):-1
- 12ms  (garbage collector) @ (native):-1
- 10ms  replaceState @ (native):-1
- 6ms  texSubImage2D @ (native):-1
- 6ms  onScroll @ /fun-facts:336
- 5ms  m @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0
- 5ms  ge @ /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs:0
- 4ms  render @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:3829
- 4ms  t @ /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs:0
- 4ms  pr @ /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs:3
- 4ms  lt @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:3829
- 4ms  accumulate @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:3829
- 3ms  requestAnimationFrame @ (native):-1

## phone /work/payment-approvals-app
```
{
 "page": "/work/payment-approvals-app",
 "mode": "phone",
 "loadMs": 190,
 "fcp": 102,
 "lcp": 102,
 "domContentLoaded": 54,
 "cls": 0,
 "longTasks8s": 31,
 "blocking8s": 5089,
 "canvases": 2,
 "domNodes": 437,
 "kbTotal": 8817,
 "kbByType": {
  "document": 33,
  "script": 559,
  "font": 441,
  "fetch": 7785,
  "ping": 0
 },
 "idleTop": {
  "frames": 25,
  "fps": 6.6,
  "p50": 150,
  "p95": 166.6,
  "slow": 100,
  "main": {
   "Task": "113%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 30
  },
  "rafCallsPerSec": 23
 },
 "scroll": {
  "frames": 186,
  "fps": 6.3,
  "p50": 150.1,
  "p95": 183.4,
  "slow": 100,
  "main": {
   "Task": "99%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 14,
   "styles": 431
  },
  "secs": 30.2
 }
}
```
Biggest downloads:
- 7784KB framerusercontent.com/assets/Mjvy0UipWjkVrqPMXGqi1BToQUc.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 30412ms  (native)
- 76ms  /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 31ms  /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 26ms  /sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs
- 23ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs
- 20ms  /work/payment-approvals-app
- 19ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs
- 16ms  /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 9ms  /script
- 4ms  m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.C391aOeP.mjs

CPU during scroll, by function:
- 29808ms  (program) @ (native):-1
- 513ms  (idle) @ (native):-1
- 23ms  m @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.DuUKjzsb.mjs:0
- 18ms  (garbage collector) @ (native):-1
- 17ms  elementsFromPoint @ (native):-1
- 12ms  replaceState @ (native):-1
- 11ms  Ms @ /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs:74
- 10ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs:11
- 8ms  onScroll @ /work/payment-approvals-app:336
- 7ms  n @ /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs:0
- 6ms  updateMatrixWorld @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:175
- 6ms  evaluate @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:3829
- 5ms  s @ /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs:3
- 5ms  lookAt @ /sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs:175

## desktop-noWebGL /
```
{
 "page": "/",
 "mode": "desktop-noWebGL",
 "loadMs": 198,
 "fcp": 191,
 "lcp": 368,
 "domContentLoaded": 59,
 "cls": 0.001,
 "longTasks8s": 1,
 "blocking8s": 1,
 "canvases": 0,
 "domNodes": 863,
 "kbTotal": 1073,
 "kbByType": {
  "document": 43,
  "font": 413,
  "script": 585,
  "fetch": 31,
  "ping": 0
 },
 "idleTop": {
  "frames": 238,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.7,
  "slow": 0,
  "main": {
   "Task": "4%",
   "Script": "0%",
   "Layout": "0%",
   "RecalcStyle": "1%",
   "layouts": 1,
   "styles": 241
  },
  "rafCallsPerSec": 121
 },
 "scroll": {
  "frames": 306,
  "fps": 59.8,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0,
  "main": {
   "Task": "17%",
   "Script": "4%",
   "Layout": "0%",
   "RecalcStyle": "4%",
   "layouts": 24,
   "styles": 620
  },
  "secs": 5.2
 },
 "hover": {
  "frames": 250,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.7,
  "slow": 0,
  "main": {
   "Task": "11%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "3%",
   "layouts": 10,
   "styles": 266
  }
 },
 "chevronClose": {
  "settleMs": 438,
  "wallMs": 485,
  "frames": 27,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0
 },
 "chevronOpen": {
  "settleMs": 441,
  "wallMs": 483,
  "frames": 27,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0
 }
}
```
Biggest downloads:
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.BLp8J-Tn.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK
- 45KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs

CPU during scroll, by file:
- 5048ms  (native)
- 144ms  /
- 66ms  /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs
- 30ms  /sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs
- 11ms  /sites/xZfp1869ppDjBHROOjm5n/framer.BxUDFrjv.mjs
- 5ms  /script
- 4ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.CWP5n_Vj.mjs
- 4ms  m5n/mNo9J81g6HVTm9VU5rXn8j7zq8b8el-iwat1fznkmOg.DHoN8-PI.mjs

CPU during scroll, by function:
- 4284ms  (idle) @ (native):-1
- 632ms  (program) @ (native):-1
- 131ms  onScroll @ /:336
- 54ms  scrollTo @ (native):-1
- 37ms  (garbage collector) @ (native):-1
- 12ms  querySelector @ (native):-1
- 11ms  replaceState @ (native):-1
- 10ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs:11
- 9ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs:11
- 7ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs:4
- 7ms  Dl.updateAndNotify @ /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs:11
- 5ms  a.current.ro @ /sites/xZfp1869ppDjBHROOjm5n/motion.D-zx4nbi.mjs:11
- 5ms  Gs @ /sites/xZfp1869ppDjBHROOjm5n/react.B4lOa1lM.mjs:7
- 5ms  apply @ /:317
