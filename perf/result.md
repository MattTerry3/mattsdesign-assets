# https://mattsdesign.com 2026-12-22T10:25:17.484Z
Note: runner has no GPU (WebGL is software rendered), so absolute WebGL costs are inflated; compare relative.

## desktop /
```
{
 "page": "/",
 "mode": "desktop",
 "loadMs": 615,
 "fcp": 422,
 "lcp": 791,
 "domContentLoaded": 373,
 "cls": 0.001,
 "longTasks8s": 4,
 "blocking8s": 2086,
 "canvases": 2,
 "domNodes": 865,
 "kbTotal": 3196,
 "kbByType": {
  "document": 43,
  "script": 589,
  "font": 413,
  "ping": 0,
  "fetch": 2151
 },
 "idleTop": {
  "frames": 238,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.7,
  "slow": 0,
  "main": {
   "Task": "3%",
   "Script": "0%",
   "Layout": "0%",
   "RecalcStyle": "1%",
   "layouts": 1,
   "styles": 50
  },
  "rafCallsPerSec": 121
 },
 "scroll": {
  "frames": 306,
  "fps": 55,
  "p50": 16.7,
  "p95": 33.3,
  "slow": 1,
  "main": {
   "Task": "23%",
   "Script": "4%",
   "Layout": "0%",
   "RecalcStyle": "5%",
   "layouts": 23,
   "styles": 499
  },
  "secs": 5.6
 },
 "hover": {
  "frames": 245,
  "fps": 53.1,
  "p50": 16.7,
  "p95": 49.9,
  "slow": 5.3,
  "main": {
   "Task": "30%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "4%",
   "layouts": 12,
   "styles": 208
  }
 },
 "chevronClose": {
  "settleMs": 421,
  "wallMs": 517,
  "frames": 28,
  "fps": 57.9,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0
 },
 "chevronOpen": {
  "settleMs": 473,
  "wallMs": 517,
  "frames": 28,
  "fps": 57.9,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0
 }
}
```
Biggest downloads:
- 2121KB framerusercontent.com/assets/P3rGfY4tUYsbctRcvpSuVTBXO3M.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 105KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 74KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 5531ms  (native)
- 165ms  /
- 65ms  /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 38ms  /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs
- 8ms  /sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 8ms  /script
- 5ms  m5n/mNo9J81g6HVTm9VU5rXn8j7zq8b8el-iwat1fznkmOg.DZH0LsdV.mjs
- 3ms  /sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 1ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.DX-yqgJn.mjs
- 1ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.Ch3-PbDi.mjs

CPU during scroll, by function:
- 4334ms  (idle) @ (native):-1
- 1045ms  (program) @ (native):-1
- 157ms  onScroll @ /:336
- 77ms  scrollTo @ (native):-1
- 21ms  (garbage collector) @ (native):-1
- 15ms  replaceState @ (native):-1
- 10ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs:4
- 10ms  querySelector @ (native):-1
- 8ms  requestAnimationFrame @ (native):-1
- 8ms  r @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 7ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 7ms  Ha @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 6ms  t @ /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs:4
- 6ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11

## desktop /about
```
{
 "page": "/about",
 "mode": "desktop",
 "loadMs": 395,
 "fcp": 337,
 "lcp": 637,
 "domContentLoaded": 240,
 "cls": 0.011,
 "longTasks8s": 3,
 "blocking8s": 3703,
 "canvases": 2,
 "domNodes": 667,
 "kbTotal": 3115,
 "kbByType": {
  "document": 34,
  "script": 585,
  "font": 374,
  "ping": 0,
  "fetch": 2121
 },
 "idleTop": {
  "frames": 238,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0,
  "main": {
   "Task": "1%",
   "Script": "0%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 0
  },
  "rafCallsPerSec": 121
 },
 "scroll": {
  "frames": 296,
  "fps": 56.7,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 1,
  "main": {
   "Task": "19%",
   "Script": "5%",
   "Layout": "0%",
   "RecalcStyle": "3%",
   "layouts": 0,
   "styles": 355
  },
  "secs": 5.3
 }
}
```
Biggest downloads:
- 2121KB framerusercontent.com/assets/P3rGfY4tUYsbctRcvpSuVTBXO3M.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 5256ms  (native)
- 102ms  /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 44ms  /about
- 30ms  /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs
- 18ms  /sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 6ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.DX-yqgJn.mjs
- 6ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.Ch3-PbDi.mjs
- 3ms  /script
- 1ms  /sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs

