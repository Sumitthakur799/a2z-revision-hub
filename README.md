# A2Z Revision Hub

Personal Striver A2Z DSA revision tracker (**418 problems, 16 steps**) with a built-in **Monaco C++ Auto-Judge IDE**, spaced-repetition tracking, Practice Arena, Challenge Plan, and Python 30-Day Plan.

## Features
- **All 418 Problems (`step3`–`step18`)**: Real LeetCode-style examples + built-in C++ Auto-Judge (`class Solution` + hidden drivers + 2 sample & 2 hidden testcases per problem).
- **Local `g++` Backend (`vite dev`)**: Zero-rate-limit compile-once batch judge via `/api/health`, `/api/compile`, and `/api/judge`. Falls back to Cloud Judge0 automatically when hosted statically.
- **Challenge Plan**: Starts `Mon 28 Dec 2026` with **Binary Search → Strings → LinkedList → … → DP → Tries → Adv Strings**, plus 4 pinned Array Backlog items (`#62–#65`). Missed days carry over; explicit **Skip One Day** shifts the end date `+1 day`.
- **Practice Arena**: 6 one-click sprint modes, isolated countdown/stopwatch timer, XP tracking, Focus/Queue views, and keyboard shortcuts (`←`, `→`, `Space`).
- **Local Backup (`v1`/`v2` JSON)**: Export and import progress, notes, heatmap activity, restores, skipped days, Python plan, and saved C++ code.

## Scripts
```bash
npm install
npm run dev      # Dev server with local g++ API at http://127.0.0.1:5173/
npm run build    # Production bundle in dist/
npm run preview  # Preview production build at http://127.0.0.1:4173/
```
