(() => { const window = {};
// Day to Day's stickers, copied from day-to-day/web/assets/art.js (made from the app's Sticker.swift).
// Copy, don't edit: re-copy if the app's stickers change.
window.STICKERS = {
"check": {
"svg": "<path d=\"M3.4 12a8.6 8.6 0 1 0 17.2 0a8.6 8.6 0 1 0 -17.2 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M8.1 12.3l2.7 2.7 5.1-5.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5.05\"/><path d=\"M3.4 12a8.6 8.6 0 1 0 17.2 0a8.6 8.6 0 1 0 -17.2 0z\" fill=\"#3DDC84\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M6.6 9.4a6.4 6.4 0 0 1 2.6-3\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/><path d=\"M8.1 12.3l2.7 2.7 5.1-5.4\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.9\"/>",
"tilt": -6.0
},
"document": {
"svg": "<path d=\"M6 3.2h8.3l4.7 4.7v12.9H6z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M14.3 3.2v4.7H19z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M8.7 11.6h7.6M8.7 14.6h7.6M8.7 17.6h4.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.45\"/><path d=\"M6 3.2h8.3l4.7 4.7v12.9H6z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M14.3 3.2v4.7H19z\" fill=\"#BFD4FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M8.7 11.6h7.6M8.7 14.6h7.6M8.7 17.6h4.4\" fill=\"none\" stroke=\"#2F6BFF\" stroke-width=\"1.3\"/>",
"tilt": -7.0
},
"phone": {
"svg": "<path d=\"M10.41 2.4h3.18a3.41 3.41 0 0 1 3.41 3.41v12.38a3.41 3.41 0 0 1 -3.41 3.41h-3.18a3.41 3.41 0 0 1 -3.41 -3.41v-12.38a3.41 3.41 0 0 1 3.41 -3.41z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M10.9 4.9h2.2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.45\"/><path d=\"M10.41 2.4h3.18a3.41 3.41 0 0 1 3.41 3.41v12.38a3.41 3.41 0 0 1 -3.41 3.41h-3.18a3.41 3.41 0 0 1 -3.41 -3.41v-12.38a3.41 3.41 0 0 1 3.41 -3.41z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M9.2 10.2l3.6-3.6M9.2 13.4l5.4-5.4\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/><path d=\"M10.9 4.9h2.2\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.3\"/><path d=\"M10.85 18.4a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0z\" fill=\"#FF4B2B\"/>",
"tilt": 8.0
},
"mail": {
"svg": "<path d=\"M5.44 5.8h13.12a2.64 2.64 0 0 1 2.64 2.64v7.52a2.64 2.64 0 0 1 -2.64 2.64h-13.12a2.64 2.64 0 0 1 -2.64 -2.64v-7.52a2.64 2.64 0 0 1 2.64 -2.64z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M3.4 7.1L12 13.3l8.6-6.2z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M5.44 5.8h13.12a2.64 2.64 0 0 1 2.64 2.64v7.52a2.64 2.64 0 0 1 -2.64 2.64h-13.12a2.64 2.64 0 0 1 -2.64 -2.64v-7.52a2.64 2.64 0 0 1 2.64 -2.64z\" fill=\"#DCE6FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M3.4 7.1L12 13.3l8.6-6.2z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M5 16.4h3\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/><path d=\"M17.2 14.4c-.8-.8-2.2-.1-1.6 1 .3.6 1.6 1.5 1.6 1.5s1.3-.9 1.6-1.5c.6-1.1-.8-1.8-1.6-1z\" fill=\"#FF4B2B\"/>",
"tilt": -5.0
},
"book": {
"svg": "<path d=\"M2.6 6.2h18.8v13.7h-7.1c-.9 0-1.5.6-2.3 1.3-.8-.7-1.4-1.3-2.3-1.3H2.6z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 6.6C10 5 7.4 4.5 4.2 4.5v13.1c3.2 0 5.8.5 7.8 2z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 6.6c2-1.6 4.6-2.1 7.8-2.1v13.1c-3.2 0-5.8.5-7.8 2z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M6.3 8.6c1.4 0 2.6.2 3.7.7M6.3 11.6c1.4 0 2.6.2 3.7.7M14 9.3c1.1-.5 2.3-.7 3.7-.7\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.25\"/><path d=\"M2.6 6.2h18.8v13.7h-7.1c-.9 0-1.5.6-2.3 1.3-.8-.7-1.4-1.3-2.3-1.3H2.6z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M12 6.6C10 5 7.4 4.5 4.2 4.5v13.1c3.2 0 5.8.5 7.8 2z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M12 6.6c2-1.6 4.6-2.1 7.8-2.1v13.1c-3.2 0-5.8.5-7.8 2z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M6.3 8.6c1.4 0 2.6.2 3.7.7M6.3 11.6c1.4 0 2.6.2 3.7.7M14 9.3c1.1-.5 2.3-.7 3.7-.7\" fill=\"none\" stroke=\"#2F6BFF\" stroke-width=\"1.1\"/>",
"tilt": 6.0
},
"shoe": {
"svg": "<path d=\"M2.6 16.4V11.3l5.8.9V9.5l3.4-1.6 2.9 3.6 4.2 1.1c1.6.4 2.6 1.2 2.6 2.6v.9z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M4.05 15.6h16a1.65 1.65 0 0 1 1.65 1.65v0.1a1.65 1.65 0 0 1 -1.65 1.65h-16a1.65 1.65 0 0 1 -1.65 -1.65v-0.1a1.65 1.65 0 0 1 1.65 -1.65z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M4.6 13.6h2.2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.45\"/><path d=\"M2.6 16.4V11.3l5.8.9V9.5l3.4-1.6 2.9 3.6 4.2 1.1c1.6.4 2.6 1.2 2.6 2.6v.9z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M4.05 15.6h16a1.65 1.65 0 0 1 1.65 1.65v0.1a1.65 1.65 0 0 1 -1.65 1.65h-16a1.65 1.65 0 0 1 -1.65 -1.65v-0.1a1.65 1.65 0 0 1 1.65 -1.65z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M9.8 11.3l1.8-.8M10.8 13.1l1.9-.8\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/><path d=\"M4.6 13.6h2.2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.3\"/>",
"tilt": -8.0
},
"dumbbell": {
"svg": "<path d=\"M9.01 10.7h5.98a1.21 1.21 0 0 1 1.21 1.21v0.18a1.21 1.21 0 0 1 -1.21 1.21h-5.98a1.21 1.21 0 0 1 -1.21 -1.21v-0.18a1.21 1.21 0 0 1 1.21 -1.21z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M3.22 9h0.36a1.32 1.32 0 0 1 1.32 1.32v3.36a1.32 1.32 0 0 1 -1.32 1.32h-0.36a1.32 1.32 0 0 1 -1.32 -1.32v-3.36a1.32 1.32 0 0 1 1.32 -1.32z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M20.42 9h0.36a1.32 1.32 0 0 1 1.32 1.32v3.36a1.32 1.32 0 0 1 -1.32 1.32h-0.36a1.32 1.32 0 0 1 -1.32 -1.32v-3.36a1.32 1.32 0 0 1 1.32 -1.32z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M6.27 6.4h0.26a1.87 1.87 0 0 1 1.87 1.87v7.46a1.87 1.87 0 0 1 -1.87 1.87h-0.26a1.87 1.87 0 0 1 -1.87 -1.87v-7.46a1.87 1.87 0 0 1 1.87 -1.87z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M17.47 6.4h0.26a1.87 1.87 0 0 1 1.87 1.87v7.46a1.87 1.87 0 0 1 -1.87 1.87h-0.26a1.87 1.87 0 0 1 -1.87 -1.87v-7.46a1.87 1.87 0 0 1 1.87 -1.87z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M9.01 10.7h5.98a1.21 1.21 0 0 1 1.21 1.21v0.18a1.21 1.21 0 0 1 -1.21 1.21h-5.98a1.21 1.21 0 0 1 -1.21 -1.21v-0.18a1.21 1.21 0 0 1 1.21 -1.21z\" fill=\"#BFD4FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M3.22 9h0.36a1.32 1.32 0 0 1 1.32 1.32v3.36a1.32 1.32 0 0 1 -1.32 1.32h-0.36a1.32 1.32 0 0 1 -1.32 -1.32v-3.36a1.32 1.32 0 0 1 1.32 -1.32z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M20.42 9h0.36a1.32 1.32 0 0 1 1.32 1.32v3.36a1.32 1.32 0 0 1 -1.32 1.32h-0.36a1.32 1.32 0 0 1 -1.32 -1.32v-3.36a1.32 1.32 0 0 1 1.32 -1.32z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M6.27 6.4h0.26a1.87 1.87 0 0 1 1.87 1.87v7.46a1.87 1.87 0 0 1 -1.87 1.87h-0.26a1.87 1.87 0 0 1 -1.87 -1.87v-7.46a1.87 1.87 0 0 1 1.87 -1.87z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M17.47 6.4h0.26a1.87 1.87 0 0 1 1.87 1.87v7.46a1.87 1.87 0 0 1 -1.87 1.87h-0.26a1.87 1.87 0 0 1 -1.87 -1.87v-7.46a1.87 1.87 0 0 1 1.87 -1.87z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M6.4 8.6v3M17.6 8.6v3\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": 10.0
},
"bag": {
"svg": "<path d=\"M9 9V7.3a3 3 0 0 1 6 0V9\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.65\"/><path d=\"M4.9 8.6h14.2l-1.1 12.3H6z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M9 9V7.3a3 3 0 0 1 6 0V9\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.5\"/><path d=\"M4.9 8.6h14.2l-1.1 12.3H6z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.4 11v5.6\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/><path d=\"M8.35 11a0.85 0.85 0 1 0 1.7 0a0.85 0.85 0 1 0 -1.7 0z\" fill=\"#17150F\"/><path d=\"M13.95 11a0.85 0.85 0 1 0 1.7 0a0.85 0.85 0 1 0 -1.7 0z\" fill=\"#17150F\"/>",
"tilt": -6.0
},
"gift": {
"svg": "<path d=\"M12 7.6c-1.6-4-6.1-3.6-5.5-1.2.4 1.4 3.3 1.2 5.5 1.2z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 7.6c1.6-4 6.1-3.6 5.5-1.2-.4 1.4-3.3 1.2-5.5 1.2z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M5.94 11h12.12a1.54 1.54 0 0 1 1.54 1.54v6.92a1.54 1.54 0 0 1 -1.54 1.54h-12.12a1.54 1.54 0 0 1 -1.54 -1.54v-6.92a1.54 1.54 0 0 1 1.54 -1.54z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M4.52 7.6h14.96a1.32 1.32 0 0 1 1.32 1.32v1.36a1.32 1.32 0 0 1 -1.32 1.32h-14.96a1.32 1.32 0 0 1 -1.32 -1.32v-1.36a1.32 1.32 0 0 1 1.32 -1.32z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M10.8 7.6h2.4V21h-2.4z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 7.6c-1.6-4-6.1-3.6-5.5-1.2.4 1.4 3.3 1.2 5.5 1.2z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M12 7.6c1.6-4 6.1-3.6 5.5-1.2-.4 1.4-3.3 1.2-5.5 1.2z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M5.94 11h12.12a1.54 1.54 0 0 1 1.54 1.54v6.92a1.54 1.54 0 0 1 -1.54 1.54h-12.12a1.54 1.54 0 0 1 -1.54 -1.54v-6.92a1.54 1.54 0 0 1 1.54 -1.54z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M4.52 7.6h14.96a1.32 1.32 0 0 1 1.32 1.32v1.36a1.32 1.32 0 0 1 -1.32 1.32h-14.96a1.32 1.32 0 0 1 -1.32 -1.32v-1.36a1.32 1.32 0 0 1 1.32 -1.32z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M10.8 7.6h2.4V21h-2.4z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M6.2 14v4\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": 7.0
},
"tooth": {
"svg": "<path d=\"M7.6 3.4c-2.4 0-4.1 1.8-4.1 4.2 0 2 .8 3.3 1.3 5.3.6 2.3.7 7.8 2.5 7.8 1.9 0 1.3-5.7 4.7-5.7s2.8 5.7 4.7 5.7c1.8 0 1.9-5.5 2.5-7.8.5-2 1.3-3.3 1.3-5.3 0-2.4-1.7-4.2-4.1-4.2-1.8 0-2.6 1-4.4 1s-2.6-1-4.4-1z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M6.4 6.6c.4-.9 1.2-1.4 2.2-1.3\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.55\"/><path d=\"M19.4 1.6Q20.232 3.368 22 4.2Q20.232 5.032 19.4 6.8Q18.568 5.032 16.8 4.2Q18.568 3.368 19.4 1.6z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7.6 3.4c-2.4 0-4.1 1.8-4.1 4.2 0 2 .8 3.3 1.3 5.3.6 2.3.7 7.8 2.5 7.8 1.9 0 1.3-5.7 4.7-5.7s2.8 5.7 4.7 5.7c1.8 0 1.9-5.5 2.5-7.8.5-2 1.3-3.3 1.3-5.3 0-2.4-1.7-4.2-4.1-4.2-1.8 0-2.6 1-4.4 1s-2.6-1-4.4-1z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M6.4 6.6c.4-.9 1.2-1.4 2.2-1.3\" fill=\"none\" stroke=\"#BFD4FF\" stroke-width=\"1.4\"/><path d=\"M19.4 1.6Q20.232 3.368 22 4.2Q20.232 5.032 19.4 6.8Q18.568 5.032 16.8 4.2Q18.568 3.368 19.4 1.6z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/>",
"tilt": -4.0
},
"person": {
"svg": "<path d=\"M4.8 20.6c.6-4.3 3.3-6.4 7.2-6.4s6.6 2.1 7.2 6.4z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M8.1 8.2a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M4.8 20.6c.6-4.3 3.3-6.4 7.2-6.4s6.6 2.1 7.2 6.4z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M8.1 8.2a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0z\" fill=\"#FFE9BF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M8 18.4c.4-1 1-1.6 1.8-2\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/><path d=\"M10 8.4a0.6 0.6 0 1 0 1.2 0a0.6 0.6 0 1 0 -1.2 0z\" fill=\"#17150F\"/><path d=\"M12.8 8.4a0.6 0.6 0 1 0 1.2 0a0.6 0.6 0 1 0 -1.2 0z\" fill=\"#17150F\"/>",
"tilt": 5.0
},
"heart": {
"svg": "<path d=\"M12 20.2s-7.7-4.5-7.7-10.2A4.4 4.4 0 0 1 12 7.1a4.4 4.4 0 0 1 7.7 2.9c0 5.7-7.7 10.2-7.7 10.2z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 20.2s-7.7-4.5-7.7-10.2A4.4 4.4 0 0 1 12 7.1a4.4 4.4 0 0 1 7.7 2.9c0 5.7-7.7 10.2-7.7 10.2z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7 10.1c.1-1.1.8-1.9 1.9-2.1\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": -9.0
},
"home": {
"svg": "<path d=\"M5.7 10V20.6h12.6V10L12 4.6z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M2.6 11.5L12 3.3l9.4 8.2-1.7 1.8L12 6.6l-7.7 6.7z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M11.2 14.3h1.6a1.1 1.1 0 0 1 1.1 1.1v4.1a1.1 1.1 0 0 1 -1.1 1.1h-1.6a1.1 1.1 0 0 1 -1.1 -1.1v-4.1a1.1 1.1 0 0 1 1.1 -1.1z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M5.7 10V20.6h12.6V10L12 4.6z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M2.6 11.5L12 3.3l9.4 8.2-1.7 1.8L12 6.6l-7.7 6.7z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M11.2 14.3h1.6a1.1 1.1 0 0 1 1.1 1.1v4.1a1.1 1.1 0 0 1 -1.1 1.1h-1.6a1.1 1.1 0 0 1 -1.1 -1.1v-4.1a1.1 1.1 0 0 1 1.1 -1.1z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.6 13v4.6\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": 4.0
},
"pen": {
"svg": "<path d=\"M7.3 13.7L16 5a2.3 2.3 0 0 1 3.3 3.2l-8.8 8.8z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7.3 13.7l3.2 3.3-6.4 3z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7.3 13.7L16 5a2.3 2.3 0 0 1 3.3 3.2l-8.8 8.8z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.3 13.7l3.2 3.3-6.4 3z\" fill=\"#FFE9BF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M4.1 20l1.2-2.7 1.4 1.4z\" fill=\"#17150F\"/><path d=\"M9.6 12.5l5.8-5.8\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": 0.0
},
"code": {
"svg": "<path d=\"M6.1 4.4h11.8a3.3 3.3 0 0 1 3.3 3.3v8.6a3.3 3.3 0 0 1 -3.3 3.3h-11.8a3.3 3.3 0 0 1 -3.3 -3.3v-8.6a3.3 3.3 0 0 1 3.3 -3.3z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7 10l3 2.5-3 2.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.85\"/><path d=\"M12.4 15.3h4.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.65\"/><path d=\"M6.1 4.4h11.8a3.3 3.3 0 0 1 3.3 3.3v8.6a3.3 3.3 0 0 1 -3.3 3.3h-11.8a3.3 3.3 0 0 1 -3.3 -3.3v-8.6a3.3 3.3 0 0 1 3.3 -3.3z\" fill=\"#17150F\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7 10l3 2.5-3 2.5\" fill=\"none\" stroke=\"#3DDC84\" stroke-width=\"1.7\"/><path d=\"M12.4 15.3h4.4\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><path d=\"M4.8 6.8a0.6 0.6 0 1 0 1.2 0a0.6 0.6 0 1 0 -1.2 0z\" fill=\"#FF4B2B\"/><path d=\"M6.6 6.8a0.6 0.6 0 1 0 1.2 0a0.6 0.6 0 1 0 -1.2 0z\" fill=\"#FFC629\"/>",
"tilt": -6.0
},
"cup": {
"svg": "<path d=\"M8.6 2.8c-.8.9-.8 1.7 0 2.6M12.4 2.8c-.8.9-.8 1.7 0 2.6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.35\"/><path d=\"M16 10.6h1.6a2.5 2.5 0 0 1 0 5H16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.75\"/><path d=\"M4.8 8.6h11.4v6.2a5.2 5.2 0 0 1-5.2 5.2H10a5.2 5.2 0 0 1-5.2-5.2z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M8.6 2.8c-.8.9-.8 1.7 0 2.6M12.4 2.8c-.8.9-.8 1.7 0 2.6\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.2\"/><path d=\"M16 10.6h1.6a2.5 2.5 0 0 1 0 5H16\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.6\"/><path d=\"M4.8 8.6h11.4v6.2a5.2 5.2 0 0 1-5.2 5.2H10a5.2 5.2 0 0 1-5.2-5.2z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.2 11v3.4\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/><path d=\"M10.5 13.3c-.7-.7-1.9-.1-1.4.9.3.5 1.4 1.3 1.4 1.3s1.1-.8 1.4-1.3c.5-1-.7-1.6-1.4-.9z\" fill=\"#FFFFFF\"/>",
"tilt": 6.0
},
"fork": {
"svg": "<path d=\"M4.6 11.2c-.2-3.9 3-7 7-6.9 2.9.1 3.9 1.6 5.8 2.7 2.4 1.4 3.3 4.2 1.9 6.7-1.2 2.1-3.1 2.5-4.4 4.2-1.8 2.3-5.2 2.9-7.6 1.3-2.2-1.5-2.6-4.4-2.7-8z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7.5 11.6a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M17.3 15.6c.6-.6 1-1.3 1.2-2.1\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.35\"/><path d=\"M4.6 11.2c-.2-3.9 3-7 7-6.9 2.9.1 3.9 1.6 5.8 2.7 2.4 1.4 3.3 4.2 1.9 6.7-1.2 2.1-3.1 2.5-4.4 4.2-1.8 2.3-5.2 2.9-7.6 1.3-2.2-1.5-2.6-4.4-2.7-8z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.5 11.6a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M9.2 10.6a2 2 0 0 1 1.3-1.2\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/><path d=\"M17.3 15.6c.6-.6 1-1.3 1.2-2.1\" fill=\"none\" stroke=\"#BFD4FF\" stroke-width=\"1.2\"/>",
"tilt": -8.0
},
"moon": {
"svg": "<path d=\"M19.6 14.8A8.4 8.4 0 0 1 9.2 4.4a8.4 8.4 0 1 0 10.4 10.4z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M17.6 2.8Q18.496 4.704 20.4 5.6Q18.496 6.496 17.6 8.4Q16.704 6.496 14.8 5.6Q16.704 4.704 17.6 2.8z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M19.6 14.8A8.4 8.4 0 0 1 9.2 4.4a8.4 8.4 0 1 0 10.4 10.4z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M17.6 2.8Q18.496 4.704 20.4 5.6Q18.496 6.496 17.6 8.4Q16.704 6.496 14.8 5.6Q16.704 4.704 17.6 2.8z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M6 12.4c.1 1.4.6 2.6 1.4 3.6\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": -10.0
},
"music": {
"svg": "<path d=\"M9.2 17.8V6M19.8 15.8V4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.55\"/><path d=\"M9.2 5.8l10.6-2.1v3.1L9.2 8.9z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M4.1 18a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M14.7 16a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M9.2 17.8V6M19.8 15.8V4\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.4\"/><path d=\"M9.2 5.8l10.6-2.1v3.1L9.2 8.9z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M4.1 18a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M14.7 16a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M5.6 17.4l.8-.8M16.2 15.4l.8-.8\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": 8.0
},
"send": {
"svg": "<path d=\"M21 3L3.2 10.2l7.3 3.3 3.3 7.3z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M21 3L10.5 13.5l3.3 7.3z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M21 3L10.5 13.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.25\"/><path d=\"M21 3L3.2 10.2l7.3 3.3 3.3 7.3z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M21 3L10.5 13.5l3.3 7.3z\" fill=\"#BFD4FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M21 3L10.5 13.5\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.1\"/>",
"tilt": 0.0
},
"sparkle": {
"svg": "<path d=\"M10.6 2.8Q13.096 8.104 18.4 10.6Q13.096 13.096 10.6 18.4Q8.104 13.096 2.8 10.6Q8.104 8.104 10.6 2.8z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M18.2 14.2Q19.288 16.512 21.6 17.6Q19.288 18.688 18.2 21Q17.112 18.688 14.8 17.6Q17.112 16.512 18.2 14.2z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M10.6 2.8Q13.096 8.104 18.4 10.6Q13.096 13.096 10.6 18.4Q8.104 13.096 2.8 10.6Q8.104 8.104 10.6 2.8z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M18.2 14.2Q19.288 16.512 21.6 17.6Q19.288 18.688 18.2 21Q17.112 18.688 14.8 17.6Q17.112 16.512 18.2 14.2z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M8.6 7.6l.8-1.4\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": 6.0
},
"money": {
"svg": "<path d=\"M4.6 6.4h14.8a2.2 2.2 0 0 1 2.2 2.2v6.8a2.2 2.2 0 0 1 -2.2 2.2h-14.8a2.2 2.2 0 0 1 -2.2 -2.2v-6.8a2.2 2.2 0 0 1 2.2 -2.2z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M9.1 12a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M4.6 6.4h14.8a2.2 2.2 0 0 1 2.2 2.2v6.8a2.2 2.2 0 0 1 -2.2 2.2h-14.8a2.2 2.2 0 0 1 -2.2 -2.2v-6.8a2.2 2.2 0 0 1 2.2 -2.2z\" fill=\"#3DDC84\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M9.1 12a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M4.8 9.4a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0 -1.6 0z\" fill=\"#FFFFFF\"/><path d=\"M17.6 14.6a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0 -1.6 0z\" fill=\"#FFFFFF\"/><path d=\"M4.6 15.2h2.6\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": -8.0
},
"leaf": {
"svg": "<path d=\"M12 12.8c-.3-3.9-3.2-6.2-7.1-6 .2 3.9 3.1 6.1 7.1 6z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 12.8c.2-4.7 3.1-7.6 7.5-7.8-.1 4.5-3 7.5-7.5 7.8z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7.4 14.4h9.2l-1.3 6.4H8.7z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7.49 12.4h9.02a0.99 0.99 0 0 1 0.99 0.99v0.62a0.99 0.99 0 0 1 -0.99 0.99h-9.02a0.99 0.99 0 0 1 -0.99 -0.99v-0.62a0.99 0.99 0 0 1 0.99 -0.99z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 12.8c-.3-3.9-3.2-6.2-7.1-6 .2 3.9 3.1 6.1 7.1 6z\" fill=\"#3DDC84\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M12 12.8c.2-4.7 3.1-7.6 7.5-7.8-.1 4.5-3 7.5-7.5 7.8z\" fill=\"#3DDC84\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.4 14.4h9.2l-1.3 6.4H8.7z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.49 12.4h9.02a0.99 0.99 0 0 1 0.99 0.99v0.62a0.99 0.99 0 0 1 -0.99 0.99h-9.02a0.99 0.99 0 0 1 -0.99 -0.99v-0.62a0.99 0.99 0 0 1 0.99 -0.99z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.6 9l2.4 2.2M16.6 8l-2.6 2.8\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": 5.0
},
"pin": {
"svg": "<path d=\"M12 21.2s-6.7-6-6.7-11.3a6.7 6.7 0 0 1 13.4 0c0 5.3-6.7 11.3-6.7 11.3z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M9.4 9.9a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 21.2s-6.7-6-6.7-11.3a6.7 6.7 0 0 1 13.4 0c0 5.3-6.7 11.3-6.7 11.3z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M9.4 9.9a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.8 8.2c.3-1 .9-1.8 1.7-2.3\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": -5.0
},
"clock": {
"svg": "<path d=\"M4.2 5.6a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M15 5.6a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M3.8 13a8.2 8.2 0 1 0 16.4 0a8.2 8.2 0 1 0 -16.4 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M6.1 13a5.9 5.9 0 1 0 11.8 0a5.9 5.9 0 1 0 -11.8 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 9.6V13l2.4 1.6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.65\"/><path d=\"M4.2 5.6a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M15 5.6a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M3.8 13a8.2 8.2 0 1 0 16.4 0a8.2 8.2 0 1 0 -16.4 0z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M6.1 13a5.9 5.9 0 1 0 11.8 0a5.9 5.9 0 1 0 -11.8 0z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M12 9.6V13l2.4 1.6\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.5\"/>",
"tilt": 7.0
},
"car": {
"svg": "<path d=\"M2.6 15.6v-3.3c0-.9.6-1.6 1.5-1.8l2.6-.6 2.2-3.2c.4-.6 1-.9 1.7-.9h4.6c.7 0 1.3.3 1.7.9l2.3 3.2 1.4.3c.9.2 1.5 1 1.5 1.9v3.5c0 .6-.4 1-1 1H3.6c-.6 0-1-.4-1-1z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M9.4 9.7l1.5-2.2h2.6v2.2z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M15 7.5h.3c.3 0 .6.1.8.4l1.3 1.8H15z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M5 16.7a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M14.4 16.7a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M2.6 15.6v-3.3c0-.9.6-1.6 1.5-1.8l2.6-.6 2.2-3.2c.4-.6 1-.9 1.7-.9h4.6c.7 0 1.3.3 1.7.9l2.3 3.2 1.4.3c.9.2 1.5 1 1.5 1.9v3.5c0 .6-.4 1-1 1H3.6c-.6 0-1-.4-1-1z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M9.4 9.7l1.5-2.2h2.6v2.2z\" fill=\"#DCE6FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M15 7.5h.3c.3 0 .6.1.8.4l1.3 1.8H15z\" fill=\"#DCE6FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M5 16.7a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0z\" fill=\"#17150F\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M14.4 16.7a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0z\" fill=\"#17150F\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M6.4 16.7a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0z\" fill=\"#FFFFFF\"/><path d=\"M15.8 16.7a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0z\" fill=\"#FFFFFF\"/><path d=\"M19.35 12.6a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0z\" fill=\"#FFC629\"/><path d=\"M4.6 12.5h2.6\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": -6.0
},
"plane": {
"svg": "<path d=\"M12 2.6c.9 0 1.5 1 1.5 2.4v4.6l7.4 4.3v2l-7.4-2.2v4.2l2.2 1.7v1.6L12 20.3l-3.7.9v-1.6l2.2-1.7v-4.2l-7.4 2.2v-2l7.4-4.3V5c0-1.4.6-2.4 1.5-2.4z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M13.5 9.6l7.4 4.3v2l-7.4-2.2zM10.5 9.6l-7.4 4.3v2l7.4-2.2z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 2.6c.9 0 1.5 1 1.5 2.4v4.6l7.4 4.3v2l-7.4-2.2v4.2l2.2 1.7v1.6L12 20.3l-3.7.9v-1.6l2.2-1.7v-4.2l-7.4 2.2v-2l7.4-4.3V5c0-1.4.6-2.4 1.5-2.4z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M13.5 9.6l7.4 4.3v2l-7.4-2.2zM10.5 9.6l-7.4 4.3v2l7.4-2.2z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M11.25 6a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0z\" fill=\"#BFD4FF\"/><path d=\"M12.5 11.5v3.6\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": 38.0
},
"pill": {
"svg": "<path d=\"M6.3 8.7H12v6.6H6.3a3.3 3.3 0 0 1 0-6.6z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 8.7h5.7a3.3 3.3 0 0 1 0 6.6H12z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M14.2 10.8h2.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.35\"/><path d=\"M6.3 8.7H12v6.6H6.3a3.3 3.3 0 0 1 0-6.6z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M12 8.7h5.7a3.3 3.3 0 0 1 0 6.6H12z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M5.4 10.6h2.8\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/><path d=\"M14.2 10.8h2.4\" fill=\"none\" stroke=\"#BFD4FF\" stroke-width=\"1.2\"/>",
"tilt": -38.0
},
"cart": {
"svg": "<path d=\"M9.39 3.6h2.22a0.99 0.99 0 0 1 0.99 0.99v2.62a0.99 0.99 0 0 1 -0.99 0.99h-2.22a0.99 0.99 0 0 1 -0.99 -0.99v-2.62a0.99 0.99 0 0 1 0.99 -0.99z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M13.1 5.4a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M2.4 3.9h2.3l2.6 12.2h11\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.75\"/><path d=\"M5.4 7.6h15.3l-1.9 7.2H6.9z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7.4 19.2a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M15.4 19.2a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M9.39 3.6h2.22a0.99 0.99 0 0 1 0.99 0.99v2.62a0.99 0.99 0 0 1 -0.99 0.99h-2.22a0.99 0.99 0 0 1 -0.99 -0.99v-2.62a0.99 0.99 0 0 1 0.99 -0.99z\" fill=\"#3DDC84\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M13.1 5.4a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M2.4 3.9h2.3l2.6 12.2h11\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.6\"/><path d=\"M5.4 7.6h15.3l-1.9 7.2H6.9z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M8.2 9.6l.5 3\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/><path d=\"M7.4 19.2a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0z\" fill=\"#17150F\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M15.4 19.2a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0z\" fill=\"#17150F\" stroke=\"#17150F\" stroke-width=\"1.25\"/>",
"tilt": 5.0
},
"ball": {
"svg": "<path d=\"M3.4 12a8.6 8.6 0 1 0 17.2 0a8.6 8.6 0 1 0 -17.2 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M4.4 8.2c3.2 1.4 4.7 4.8 3.6 8.8M19.6 15.8c-3.2-1.4-4.7-4.8-3.6-8.8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.65\"/><path d=\"M3.4 12a8.6 8.6 0 1 0 17.2 0a8.6 8.6 0 1 0 -17.2 0z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M4.4 8.2c3.2 1.4 4.7 4.8 3.6 8.8M19.6 15.8c-3.2-1.4-4.7-4.8-3.6-8.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><path d=\"M7.4 6.4c.8-.7 1.7-1.2 2.7-1.4\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": 12.0
},
"paw": {
"svg": "<path d=\"M12 12.2c-2.8 0-5.6 3.4-5.6 5.6 0 1.6 1.2 2.4 2.6 2.4 1.2 0 2-.6 3-.6s1.8.6 3 .6c1.4 0 2.6-.8 2.6-2.4 0-2.2-2.8-5.6-5.6-5.6z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M3.3 10.4a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7 6.4a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M13 6.4a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M16.9 10.4a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 12.2c-2.8 0-5.6 3.4-5.6 5.6 0 1.6 1.2 2.4 2.6 2.4 1.2 0 2-.6 3-.6s1.8.6 3 .6c1.4 0 2.6-.8 2.6-2.4 0-2.2-2.8-5.6-5.6-5.6z\" fill=\"#FF9EC0\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M3.3 10.4a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0z\" fill=\"#FF9EC0\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7 6.4a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z\" fill=\"#FF9EC0\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M13 6.4a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z\" fill=\"#FF9EC0\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M16.9 10.4a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0z\" fill=\"#FF9EC0\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M9.4 15.6c.4-.8 1-1.4 1.7-1.8\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": -10.0
},
"scissors": {
"svg": "<path d=\"M8.3 15.3L15.6 3.4c.7.4 1 1.2.6 1.9l-6.4 10.8z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M15.7 15.3L8.4 3.4c-.7.4-1 1.2-.6 1.9l6.4 10.8z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M4.2 17.5a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M14.4 17.5a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M8.3 15.3L15.6 3.4c.7.4 1 1.2.6 1.9l-6.4 10.8z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M15.7 15.3L8.4 3.4c-.7.4-1 1.2-.6 1.9l6.4 10.8z\" fill=\"#BFD4FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M4.2 17.5a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M14.4 17.5a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M5.8 17.5a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0z\" fill=\"#FFFFFF\"/><path d=\"M16 17.5a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0z\" fill=\"#FFFFFF\"/>",
"tilt": 8.0
},
"laundry": {
"svg": "<path d=\"M7.3 2.6h9.4a3.3 3.3 0 0 1 3.3 3.3v12.2a3.3 3.3 0 0 1 -3.3 3.3h-9.4a3.3 3.3 0 0 1 -3.3 -3.3v-12.2a3.3 3.3 0 0 1 3.3 -3.3z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M4.6 7.2h14.8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.25\"/><path d=\"M7 14a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7.2 14.6c1.6-1 3.2-1 4.8 0s3.2 1 4.8 0a4.8 4.8 0 0 1-9.6 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7.3 2.6h9.4a3.3 3.3 0 0 1 3.3 3.3v12.2a3.3 3.3 0 0 1 -3.3 3.3h-9.4a3.3 3.3 0 0 1 -3.3 -3.3v-12.2a3.3 3.3 0 0 1 3.3 -3.3z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M4.6 7.2h14.8\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.1\"/><path d=\"M6.35 4.9a0.85 0.85 0 1 0 1.7 0a0.85 0.85 0 1 0 -1.7 0z\" fill=\"#FF4B2B\"/><path d=\"M8.95 4.9a0.85 0.85 0 1 0 1.7 0a0.85 0.85 0 1 0 -1.7 0z\" fill=\"#FFC629\"/><path d=\"M7 14a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z\" fill=\"#DCE6FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.2 14.6c1.6-1 3.2-1 4.8 0s3.2 1 4.8 0a4.8 4.8 0 0 1-9.6 0z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M9.4 11.8a3.4 3.4 0 0 1 1.7-1.2\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": -5.0
},
"broom": {
"svg": "<path d=\"M12 1.8h0a0.9 0.9 0 0 1 0.9 0.9v8.4a0.9 0.9 0 0 1 -0.9 0.9h-0a0.9 0.9 0 0 1 -0.9 -0.9v-8.4a0.9 0.9 0 0 1 0.9 -0.9z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M8.8 13.4h6.4l2.8 7.8H6z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M10.2 15.4l-.9 4.2M12 15.4v4.4M13.8 15.4l.9 4.2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.05\"/><path d=\"M9.39 11.2h5.22a0.99 0.99 0 0 1 0.99 0.99v0.62a0.99 0.99 0 0 1 -0.99 0.99h-5.22a0.99 0.99 0 0 1 -0.99 -0.99v-0.62a0.99 0.99 0 0 1 0.99 -0.99z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 1.8h0a0.9 0.9 0 0 1 0.9 0.9v8.4a0.9 0.9 0 0 1 -0.9 0.9h-0a0.9 0.9 0 0 1 -0.9 -0.9v-8.4a0.9 0.9 0 0 1 0.9 -0.9z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M8.8 13.4h6.4l2.8 7.8H6z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M10.2 15.4l-.9 4.2M12 15.4v4.4M13.8 15.4l.9 4.2\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"0.9\"/><path d=\"M9.39 11.2h5.22a0.99 0.99 0 0 1 0.99 0.99v0.62a0.99 0.99 0 0 1 -0.99 0.99h-5.22a0.99 0.99 0 0 1 -0.99 -0.99v-0.62a0.99 0.99 0 0 1 0.99 -0.99z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/>",
"tilt": 24.0
},
"water": {
"svg": "<path d=\"M11.4 3s-6.4 6.9-6.4 11.4a6.4 6.4 0 0 0 12.8 0C17.8 9.9 11.4 3 11.4 3z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M18.6 2.8s-1.9 2-1.9 3.4a1.9 1.9 0 0 0 3.8 0c0-1.4-1.9-3.4-1.9-3.4z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M11.4 3s-6.4 6.9-6.4 11.4a6.4 6.4 0 0 0 12.8 0C17.8 9.9 11.4 3 11.4 3z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M18.6 2.8s-1.9 2-1.9 3.4a1.9 1.9 0 0 0 3.8 0c0-1.4-1.9-3.4-1.9-3.4z\" fill=\"#DCE6FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M8.2 14.4a3.4 3.4 0 0 0 2 3.1\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": -6.0
},
"bin": {
"svg": "<path d=\"M9.8 5.4V4c0-.6.4-1 1-1h2.4c.6 0 1 .4 1 1v1.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.55\"/><path d=\"M5.6 8.2h12.8l-1.2 11.6c-.1 1-.9 1.7-1.9 1.7H8.7c-1 0-1.8-.7-1.9-1.7z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M10 11.4v6.8M14 11.4v6.8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.55\"/><path d=\"M5.32 5.2h13.36a1.32 1.32 0 0 1 1.32 1.32v0.36a1.32 1.32 0 0 1 -1.32 1.32h-13.36a1.32 1.32 0 0 1 -1.32 -1.32v-0.36a1.32 1.32 0 0 1 1.32 -1.32z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M9.8 5.4V4c0-.6.4-1 1-1h2.4c.6 0 1 .4 1 1v1.4\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.4\"/><path d=\"M5.6 8.2h12.8l-1.2 11.6c-.1 1-.9 1.7-1.9 1.7H8.7c-1 0-1.8-.7-1.9-1.7z\" fill=\"#3DDC84\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M10 11.4v6.8M14 11.4v6.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.4\"/><path d=\"M5.32 5.2h13.36a1.32 1.32 0 0 1 1.32 1.32v0.36a1.32 1.32 0 0 1 -1.32 1.32h-13.36a1.32 1.32 0 0 1 -1.32 -1.32v-0.36a1.32 1.32 0 0 1 1.32 -1.32z\" fill=\"#3DDC84\" stroke=\"#17150F\" stroke-width=\"1.25\"/>",
"tilt": 5.0
},
"parcel": {
"svg": "<path d=\"M5.36 8.2h13.28a1.76 1.76 0 0 1 1.76 1.76v8.88a1.76 1.76 0 0 1 -1.76 1.76h-13.28a1.76 1.76 0 0 1 -1.76 -1.76v-8.88a1.76 1.76 0 0 1 1.76 -1.76z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M4.14 4.2h15.72a1.54 1.54 0 0 1 1.54 1.54v1.52a1.54 1.54 0 0 1 -1.54 1.54h-15.72a1.54 1.54 0 0 1 -1.54 -1.54v-1.52a1.54 1.54 0 0 1 1.54 -1.54z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M10.2 4.2h3.6v4.6h-3.6z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M10.2 8.8h3.6v4.4l-1.8-1.1-1.8 1.1z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M14.57 15h3.06a0.77 0.77 0 0 1 0.77 0.77v2.06a0.77 0.77 0 0 1 -0.77 0.77h-3.06a0.77 0.77 0 0 1 -0.77 -0.77v-2.06a0.77 0.77 0 0 1 0.77 -0.77z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M5.36 8.2h13.28a1.76 1.76 0 0 1 1.76 1.76v8.88a1.76 1.76 0 0 1 -1.76 1.76h-13.28a1.76 1.76 0 0 1 -1.76 -1.76v-8.88a1.76 1.76 0 0 1 1.76 -1.76z\" fill=\"#FFE9BF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M4.14 4.2h15.72a1.54 1.54 0 0 1 1.54 1.54v1.52a1.54 1.54 0 0 1 -1.54 1.54h-15.72a1.54 1.54 0 0 1 -1.54 -1.54v-1.52a1.54 1.54 0 0 1 1.54 -1.54z\" fill=\"#FFE9BF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M10.2 4.2h3.6v4.6h-3.6z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M10.2 8.8h3.6v4.4l-1.8-1.1-1.8 1.1z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M14.57 15h3.06a0.77 0.77 0 0 1 0.77 0.77v2.06a0.77 0.77 0 0 1 -0.77 0.77h-3.06a0.77 0.77 0 0 1 -0.77 -0.77v-2.06a0.77 0.77 0 0 1 0.77 -0.77z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M6 11.4v4\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": -6.0
},
"laptop": {
"svg": "<path d=\"M6.38 4h11.24a1.98 1.98 0 0 1 1.98 1.98v7.24a1.98 1.98 0 0 1 -1.98 1.98h-11.24a1.98 1.98 0 0 1 -1.98 -1.98v-7.24a1.98 1.98 0 0 1 1.98 -1.98z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M6.89 5.5h10.22a0.99 0.99 0 0 1 0.99 0.99v6.22a0.99 0.99 0 0 1 -0.99 0.99h-10.22a0.99 0.99 0 0 1 -0.99 -0.99v-6.22a0.99 0.99 0 0 1 0.99 -0.99z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M8.2 8.6h4.6M8.2 11h7.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.35\"/><path d=\"M1.8 16.2h20.4l-.6 1.8c-.3.8-1 1.3-1.9 1.3H4.3c-.9 0-1.6-.5-1.9-1.3z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M10.4 17.2h3.2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.25\"/><path d=\"M6.38 4h11.24a1.98 1.98 0 0 1 1.98 1.98v7.24a1.98 1.98 0 0 1 -1.98 1.98h-11.24a1.98 1.98 0 0 1 -1.98 -1.98v-7.24a1.98 1.98 0 0 1 1.98 -1.98z\" fill=\"#17150F\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M6.89 5.5h10.22a0.99 0.99 0 0 1 0.99 0.99v6.22a0.99 0.99 0 0 1 -0.99 0.99h-10.22a0.99 0.99 0 0 1 -0.99 -0.99v-6.22a0.99 0.99 0 0 1 0.99 -0.99z\" fill=\"#DCE6FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M8.2 8.6h4.6M8.2 11h7.4\" fill=\"none\" stroke=\"#2F6BFF\" stroke-width=\"1.2\"/><path d=\"M1.8 16.2h20.4l-.6 1.8c-.3.8-1 1.3-1.9 1.3H4.3c-.9 0-1.6-.5-1.9-1.3z\" fill=\"#BFD4FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M10.4 17.2h3.2\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.1\"/>",
"tilt": 5.0
},
"bike": {
"svg": "<path d=\"M1.9 16a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M14.3 16a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M5.8 16l3.6-6.6h6.4L18.2 16M9.4 9.4L12.4 16H5.8M15.8 9.4L12.4 16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.95\"/><path d=\"M7.8 7h3.2M15.8 9.4l-.9-3.2h2.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.75\"/><path d=\"M1.9 16a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0z\" fill=\"#17150F\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M14.3 16a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0z\" fill=\"#17150F\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M3.5 16a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0z\" fill=\"#FFFFFF\"/><path d=\"M15.9 16a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0z\" fill=\"#FFFFFF\"/><path d=\"M5.8 16l3.6-6.6h6.4L18.2 16M9.4 9.4L12.4 16H5.8M15.8 9.4L12.4 16\" fill=\"none\" stroke=\"#FF4B2B\" stroke-width=\"1.8\"/><path d=\"M7.8 7h3.2M15.8 9.4l-.9-3.2h2.4\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.6\"/>",
"tilt": -6.0
},
"bus": {
"svg": "<path d=\"M7.21 17h0.78a1.21 1.21 0 0 1 1.21 1.21v1.58a1.21 1.21 0 0 1 -1.21 1.21h-0.78a1.21 1.21 0 0 1 -1.21 -1.21v-1.58a1.21 1.21 0 0 1 1.21 -1.21z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M16.01 17h0.78a1.21 1.21 0 0 1 1.21 1.21v1.58a1.21 1.21 0 0 1 -1.21 1.21h-0.78a1.21 1.21 0 0 1 -1.21 -1.21v-1.58a1.21 1.21 0 0 1 1.21 -1.21z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7.3 2.8h9.4a3.3 3.3 0 0 1 3.3 3.3v9.4a3.3 3.3 0 0 1 -3.3 3.3h-9.4a3.3 3.3 0 0 1 -3.3 -3.3v-9.4a3.3 3.3 0 0 1 3.3 -3.3z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7.12 6.2h9.76a1.32 1.32 0 0 1 1.32 1.32v3.36a1.32 1.32 0 0 1 -1.32 1.32h-9.76a1.32 1.32 0 0 1 -1.32 -1.32v-3.36a1.32 1.32 0 0 1 1.32 -1.32z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M9.6 4.5h4.8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.25\"/><path d=\"M7.21 17h0.78a1.21 1.21 0 0 1 1.21 1.21v1.58a1.21 1.21 0 0 1 -1.21 1.21h-0.78a1.21 1.21 0 0 1 -1.21 -1.21v-1.58a1.21 1.21 0 0 1 1.21 -1.21z\" fill=\"#17150F\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M16.01 17h0.78a1.21 1.21 0 0 1 1.21 1.21v1.58a1.21 1.21 0 0 1 -1.21 1.21h-0.78a1.21 1.21 0 0 1 -1.21 -1.21v-1.58a1.21 1.21 0 0 1 1.21 -1.21z\" fill=\"#17150F\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.3 2.8h9.4a3.3 3.3 0 0 1 3.3 3.3v9.4a3.3 3.3 0 0 1 -3.3 3.3h-9.4a3.3 3.3 0 0 1 -3.3 -3.3v-9.4a3.3 3.3 0 0 1 3.3 -3.3z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.12 6.2h9.76a1.32 1.32 0 0 1 1.32 1.32v3.36a1.32 1.32 0 0 1 -1.32 1.32h-9.76a1.32 1.32 0 0 1 -1.32 -1.32v-3.36a1.32 1.32 0 0 1 1.32 -1.32z\" fill=\"#DCE6FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M9.6 4.5h4.8\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.1\"/><path d=\"M6.65 15.4a1.05 1.05 0 1 0 2.1 0a1.05 1.05 0 1 0 -2.1 0z\" fill=\"#FFFFFF\"/><path d=\"M15.25 15.4a1.05 1.05 0 1 0 2.1 0a1.05 1.05 0 1 0 -2.1 0z\" fill=\"#FFFFFF\"/><path d=\"M7.6 8v2.4\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": 5.0
},
"camera": {
"svg": "<path d=\"M3 8.8c0-1.1.9-2 2-2h2.4l1.4-2.2h6.4l1.4 2.2H19c1.1 0 2 .9 2 2v9.4c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7.5 13.4a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M9.4 13.4a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M3 8.8c0-1.1.9-2 2-2h2.4l1.4-2.2h6.4l1.4 2.2H19c1.1 0 2 .9 2 2v9.4c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.5 13.4a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M9.4 13.4a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0z\" fill=\"#17150F\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M10.2 12.4a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0 -1.6 0z\" fill=\"#FFFFFF\"/><path d=\"M17.1 9.6a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0z\" fill=\"#FFC629\"/>",
"tilt": -7.0
},
"tv": {
"svg": "<path d=\"M8.6 2.8L12 6.2l3.4-3.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.55\"/><path d=\"M5.46 6.2h13.08a2.86 2.86 0 0 1 2.86 2.86v7.88a2.86 2.86 0 0 1 -2.86 2.86h-13.08a2.86 2.86 0 0 1 -2.86 -2.86v-7.88a2.86 2.86 0 0 1 2.86 -2.86z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M6.36 8.2h7.88a1.76 1.76 0 0 1 1.76 1.76v6.08a1.76 1.76 0 0 1 -1.76 1.76h-7.88a1.76 1.76 0 0 1 -1.76 -1.76v-6.08a1.76 1.76 0 0 1 1.76 -1.76z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M8.6 2.8L12 6.2l3.4-3.4\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.4\"/><path d=\"M5.46 6.2h13.08a2.86 2.86 0 0 1 2.86 2.86v7.88a2.86 2.86 0 0 1 -2.86 2.86h-13.08a2.86 2.86 0 0 1 -2.86 -2.86v-7.88a2.86 2.86 0 0 1 2.86 -2.86z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M6.36 8.2h7.88a1.76 1.76 0 0 1 1.76 1.76v6.08a1.76 1.76 0 0 1 -1.76 1.76h-7.88a1.76 1.76 0 0 1 -1.76 -1.76v-6.08a1.76 1.76 0 0 1 1.76 -1.76z\" fill=\"#DCE6FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M17.65 10.4a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0z\" fill=\"#FFFFFF\"/><path d=\"M17.65 13.4a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0z\" fill=\"#FFFFFF\"/><path d=\"M6.8 10.6l1.8-1.6\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": 6.0
},
"game": {
"svg": "<path d=\"M7.6 7h8.8c2.3 0 4.1 1.5 4.5 3.8l.9 5.4c.3 1.9-1.2 3.6-3.1 3.6-1 0-1.9-.5-2.5-1.3L15 17H9l-1.2 1.5c-.6.8-1.5 1.3-2.5 1.3-1.9 0-3.4-1.7-3.1-3.6l.9-5.4C3.5 8.5 5.3 7 7.6 7z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M7.8 10.6v3.8M5.9 12.5h3.8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.75\"/><path d=\"M7.6 7h8.8c2.3 0 4.1 1.5 4.5 3.8l.9 5.4c.3 1.9-1.2 3.6-3.1 3.6-1 0-1.9-.5-2.5-1.3L15 17H9l-1.2 1.5c-.6.8-1.5 1.3-2.5 1.3-1.9 0-3.4-1.7-3.1-3.6l.9-5.4C3.5 8.5 5.3 7 7.6 7z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.8 10.6v3.8M5.9 12.5h3.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.6\"/><path d=\"M15 11.2a1 1 0 1 0 2 0a1 1 0 1 0 -2 0z\" fill=\"#FFC629\"/><path d=\"M17 13.4a1 1 0 1 0 2 0a1 1 0 1 0 -2 0z\" fill=\"#FF4B2B\"/>",
"tilt": -8.0
},
"key": {
"svg": "<path d=\"M10.6 11.2l9.2 9.2-1.8 1.8-1.5-1.5-1.5 1.5-1.6-1.6 1.5-1.5-6.1-6.1z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M2.6 8.4a5.2 5.2 0 1 0 10.4 0a5.2 5.2 0 1 0 -10.4 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M5.4 7.8a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M10.6 11.2l9.2 9.2-1.8 1.8-1.5-1.5-1.5 1.5-1.6-1.6 1.5-1.5-6.1-6.1z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M2.6 8.4a5.2 5.2 0 1 0 10.4 0a5.2 5.2 0 1 0 -10.4 0z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M5.4 7.8a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M4.6 10.4a3.6 3.6 0 0 0 1.4 1.8\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": 0.0
},
"stethoscope": {
"svg": "<path d=\"M6.2 3.6v5a4 4 0 0 0 8 0v-5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5.05\"/><path d=\"M10.2 12.6v2.2a4.2 4.2 0 0 0 8.4 0v-1.6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5.05\"/><path d=\"M15.7 11a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M6.2 3.6v5a4 4 0 0 0 8 0v-5\" fill=\"none\" stroke=\"#2F6BFF\" stroke-width=\"1.9\"/><path d=\"M10.2 12.6v2.2a4.2 4.2 0 0 0 8.4 0v-1.6\" fill=\"none\" stroke=\"#2F6BFF\" stroke-width=\"1.9\"/><path d=\"M5.1 3.2a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0z\" fill=\"#FF4B2B\"/><path d=\"M13.1 3.2a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0z\" fill=\"#FF4B2B\"/><path d=\"M15.7 11a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0z\" fill=\"#BFD4FF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M17.4 11a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0z\" fill=\"#FFFFFF\"/>",
"tilt": -6.0
},
"school": {
"svg": "<path d=\"M6.4 10.4v4.6c0 1.7 2.5 3.1 5.6 3.1s5.6-1.4 5.6-3.1v-4.6L12 13z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 4l10 4.6L12 13.2 2 8.6z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 8.6l6.8 2.4v5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.45\"/><path d=\"M6.4 10.4v4.6c0 1.7 2.5 3.1 5.6 3.1s5.6-1.4 5.6-3.1v-4.6L12 13z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M12 4l10 4.6L12 13.2 2 8.6z\" fill=\"#17150F\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M12 8.6l6.8 2.4v5\" fill=\"none\" stroke=\"#FFC629\" stroke-width=\"1.3\"/><path d=\"M17.6 16.6a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0z\" fill=\"#FFC629\"/><path d=\"M8.4 13.2v2.2\" fill=\"none\" stroke=\"rgba(255,255,255,.8)\" stroke-width=\"1.4\"/>",
"tilt": -5.0
},
"cake": {
"svg": "<path d=\"M2.8 20.8h18.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.45\"/><path d=\"M6.2 11.6h11.6a2.2 2.2 0 0 1 2.2 2.2v4.8a2.2 2.2 0 0 1 -2.2 2.2h-11.6a2.2 2.2 0 0 1 -2.2 -2.2v-4.8a2.2 2.2 0 0 1 2.2 -2.2z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M4 13.4c0-1 .8-1.8 1.8-1.8h12.4c1 0 1.8.8 1.8 1.8v1.2c-.9 0-1.3.9-2 .9s-1.1-.9-2-.9-1.3.9-2 .9-1.1-.9-2-.9-1.3.9-2 .9-1.1-.9-2-.9-1.3.9-2 .9z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M11.66 6h0.68a0.66 0.66 0 0 1 0.66 0.66v4.28a0.66 0.66 0 0 1 -0.66 0.66h-0.68a0.66 0.66 0 0 1 -0.66 -0.66v-4.28a0.66 0.66 0 0 1 0.66 -0.66z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M12 1.8c1.2 1.3 1.7 2.3 1.7 3a1.7 1.7 0 0 1-3.4 0c0-.7.5-1.7 1.7-3z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M2.8 20.8h18.4\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.3\"/><path d=\"M6.2 11.6h11.6a2.2 2.2 0 0 1 2.2 2.2v4.8a2.2 2.2 0 0 1 -2.2 2.2h-11.6a2.2 2.2 0 0 1 -2.2 -2.2v-4.8a2.2 2.2 0 0 1 2.2 -2.2z\" fill=\"#FF9EC0\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M4 13.4c0-1 .8-1.8 1.8-1.8h12.4c1 0 1.8.8 1.8 1.8v1.2c-.9 0-1.3.9-2 .9s-1.1-.9-2-.9-1.3.9-2 .9-1.1-.9-2-.9-1.3.9-2 .9-1.1-.9-2-.9-1.3.9-2 .9z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M11.66 6h0.68a0.66 0.66 0 0 1 0.66 0.66v4.28a0.66 0.66 0 0 1 -0.66 0.66h-0.68a0.66 0.66 0 0 1 -0.66 -0.66v-4.28a0.66 0.66 0 0 1 0.66 -0.66z\" fill=\"#2F6BFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M12 1.8c1.2 1.3 1.7 2.3 1.7 3a1.7 1.7 0 0 1-3.4 0c0-.7.5-1.7 1.7-3z\" fill=\"#FFC629\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M7.35 17.6a0.65 0.65 0 1 0 1.3 0a0.65 0.65 0 1 0 -1.3 0z\" fill=\"#FFC629\"/><path d=\"M11.75 18.2a0.65 0.65 0 1 0 1.3 0a0.65 0.65 0 1 0 -1.3 0z\" fill=\"#2F6BFF\"/><path d=\"M15.55 17.2a0.65 0.65 0 1 0 1.3 0a0.65 0.65 0 1 0 -1.3 0z\" fill=\"#FFFFFF\"/>",
"tilt": 5.0
},
"calendar": {
"svg": "<path d=\"M6.26 5h11.48a2.86 2.86 0 0 1 2.86 2.86v10.08a2.86 2.86 0 0 1 -2.86 2.86h-11.48a2.86 2.86 0 0 1 -2.86 -2.86v-10.08a2.86 2.86 0 0 1 2.86 -2.86z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M3.4 7.6c0-1.4 1.2-2.6 2.6-2.6h12c1.4 0 2.6 1.2 2.6 2.6v2.4H3.4z\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"4.4\"/><path d=\"M8 3v3.8M16 3v3.8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.75\"/><path d=\"M6.26 5h11.48a2.86 2.86 0 0 1 2.86 2.86v10.08a2.86 2.86 0 0 1 -2.86 2.86h-11.48a2.86 2.86 0 0 1 -2.86 -2.86v-10.08a2.86 2.86 0 0 1 2.86 -2.86z\" fill=\"#FFFFFF\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M3.4 7.6c0-1.4 1.2-2.6 2.6-2.6h12c1.4 0 2.6 1.2 2.6 2.6v2.4H3.4z\" fill=\"#FF4B2B\" stroke=\"#17150F\" stroke-width=\"1.25\"/><path d=\"M8 3v3.8M16 3v3.8\" fill=\"none\" stroke=\"#17150F\" stroke-width=\"1.6\"/><path d=\"M7.05 13.6a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0z\" fill=\"#BFD4FF\"/><path d=\"M11.05 13.6a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0z\" fill=\"#BFD4FF\"/><path d=\"M15.05 13.6a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0z\" fill=\"#BFD4FF\"/><path d=\"M7.05 17.2a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0z\" fill=\"#BFD4FF\"/><path d=\"M11.05 17.2a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0z\" fill=\"#BFD4FF\"/><path d=\"M14.8 17.2a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0z\" fill=\"#2F6BFF\"/>",
"tilt": -6.0
}
};

window.stickerSVG = (name, cls = "stk") => {
  const s = window.STICKERS[name];
  return `<svg class="${cls}" viewBox="0 0 24 24" style="--tilt:${s.tilt}deg" aria-hidden="true"><g stroke-linecap="round" stroke-linejoin="round">${s.svg}</g></svg>`;
};
// Everything Raufan has made, in the order muhraufan.com lists it.
// The lines are the ones on muhraufan.com. To add one: copy an entry and put its icon in shared/icons/.
//   kind:   where it runs, as printed on the sticker
//   status: "Soon" or "Beta", or leave it out
//   shape:  "square" for an app icon (it gets a rounded white rim), "free" for a cut-out shape
window.APPS = [
  {
    id: "daytoday", name: "Day to Day", kind: "iOS",
    line: "A journal with only two tenses.",
    icon: "../shared/icons/daytoday.png", shape: "square", zoom: 1.09,
    links: [
      { label: "daytoday.muhraufan.com", href: "https://daytoday.muhraufan.com" },
      { label: "App Store", href: "https://apps.apple.com/app/id6843531792" },
    ],
  },
  {
    id: "horizon", name: "Horizon", kind: "iOS",
    line: "Prayer times in the sky you’re under.",
    icon: "../shared/icons/horizon.png", shape: "square",
    links: [
      { label: "horizon.muhraufan.com", href: "https://horizon.muhraufan.com" },
      { label: "App Store", href: "https://apps.apple.com/app/horizon-prayer-times-qibla/id6830726379" },
    ],
  },
  {
    id: "clacky", name: "Clacky", kind: "iOS", status: "Soon",
    line: "Your iPhone keyboard as the buttons of computers past.",
    icon: "../shared/icons/clacky.png", shape: "square",
    links: [{ label: "clacky.muhraufan.com", href: "https://clacky.muhraufan.com" }],
  },
  {
    id: "robodust", name: "RoboDust", kind: "macOS",
    line: "A robot vacuum for your Mac desktop.",
    icon: "../shared/icons/robodust.png", shape: "square",
    links: [{ label: "robodust.muhraufan.com", href: "https://robodust.muhraufan.com" }],
  },
  {
    id: "mine", name: "Mine", kind: "macOS", status: "Beta",
    line: "A browser for the Mac.",
    icon: "../shared/icons/mine.png", shape: "square",
    links: [{ label: "minebrowser.com", href: "https://www.minebrowser.com" }],
  },
  {
    id: "arsip", name: "arsip", kind: "macOS · iOS",
    line: "Paperwork organizer.",
    icon: "../shared/icons/arsip.png", shape: "square",
    links: [{ label: "arsip.app", href: "https://arsip.app" }],
  },
  {
    id: "risokit", name: "Riso Kit", kind: "Web",
    line: "A browser-based halftone gradient toolkit.",
    icon: "../shared/icons/risokit.svg", shape: "square",
    links: [{ label: "risokit.dev", href: "https://risokit.dev" }],
  },
  {
    id: "transit", name: "Transit Map", kind: "Web",
    line: "Cartography with uncommon care.",
    icon: "../shared/icons/transit.svg", shape: "square",
    links: [{ label: "Open the map", href: "https://muhraufan.com/lab/tokyo-transit-map.html" }],
  },
  {
    id: "twp", name: "The Weekend Project", kind: "Guide",
    line: "Design your first app with your own taste, and build it with AI.",
    icon: "../shared/icons/twp.png", shape: "free",
    links: [{ label: "theweekendproject.club", href: "https://theweekendproject.club" }],
  },
];

// The one who made them: a bonus sticker in the pack, with a few words about him on its card.
// The picture is his portrait from muhraufan.com, cut out of its yellow square by tools/cutout.sh.
window.ME = {
  id: "me", name: "Raufan", kind: "Designer", place: "Tokyo",
  line: "I\u2019m a product designer in Tokyo. I\u2019ve spent twelve years designing apps for other people, and these days I also build my own, for the love of the game.",
  icon: "../shared/icons/raufan.png", shape: "free",
  links: [{ label: "muhraufan.com", href: "https://muhraufan.com" }],
};

window.linksHTML = (app) =>
  app.links
    .map((l) => `<a href="${l.href}" target="_blank" rel="noopener">${l.label}${icon("arrow-up-right")}</a>`)
    .join("");
// The stickers that are drawn, not pictures: the three that are only words, and the strips from the label maker.
// The pack (pack/pack.js) makes its stickers from these, and muhraufan.com draws the stickers on a posted
// postcard with ART.onCard, from the same drawings. Needs shared/stickers.js and shared/apps.js first.
window.ART = (() => {
const { STICKERS, APPS, ME } = window;
const BACK = "#f3efe6";
// Three stickers that are only words: a badge, a key tag and a wobbly one. Drawn in a 100 square; shape is the cut line.
const WORDS = (() => {
  const INK = "#17150f", type = `font-family="'Plus Jakarta Sans',system-ui,sans-serif" font-weight="800" text-anchor="middle"`;
  const cut = (d, fill) => `<path d="${d}" fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
  const round = "M6 50a44 44 0 1 0 88 0a44 44 0 1 0 -88 0z";
  const tag = "M27 26H88a7 7 0 0 1 7 7V67a7 7 0 0 1 -7 7H27L6.5 54a5 5 0 0 1 0 -8z";
  const wobble = "M" + Array.from({ length: 90 }, (_, i) => { const a = (i / 90) * Math.PI * 2, r = 42.5 + 2.8 * Math.cos(a * 9); return `${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`; }).join("L") + "z";
  const heart = STICKERS.heart.svg.split("/>").slice(1, 3).join("/>") + "/>"; // Day to Day's heart, without its own white edge
  const silly = [["S", 28.5, 77, -10, "#FFD166"], ["I", 40, 75, 9, "#fff"], ["L", 49.5, 78, -6, "#7CF5B0"], ["L", 60.5, 75.5, 8, "#FFD166"], ["Y", 72.5, 78, -9, "#fff"]];
  return {
    love: { label: "For the love of the game", shape: round, svg: `${cut(round, "#FFD166")}
      <circle cx="50" cy="50" r="39.5" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width=".9" stroke-dasharray="1.4 2.6" stroke-linecap="round"/>
      <g ${type} fill="${INK}"><text x="50" y="32.5" font-size="7.6" letter-spacing="1.3">FOR THE</text><text x="50" y="68.5" font-size="7.6" letter-spacing="1.1">OF THE GAME</text>
        <text x="51.4" y="57.6" font-size="25">LOVE</text><text x="50" y="56" font-size="25" fill="#FF4B2B" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round" paint-order="stroke">LOVE</text></g>
      <g transform="translate(44.6 71.2) scale(.45)">${heart}</g>` },
    key: { label: "Delightful is the key", shape: tag, svg: `${cut(tag, "#2F6BFF")}
      <path d="M30 30.5H87a3.5 3.5 0 0 1 3.5 3.5V66a3.5 3.5 0 0 1 -3.5 3.5H30" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".9" stroke-dasharray="2.2 2.4" stroke-linecap="round"/>
      <circle cx="19" cy="50" r="5" fill="#fffdf8" stroke="${INK}" stroke-width="1.6"/><circle cx="19" cy="50" r="2.1" fill="${INK}"/>
      <g ${type}><text x="60.6" y="52" font-size="12.6" fill="${INK}" fill-opacity=".45">Delightful</text><text x="60" y="51" font-size="12.6" fill="#fff">Delightful</text>
        <text x="60" y="62.5" font-size="6.6" letter-spacing="1.7" fill="#FFD166">IS THE KEY</text></g>` },
    silly: { label: "We’re allowed to be silly", shape: wobble, svg: `${cut(wobble, "#FF7AD9")}
      <g ${type} fill="${INK}"><text x="50" y="30" font-size="9.4" letter-spacing=".8">WE’RE</text><text x="50" y="43" font-size="12.2" letter-spacing=".6">ALLOWED</text><text x="50" y="54" font-size="9.4" letter-spacing=".8">TO BE</text>
        ${silly.map(([c, x, y, r, f]) => `<text transform="translate(${x} ${y}) rotate(${r})" font-size="21" fill="${f}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke">${c}</text>`).join("")}</g>` },
  };
})();
// A strip from the label maker: raised white letters on coloured tape. One letter to a cell, as the wheel punches them.
const TAPES = { red: "#E5352B", blue: "#2456E6", black: "#1d1c1a", green: "#1F8A5B", pink: "#E84C9A" };
const LABEL_MAX = 14, LABEL_OK = /^[A-Z !?&.♥]$/; // what is on the wheel
const labelText = (v) => [...String(v || "").toUpperCase()].filter((c) => LABEL_OK.test(c)).slice(0, LABEL_MAX).join("");
const labelSVG = (text, tape) => { // drawn across the middle of a 100 square, as long as its letters need
  const n = Math.max(1, [...text].length), w = n * 6.2 + 6.8, x0 = 50 - w / 2, col = TAPES[tape] || TAPES.red;
  const cells = [...text].map((ch, i) => { const c = ch === "&" ? "&amp;" : ch, x = (x0 + 3.4 + i * 6.2 + 3.1).toFixed(2); return c === " " ? "" : `<text x="${+x + 0.3}" y="53.5" fill="#000" fill-opacity=".32">${c}</text><text x="${x}" y="53.1" fill="#fff">${c}</text>`; }).join("");
  const shape = `M${(x0 + 1).toFixed(2)} 42.5h${(w - 2).toFixed(2)}a1 1 0 0 1 1 1v13a1 1 0 0 1 -1 1h${(-(w - 2)).toFixed(2)}a1 1 0 0 1 -1 -1v-13a1 1 0 0 1 1 -1z`;
  return { w, shape, svg: `<path d="${shape}" fill="${col}"/><g><path d="M${x0.toFixed(2)} 43.6h${w.toFixed(2)}v3.6h${(-w).toFixed(2)}z" fill="#fff" fill-opacity=".16"/><path d="M${x0.toFixed(2)} 55.6h${w.toFixed(2)}v1.9h${(-w).toFixed(2)}z" fill="#000" fill-opacity=".16"/>
    <g font-family="'Plus Jakarta Sans',system-ui,sans-serif" font-weight="800" font-size="8.2" text-anchor="middle">${cells}</g></g>` };
};

// ── a posted postcard's stickers, as markup for the card they were stuck on ──
// list is what the pack saved: [{ k: "app" | "mini" | "word" | "label", id | text + tape, x, y, r, s }], x and y the sticker's middle
// as a share of the card, s its size as a share of the card's width. Nothing in it is trusted: ids are looked up, numbers are clamped.
const here = document.currentScript && document.currentScript.src;
const num = (v, lo, hi, d) => (Number.isFinite(+v) ? Math.min(hi, Math.max(lo, +v)) : d);
const svg = (box, body) => `<svg viewBox="${box}" style="display:block;width:100%;height:100%;overflow:visible" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
let uid = 0;
// A hanko's print: "I'M VISITING" round the top, ラウファン across the middle, in vermilion. ink (0 to 1) is how much was on the
// seal: with less, the print is paler, patchier and weaker on one side. plain draws it clean, for the top of the seal itself.
// A sticker's outline as SVG, in a box of its own: for cutting it out of a print that went partly onto it.
const outlineOf = (d) => {
  if (d.k === "mini" && Object.hasOwn(STICKERS, d.id)) return [24, STICKERS[d.id].svg];
  if (d.k === "word" && Object.hasOwn(WORDS, d.id)) return [100, `<path d="${WORDS[d.id].shape}"/>`];
  if (d.k === "label") { const t = labelText(d.text); return t ? [100, `<path d="${labelSVG(t, Object.hasOwn(TAPES, d.tape) ? d.tape : "red").shape}"/>`] : null; }
  if (d.k !== "app") return null;
  const app = [...APPS, ME].find((a) => a.id === d.id); if (!app) return null;
  return [100, app.shape === "free" ? `<image href="${new URL(app.icon, here || location.href).href.replace(/"/g, "%22")}" x="-6" y="-6" width="112" height="112"/>` : `<rect width="100" height="100" rx="28"/>`];
};
// cut: the stickers that were under the seal, each { k, id…, x, y, s, r } measured against the print. Where they lay, the paper got no ink.
const hankoSVG = (ink, seed, plain, cut) => {
  const holes = (Array.isArray(cut) ? cut : []).filter((c) => c && typeof c === "object").slice(0, 6).map((c) => { const o = outlineOf(c); if (!o) return "";
    const S = num(c.s, 0.05, 20, 1) * 100; return `<g transform="translate(${(num(c.x, -20, 20, 0.5) * 100).toFixed(1)} ${(num(c.y, -20, 20, 0.5) * 100).toFixed(1)}) rotate(${num(c.r, -360, 360, 0).toFixed(0)}) scale(${(S / o[0]).toFixed(3)}) translate(${-o[0] / 2} ${-o[0] / 2})">${o[1]}</g>`; }).join("");
  const id = "hk" + ++uid, k = num(ink, 0, 1, 1), sd = Math.round(num(seed, 0, 999, 1)), ang = (sd * 47) % 360;
  const fx = plain ? "" : `<filter id="${id}f" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="${sd}" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 7 ${(-3.3 + 2.6 * k).toFixed(2)}" result="gaps"/><feComposite in="SourceGraphic" in2="gaps" operator="in"/></filter>
    <linearGradient id="${id}g" gradientTransform="rotate(${ang} .5 .5)"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="${(0.25 + 0.75 * k).toFixed(2)}"/></linearGradient>
    <mask id="${id}m"><rect width="100" height="100" fill="url(#${id}g)"/></mask>`;
  return `<svg viewBox="0 0 100 100" style="display:block;width:100%;height:100%;overflow:visible${plain ? "" : `;opacity:${(0.42 + 0.58 * Math.sqrt(k)).toFixed(2)};mix-blend-mode:multiply`}" aria-hidden="true">
    <defs><path id="${id}p" d="M17 50a33 33 0 0 1 66 0"/>${fx}${holes ? `<filter id="${id}k" x="-50%" y="-50%" width="200%" height="200%"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/></filter>
      <mask id="${id}h" maskUnits="userSpaceOnUse" x="-10" y="-10" width="120" height="120"><rect x="-10" y="-10" width="120" height="120" fill="#fff"/><g filter="url(#${id}k)">${holes}</g></mask>` : ""}</defs>
    <g ${holes ? `mask="url(#${id}h)"` : ""}><g ${plain ? "" : `filter="url(#${id}f)" mask="url(#${id}m)"`} fill="#cf3528" font-family="'Hiragino Kaku Gothic ProN','Hiragino Sans','Noto Sans JP','Yu Gothic',sans-serif" font-weight="800">
      <circle cx="50" cy="50" r="45.5" fill="none" stroke="#cf3528" stroke-width="${(4 + 1 * k).toFixed(1)}"/>
      <text font-size="8.6" letter-spacing="1.3" font-family="'Plus Jakarta Sans',system-ui,sans-serif"><textPath href="#${id}p" startOffset="50%" text-anchor="middle">I’M VISITING</textPath></text>
      <g text-anchor="middle" font-family="'Hiragino Mincho ProN','Yu Mincho','Noto Serif JP',serif" font-weight="700" stroke="#cf3528" stroke-width="0.8" stroke-linejoin="round">
        <text x="62" y="54" font-size="19">ラ</text><text x="62" y="75" font-size="19">ウ</text>
        <text x="39" y="49" font-size="17">フ</text><text x="42" y="60" font-size="14">ァ</text><text x="39" y="79" font-size="17">ン</text>
      </g>
    </g></g></svg>`;
};
const draw = (d) => {
  if (d.k === "hanko") return hankoSVG(d.ink, d.seed, false, d.cut);
  if (d.k === "mini" && Object.hasOwn(STICKERS, d.id)) return svg("0 0 24 24", STICKERS[d.id].svg);
  if (d.k === "word" && Object.hasOwn(WORDS, d.id)) return svg("0 0 100 100", WORDS[d.id].svg);
  if (d.k === "label") { const t = labelText(d.text); return t ? svg("0 0 100 100", labelSVG(t, Object.hasOwn(TAPES, d.tape) ? d.tape : "red").svg) : ""; }
  if (d.k !== "app") return "";
  const app = [...APPS, ME].find((a) => a.id === d.id); if (!app) return "";
  const src = new URL(app.icon, here || location.href).href;
  if (app.shape === "free") { const id = "art-rim-" + ++uid; return `<svg viewBox="0 0 512 512" style="position:absolute;inset:-6%;width:112%;height:112%;overflow:visible" aria-hidden="true">
    <filter id="${id}" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="19" result="grown"/><feGaussianBlur in="grown" stdDeviation="2.5" result="soft"/>
    <feComponentTransfer in="soft" result="edge"><feFuncA type="linear" slope="8" intercept="-1"/></feComponentTransfer><feFlood flood-color="#fff"/><feComposite in2="edge" operator="in" result="rim"/><feMerge><feMergeNode in="rim"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <image href="${src}" width="512" height="512" filter="url(#${id})"/></svg>`; }
  return `<span style="position:absolute;inset:0;padding:6.5%;border-radius:28%;background:#fffdf8;box-sizing:border-box"><span style="display:block;width:100%;height:100%;overflow:hidden;border-radius:23%;box-shadow:0 0 0 1px #17150f"><img src="${src}" alt="" style="display:block;width:100%;height:100%;object-fit:cover;transform:scale(${num(app.zoom, 1, 1.3, 1)})"></span></span>`;
};
// Hanko prints that landed on a sticker: drawn on it, trimmed to its own outline, so they stay with it.
// d.on is a list of { x, y, s, r, ink, seed }, measured against the sticker's own box.
const trim = (d) => {
  const mask = (u) => `-webkit-mask:${u} center/100% 100% no-repeat;mask:${u} center/100% 100% no-repeat`;
  const shape = (box, body) => mask(`url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${body}</svg>`).replace(/'/g, "%27")}')`);
  if (d.k === "mini" && Object.hasOwn(STICKERS, d.id)) return shape("0 0 24 24", STICKERS[d.id].svg);
  if (d.k === "word" && Object.hasOwn(WORDS, d.id)) return shape("0 0 100 100", `<path d="${WORDS[d.id].shape}"/>`);
  if (d.k === "label") { const t = labelText(d.text); return t ? shape("0 0 100 100", `<path d="${labelSVG(t, Object.hasOwn(TAPES, d.tape) ? d.tape : "red").shape}"/>`) : ""; }
  if (d.k !== "app") return "";
  const app = [...APPS, ME].find((a) => a.id === d.id); if (!app) return "";
  return app.shape === "free" ? mask(`url('${new URL(app.icon, here || location.href).href.replace(/'/g, "%27")}')`) : "border-radius:28%;overflow:hidden";
};
const inkOn = (d) => {
  const list = (Array.isArray(d.on) ? d.on : []).filter((m) => m && typeof m === "object").slice(-6), cut = list.length ? trim(d) : "";
  if (!cut) return "";
  return `<span class="hk-on" style="position:absolute;inset:0;pointer-events:none;${cut}">${list.map((m) => `<span style="position:absolute;left:${(num(m.x, -1, 2, 0.5) * 100).toFixed(1)}%;top:${(num(m.y, -1, 2, 0.5) * 100).toFixed(1)}%;width:${(num(m.s, 0.1, 8, 1) * 100).toFixed(1)}%;aspect-ratio:1;translate:-50% -50%;rotate:${num(m.r, -360, 360, 0).toFixed(0)}deg">${hankoSVG(m.ink, m.seed)}</span>`).join("")}</span>`;
};
const onCard = (list) => (Array.isArray(list) ? list : []).slice(0, 30).map((d) => {
  let art = d && typeof d === "object" ? draw(d) : ""; if (!art) return ""; if (d.k !== "hanko") art += inkOn(d);
  return `<span style="position:absolute;left:${(num(d.x, 0, 1, 0.5) * 100).toFixed(1)}%;top:${(num(d.y, 0, 1, 0.5) * 100).toFixed(1)}%;width:${(num(d.s, 0.04, 0.6, 0.2) * 100).toFixed(1)}%;aspect-ratio:1;translate:-50% -50%;rotate:${num(d.r, -180, 180, 0).toFixed(0)}deg${d.k === "hanko" ? "" : ";filter:drop-shadow(0 1px 1.5px rgba(23,21,15,.32))"}">${art}</span>`;
}).join("");
return { WORDS, TAPES, LABEL_MAX, labelText, labelSVG, hankoSVG, inkOn, onCard };
})();
; globalThis.ART = window.ART; })();