CPU during scroll, by function:
- 4283ms  (idle) @ (native):-1
- 795ms  (program) @ (native):-1
- 120ms  scrollTo @ (native):-1
- 35ms  onScroll @ /about:336
- 20ms  (garbage collector) @ (native):-1
- 13ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 12ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 9ms  t @ /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs:4
- 9ms  elementsFromPoint @ (native):-1
- 8ms  Dl.updateAndNotify @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 8ms  replaceState @ (native):-1
- 7ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs:4
- 7ms  querySelector @ (native):-1
- 5ms  a.current.ro @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11

## desktop /projects
```
{
 "page": "/projects",
 "mode": "desktop",
 "loadMs": 440,
 "fcp": 384,
 "lcp": 587,
 "domContentLoaded": 257,
 "cls": 0.002,
 "longTasks8s": 4,
 "blocking8s": 3608,
 "canvases": 2,
 "domNodes": 483,
 "kbTotal": 3407,
 "kbByType": {
  "document": 30,
  "font": 413,
  "image": 226,
  "script": 586,
  "other": 1,
  "fetch": 2151,
  "ping": 0
 },
 "idleTop": {
  "frames": 238,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.7,
  "slow": 0,
  "main": {
   "Task": "1%",
   "Script": "0%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 0
  },
  "rafCallsPerSec": 121
 },
 "scroll": {
  "frames": 329,
  "fps": 46.4,
  "p50": 16.7,
  "p95": 33.4,
  "slow": 1.2,
  "main": {
   "Task": "16%",
   "Script": "3%",
   "Layout": "0%",
   "RecalcStyle": "4%",
   "layouts": 0,
   "styles": 598
  },
  "secs": 7.1
 }
}
```
Biggest downloads:
- 2121KB framerusercontent.com/assets/P3rGfY4tUYsbctRcvpSuVTBXO3M.glb
- 190KB framerusercontent.com/images/QAg5U6AZtsXdK1jlqR1rPKvITUA.png?scale-down-to=1024&width=2559
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs

CPU during scroll, by file:
- 7102ms  (native)
- 121ms  /projects
- 71ms  /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 16ms  /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs
- 11ms  /sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 5ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.DX-yqgJn.mjs
- 4ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.Ch3-PbDi.mjs
- 3ms  /script
- 2ms  /sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs

CPU during scroll, by function:
- 6006ms  (idle) @ (native):-1
- 911ms  (program) @ (native):-1
- 113ms  scrollTo @ (native):-1
- 108ms  onScroll @ /projects:336
- 26ms  (garbage collector) @ (native):-1
- 10ms  replaceState @ (native):-1
- 9ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 8ms  s @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:3
- 8ms  setTimeout @ (native):-1
- 8ms  querySelector @ (native):-1
- 6ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 6ms  Ha @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 5ms  Dl.updateAndNotify @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 4ms  h @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.Ch3-PbDi.mjs:0

## desktop /fun-facts
```
{
 "page": "/fun-facts",
 "mode": "desktop",
 "loadMs": 374,
 "fcp": 324,
 "lcp": 577,
 "domContentLoaded": 234,
 "cls": 0.016,
 "longTasks8s": 3,
 "blocking8s": 3339,
 "canvases": 2,
 "domNodes": 332,
 "kbTotal": 3147,
 "kbByType": {
  "document": 28,
  "font": 413,
  "script": 585,
  "ping": 0,
  "fetch": 2121
 },
 "idleTop": {
  "frames": 238,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0,
  "main": {
   "Task": "1%",
   "Script": "0%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 0
  },
  "rafCallsPerSec": 121
 },
 "scroll": {
  "frames": 179,
  "fps": 56.5,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0.6,
  "main": {
   "Task": "17%",
   "Script": "4%",
   "Layout": "0%",
   "RecalcStyle": "2%",
   "layouts": 1,
   "styles": 325
  },
  "secs": 3.2
 }
}
```
Biggest downloads:
- 2121KB framerusercontent.com/assets/P3rGfY4tUYsbctRcvpSuVTBXO3M.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 3288ms  (native)
- 53ms  /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 22ms  /fun-facts
- 12ms  /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs
- 8ms  /sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 5ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.DX-yqgJn.mjs
- 3ms  /sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 2ms  /script
- 1ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.Ch3-PbDi.mjs

CPU during scroll, by function:
- 2667ms  (idle) @ (native):-1
- 521ms  (program) @ (native):-1
- 59ms  scrollTo @ (native):-1
- 14ms  (garbage collector) @ (native):-1
- 13ms  onScroll @ /fun-facts:336
- 8ms  querySelector @ (native):-1
- 5ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 4ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 4ms  Dl.updateAndNotify @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 3ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs:4
- 3ms  r @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 3ms  replaceState @ (native):-1
- 3ms  e @ /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.DX-yqgJn.mjs:0
- 3ms  pr @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:3

## desktop /work/payment-approvals-app
```
{
 "page": "/work/payment-approvals-app",
 "mode": "desktop",
 "loadMs": 672,
 "fcp": 624,
 "lcp": 624,
 "domContentLoaded": 535,
 "cls": 0.017,
 "longTasks8s": 3,
 "blocking8s": 3542,
 "canvases": 2,
 "domNodes": 466,
 "kbTotal": 3182,
 "kbByType": {
  "document": 33,
  "script": 586,
  "font": 441,
  "ping": 0,
  "fetch": 2123
 },
 "idleTop": {
  "frames": 238,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0,
  "main": {
   "Task": "1%",
   "Script": "0%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 0
  },
  "rafCallsPerSec": 121
 },
 "scroll": {
  "frames": 496,
  "fps": 57.6,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0.6,
  "main": {
   "Task": "16%",
   "Script": "5%",
   "Layout": "0%",
   "RecalcStyle": "2%",
   "layouts": 12,
   "styles": 1163
  },
  "secs": 8.7
 }
}
```
Biggest downloads:
- 2121KB framerusercontent.com/assets/P3rGfY4tUYsbctRcvpSuVTBXO3M.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 8507ms  (native)
- 183ms  /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs
- 76ms  /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 50ms  /work/payment-approvals-app
- 28ms  m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.CVsFaanI.mjs
- 22ms  /sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 9ms  /script
- 2ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.DX-yqgJn.mjs
- 2ms  /sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs

CPU during scroll, by function:
- 7281ms  (idle) @ (native):-1
- 1084ms  (program) @ (native):-1
- 39ms  scrollTo @ (native):-1
- 31ms  onScroll @ /work/payment-approvals-app:336
- 29ms  (garbage collector) @ (native):-1
- 20ms  Mf @ /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs:7
- 13ms  xt @ m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.CVsFaanI.mjs:17
- 12ms  querySelector @ (native):-1
- 12ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs:4
- 12ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 11ms  ot @ /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs:0
- 11ms  (anon) @ m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.CVsFaanI.mjs:17
- 10ms  replaceState @ (native):-1
- 9ms  ps @ /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs:7

## phone /
```
{
 "page": "/",
 "mode": "phone",
 "loadMs": 251,
 "fcp": 140,
 "lcp": 364,
 "domContentLoaded": 156,
 "cls": 0,
 "longTasks8s": 3,
 "blocking8s": 2574,
 "canvases": 2,
 "domNodes": 795,
 "kbTotal": 3193,
 "kbByType": {
  "document": 43,
  "font": 413,
  "script": 586,
  "fetch": 2151,
  "ping": 0
 },
 "idleTop": {
  "frames": 239,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0,
  "main": {
   "Task": "3%",
   "Script": "0%",
   "Layout": "0%",
   "RecalcStyle": "1%",
   "layouts": 1,
   "styles": 50
  },
  "rafCallsPerSec": 61
 },
 "scroll": {
  "frames": 324,
  "fps": 58.2,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0.3,
  "main": {
   "Task": "10%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "1%",
   "layouts": 2,
   "styles": 181
  },
  "secs": 5.6
 },
 "chevronClose": {
  "settleMs": 437,
  "wallMs": 483,
  "frames": 28,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.7,
  "slow": 0
 },
 "chevronOpen": {
  "settleMs": 441,
  "wallMs": 483,
  "frames": 27,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.7,
  "slow": 0
 }
}
```
Biggest downloads:
- 2121KB framerusercontent.com/assets/P3rGfY4tUYsbctRcvpSuVTBXO3M.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 5748ms  (native)
- 31ms  /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 6ms  /
- 5ms  /sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 3ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.DX-yqgJn.mjs
- 2ms  /sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 1ms  /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs
- 1ms  /script

CPU during scroll, by function:
- 5045ms  (idle) @ (native):-1
- 682ms  (program) @ (native):-1
- 5ms  requestAnimationFrame @ (native):-1
- 5ms  replaceState @ (native):-1
- 3ms  Dl.updateAndNotify @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 3ms  onScroll @ /:336
- 3ms  pr @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:3
- 2ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 2ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 2ms  querySelector @ (native):-1
- 2ms  s @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:3
- 2ms  setPrevFrameValue @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 2ms  h @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:3
- 2ms  apply @ /:317

## phone /about
```
{
 "page": "/about",
 "mode": "phone",
 "loadMs": 244,
 "fcp": 165,
 "lcp": 545,
 "domContentLoaded": 115,
 "cls": 0,
 "longTasks8s": 3,
 "blocking8s": 3340,
 "canvases": 2,
 "domNodes": 643,
 "kbTotal": 3114,
 "kbByType": {
  "document": 34,
  "script": 585,
  "font": 374,
  "ping": 0,
  "fetch": 2121
 },
 "idleTop": {
  "frames": 239,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.7,
  "slow": 0,
  "main": {
   "Task": "1%",
   "Script": "0%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 0
  },
  "rafCallsPerSec": 61
 },
 "scroll": {
  "frames": 313,
  "fps": 56.2,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 1,
  "main": {
   "Task": "15%",
   "Script": "2%",
   "Layout": "0%",
   "RecalcStyle": "2%",
   "layouts": 2,
   "styles": 303
  },
  "secs": 5.6
 }
}
```
Biggest downloads:
- 2121KB framerusercontent.com/assets/P3rGfY4tUYsbctRcvpSuVTBXO3M.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 5719ms  (native)
- 37ms  /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 10ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.Ch3-PbDi.mjs
- 5ms  /sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 5ms  /about
- 3ms  /sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 2ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.DX-yqgJn.mjs
- 1ms  /script
- 1ms  /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs

CPU during scroll, by function:
- 4773ms  (idle) @ (native):-1
- 895ms  (program) @ (native):-1
- 22ms  elementsFromPoint @ (native):-1
- 8ms  y @ /sites/xZfp1869ppDjBHROOjm5n/shared-lib.Ch3-PbDi.mjs:0
- 5ms  replaceState @ (native):-1
- 5ms  pr @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:3
- 5ms  getBoundingClientRect @ (native):-1
- 4ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 4ms  requestAnimationFrame @ (native):-1
- 3ms  onScroll @ /about:336
- 3ms  notifyChange @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 2ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 2ms  setPrevFrameValue @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 2ms  window.requestAnimationFrame @ (native):11

## phone /projects
```
{
 "page": "/projects",
 "mode": "phone",
 "loadMs": 298,
 "fcp": 140,
 "lcp": 140,
 "domContentLoaded": 78,
 "cls": 0,
 "longTasks8s": 3,
 "blocking8s": 3157,
 "canvases": 2,
 "domNodes": 459,
 "kbTotal": 3243,
 "kbByType": {
  "document": 30,
  "font": 249,
  "script": 585,
  "image": 226,
  "other": 2,
  "fetch": 2151,
  "ping": 0
 },
 "idleTop": {
  "frames": 239,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0,
  "main": {
   "Task": "1%",
   "Script": "0%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 0
  },
  "rafCallsPerSec": 61
 },
 "scroll": {
  "frames": 345,
  "fps": 57.3,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0.9,
  "main": {
   "Task": "11%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "1%",
   "layouts": 2,
   "styles": 221
  },
  "secs": 6
 }
}
```
Biggest downloads:
- 2120KB framerusercontent.com/assets/P3rGfY4tUYsbctRcvpSuVTBXO3M.glb
- 190KB framerusercontent.com/images/QAg5U6AZtsXdK1jlqR1rPKvITUA.png?scale-down-to=1024&width=2559
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 6198ms  (native)
- 33ms  /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 7ms  /sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 4ms  /projects
- 3ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.DX-yqgJn.mjs
- 3ms  /sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 1ms  /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs
- 1ms  /script
- 1ms  /sites/xZfp1869ppDjBHROOjm5n/shared-lib.Ch3-PbDi.mjs

CPU during scroll, by function:
- 5395ms  (idle) @ (native):-1
- 776ms  (program) @ (native):-1
- 10ms  (garbage collector) @ (native):-1
- 6ms  pr @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:3
- 5ms  replaceState @ (native):-1
- 5ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 3ms  requestAnimationFrame @ (native):-1
- 3ms  r @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 3ms  sn @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:3
- 2ms  render @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 2ms  elementsFromPoint @ (native):-1
- 2ms  setTimeout @ (native):-1
- 2ms  Dl.updateAndNotify @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 2ms  s @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:3

## phone /fun-facts
```
{
 "page": "/fun-facts",
 "mode": "phone",
 "loadMs": 219,
 "fcp": 131,
 "lcp": 482,
 "domContentLoaded": 104,
 "cls": 0,
 "longTasks8s": 3,
 "blocking8s": 2897,
 "canvases": 2,
 "domNodes": 308,
 "kbTotal": 3147,
 "kbByType": {
  "document": 28,
  "script": 585,
  "font": 413,
  "ping": 0,
  "fetch": 2121
 },
 "idleTop": {
  "frames": 239,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0,
  "main": {
   "Task": "1%",
   "Script": "0%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 0
  },
  "rafCallsPerSec": 61
 },
 "scroll": {
  "frames": 310,
  "fps": 58.1,
  "p50": 16.7,
  "p95": 16.7,
  "slow": 0.6,
  "main": {
   "Task": "10%",
   "Script": "2%",
   "Layout": "0%",
   "RecalcStyle": "1%",
   "layouts": 6,
   "styles": 223
  },
  "secs": 5.4
 }
}
```
Biggest downloads:
- 2121KB framerusercontent.com/assets/P3rGfY4tUYsbctRcvpSuVTBXO3M.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 5488ms  (native)
- 48ms  /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 5ms  /sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 3ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.DX-yqgJn.mjs
- 3ms  /fun-facts
- 1ms  /sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 1ms  /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs

CPU during scroll, by function:
- 4829ms  (idle) @ (native):-1
- 631ms  (program) @ (native):-1
- 11ms  (garbage collector) @ (native):-1
- 6ms  pr @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:3
- 6ms  replaceState @ (native):-1
- 5ms  Dl.updateAndNotify @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 3ms  sn @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:3
- 3ms  tick @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 3ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 2ms  f @ (native):9
- 2ms  setTimeout @ (native):-1
- 2ms  onScroll @ /fun-facts:336
- 2ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 2ms  requestAnimationFrame @ (native):-1

## phone /work/payment-approvals-app
```
{
 "page": "/work/payment-approvals-app",
 "mode": "phone",
 "loadMs": 255,
 "fcp": 136,
 "lcp": 205,
 "domContentLoaded": 126,
 "cls": 0,
 "longTasks8s": 3,
 "blocking8s": 3130,
 "canvases": 2,
 "domNodes": 437,
 "kbTotal": 3182,
 "kbByType": {
  "document": 33,
  "font": 441,
  "script": 586,
  "fetch": 2123,
  "ping": 0
 },
 "idleTop": {
  "frames": 239,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0,
  "main": {
   "Task": "1%",
   "Script": "0%",
   "Layout": "0%",
   "RecalcStyle": "0%",
   "layouts": 0,
   "styles": 0
  },
  "rafCallsPerSec": 61
 },
 "scroll": {
  "frames": 411,
  "fps": 57.5,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 1,
  "main": {
   "Task": "12%",
   "Script": "2%",
   "Layout": "0%",
   "RecalcStyle": "1%",
   "layouts": 14,
   "styles": 505
  },
  "secs": 7.2
 }
}
```
Biggest downloads:
- 2121KB framerusercontent.com/assets/P3rGfY4tUYsbctRcvpSuVTBXO3M.glb
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK

CPU during scroll, by file:
- 7258ms  (native)
- 41ms  /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs
- 41ms  /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 15ms  /sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 12ms  /work/payment-approvals-app
- 10ms  m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.CVsFaanI.mjs
- 3ms  /sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 2ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.DX-yqgJn.mjs
- 1ms  /script

CPU during scroll, by function:
- 6364ms  (idle) @ (native):-1
- 852ms  (program) @ (native):-1
- 13ms  (garbage collector) @ (native):-1
- 10ms  Ns @ /sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs:76
- 10ms  onScroll @ /work/payment-approvals-app:336
- 7ms  c @ m5n/4zl6aqdb8gkCFjSWcpL3xASyo1eiai1fnZWDsMNy9DA.CVsFaanI.mjs:17
- 7ms  pr @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:3
- 6ms  f @ (native):9
- 5ms  Mf @ /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs:7
- 4ms  replaceState @ (native):-1
- 4ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 4ms  ot @ /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs:0
- 4ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 3ms  requestAnimationFrame @ (native):-1

## desktop-noWebGL /
```
{
 "page": "/",
 "mode": "desktop-noWebGL",
 "loadMs": 288,
 "fcp": 245,
 "lcp": 436,
 "domContentLoaded": 175,
 "cls": 0.002,
 "longTasks8s": 0,
 "blocking8s": 0,
 "canvases": 0,
 "domNodes": 863,
 "kbTotal": 1073,
 "kbByType": {
  "document": 43,
  "font": 413,
  "script": 586,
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
   "RecalcStyle": "2%",
   "layouts": 1,
   "styles": 240
  },
  "rafCallsPerSec": 121
 },
 "scroll": {
  "frames": 308,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.8,
  "slow": 0,
  "main": {
   "Task": "21%",
   "Script": "4%",
   "Layout": "0%",
   "RecalcStyle": "5%",
   "layouts": 24,
   "styles": 625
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
   "Task": "14%",
   "Script": "1%",
   "Layout": "0%",
   "RecalcStyle": "4%",
   "layouts": 12,
   "styles": 268
  }
 },
 "chevronClose": {
  "settleMs": 436,
  "wallMs": 490,
  "frames": 27,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.7,
  "slow": 0
 },
 "chevronOpen": {
  "settleMs": 441,
  "wallMs": 477,
  "frames": 27,
  "fps": 60,
  "p50": 16.7,
  "p95": 16.7,
  "slow": 0
 }
}
```
Biggest downloads:
- 164KB fonts.gstatic.com/s/monasans/v4/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2
- 159KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/three.Bt0VAg0A.mjs
- 104KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 73KB fonts.gstatic.com/s/caveat/v23/Wnz6HAc5bAfYB2Q7ZjYY.woff2
- 50KB fonts.gstatic.com/s/caveat/v23/WnznHAc5bAfYB2QRah7pcpNvOx-pjRV6eIWpYQ.woff2
- 50KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 46KB framerusercontent.com/third-party-assets/fontshare/wf/TPY5PBRHOSXJ53WNSUYZQYX4FZUMAYNF/YHK
- 45KB framerusercontent.com/sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs

CPU during scroll, by file:
- 5075ms  (native)
- 182ms  /
- 81ms  /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs
- 33ms  /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs
- 13ms  /sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs
- 6ms  m5n/mNo9J81g6HVTm9VU5rXn8j7zq8b8el-iwat1fznkmOg.DZH0LsdV.mjs
- 3ms  /sites/xZfp1869ppDjBHROOjm5n/toplevel-deps.DX-yqgJn.mjs
- 2ms  /script

CPU during scroll, by function:
- 4112ms  (idle) @ (native):-1
- 790ms  (program) @ (native):-1
- 166ms  onScroll @ /:336
- 72ms  scrollTo @ (native):-1
- 48ms  (garbage collector) @ (native):-1
- 15ms  querySelector @ (native):-1
- 10ms  replaceState @ (native):-1
- 9ms  Ua @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 9ms  t @ /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs:4
- 7ms  Dl.updateAndNotify @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 6ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/react.B-NrNcoG.mjs:4
- 6ms  apply @ /:317
- 6ms  (anon) @ /sites/xZfp1869ppDjBHROOjm5n/motion.-p2mlpFw.mjs:11
- 5ms  Pn @ /sites/xZfp1869ppDjBHROOjm5n/framer.CBP6xbzd.mjs:9
