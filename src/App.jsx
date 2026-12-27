import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import Editor from "@monaco-editor/react";
import { TESTCASES_PART1 } from "./data/testcasesPart1.js";
import { TESTCASES_PART2 } from "./data/testcasesPart2.js";
import { JUDGE_BATCH_1 } from "./data/judges/batch1.js";
import { JUDGE_BATCH_2 } from "./data/judges/batch2.js";
import { JUDGE_BATCH_3 } from "./data/judges/batch3.js";
import { JUDGE_BATCH_4 } from "./data/judges/batch4.js";
import { JUDGE_BATCH_5 } from "./data/judges/batch5.js";
import { JUDGE_BATCH_6 } from "./data/judges/batch6.js";
import { JUDGE_BATCH_7 } from "./data/judges/batch7.js";
import AuthGate, { isAuthUnlocked, clearAuthSession } from "./components/AuthGate.jsx";

// ════════════════════════════════════════════════════════════════════════════
// TOPIC DATA (16 STEPS — STEP 2 SORTING REMOVED)
// ════════════════════════════════════════════════════════════════════════════

const TOPIC_ARRAYS = {
    stepId: "step3", stepTitle: "Step 3: Arrays", color: "#10B981",
    subtopics: [
      { id: "3.1", title: "Arrays — Easy", problems: [
        { id:38, name:"Largest Element in an Array",             difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3Pld280", yt:"https://youtu.be/37E9ckMDdTk?t=527" },
        { id:39, name:"Second Largest Element in an Array",      difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3pFvBcN", yt:"https://youtu.be/37E9ckMDdTk?t=811" },
        { id:40, name:"Check if Array is Sorted",                difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3Ap9U6F", yt:"https://youtu.be/37E9ckMDdTk?t=1723" },
        { id:41, name:"Remove Duplicates from Sorted Array",     difficulty:"Easy",   lc:"https://leetcode.com/problems/remove-duplicates-from-sorted-array/", gfg:"https://bit.ly/3w7b6ck", yt:"https://youtu.be/37E9ckMDdTk?t=1886" },
        { id:42, name:"Left Rotate an Array by One Place",       difficulty:"Easy",   lc:"https://leetcode.com/problems/rotate-array/", gfg:"https://bit.ly/3dnn9vC", yt:"https://youtu.be/wvcQg43_V8U?t=61" },
        { id:43, name:"Left Rotate an Array by D Places",        difficulty:"Easy",   lc:"https://leetcode.com/problems/rotate-array/", gfg:"https://bit.ly/3dyCKZg", yt:"https://youtu.be/wvcQg43_V8U?t=485" },
        { id:44, name:"Move Zeros to End",                       difficulty:"Easy",   lc:"https://leetcode.com/problems/move-zeroes/", gfg:"https://bit.ly/3PrGIjT", yt:"https://youtu.be/wvcQg43_V8U?t=1633" },
        { id:45, name:"Linear Search",                           difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3KcpHcB", yt:"https://youtu.be/wvcQg43_V8U?t=2465" },
        { id:46, name:"Union and Intersection of Two Sorted Arrays", difficulty:"Easy", lc:null, gfg:"https://bit.ly/3Ap7Onp", yt:"https://youtu.be/wvcQg43_V8U?t=2584" },
        { id:47, name:"Find Missing Number in an Array",         difficulty:"Easy",   lc:"https://leetcode.com/problems/missing-number/", gfg:"https://www.geeksforgeeks.org/problems/missing-number-in-array1416/1", yt:"https://youtu.be/bYWLJb3vCWY?t=58" },
        { id:48, name:"Maximum Consecutive Ones",                difficulty:"Easy",   lc:"https://leetcode.com/problems/max-consecutive-ones/", gfg:"https://bit.ly/3piuaAN", yt:"https://youtu.be/bYWLJb3vCWY?t=1124" },
        { id:49, name:"Find the Number Appearing Once",          difficulty:"Easy",   lc:"https://leetcode.com/problems/single-number/", gfg:"https://bit.ly/3dudCD8", yt:"https://youtu.be/bYWLJb3vCWY?t=1369" },
        { id:50, name:"Longest Subarray with Given Sum (Positives)", difficulty:"Easy", lc:null, gfg:null, yt:"https://youtu.be/frf7qxiN2qU" },
        { id:51, name:"Longest Subarray with Sum K (Pos + Neg)", difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3dyZdp3", yt:"https://youtu.be/frf7qxiN2qU" },
      ]},
      { id: "3.2", title: "Arrays — Medium", problems: [
        { id:52, name:"2Sum Problem",                            difficulty:"Medium", lc:"https://leetcode.com/problems/two-sum/", gfg:"https://www.geeksforgeeks.org/problems/key-pair5616/1", yt:"https://www.youtube.com/watch?v=UXDSeD9mN-k", patternTags:["Two Pointer", "Hashing"] },
        { id:53, name:"Sort an Array of 0s, 1s and 2s",         difficulty:"Medium", lc:"https://leetcode.com/problems/sort-colors/", gfg:"https://bit.ly/3dsROaZ", yt:"https://www.youtube.com/watch?v=tp8JIuCXBaU", patternTags:["Two Pointer"] },
        { id:54, name:"Majority Element (> n/2 times)",         difficulty:"Medium", lc:"https://leetcode.com/problems/majority-element/", gfg:"https://bit.ly/3SSpeA3", yt:"https://www.youtube.com/watch?v=nP_ns3uSh80" },
        { id:55, name:"Kadane's Algorithm — Maximum Subarray Sum", difficulty:"Medium", lc:"https://leetcode.com/problems/maximum-subarray/", gfg:"https://bit.ly/3dzyloY", yt:"https://www.youtube.com/watch?v=AHZpyENo7k4", patternTags:["Kadane's Algorithm", "DP"] },
        { id:56, name:"Print Subarray with Maximum Sum",         difficulty:"Medium", lc:"https://leetcode.com/problems/maximum-subarray/", gfg:null, yt:"https://www.youtube.com/watch?v=AHZpyENo7k4", patternTags:["Kadane's Algorithm", "DP"] },
        { id:57, name:"Stock Buy and Sell",                      difficulty:"Medium", lc:"https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", gfg:"https://bit.ly/3DsRL4r", yt:"https://www.youtube.com/watch?v=excAOvwF_Wk", patternTags:["Greedy"] },
        { id:58, name:"Rearrange Array in Alternating +/- Sign", difficulty:"Medium", lc:"https://leetcode.com/problems/rearrange-array-elements-by-sign/", gfg:null, yt:"https://www.youtube.com/watch?v=h4aBagy4dhk", patternTags:["Two Pointer"] },
        { id:59, name:"Next Permutation",                        difficulty:"Medium", lc:"https://leetcode.com/problems/next-permutation/", gfg:"https://bit.ly/3DuMbre", yt:"https://www.youtube.com/watch?v=JDOXKqF60RQ", patternTags:["Two Pointer"] },
        { id:60, name:"Leaders in an Array",                     difficulty:"Medium", lc:null, gfg:"https://bit.ly/3FZ5UfW", yt:"https://www.youtube.com/watch?v=cHrIT5TKA6A" },
        { id:61, name:"Longest Consecutive Sequence",            difficulty:"Medium", lc:"https://leetcode.com/problems/longest-consecutive-sequence/", gfg:"https://bit.ly/3Peq4Uo", yt:"https://www.youtube.com/watch?v=oO5uLE7EUlM", patternTags:["Hashing"] },
        { id:62, name:"Set Matrix Zeros",                        difficulty:"Medium", lc:"https://leetcode.com/problems/set-matrix-zeroes/", gfg:"https://bit.ly/3JsrJBf", yt:"https://www.youtube.com/watch?v=N0MgLvceX7M", patternTags:["Matrix"] },
        { id:63, name:"Rotate Matrix by 90 Degrees",             difficulty:"Medium", lc:"https://leetcode.com/problems/rotate-image/", gfg:"https://bit.ly/3Q3BSPE", yt:"https://www.youtube.com/watch?v=Z0R2u6gd3GU", patternTags:["Matrix"] },
        { id:64, name:"Spiral Traversal of Matrix",              difficulty:"Medium", lc:"https://leetcode.com/problems/spiral-matrix/", gfg:"https://bit.ly/3Pnywrd", yt:"https://www.youtube.com/watch?v=3Zv1H7ZECqM", patternTags:["Matrix"] },
        { id:65, name:"Count Subarrays with Given Sum",          difficulty:"Medium", lc:"https://leetcode.com/problems/subarray-sum-equals-k/", gfg:"https://bit.ly/3DlmzeV", yt:"https://www.youtube.com/watch?v=xvNwoz-ufXA", patternTags:["Prefix Sum", "Hashing"] },
      ]},
      { id: "3.3", title: "Arrays — Hard", problems: [
        { id:66, name:"Pascal's Triangle",                       difficulty:"Hard",   lc:"https://leetcode.com/problems/pascals-triangle/", gfg:"https://bit.ly/3MH0Xhb", yt:"https://www.youtube.com/watch?v=bR7mQgwQ_o8" },
        { id:67, name:"Majority Element (n/3 times)",            difficulty:"Hard",   lc:"https://leetcode.com/problems/majority-element-ii/", gfg:"https://bit.ly/3Etg6Bb", yt:"https://www.youtube.com/watch?v=vwZj1K0e9U8" },
        { id:68, name:"3-Sum Problem",                           difficulty:"Hard",   lc:"https://leetcode.com/problems/3sum/", gfg:"https://bit.ly/3MJKRxS", yt:"https://www.youtube.com/watch?v=DhFh8Kw7ymk", patternTags:["Two Pointer", "Sorting"] },
        { id:69, name:"4-Sum Problem",                           difficulty:"Hard",   lc:"https://leetcode.com/problems/4sum/", gfg:"https://bit.ly/3It5SyP", yt:"https://www.youtube.com/watch?v=eD95WRfh81c", patternTags:["Two Pointer", "Sorting"] },
        { id:70, name:"Largest Subarray with 0 Sum",             difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3rRkdIm", yt:"https://www.youtube.com/watch?v=xmguZ6GbatA", patternTags:["Prefix Sum", "Hashing"] },
        { id:71, name:"Count Subarrays with given XOR K",        difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3JdpMNe", yt:"https://www.youtube.com/watch?v=eZr-6p0B7ME", patternTags:["Prefix Sum", "Hashing", "Bit Manipulation"] },
        { id:72, name:"Merge Overlapping Subintervals",          difficulty:"Hard",   lc:"https://leetcode.com/problems/merge-intervals/", gfg:"https://bit.ly/3w40Xzc", yt:"https://www.youtube.com/watch?v=IexN60k62jo", patternTags:["Sorting", "Intervals"] },
        { id:73, name:"Merge Two Sorted Arrays Without Extra Space", difficulty:"Hard", lc:"https://leetcode.com/problems/merge-sorted-array/", gfg:"https://bit.ly/3E1TJqu", yt:"https://www.youtube.com/watch?v=n7uwj04E0I4" },
        { id:74, name:"Find the Repeating and Missing Number",   difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3Peqzme", yt:"https://www.youtube.com/watch?v=2D0D8HE6uak" },
        { id:75, name:"Count Inversions",                        difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3gfxTm7", yt:"https://www.youtube.com/watch?v=AseUmwVNaoY" },
        { id:76, name:"Reverse Pairs",                           difficulty:"Hard",   lc:"https://leetcode.com/problems/reverse-pairs/", gfg:"https://bit.ly/3DNszaG", yt:"https://www.youtube.com/watch?v=S6rsAlj_iB4", patternTags:["Merge Sort", "Divide and Conquer"] },
        { id:77, name:"Maximum Product Subarray",                difficulty:"Hard",   lc:"https://leetcode.com/problems/maximum-product-subarray/", gfg:"https://bit.ly/3gZGaQH", yt:"https://www.youtube.com/watch?v=hnswaLJvr6g", patternTags:["DP"] },
      ]},
    ]
};

const TOPIC_BINARY_SEARCH = {
    stepId: "step4", stepTitle: "Step 4: Binary Search", color: "#F59E0B",
    subtopics: [
      { id: "4.1", title: "BS on 1D Arrays", problems: [
        { id:200, name:"Binary Search to find X in sorted array",        difficulty:"Easy",   lc:"https://leetcode.com/problems/binary-search/", gfg:"https://bit.ly/3uOoxBR", yt:"https://youtu.be/MHf6awe89xw", patternTags:["Binary Search"] },
        { id:201, name:"Implement Lower Bound",                          difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3SBxvb8", yt:"https://youtu.be/asWf1wHosCM", patternTags:["Binary Search"] },
        { id:202, name:"Implement Upper Bound",                          difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/problems/implement-upper-bound/1", yt:"https://youtu.be/asWf1wHosCM", patternTags:["Binary Search"] },
        { id:203, name:"Search Insert Position",                         difficulty:"Easy",   lc:"https://leetcode.com/problems/search-insert-position/", gfg:"https://www.geeksforgeeks.org/problems/search-insert-position-of-k-in-a-sorted-array/1", yt:"https://youtu.be/F-Lu1qid6V8", patternTags:["Binary Search"] },
        { id:204, name:"Floor and Ceil in Sorted Array",                 difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3rwApSc", yt:"https://youtu.be/dgM3X4kjvkY", patternTags:["Binary Search"] },
        { id:205, name:"First and Last Occurrence in Sorted Array",      difficulty:"Medium", lc:"https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/", gfg:"https://bit.ly/3UjFvJW", yt:"https://youtu.be/JrQncFKf1y8", patternTags:["Binary Search"] },
        { id:206, name:"Count Occurrences in Sorted Array",              difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3CHiTLn", yt:"https://youtu.be/U42edWdQGEY", patternTags:["Binary Search"] },
        { id:207, name:"Search in Rotated Sorted Array I",               difficulty:"Medium", lc:"https://leetcode.com/problems/search-in-rotated-sorted-array/", gfg:"https://bit.ly/3UfPP9r", yt:"https://youtu.be/r3pMQ8-Ad5s", patternTags:["Binary Search"] },
        { id:208, name:"Search in Rotated Sorted Array II",              difficulty:"Medium", lc:"https://leetcode.com/problems/search-in-rotated-sorted-array-ii/", gfg:"https://bit.ly/3UfQqJI", yt:"https://youtu.be/w2G2W6zZmYY", patternTags:["Binary Search"] },
        { id:209, name:"Find Minimum in Rotated Sorted Array",           difficulty:"Medium", lc:"https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", gfg:"https://bit.ly/3SBcb6V", yt:"https://youtu.be/4rTSi8bnoFE", patternTags:["Binary Search"] },
        { id:210, name:"Find how many times array is rotated",          difficulty:"Medium", lc:null, gfg:"https://bit.ly/3CKxTwx", yt:"https://youtu.be/jSmwmkbfgZ4", patternTags:["Binary Search"] },
        { id:211, name:"Single Element in a Sorted Array",               difficulty:"Medium", lc:"https://leetcode.com/problems/single-element-in-a-sorted-array/", gfg:"https://bit.ly/3CHpReQ", yt:"https://youtu.be/PzXSps6sERg", patternTags:["Binary Search"] },
        { id:212, name:"Find Peak Element",                              difficulty:"Hard",   lc:"https://leetcode.com/problems/find-peak-element/", gfg:"https://bit.ly/3rzYbZv", yt:"https://youtu.be/cZ_LCdcKEUw", patternTags:["Binary Search"] },
      ]},
      { id: "4.2", title: "BS on Answers", problems: [
        { id:213, name:"Find Square Root of a Number",                   difficulty:"Easy",   lc:"https://leetcode.com/problems/sqrtx/", gfg:"https://bit.ly/3rwwo8u", yt:"https://youtu.be/F3jyy1JmTAY", patternTags:["Binary Search"] },
        { id:214, name:"Find Nth Root of a Number",                      difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3Su5pQ4", yt:"https://youtu.be/WfQEzfaPe-A", patternTags:["Binary Search"] },
        { id:215, name:"Koko Eating Bananas",                            difficulty:"Medium", lc:"https://leetcode.com/problems/koko-eating-bananas/", gfg:"https://bit.ly/3CFvA3s", yt:"https://youtu.be/CVqEdHDQv8I", patternTags:["Binary Search"] },
        { id:216, name:"Minimum Days to Make M Bouquets",                difficulty:"Medium", lc:"https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/", gfg:"https://bit.ly/3FfXIAi", yt:"https://youtu.be/4lqaflmrCYU", patternTags:["Binary Search"] },
        { id:217, name:"Find the Smallest Divisor Given a Threshold",    difficulty:"Medium", lc:"https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/", gfg:"https://bit.ly/3UfqVcN", yt:"https://youtu.be/h9b8jx8oVe8", patternTags:["Binary Search"] },
        { id:218, name:"Capacity to Ship Packages within D Days",        difficulty:"Medium", lc:"https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/", gfg:"https://bit.ly/3UoUEYY", yt:"https://youtu.be/lhSi8ECt9Hs", patternTags:["Binary Search"] },
        { id:219, name:"Kth Missing Positive Number",                    difficulty:"Easy",   lc:"https://leetcode.com/problems/kth-missing-positive-number/", gfg:null, yt:"https://youtu.be/-Eyj0_HBkXk", patternTags:["Binary Search"] },
        { id:220, name:"Aggressive Cows",                                difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3UoUuYf", yt:"https://youtu.be/abLecKsj8gA", patternTags:["Binary Search"] },
        { id:221, name:"Book Allocation Problem",                        difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3CMlVMU", yt:"https://youtu.be/2JpAJjACS-w", patternTags:["Binary Search"] },
        { id:222, name:"Split Array — Largest Sum",                      difficulty:"Hard",   lc:"https://leetcode.com/problems/split-array-largest-sum/", gfg:"https://bit.ly/3SY1Eqz", yt:"https://youtu.be/_374SbcbsT8", patternTags:["Binary Search"] },
        { id:223, name:"Painter's Partition Problem",                    difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3F08jUH", yt:"https://youtu.be/SHOSnnQjjkY", patternTags:["Binary Search"] },
        { id:224, name:"Minimize Max Distance to Gas Station",           difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3UoUYbE", yt:"https://youtu.be/D69bxX1mb2I", patternTags:["Binary Search"] },
        { id:225, name:"Median of Two Sorted Arrays",                    difficulty:"Hard",   lc:"https://leetcode.com/problems/median-of-two-sorted-arrays/", gfg:"https://bit.ly/3rzMVN5", yt:"https://youtu.be/NTop3VTjmxk", patternTags:["Binary Search"] },
        { id:226, name:"K-th Element of Two Sorted Arrays",              difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3CMxOPP", yt:"https://youtu.be/F3o7ms94MQM", patternTags:["Binary Search"] },
      ]},
      { id: "4.3", title: "BS on 2D Arrays", problems: [
        { id:227, name:"Find the Row with Maximum 1s",                   difficulty:"Medium", lc:null, gfg:"https://bit.ly/3CKaq5b", yt:"https://youtu.be/Zk39FF_h2tk", patternTags:["Binary Search", "Matrix"] },
        { id:228, name:"Search in a 2D Matrix",                          difficulty:"Medium", lc:"https://leetcode.com/problems/search-a-2d-matrix/", gfg:"https://bit.ly/3SVCKwH", yt:"https://youtu.be/h1d4hb-l5xY", patternTags:["Binary Search", "Matrix"] },
        { id:229, name:"Search in a 2D Matrix II",                       difficulty:"Medium",   lc:"https://leetcode.com/problems/search-a-2d-matrix-ii/", gfg:"https://bit.ly/3UoVAGr", yt:"https://youtu.be/MQc4SeAGS04", patternTags:["Binary Search", "Matrix"] },
        { id:230, name:"Find Peak Element (2D Matrix)",                  difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3UoVCmM", yt:"https://youtu.be/eD3CxhAY-1k", patternTags:["Binary Search", "Matrix"] },
        { id:231, name:"Median in a Row-wise Sorted Matrix",             difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3rySrbS", yt:"https://youtu.be/63dRWLs8Ev4", patternTags:["Binary Search", "Matrix"] },
      ]},
    ]
};

const TOPIC_STRINGS = {
    stepId: "step5", stepTitle: "Step 5: Strings", color: "#EC4899",
    subtopics: [
      { id: "5.1", title: "Strings — Basic", problems: [
        { id:250, name:"Remove Outermost Parentheses",                  difficulty:"Easy",   lc:"https://leetcode.com/problems/remove-outermost-parentheses/", gfg:null, yt:"https://youtu.be/UXraB-VYSWQ", patternTags:["Strings"] },
        { id:251, name:"Reverse Words in a String",                     difficulty:"Easy",   lc:"https://leetcode.com/problems/reverse-words-in-a-string/", gfg:"https://bit.ly/3UkBIzx", yt:"https://youtu.be/Y6llV1Wcd6g", patternTags:["Strings"] },
        { id:252, name:"Largest Odd Number in String",                  difficulty:"Easy",   lc:"https://leetcode.com/problems/largest-odd-number-in-string/", gfg:null, yt:"https://youtu.be/4ptiqCRDmTI", patternTags:["Strings"] },
        { id:253, name:"Longest Common Prefix",                         difficulty:"Easy",   lc:"https://leetcode.com/problems/longest-common-prefix/", gfg:"https://bit.ly/3Sd0pZf", yt:"https://youtu.be/0sWShKIJoo4", patternTags:["Strings"] },
        { id:254, name:"Isomorphic Strings",                            difficulty:"Easy",   lc:"https://leetcode.com/problems/isomorphic-strings/", gfg:"https://bit.ly/3SkO0OV", yt:"https://youtu.be/SU617cTmO6I", patternTags:["Strings", "Hashing"] },
        { id:255, name:"Check Whether One String is a Rotation of Another", difficulty:"Easy", lc:"https://leetcode.com/problems/rotate-string/", gfg:"https://bit.ly/3eC8mw6", yt:"https://youtu.be/HsVk0Wc4M5M", patternTags:["Strings"] },
        { id:256, name:"Check if Two Strings are Anagram",              difficulty:"Easy",   lc:"https://leetcode.com/problems/valid-anagram/", gfg:"https://bit.ly/3Cv9TQt", yt:"https://youtu.be/V73fEcUVwTI", patternTags:["Strings", "Hashing"] },
      ]},
      { id: "5.2", title: "Strings — Medium/Hard", problems: [
        { id:257, name:"Sort Characters by Frequency",                  difficulty:"Medium", lc:"https://leetcode.com/problems/sort-characters-by-frequency/", gfg:"https://bit.ly/3eFAtuG", yt:"https://youtu.be/Y6m0ATahsi8", patternTags:["Strings", "Hashing", "Sorting"] },
        { id:258, name:"Maximum Nesting Depth of Parentheses",          difficulty:"Medium",   lc:"https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/", gfg:null, yt:"https://youtu.be/eN1ad7t8U0c", patternTags:["Strings", "Stack"] },
        { id:259, name:"Roman Number to Integer and Vice Versa",        difficulty:"Medium", lc:"https://leetcode.com/problems/roman-to-integer/", gfg:"https://bit.ly/3Cw1k49", yt:"https://youtu.be/Q5RagqQGCXM", patternTags:["Strings", "Greedy"] },
        { id:260, name:"Implement ATOI / STRSTR",                       difficulty:"Medium",   lc:"https://leetcode.com/problems/string-to-integer-atoi/", gfg:"https://bit.ly/3UpJzlV", yt:"https://youtu.be/c3hXnRMHpZk", patternTags:["Strings"] },
        { id:261, name:"Count Number of Substrings",                    difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3SkVuwL", yt:"https://youtu.be/CMpDDP-LzVU", patternTags:["Strings", "Sliding Window"] },
        { id:262, name:"Longest Palindromic Substring",                 difficulty:"Medium", lc:"https://leetcode.com/problems/longest-palindromic-substring/", gfg:"https://bit.ly/3eF3wT9", yt:"https://youtu.be/XYQecbcd6_c", patternTags:["Strings", "DP"] },
        { id:263, name:"Sum of Beauty of All Substrings",               difficulty:"Medium", lc:"https://leetcode.com/problems/sum-of-beauty-of-all-substrings/", gfg:null, yt:"https://youtu.be/-FNCsTzfDtY", patternTags:["Strings"] },
        { id:264, name:"Reverse Every Word in a Given String",          difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/problems/reverse-each-word-in-a-given-string1001/1", yt:"https://youtu.be/Y6llV1Wcd6g", patternTags:["Strings"] },
      ]},
    ]
};

const TOPIC_LINKED_LIST = {
    stepId: "step6", stepTitle: "Step 6: Learn LinkedList", color: "#06B6D4",
    subtopics: [
      { id: "6.1", title: "Learn 1D LinkedList", problems: [
        { id:280, name:"Introduction to LinkedList",              difficulty:"Easy", lc:null, gfg:"https://bit.ly/3CGCnvm", yt:"https://youtu.be/zLhLLOms2tg", patternTags:["Linked List"] },
        { id:281, name:"Inserting a node in LinkedList",          difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3UoO0wL", yt:"https://youtu.be/jVHTuOTLwQk", patternTags:["Linked List"] },
        { id:282, name:"Deleting a node in LinkedList",           difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3FbiwHi", yt:"https://youtu.be/JHCpwfx2sNc", patternTags:["Linked List"] },
        { id:283, name:"Find the Length of the LinkedList",       difficulty:"Easy", lc:null, gfg:"https://bit.ly/3SQ0FOt", yt:"https://youtu.be/IsoQTyJDk2k", patternTags:["Linked List"] },
        { id:284, name:"Search an Element in the LL",             difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3FcTRnD", yt:"https://youtu.be/X3X18cY8RtY", patternTags:["Linked List"] },
      ]},
      { id: "6.2", title: "Learn Doubly LinkedList", problems: [
        { id:285, name:"Introduction to DLL",                     difficulty:"Easy", lc:null, gfg:"https://bit.ly/3SK8mvg", yt:"https://youtu.be/sE0fa3ItpHg", patternTags:["Linked List"] },
        { id:286, name:"Insert a node in DLL",                    difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3UqAJsP", yt:"https://youtu.be/SbVEXx_l0ng", patternTags:["Linked List"] },
        { id:287, name:"Delete a node in DLL",                    difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3FcW3J0", yt:"https://youtu.be/eVy0qcPYRb4", patternTags:["Linked List"] },
        { id:288, name:"Reverse a DLL",                           difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3SOPzdr", yt:"https://youtu.be/u0WrxfRza1A", patternTags:["Linked List"] },
      ]},
      { id: "6.3", title: "Medium Problems of LL", problems: [
        { id:289, name:"Middle of a LinkedList",                  difficulty:"Medium",   lc:"https://leetcode.com/problems/middle-of-the-linked-list/", gfg:"https://bit.ly/3UoXgVi", yt:"https://youtu.be/sGdwSH8RK-o", patternTags:["Linked List", "Two Pointer"] },
        { id:290, name:"Reverse a LinkedList",                    difficulty:"Medium",  lc:"https://leetcode.com/problems/reverse-linked-list/", gfg:"https://bit.ly/3UoXC4d", yt:"https://youtu.be/D2vI2DNJGd8", patternTags:["Linked List"] },
        { id:291, name:"Detect a Loop in LL",                     difficulty:"Medium", lc:"https://leetcode.com/problems/linked-list-cycle/", gfg:"https://bit.ly/3CGD4Wn", yt:"https://youtu.be/wiOq7VVr-IA", patternTags:["Linked List", "Two Pointer"] },
        { id:292, name:"Find the Starting Point of LL",           difficulty:"Medium", lc:"https://leetcode.com/problems/linked-list-cycle-ii/", gfg:"https://bit.ly/3UoYbCD", yt:"https://youtu.be/2Kd0g3wonOY", patternTags:["Linked List", "Two Pointer"] },
        { id:293, name:"Length of Loop in LL",                    difficulty:"Easy", lc:null, gfg:"https://bit.ly/3SLwf3F", yt:"https://youtu.be/I4g1qbkTPus", patternTags:["Linked List", "Two Pointer"] },
        { id:294, name:"Check if LL is Palindrome",               difficulty:"Medium", lc:"https://leetcode.com/problems/palindrome-linked-list/", gfg:"https://bit.ly/3FaCwvD", yt:"https://youtu.be/-DA4BGGiHTQ", patternTags:["Linked List", "Two Pointer"] },
        { id:295, name:"Segregate Odd and Even Nodes in LL",      difficulty:"Medium", lc:"https://leetcode.com/problems/odd-even-linked-list/", gfg:null, yt:"https://youtu.be/qcEAA5Sw_dY", patternTags:["Linked List"] },
        { id:296, name:"Remove Nth Node from the Back of LL",     difficulty:"Medium", lc:"https://leetcode.com/problems/remove-nth-node-from-end-of-list/", gfg:"https://bit.ly/3SLxnz1", yt:"https://youtu.be/Th7Hbm5DPKw", patternTags:["Linked List", "Two Pointer"] },
        { id:297, name:"Delete the Middle Node of LL",            difficulty:"Medium", lc:"https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/", gfg:null, yt:"https://youtu.be/EE2OSjlfTM4", patternTags:["Linked List", "Two Pointer"] },
        { id:298, name:"Sort a LinkedList",                       difficulty:"Medium", lc:"https://leetcode.com/problems/sort-list/", gfg:"https://bit.ly/3rzeeel", yt:"https://youtu.be/TGfQu0bSNI0", patternTags:["Linked List", "Merge Sort"] },
        { id:299, name:"Sort a LL of 0's, 1's and 2's",          difficulty:"Easy", lc:null, gfg:"https://bit.ly/3eJVDtY", yt:"https://youtu.be/RhqXjAh8t1s", patternTags:["Linked List"] },
        { id:300, name:"Find the Intersection Point of Y LL",     difficulty:"Medium", lc:"https://leetcode.com/problems/intersection-of-two-linked-lists/", gfg:"https://bit.ly/3CHzWO0", yt:"https://youtu.be/0DYoPz2Tpt4", patternTags:["Linked List", "Two Pointer"] },
        { id:301, name:"Add 1 to a Number Represented by LinkedList", difficulty:"Medium", lc:null, gfg:"https://bit.ly/3FdHzCx", yt:"https://youtu.be/aLZRdf2nQzI", patternTags:["Linked List"] },
        { id:302, name:"Add 2 Numbers in LinkedList",             difficulty:"Medium", lc:"https://leetcode.com/problems/add-two-numbers/", gfg:"https://bit.ly/3SOMS1y", yt:"https://youtu.be/XmRrGzR6udg", patternTags:["Linked List"] },
        { id:303, name:"Delete all occurrences of a key in DLL",  difficulty:"Medium", lc:null, gfg:null, yt:"https://youtu.be/RcMzC9P9DvE", patternTags:["Linked List"] },
      ]},
      { id: "6.4", title: "Medium Problems of DLL", problems: [
        { id:304, name:"Find pairs with given sum in DLL",         difficulty:"Medium", lc:null, gfg:"https://bit.ly/3rwbDFK", yt:"https://youtu.be/9OM5qllt4MY", patternTags:["Linked List", "Two Pointer"] },
        { id:305, name:"Remove duplicates from sorted DLL",        difficulty:"Medium", lc:null, gfg:"https://bit.ly/3FfTKlp", yt:"https://youtu.be/aB1aN5pcyDY", patternTags:["Linked List"] },
        { id:306, name:"Reverse DLL in groups of given size K",   difficulty:"Medium",   lc:null, gfg:null, yt:"https://youtu.be/wH-DbWNasGY", patternTags:["Linked List"] },
      ]},
      { id: "6.5", title: "Hard Problems of LL", problems: [
        { id:307, name:"Rotate a LinkedList",                      difficulty:"Medium", lc:"https://leetcode.com/problems/rotate-list/", gfg:"https://bit.ly/3SOQXBl", yt:"https://youtu.be/9VPm6nEbVPA", patternTags:["Linked List"] },
        { id:308, name:"Reverse LinkedList in groups of size K",   difficulty:"Hard",   lc:"https://leetcode.com/problems/reverse-nodes-in-k-group/", gfg:"https://bit.ly/3FdLzgU", yt:"https://youtu.be/Of0HPkk3JgI", patternTags:["Linked List"] },
        { id:309, name:"Flattening of LL",                         difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3UqgEPN", yt:"https://youtu.be/ZQR9Y8E1Cdo", patternTags:["Linked List", "Merge Sort"] },
        { id:310, name:"Clone a Linked List with random and next pointer", difficulty:"Hard", lc:"https://leetcode.com/problems/copy-list-with-random-pointer/", gfg:"https://bit.ly/3UqgQfg", yt:"https://youtu.be/VNf6VynfpdM", patternTags:["Linked List", "Hashing"] },
      ]},
    ]
};

const TOPIC_RECURSION = {
    stepId: "step7", stepTitle: "Step 7: Recursion [PatternWise]", color: "#8B5CF6",
    subtopics: [
      { id: "7.1", title: "Get a Strong Hold", problems: [
        { id:320, name:"Recursive Implementation of atoi()",     difficulty:"Medium",   lc:"https://leetcode.com/problems/string-to-integer-atoi/", gfg:"https://bit.ly/3UpJzlV", yt:"https://youtu.be/c3hXnRMHpZk", patternTags:["Recursion"] },
        { id:321, name:"Pow(x, n)",                              difficulty:"Medium", lc:"https://leetcode.com/problems/powx-n/", gfg:"https://bit.ly/3FdW7tt", yt:"https://youtu.be/l0YC3876qxg", patternTags:["Recursion"] },
        { id:322, name:"Count Good Numbers",                     difficulty:"Medium", lc:"https://leetcode.com/problems/count-good-numbers/", gfg:null, yt:"https://youtu.be/eUv3vy9wf6w", patternTags:["Recursion"] },
        { id:323, name:"Sort a Stack using Recursion",           difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3rxNgrR", yt:"https://youtu.be/8tNqXraB_Zo", patternTags:["Recursion", "Stack"] },
        { id:324, name:"Reverse a Stack using Recursion",        difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/problems/reverse-a-stack/1", yt:"https://youtu.be/-3do_yhcwgY", patternTags:["Recursion", "Stack"] },
      ]},
      { id: "7.2", title: "Subsequences Pattern", problems: [
        { id:325, name:"Generate all Binary Strings",            difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3W1OY8Z", yt:"https://youtu.be/lWy9YIvb9X4", patternTags:["Recursion", "Subsequences"] },
        { id:326, name:"Generate Parentheses",                   difficulty:"Medium", lc:"https://leetcode.com/problems/generate-parentheses/", gfg:null, yt:"https://youtu.be/s9fokUqJ76A", patternTags:["Recursion", "Backtracking"] },
        { id:327, name:"Generate Power Set",                     difficulty:"Medium", lc:"https://leetcode.com/problems/subsets/", gfg:"https://bit.ly/3CR1Wk6", yt:"https://youtu.be/b7AYbpM5YrE", patternTags:["Recursion", "Subsequences"] },
        { id:328, name:"Count All Subsequences with Sum K",      difficulty:"Medium", lc:null, gfg:"https://bit.ly/3FfZGo5", yt:"https://youtu.be/9_Gjm0HF3uM", patternTags:["Recursion", "Subsequences"] },
        { id:329, name:"Check if there is a Subsequence with Sum K", difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/problems/check-if-given-array-is-a-subarray/1", yt:"https://youtu.be/9_Gjm0HF3uM", patternTags:["Recursion", "Subsequences"] },
        { id:330, name:"Combination Sum",                        difficulty:"Medium", lc:"https://leetcode.com/problems/combination-sum/", gfg:"https://bit.ly/3rzjF1c", yt:"https://youtu.be/G1fRTGRxXU8", patternTags:["Recursion", "Subsequences"] },
        { id:331, name:"Combination Sum II",                     difficulty:"Medium", lc:"https://leetcode.com/problems/combination-sum-ii/", gfg:"https://bit.ly/3rzkmZ4", yt:"https://youtu.be/G1fRTGRxXU8", patternTags:["Recursion", "Subsequences"] },
        { id:332, name:"Subset Sum I",                           difficulty:"Medium", lc:null, gfg:"https://bit.ly/3FgaQv9", yt:"https://youtu.be/9oI8Sb02ON4", patternTags:["Recursion", "Subsequences"] },
        { id:333, name:"Subset Sum II",                          difficulty:"Medium", lc:"https://leetcode.com/problems/subsets-ii/", gfg:"https://bit.ly/3UqOtkp", yt:"https://youtu.be/AB6Ei2ColIk", patternTags:["Recursion", "Subsequences"] },
        { id:334, name:"Combination Sum III",                    difficulty:"Medium", lc:"https://leetcode.com/problems/combination-sum-iii/", gfg:null, yt:"https://youtu.be/G1fRTGRxXU8", patternTags:["Recursion", "Subsequences"] },
        { id:335, name:"Letter Combinations of a Phone Number",  difficulty:"Medium", lc:"https://leetcode.com/problems/letter-combinations-of-a-phone-number/", gfg:"https://bit.ly/3UqOL0V", yt:"https://youtu.be/BMxBSQVkqT8", patternTags:["Recursion", "Subsequences"] },
        { id:336, name:"Palindrome Partitioning",                difficulty:"Medium", lc:"https://leetcode.com/problems/palindrome-partitioning/", gfg:"https://bit.ly/3SU9Fxc", yt:"https://youtu.be/_rgWtxJOZNc", patternTags:["Recursion", "Subsequences"] },
        { id:337, name:"Word Search",                            difficulty:"Medium", lc:"https://leetcode.com/problems/word-search/", gfg:"https://bit.ly/3FeUd23", yt:"https://youtu.be/asLavszr3Pg", patternTags:["Recursion", "Backtracking"] },
      ]},
      { id: "7.3", title: "Trying out all Combos / Hard", problems: [
        { id:338, name:"N Queens",                               difficulty:"Hard",   lc:"https://leetcode.com/problems/n-queens/", gfg:"https://bit.ly/3rxgWbf", yt:"https://youtu.be/i05Ju7AftcM", patternTags:["Recursion", "Backtracking"] },
        { id:339, name:"Rat in a Maze",                          difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3SUaPJZ", yt:"https://youtu.be/bld_Bnm4ywI", patternTags:["Recursion", "Backtracking"] },
        { id:340, name:"Word Break",                             difficulty:"Medium", lc:"https://leetcode.com/problems/word-break/", gfg:"https://bit.ly/3FeUiKQ", yt:"https://youtu.be/0OY-tJOukfg", patternTags:["Recursion", "DP"] },
        { id:341, name:"M Coloring Problem",                     difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3FfQiQt", yt:"https://youtu.be/wuVwUK25Rfc", patternTags:["Recursion", "Backtracking", "Graphs"] },
        { id:342, name:"Palindrome Partitioning II",             difficulty:"Hard",   lc:"https://leetcode.com/problems/palindrome-partitioning-ii/", gfg:"https://bit.ly/3SUaTw1", yt:"https://youtu.be/_rgWtxJOZNc", patternTags:["Recursion", "DP"] },
        { id:343, name:"Kth Permutation Sequence",               difficulty:"Hard",   lc:"https://leetcode.com/problems/permutation-sequence/", gfg:"https://bit.ly/3FgbZbs", yt:"https://youtu.be/QyBhJzqDcSk", patternTags:["Recursion"] },
        { id:344, name:"Permutations of a String/Array",         difficulty:"Medium", lc:"https://leetcode.com/problems/permutations/", gfg:"https://bit.ly/3roYDoH", yt:"https://youtu.be/YBzNi9rmTRA", patternTags:["Recursion", "Backtracking"] },
        { id:345, name:"All Paths from Source to Target",        difficulty:"Medium", lc:"https://leetcode.com/problems/all-paths-from-source-to-target/", gfg:null, yt:"https://youtu.be/ROZTYwbBcQk", patternTags:["Recursion", "Graphs"] },
      ]},
    ]
};

const TOPIC_BIT_MANIPULATION = {
    stepId: "step8", stepTitle: "Step 8: Bit Manipulation", color: "#22D3EE",
    subtopics: [
      { id: "8.1", title: "Learn Bit Manipulation", problems: [
        { id:350, name:"Introduction to Bit Manipulation",       difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3FaCtqf", yt:"https://youtu.be/iEh5xfns3MQ", patternTags:["Bit Manipulation"] },
        { id:351, name:"Check if the i-th Bit is Set/Unset",     difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3CMaVRH", yt:"https://youtu.be/2oGPODyq0kY", patternTags:["Bit Manipulation"] },
        { id:352, name:"Check if a Number is Odd",               difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3FeyEXm", yt:"https://youtu.be/2oGPODyq0kY", patternTags:["Bit Manipulation"] },
        { id:353, name:"Check if a Number is Power of 2",        difficulty:"Easy",   lc:"https://leetcode.com/problems/power-of-two/", gfg:"https://bit.ly/3UrfO5L", yt:"https://youtu.be/2oGPODyq0kY", patternTags:["Bit Manipulation"] },
        { id:354, name:"Count the Number of Set Bits",           difficulty:"Easy",   lc:"https://leetcode.com/problems/number-of-1-bits/", gfg:"https://bit.ly/3SVPyRr", yt:"https://youtu.be/iVTYa6F12Ko", patternTags:["Bit Manipulation"] },
        { id:355, name:"Set/Unset the Rightmost Unset Bit",      difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3SVQa1z", yt:"https://youtu.be/8wo6cVUFViI", patternTags:["Bit Manipulation"] },
        { id:356, name:"Swap Two Numbers",                       difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3FgdRG7", yt:"https://youtu.be/8wo6cVUFViI", patternTags:["Bit Manipulation"] },
        { id:357, name:"Divide Two Integers without Mul/Div/Mod",difficulty:"Medium", lc:"https://leetcode.com/problems/divide-two-integers/", gfg:"https://bit.ly/3CFjpZx", yt:"https://youtu.be/-W2-3Hbc-l8", patternTags:["Bit Manipulation"] },
      ]},
      { id: "8.2", title: "Interview Problems", problems: [
        { id:358, name:"Count Number of Bits to be Flipped",     difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3FgdjFV", yt:"https://youtu.be/Hf7nrJL1HKA", patternTags:["Bit Manipulation"] },
        { id:359, name:"Find the Number that Appears Odd Times", difficulty:"Easy", lc:"https://leetcode.com/problems/single-number/", gfg:"https://bit.ly/3FgdM9z", yt:"https://youtu.be/jrXa4XS-fb4", patternTags:["Bit Manipulation"] },
        { id:360, name:"Power Set — Print All Subsets",          difficulty:"Medium", lc:"https://leetcode.com/problems/subsets/", gfg:"https://bit.ly/3CR1Wk6", yt:"https://youtu.be/b7AYbpM5YrE", patternTags:["Bit Manipulation", "Recursion"] },
        { id:361, name:"Find XOR of Numbers from L to R",        difficulty:"Medium", lc:null, gfg:"https://bit.ly/3CR1WCl", yt:"https://youtu.be/lcfzMtaxsro", patternTags:["Bit Manipulation"] },
        { id:362, name:"Find the Two Numbers Appearing Odd Times",difficulty:"Medium", lc:"https://leetcode.com/problems/single-number-iii/", gfg:"https://bit.ly/3FgdM3M", yt:"https://youtu.be/sLOpY3oHfWY", patternTags:["Bit Manipulation"] },
      ]},
      { id: "8.3", title: "Advanced Maths", problems: [
        { id:363, name:"Print Prime Factors of a Number",        difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3SVR0o7", yt:"https://youtu.be/LT1Vge2Pjqo", patternTags:["Maths"] },
        { id:364, name:"All Divisors of a Number",               difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3CR2x3a", yt:"https://youtu.be/LT1Vge2Pjqo", patternTags:["Maths"] },
        { id:365, name:"Sieve of Eratosthenes",                  difficulty:"Medium", lc:null, gfg:"https://bit.ly/3FgeBQO", yt:"https://youtu.be/LT1Vge2Pjqo", patternTags:["Maths"] },
        { id:3651, name:"Find Prime Factorisation using Sieve",  difficulty:"Medium", lc:null, gfg:"https://bit.ly/3FgeBQO", yt:"https://youtu.be/LT1Vge2Pjqo", patternTags:["Maths"] },
        { id:366, name:"Find Power (x^n) with Modulo Value",     difficulty:"Medium", lc:null, gfg:"https://bit.ly/3FdW7tt", yt:"https://youtu.be/l0YC3876qxg", patternTags:["Maths", "Recursion"] },
        { id:367, name:"Find GCD/HCF of Two Numbers",            difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3CR2QXa", yt:"https://youtu.be/LT1Vge2Pjqo", patternTags:["Maths"] },
      ]},
    ]
};

const TOPIC_STACK_QUEUES = {
    stepId: "step9", stepTitle: "Step 9: Stack and Queues", color: "#FB923C",
    subtopics: [
      { id: "9.1", title: "Learning", problems: [
        { id:380, name:"Implement Stack using Arrays",            difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3UrhP0u", yt:"https://youtu.be/GYptUgnIM_I", patternTags:["Stack"] },
        { id:381, name:"Implement Queue using Arrays",            difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3FfRSGn", yt:"https://youtu.be/jTYOFXsv1cM", patternTags:["Queue"] },
        { id:384, name:"Implement Stack using Queue",             difficulty:"Easy",   lc:"https://leetcode.com/problems/implement-stack-using-queues/", gfg:"https://bit.ly/3CSjqrr", yt:"https://youtu.be/jDZQKzEtbYE", patternTags:["Stack", "Queue"] },
        { id:385, name:"Implement Queue using Stack",             difficulty:"Medium", lc:"https://leetcode.com/problems/implement-queue-using-stacks/", gfg:"https://bit.ly/3CSjxNb", yt:"https://youtu.be/jTYOFXsv1cM", patternTags:["Stack", "Queue"] },
        { id:382, name:"Implement Stack using LinkedList",        difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3SUbsCl", yt:"https://youtu.be/GYptUgnIM_I", patternTags:["Stack", "Linked List"] },
        { id:383, name:"Implement Queue using LinkedList",        difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3FeVepW", yt:"https://youtu.be/jTYOFXsv1cM", patternTags:["Queue", "Linked List"] },
        { id:386, name:"Min Stack — getMin() in O(1) Time",      difficulty:"Medium", lc:"https://leetcode.com/problems/min-stack/", gfg:"https://bit.ly/3SVRgPq", yt:"https://youtu.be/V09NfaGCqGY", patternTags:["Stack"] },
        { id:387, name:"Check Redundant Brackets",               difficulty:"Medium", lc:null, gfg:"https://bit.ly/3SVRwbq", yt:"https://youtu.be/wkDfsKijrPI", patternTags:["Stack"] },
      ]},
      { id: "9.2", title: "Prefix, Infix, PostFix Conversion Problems", problems: [
        { id:388, name:"Infix to Postfix Conversion using Stack", difficulty:"Medium", lc:null, gfg:"https://bit.ly/3FgfNji", yt:"https://youtu.be/m4lQNZIYsOQ", patternTags:["Stack"] },
        { id:389, name:"Prefix to Infix Conversion",             difficulty:"Medium", lc:null, gfg:"https://bit.ly/3CSk2Wk", yt:"https://youtu.be/m4lQNZIYsOQ", patternTags:["Stack"] },
        { id:390, name:"Prefix to Postfix Conversion",           difficulty:"Medium", lc:null, gfg:"https://bit.ly/3FgfXxq", yt:"https://youtu.be/m4lQNZIYsOQ", patternTags:["Stack"] },
        { id:391, name:"Postfix to Prefix Conversion",           difficulty:"Medium", lc:null, gfg:"https://bit.ly/3SVS1mq", yt:"https://youtu.be/m4lQNZIYsOQ", patternTags:["Stack"] },
        { id:392, name:"Postfix to Infix Conversion",            difficulty:"Medium", lc:null, gfg:"https://bit.ly/3CSkb0G", yt:"https://youtu.be/m4lQNZIYsOQ", patternTags:["Stack"] },
        { id:393, name:"Convert Infix to Prefix Notation",       difficulty:"Medium", lc:null, gfg:"https://bit.ly/3Fgg6Vt", yt:"https://youtu.be/m4lQNZIYsOQ", patternTags:["Stack"] },
      ]},
      { id: "9.3", title: "Monotonic Stack/Queue Problems [VVV. Imp]", problems: [
        { id:394, name:"Next Greater Element",                   difficulty:"Easy",   lc:"https://leetcode.com/problems/next-greater-element-i/", gfg:"https://bit.ly/3SVSdJP", yt:"https://www.youtube.com/watch?v=Du881K7Jtk8", patternTags:["Stack", "Monotonic Stack"] },
        { id:395, name:"Next Greater Element II (Circular Array)",difficulty:"Medium", lc:"https://leetcode.com/problems/next-greater-element-ii/", gfg:"https://bit.ly/3FggKqz", yt:"https://www.youtube.com/watch?v=7PrncD7v9YQ", patternTags:["Stack", "Monotonic Stack"] },
        { id:396, name:"Next Smaller Element",                   difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3CSkmza", yt:null, patternTags:["Stack", "Monotonic Stack"] },
        { id:397, name:"Number of NGEs to the Right",            difficulty:"Medium", lc:null, gfg:"https://bit.ly/3SVSrJj", yt:null, patternTags:["Stack", "Monotonic Stack"] },
        { id:398, name:"Trapping Rainwater",                     difficulty:"Hard",   lc:"https://leetcode.com/problems/trapping-rain-water/", gfg:"https://bit.ly/3FggVxV", yt:"https://youtu.be/CJ18A6f0wXE", patternTags:["Stack", "Two Pointer"] },
        { id:399, name:"Sum of Subarray Minimums",               difficulty:"Hard",   lc:"https://leetcode.com/problems/sum-of-subarray-minimums/", gfg:"https://bit.ly/3CSl1Yj", yt:"https://youtu.be/aJqkSOnZNiM", patternTags:["Stack", "Monotonic Stack"] },
        { id:400, name:"Asteroid Collision",                     difficulty:"Medium", lc:"https://leetcode.com/problems/asteroid-collision/", gfg:null, yt:"https://youtu.be/E97n9_jXmrI", patternTags:["Stack"] },
        { id:401, name:"Sum of Subarray Ranges",                 difficulty:"Medium", lc:"https://leetcode.com/problems/sum-of-subarray-ranges/", gfg:null, yt:"https://youtu.be/HrlTSrk5W6w", patternTags:["Stack", "Monotonic Stack"] },
        { id:402, name:"Remove K Digits",                        difficulty:"Medium", lc:"https://leetcode.com/problems/remove-k-digits/", gfg:"https://bit.ly/3FghDXr", yt:"https://youtu.be/cQDDtVXFP6M", patternTags:["Stack", "Monotonic Stack", "Greedy"] },
        { id:403, name:"Largest Rectangle in Histogram",         difficulty:"Hard",   lc:"https://leetcode.com/problems/largest-rectangle-in-histogram/", gfg:"https://bit.ly/3SVTV8z", yt:"https://youtu.be/X0X6G-eWyOU", patternTags:["Stack", "Monotonic Stack"] },
        { id:404, name:"Maximal Rectangle in Binary Matrix",     difficulty:"Hard",   lc:"https://leetcode.com/problems/maximal-rectangle/", gfg:"https://bit.ly/3SVU0kP", yt:"https://youtu.be/X0X6G-eWyOU", patternTags:["Stack", "Monotonic Stack", "Matrix"] },
      ]},
      { id: "9.4", title: "Implementation Problems", problems: [
        { id:405, name:"Sliding Window Maximum",                 difficulty:"Hard",   lc:"https://leetcode.com/problems/sliding-window-maximum/", gfg:"https://bit.ly/3SVU3QP", yt:"https://youtu.be/CZQGRp93K4k", patternTags:["Stack", "Sliding Window", "Monotonic Stack"] },
        { id:406, name:"Stock Span Problem",                     difficulty:"Medium", lc:"https://leetcode.com/problems/online-stock-span/", gfg:"https://bit.ly/3SVU3xN", yt:"https://youtu.be/slYh0ZNEqSc", patternTags:["Stack", "Monotonic Stack"] },
        { id:407, name:"The Celebrity Problem",                  difficulty:"Medium", lc:null, gfg:"https://bit.ly/3SVU5oN", yt:"https://youtu.be/-QQu1GIVeLc", patternTags:["Stack"] },
        { id:408, name:"LRU Cache (Implement)",                  difficulty:"Hard",   lc:"https://leetcode.com/problems/lru-cache/", gfg:"https://bit.ly/3FgicXr", yt:"https://youtu.be/RrR_OFCwsCQ", patternTags:["Linked List", "Hashing", "Design"] },
        { id:409, name:"LFU Cache (Implement)",                  difficulty:"Hard",   lc:"https://leetcode.com/problems/lfu-cache/", gfg:null, yt:"https://youtu.be/3vZ4HhfFFt0", patternTags:["Linked List", "Hashing", "Design"] },
      ]},
    ]
};

const TOPIC_SLIDING_WINDOW = {
    stepId: "step10", stepTitle: "Step 10: Sliding Window & Two Pointer Combined Problems", color: "#3FB950",
    subtopics: [
      { id: "10.1", title: "Medium Problems", problems: [
        { id:410, name:"Longest Substring Without Repeating Characters", difficulty:"Medium", lc:"https://leetcode.com/problems/longest-substring-without-repeating-characters/", gfg:"https://bit.ly/3UfXBb1", yt:"https://youtu.be/-zSxTJkcdAo", patternTags:["Sliding Window", "Two Pointer", "Hashing"] },
        { id:411, name:"Max Consecutive Ones III",                  difficulty:"Medium", lc:"https://leetcode.com/problems/max-consecutive-ones-iii/", gfg:"https://bit.ly/3SkO0OV", yt:"https://youtu.be/3E6S6VOyA3Q", patternTags:["Sliding Window", "Two Pointer"] },
        { id:412, name:"Fruit Into Baskets",                        difficulty:"Medium", lc:"https://leetcode.com/problems/fruit-into-baskets/", gfg:null, yt:"https://youtu.be/Gjcec0sppf0", patternTags:["Sliding Window", "Two Pointer", "Hashing"] },
        { id:413, name:"Longest Repeating Character Replacement",   difficulty:"Medium", lc:"https://leetcode.com/problems/longest-repeating-character-replacement/", gfg:null, yt:"https://youtu.be/00wXcDjsmTE", patternTags:["Sliding Window", "Two Pointer"] },
        { id:414, name:"Binary Subarray with Sum",                  difficulty:"Medium", lc:"https://leetcode.com/problems/binary-subarrays-with-sum/", gfg:null, yt:"https://youtu.be/MmDmsuTRwYw", patternTags:["Sliding Window", "Two Pointer"] },
        { id:415, name:"Count Number of Nice Subarrays",            difficulty:"Medium", lc:"https://leetcode.com/problems/count-number-of-nice-subarrays/", gfg:null, yt:"https://youtu.be/MmDmsuTRwYw", patternTags:["Sliding Window", "Two Pointer"] },
        { id:416, name:"Number of Substrings Containing All Three Characters", difficulty:"Medium", lc:"https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/", gfg:null, yt:"https://youtu.be/xtqN4qlgr8s", patternTags:["Sliding Window", "Two Pointer"] },
        { id:417, name:"Maximum Point You Can Obtain from Cards",   difficulty:"Medium", lc:"https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/", gfg:null, yt:"https://youtu.be/pBWCOCS636U", patternTags:["Sliding Window", "Two Pointer"] },
      ]},
      { id: "10.2", title: "Hard Problems", problems: [
        { id:418, name:"Longest Substring with At Most K Distinct Characters", difficulty:"Hard", lc:null, gfg:"https://www.geeksforgeeks.org/problems/longest-k-unique-characters-substring0853/1", yt:"https://youtu.be/UnFNoJxn2Pk", patternTags:["Sliding Window", "Two Pointer", "Hashing"] },
        { id:419, name:"Subarray with K Different Integers",        difficulty:"Hard",   lc:"https://leetcode.com/problems/subarrays-with-k-different-integers/", gfg:null, yt:"https://youtu.be/lkmRJqq9Q5o", patternTags:["Sliding Window", "Two Pointer", "Hashing"] },
        { id:420, name:"Minimum Window Substring",                  difficulty:"Hard",   lc:"https://leetcode.com/problems/minimum-window-substring/", gfg:"https://bit.ly/3FghQa4", yt:"https://youtu.be/qK6mp2_dV9c", patternTags:["Sliding Window", "Two Pointer", "Hashing"] },
        { id:421, name:"Minimum Window Subsequence",                difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/problems/minimum-window-subsequence/1", yt:"https://youtu.be/-7nx99cFge0", patternTags:["Sliding Window", "Two Pointer", "DP"] },
      ]},
    ]
};

const TOPIC_HEAPS = {
    stepId: "step11", stepTitle: "Step 11: Heaps [Learning, Medium, Hard Problems]", color: "#F472B6",
    subtopics: [
      { id: "11.1", title: "Learning", problems: [
        { id:430, name:"Introduction to Priority Queues using Binary Heaps", difficulty:"Easy", lc:null, gfg:"https://bit.ly/3UvY7ML", yt:"https://youtu.be/HqPJF2L5h9U", patternTags:["Heap"] },
        { id:431, name:"Min Heap and Max Heap Implementation",        difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3SY3xCQ", yt:"https://youtu.be/HqPJF2L5h9U", patternTags:["Heap"] },
        { id:432, name:"Check if an Array Represents a Min-Heap",    difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3Cz2P7m", yt:"https://youtu.be/HqPJF2L5h9U", patternTags:["Heap"] },
        { id:433, name:"Convert Min Heap to Max Heap",                difficulty:"Medium", lc:null, gfg:"https://bit.ly/3T0rJpV", yt:"https://youtu.be/HqPJF2L5h9U", patternTags:["Heap"] },
      ]},
      { id: "11.2", title: "Medium Problems", problems: [
        { id:434, name:"Kth Largest Element in an Array",             difficulty:"Medium", lc:"https://leetcode.com/problems/kth-largest-element-in-an-array/", gfg:"https://bit.ly/3rzbJ0K", yt:"https://youtu.be/0NSEdkdK6cQ", patternTags:["Heap"] },
        { id:435, name:"Kth Smallest Element in an Array",            difficulty:"Medium", lc:null, gfg:"https://bit.ly/3SYqLCi", yt:"https://youtu.be/0NSEdkdK6cQ", patternTags:["Heap"] },
        { id:436, name:"Sort a K Sorted or Nearly Sorted Array",      difficulty:"Medium", lc:null, gfg:"https://bit.ly/3F0jzGz", yt:"https://youtu.be/0NSEdkdK6cQ", patternTags:["Heap"] },
        { id:437, name:"K Closest Points to Origin",                  difficulty:"Medium", lc:"https://leetcode.com/problems/k-closest-points-to-origin/", gfg:null, yt:"https://youtu.be/0NSEdkdK6cQ", patternTags:["Heap"] },
        { id:438, name:"Top K Frequent Elements",                     difficulty:"Medium", lc:"https://leetcode.com/problems/top-k-frequent-elements/", gfg:"https://bit.ly/3T1Z2pR", yt:"https://youtu.be/YPTqKIgVk-k", patternTags:["Heap", "Hashing"] },
        { id:439, name:"Task Scheduler",                              difficulty:"Medium", lc:"https://leetcode.com/problems/task-scheduler/", gfg:null, yt:"https://youtu.be/s8p8ukTyceI", patternTags:["Heap", "Greedy"] },
        { id:440, name:"Hands of Straights",                          difficulty:"Medium", lc:"https://leetcode.com/problems/hand-of-straights/", gfg:null, yt:"https://youtu.be/0kPPpYwr1f8", patternTags:["Heap", "Greedy"] },
      ]},
      { id: "11.3", title: "Hard Problems", problems: [
        { id:441, name:"Design Twitter",                              difficulty:"Hard",   lc:"https://leetcode.com/problems/design-twitter/", gfg:null, yt:"https://youtu.be/qz9tKlF431k", patternTags:["Heap", "Design"] },
        { id:442, name:"Connect N Ropes with Minimum Cost",           difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3SXrZ7M", yt:"https://youtu.be/Nz7H2bdf3wU", patternTags:["Heap", "Greedy"] },
        { id:443, name:"Kth Largest Element in a Stream",             difficulty:"Medium",   lc:"https://leetcode.com/problems/kth-largest-element-in-a-stream/", gfg:"https://bit.ly/3rA3aJh", yt:"https://youtu.be/hOjcdrqMoQ8", patternTags:["Heap"] },
        { id:444, name:"Maximum Sum Combination",                     difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3SXsd3J", yt:"https://youtu.be/0Vc1V6sH7DI", patternTags:["Heap"] },
        { id:445, name:"Find Median from Data Stream",                difficulty:"Hard",   lc:"https://leetcode.com/problems/find-median-from-data-stream/", gfg:"https://bit.ly/3FagY7N", yt:"https://youtu.be/itmhHWaHupI", patternTags:["Heap", "Design"] },
        { id:446, name:"Distinct Numbers in Window",                  difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/problems/distinct-numbers-in-window/1", yt:"https://youtu.be/YPTqKIgVk-k", patternTags:["Heap", "Sliding Window", "Hashing"] },
        { id:4461, name:"Kth Largest Sum Contiguous Subarray",        difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/problems/k-th-largest-sum-contiguous-subarray/1", yt:"https://youtu.be/YPTqKIgVk-k", patternTags:["Heap"] },
      ]},
    ]
};

const TOPIC_GREEDY = {
    stepId: "step12", stepTitle: "Step 12: Greedy Algorithms [Easy, Medium/Hard]", color: "#FACC15",
    subtopics: [
      { id: "12.1", title: "Easy Problems", problems: [
        { id:447, name:"Assign Cookies",                              difficulty:"Easy",   lc:"https://leetcode.com/problems/assign-cookies/", gfg:null, yt:"https://youtu.be/DIX2p7vb9co", patternTags:["Greedy"] },
        { id:448, name:"Fractional Knapsack Problem",                 difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3FaW7n3", yt:"https://youtu.be/DIX2p7vb9co", patternTags:["Greedy"] },
        { id:449, name:"Greedy Algorithm to Find Minimum Number of Coins", difficulty:"Easy", lc:null, gfg:"https://bit.ly/3T2bN0u", yt:"https://youtu.be/DIX2p7vb9co", patternTags:["Greedy"] },
        { id:450, name:"Lemonade Change",                             difficulty:"Easy",   lc:"https://leetcode.com/problems/lemonade-change/", gfg:null, yt:"https://youtu.be/DIX2p7vb9co", patternTags:["Greedy"] },
      ]},
      { id: "12.2", title: "Medium/Hard", problems: [
        { id:451, name:"Valid Paranthesis String",                    difficulty:"Medium", lc:"https://leetcode.com/problems/valid-parenthesis-string/", gfg:null, yt:"https://youtu.be/cMpCpYwYqEY", patternTags:["Greedy", "Stack"] },
        { id:452, name:"N Meetings in One Room",                      difficulty:"Medium", lc:null, gfg:"https://bit.ly/3SY8uIA", yt:"https://youtu.be/ZIu5h0AmI3I", patternTags:["Greedy", "Sorting"] },
        { id:453, name:"Jump Game",                                   difficulty:"Medium", lc:"https://leetcode.com/problems/jump-game/", gfg:"https://bit.ly/3T2c8sM", yt:"https://youtu.be/M5VbZBmJiUo", patternTags:["Greedy"] },
        { id:454, name:"Jump Game II",                                difficulty:"Medium", lc:"https://leetcode.com/problems/jump-game-ii/", gfg:null, yt:"https://youtu.be/7SBmla0fXR4", patternTags:["Greedy"] },
        { id:455, name:"Minimum Number of Platforms Required for a Railway", difficulty:"Medium", lc:null, gfg:"https://bit.ly/3SXtNqz", yt:"https://youtu.be/RapEPQs7Ds4", patternTags:["Greedy", "Sorting"] },
        { id:456, name:"Job Sequencing Problem",                      difficulty:"Medium", lc:null, gfg:"https://bit.ly/3FbeRjE", yt:"https://youtu.be/eY9MQqIH3so", patternTags:["Greedy", "Sorting"] },
        { id:457, name:"Candy",                                       difficulty:"Hard",   lc:"https://leetcode.com/problems/candy/", gfg:null, yt:"https://youtu.be/3T_NbjAVwq8", patternTags:["Greedy"] },
        { id:458, name:"Shortest Job First",                          difficulty:"Medium", lc:null, gfg:"https://bit.ly/3T2dG7e", yt:"https://youtu.be/dyQ4SoYiSQg", patternTags:["Greedy", "Sorting"] },
        { id:4581, name:"LRU Page Replacement Algorithm",             difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/problems/page-faults-in-lru5603/1", yt:"https://youtu.be/OWjzMQHGjPE", patternTags:["Greedy"] },
        { id:459, name:"Insert Interval",                             difficulty:"Medium", lc:"https://leetcode.com/problems/insert-interval/", gfg:null, yt:"https://youtu.be/ZBz5fjEcaa8", patternTags:["Greedy", "Intervals"] },
        { id:460, name:"Merge Non-overlapping Intervals",             difficulty:"Medium", lc:"https://leetcode.com/problems/merge-intervals/", gfg:"https://bit.ly/3w40Xzc", yt:"https://youtu.be/IexN60k62jo", patternTags:["Greedy", "Sorting", "Intervals"] },
        { id:461, name:"Non-overlapping Intervals",                   difficulty:"Medium", lc:"https://leetcode.com/problems/non-overlapping-intervals/", gfg:null, yt:"https://youtu.be/nONCGxWoUfM", patternTags:["Greedy", "Sorting", "Intervals"] },
      ]},
    ]
};

const TOPIC_BINARY_TREES = {
    stepId: "step13", stepTitle: "Step 13: Binary Trees [Traversals, Medium and Hard Problems]", color: "#60A5FA",
    subtopics: [
      { id: "13.1", title: "Traversals", problems: [
        { id:470, name:"Introduction to Trees",                       difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3T2eVxN", yt:"https://youtu.be/_ANrF3FJm70", patternTags:["Tree"] },
        { id:471, name:"Preorder Traversal of Binary Tree",           difficulty:"Easy",   lc:"https://leetcode.com/problems/binary-tree-preorder-traversal/", gfg:"https://bit.ly/3T2fA1m", yt:"https://youtu.be/_yVcARGmKHs", patternTags:["Tree", "DFS"] },
        { id:472, name:"Inorder Traversal of Binary Tree",            difficulty:"Easy",   lc:"https://leetcode.com/problems/binary-tree-inorder-traversal/", gfg:"https://bit.ly/3rDz4mC", yt:"https://youtu.be/_yVcARGmKHs", patternTags:["Tree", "DFS"] },
        { id:473, name:"Postorder Traversal of Binary Tree",          difficulty:"Easy",   lc:"https://leetcode.com/problems/binary-tree-postorder-traversal/", gfg:"https://bit.ly/3T2gJZx", yt:"https://youtu.be/_yVcARGmKHs", patternTags:["Tree", "DFS"] },
        { id:474, name:"Morris Traversal — Preorder and Inorder",     difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3FbgX0o", yt:"https://youtu.be/F5b7DnT-_-A", patternTags:["Tree", "DFS"] },
        { id:475, name:"Level Order Traversal / Binary Tree BFS",     difficulty:"Medium", lc:"https://leetcode.com/problems/binary-tree-level-order-traversal/", gfg:"https://bit.ly/3SY9TGT", yt:"https://youtu.be/EoJ2dxJgPmM", patternTags:["Tree", "BFS"] },
        { id:476, name:"Iterative Preorder Traversal",                difficulty:"Medium", lc:"https://leetcode.com/problems/binary-tree-preorder-traversal/", gfg:"https://bit.ly/3T2fA1m", yt:"https://youtu.be/jfWTGqNBwYY", patternTags:["Tree", "DFS", "Stack"] },
        { id:477, name:"Iterative Inorder Traversal",                 difficulty:"Medium", lc:"https://leetcode.com/problems/binary-tree-inorder-traversal/", gfg:"https://bit.ly/3rDz4mC", yt:"https://youtu.be/4VqkWtsT0OQ", patternTags:["Tree", "DFS", "Stack"] },
        { id:478, name:"Iterative Postorder Traversal Using 2 Stacks",difficulty:"Medium", lc:"https://leetcode.com/problems/binary-tree-postorder-traversal/", gfg:"https://bit.ly/3T2gJZx", yt:"https://youtu.be/Df9GnNHkLwY", patternTags:["Tree", "DFS", "Stack"] },
        { id:479, name:"Postorder Traversal Using 1 Stack",           difficulty:"Hard",   lc:"https://leetcode.com/problems/binary-tree-postorder-traversal/", gfg:"https://bit.ly/3T2gJZx", yt:"https://youtu.be/QhszUQhGGlA", patternTags:["Tree", "DFS", "Stack"] },
        { id:480, name:"Preorder, Inorder, Postorder in a Single Traversal", difficulty:"Hard", lc:null, gfg:"https://bit.ly/3Fc4QbF", yt:"https://youtu.be/asWro14MR8c", patternTags:["Tree", "DFS", "Stack"] },
        { id:506, name:"Morris Traversal — Postorder",                difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3FbgX0o", yt:"https://youtu.be/sWf7k1x9XR4", patternTags:["Tree", "DFS"] },
      ]},
      { id: "13.2", title: "Medium Problems", problems: [
        { id:481, name:"Height of a Binary Tree",                     difficulty:"Easy",   lc:"https://leetcode.com/problems/maximum-depth-of-binary-tree/", gfg:"https://bit.ly/3T2hVOu", yt:"https://youtu.be/eD3tmO66aBA", patternTags:["Tree", "DFS"] },
        { id:482, name:"Check if Binary Tree is Height-Balanced",     difficulty:"Medium", lc:"https://leetcode.com/problems/balanced-binary-tree/", gfg:"https://bit.ly/3rDA8VJ", yt:"https://youtu.be/Yt50Jfbd8Po", patternTags:["Tree", "DFS"] },
        { id:483, name:"Diameter of Binary Tree",                     difficulty:"Medium", lc:"https://leetcode.com/problems/diameter-of-binary-tree/", gfg:"https://bit.ly/3SZaJZx", yt:"https://youtu.be/Rezetez59Nk", patternTags:["Tree", "DFS"] },
        { id:484, name:"Maximum Path Sum",                            difficulty:"Hard",   lc:"https://leetcode.com/problems/binary-tree-maximum-path-sum/", gfg:"https://bit.ly/3T2iD5O", yt:"https://youtu.be/WszrfSwMz58", patternTags:["Tree", "DFS"] },
        { id:485, name:"Check if Two Trees are Identical",            difficulty:"Easy",   lc:"https://leetcode.com/problems/same-tree/", gfg:"https://bit.ly/3rDAW2c", yt:"https://youtu.be/BhuvF_-PWS0", patternTags:["Tree", "DFS"] },
        { id:486, name:"Zig Zag Traversal of Binary Tree",            difficulty:"Medium", lc:"https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/", gfg:"https://bit.ly/3FcK1AS", yt:"https://youtu.be/JJgwbMtFji0", patternTags:["Tree", "BFS"] },
        { id:487, name:"Boundary Traversal of Binary Tree",           difficulty:"Medium", lc:null, gfg:"https://bit.ly/3T2jVCo", yt:"https://youtu.be/0ca1nvR0be4", patternTags:["Tree", "DFS"] },
        { id:488, name:"Vertical Order Traversal of Binary Tree",     difficulty:"Hard",   lc:"https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/", gfg:"https://bit.ly/3rDBdNK", yt:"https://youtu.be/HE2lpJSp2KE", patternTags:["Tree", "BFS"] },
        { id:489, name:"Top View of Binary Tree",                     difficulty:"Medium", lc:null, gfg:"https://bit.ly/3T2k3eW", yt:"https://youtu.be/KSsk8AhdLZw", patternTags:["Tree", "BFS"] },
        { id:490, name:"Bottom View of Binary Tree",                  difficulty:"Medium", lc:null, gfg:"https://bit.ly/3FcL9Ar", yt:"https://youtu.be/KSsk8AhdLZw", patternTags:["Tree", "BFS"] },
        { id:491, name:"Right/Left View of Binary Tree",              difficulty:"Easy",   lc:"https://leetcode.com/problems/binary-tree-right-side-view/", gfg:"https://bit.ly/3rDBPfA", yt:"https://youtu.be/KKL_GU2bP_M", patternTags:["Tree", "DFS", "BFS"] },
        { id:492, name:"Check for Symmetrical Binary Tree",           difficulty:"Medium", lc:"https://leetcode.com/problems/symmetric-tree/", gfg:"https://bit.ly/3T2lEho", yt:"https://youtu.be/9QvznsuoYUo", patternTags:["Tree", "DFS"] },
      ]},
      { id: "13.3", title: "Hard Problems", problems: [
        { id:493, name:"Root to Node Path in Binary Tree",            difficulty:"Medium", lc:null, gfg:"https://bit.ly/3SZbpBR", yt:"https://youtu.be/iWcbtuoUaUg", patternTags:["Tree", "DFS"] },
        { id:494, name:"LCA in Binary Tree",                          difficulty:"Medium", lc:"https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", gfg:"https://bit.ly/3T2m9fA", yt:"https://youtu.be/_-QHfMDde90", patternTags:["Tree", "DFS"] },
        { id:495, name:"Maximum Width of Binary Tree",                difficulty:"Medium", lc:"https://leetcode.com/problems/maximum-width-of-binary-tree/", gfg:"https://bit.ly/3rDCSU2", yt:"https://youtu.be/4yzAYTSh4UA", patternTags:["Tree", "BFS"] },
        { id:496, name:"Children Sum Property in Binary Tree",        difficulty:"Medium", lc:null, gfg:"https://bit.ly/3T2nJxq", yt:"https://youtu.be/dKbhdSAprQ8", patternTags:["Tree", "DFS"] },
        { id:497, name:"Print All the Nodes at a Distance of K in Binary Tree", difficulty:"Hard", lc:"https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/", gfg:"https://bit.ly/3FcN1ZL", yt:"https://youtu.be/Vt5lvyqlBhY", patternTags:["Tree", "BFS", "DFS"] },
        { id:498, name:"Minimum Time Taken to BURN the Binary Tree",  difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3SZeJYz", yt:"https://youtu.be/_RVpaJgZ51Q", patternTags:["Tree", "BFS"] },
        { id:499, name:"Count Total Nodes in a Complete Binary Tree", difficulty:"Medium", lc:"https://leetcode.com/problems/count-complete-tree-nodes/", gfg:"https://bit.ly/3rDDEnQ", yt:"https://youtu.be/9NaR0BC2lJI", patternTags:["Tree", "Binary Search"] },
        { id:500, name:"Requirements Needed to Construct a Unique Binary Tree", difficulty:"Hard", lc:null, gfg:"https://bit.ly/3T2oMpJ", yt:"https://youtu.be/3eIBASGcGiQ", patternTags:["Tree"] },
        { id:501, name:"Construct Binary Tree from Preorder and Inorder", difficulty:"Hard", lc:"https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", gfg:"https://bit.ly/3FcOJxN", yt:"https://youtu.be/aZNaLrVebKQ", patternTags:["Tree", "DFS"] },
        { id:502, name:"Construct Binary Tree from Postorder and Inorder", difficulty:"Hard", lc:"https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/", gfg:"https://bit.ly/3rDEzGN", yt:"https://youtu.be/LgLRTaEMRVc", patternTags:["Tree", "DFS"] },
        { id:503, name:"Serialize and Deserialize a Binary Tree",     difficulty:"Hard",   lc:"https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", gfg:"https://bit.ly/3T2pXqV", yt:"https://youtu.be/u4JAi2JJhI8", patternTags:["Tree", "BFS"] },
        { id:504, name:"Morris Inorder Traversal",                    difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3FbgX0o", yt:"https://youtu.be/F5b7DnT-_-A", patternTags:["Tree", "DFS"] },
        { id:505, name:"Flatten Binary Tree to Linked List",          difficulty:"Hard",   lc:"https://leetcode.com/problems/flatten-binary-tree-to-linked-list/", gfg:"https://bit.ly/3rDFy0R", yt:"https://youtu.be/sWf7k1x9XR4", patternTags:["Tree", "DFS", "Linked List"] },
        { id:507, name:"Diagonal Traversal of Binary Tree",           difficulty:"Hard",   lc:null, gfg:"https://bit.ly/3T2qXqR", yt:"https://youtu.be/W3WiH3SUMs8", patternTags:["Tree", "BFS"] },
      ]},
    ]
};

const TOPIC_BST = {
  stepId: "step14", stepTitle: "Step 14: Binary Search Trees [Concept and Problems]", color: "#34D399",
  subtopics: [
    { id: "14.1", title: "Concepts", problems: [
      { id:600, name:"Introduction to BST",                            difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/binary-search-tree-data-structure/", yt:"https://youtu.be/p7-9UvDQZ3w", patternTags:["BST","Tree"] },
      { id:601, name:"Search in a BST",                                difficulty:"Easy",   lc:"https://leetcode.com/problems/search-in-a-binary-search-tree/", gfg:"https://www.geeksforgeeks.org/binary-search-tree-set-1-search-and-insertion/", yt:"https://youtu.be/KcNt6v_56cc", patternTags:["BST","Tree"] },
      { id:602, name:"Find Min/Max in BST",                            difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/find-the-minimum-element-in-a-binary-search-tree/", yt:"https://youtu.be/p7-9UvDQZ3w", patternTags:["BST","Tree"] },
    ]},
    { id: "14.2", title: "Practice Problems", problems: [
      { id:603, name:"Ceil in a BST",                                  difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/problems/implementing-ceil-in-bst/1", yt:"https://youtu.be/KSsk8AhdLZw", patternTags:["BST","Tree"] },
      { id:604, name:"Floor in a BST",                                 difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/floor-in-binary-search-tree-bst/", yt:"https://youtu.be/xm_W1ub-K-w", patternTags:["BST","Tree"] },
      { id:605, name:"Insert into a BST",                              difficulty:"Medium", lc:"https://leetcode.com/problems/insert-into-a-binary-search-tree/", gfg:"https://www.geeksforgeeks.org/binary-search-tree-set-1-search-and-insertion/", yt:"https://youtu.be/FiFiNvM29ps", patternTags:["BST","Tree"] },
      { id:606, name:"Delete Node in a BST",                           difficulty:"Medium", lc:"https://leetcode.com/problems/delete-node-in-a-bst/", gfg:"https://www.geeksforgeeks.org/binary-search-tree-set-2-delete/", yt:"https://youtu.be/kouxiP_H5WE", patternTags:["BST","Tree"] },
      { id:607, name:"Kth Smallest Element in a BST",                  difficulty:"Medium", lc:"https://leetcode.com/problems/kth-smallest-element-in-a-bst/", gfg:"https://www.geeksforgeeks.org/find-k-th-smallest-element-in-bst-order-statistics-in-bst/", yt:"https://youtu.be/9TJYWh0adfk", patternTags:["BST","Tree","DFS"] },
      { id:608, name:"Kth Largest Element in a BST",                   difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/kth-largest-element-in-bst-when-modification-to-bst-is-not-allowed/", yt:"https://youtu.be/9TJYWh0adfk", patternTags:["BST","Tree","DFS"] },
      { id:609, name:"Validate Binary Search Tree",                    difficulty:"Medium", lc:"https://leetcode.com/problems/validate-binary-search-tree/", gfg:"https://www.geeksforgeeks.org/a-program-to-check-if-a-binary-tree-is-bst-or-not/", yt:"https://youtu.be/f-sj7I5oXEI", patternTags:["BST","Tree","DFS"] },
      { id:610, name:"LCA in BST",                                     difficulty:"Medium", lc:"https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", gfg:"https://www.geeksforgeeks.org/lowest-common-ancestor-in-a-binary-search-tree/", yt:"https://youtu.be/cX_kPV_foZc", patternTags:["BST","Tree"] },
      { id:611, name:"Construct BST from Preorder Traversal",          difficulty:"Medium", lc:"https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/", gfg:"https://www.geeksforgeeks.org/construct-bst-from-given-preorder-traversal/", yt:"https://youtu.be/UmJT3j26t1I", patternTags:["BST","Tree"] },
      { id:612, name:"Inorder Successor and Predecessor in BST",                       difficulty:"Medium", lc:"https://leetcode.com/problems/inorder-successor-in-bst/", gfg:"https://www.geeksforgeeks.org/inorder-successor-in-binary-search-tree/", yt:"https://youtu.be/SXKAD2svfmI", patternTags:["BST","Tree"] },
      { id:6121, name:"Merge Two BSTs",                                difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/problems/merge-two-bst-s/1", yt:"https://youtu.be/s6ATEkipzow", patternTags:["BST","Tree","DFS"] },
      { id:613, name:"BST Iterator",                                   difficulty:"Medium", lc:"https://leetcode.com/problems/binary-search-tree-iterator/", gfg:"https://www.geeksforgeeks.org/implement-binary-search-treebst-iterator/", yt:"https://youtu.be/D2jMcmxU4bs", patternTags:["BST","Tree","Design"] },
      { id:614, name:"Two Sum in BST",                                 difficulty:"Easy",   lc:"https://leetcode.com/problems/two-sum-iv-input-is-a-bst/", gfg:"https://www.geeksforgeeks.org/find-a-pair-with-given-sum-in-bst/", yt:"https://youtu.be/ssL3sHwPeb4", patternTags:["BST","Tree","Two Pointer"] },
      { id:615, name:"Recover BST (Correct the BST)",                  difficulty:"Hard",   lc:"https://leetcode.com/problems/recover-binary-search-tree/", gfg:"https://www.geeksforgeeks.org/fix-two-swapped-nodes-of-bst/", yt:"https://youtu.be/ZWGW7FminDM", patternTags:["BST","Tree","DFS"] },
      { id:616, name:"Largest BST in Binary Tree",                     difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/find-the-largest-subtree-in-a-tree-that-is-also-a-bst/", yt:"https://youtu.be/X0oXMdtUDwo", patternTags:["BST","Tree","DP"] },
    ]},
  ]
};

const TOPIC_GRAPHS = {
  stepId: "step15", stepTitle: "Step 15: Graphs [Concepts & Problems]", color: "#F97316",
  subtopics: [
    { id: "15.1", title: "Learning", problems: [
      { id:620, name:"Graph and Types",                                difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/", yt:"https://youtu.be/M3_pLsDdeuU", patternTags:["Graph"] },
      { id:621, name:"Graph Representation — C++",                   difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/graph-and-its-representations/", yt:"https://youtu.be/3oI-34aPMWM", patternTags:["Graph"] },
      { id:6211, name:"Graph Representation — Java",                 difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/graph-and-its-representations/", yt:"https://youtu.be/3oI-34aPMWM", patternTags:["Graph"] },
      { id:622, name:"Connected Components",                          difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/connected-components-in-an-undirected-graph/", yt:"https://youtu.be/sV7bXpU5o9k", patternTags:["Graph","BFS","DFS"] },
      { id:623, name:"BFS (Breadth First Search)",                    difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/breadth-first-search-or-bfs-for-a-graph/", yt:"https://youtu.be/-tgVpUgsQ5k", patternTags:["Graph","BFS"] },
      { id:624, name:"DFS (Depth First Search)",                      difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/depth-first-search-or-dfs-for-a-graph/", yt:"https://youtu.be/Qzf1a--rhp8", patternTags:["Graph","DFS"] },
    ]},
    { id: "15.2", title: "Problems on BFS/DFS", problems: [
      { id:625, name:"Number of Provinces",                           difficulty:"Medium", lc:"https://leetcode.com/problems/number-of-provinces/", gfg:"https://www.geeksforgeeks.org/find-the-number-of-provinces/", yt:"https://youtu.be/0btP7bWWp0E", patternTags:["Graph","DFS","Union Find"] },
      { id:626, name:"Number of Islands",                             difficulty:"Medium", lc:"https://leetcode.com/problems/number-of-islands/", gfg:"https://www.geeksforgeeks.org/find-the-number-of-islands/", yt:"https://youtu.be/sV7bXpU5o9k", patternTags:["Graph","BFS","DFS"] },
      { id:627, name:"Rotten Oranges",                                difficulty:"Medium", lc:"https://leetcode.com/problems/rotting-oranges/", gfg:"https://www.geeksforgeeks.org/minimum-time-required-so-that-all-oranges-become-rotten/", yt:"https://youtu.be/yf3oUhkvB8o", patternTags:["Graph","BFS"] },
      { id:628, name:"Flood Fill",                                    difficulty:"Easy",   lc:"https://leetcode.com/problems/flood-fill/", gfg:"https://www.geeksforgeeks.org/flood-fill-algorithm-implement-fill-paint/", yt:"https://youtu.be/C-2_uSRli8o", patternTags:["Graph","BFS","DFS"] },
      { id:629, name:"Cycle Detection in Undirected Graph (BFS)",     difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/detect-cycle-undirected-graph/", yt:"https://youtu.be/A8ko93TyOns", patternTags:["Graph","BFS"] },
      { id:630, name:"Cycle Detection in Undirected Graph (DFS)",     difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/detect-cycle-undirected-graph/", yt:"https://youtu.be/zQ3zgFypzX4", patternTags:["Graph","DFS"] },
      { id:631, name:"0/1 Matrix",                                    difficulty:"Medium", lc:"https://leetcode.com/problems/01-matrix/", gfg:"https://www.geeksforgeeks.org/shortest-distance-from-a-source-cell-to-all-other-cells-of-a-matrix/", yt:"https://youtu.be/edXdVlkYA-4", patternTags:["Graph","BFS"] },
      { id:632, name:"Surrounded Regions",                            difficulty:"Medium", lc:"https://leetcode.com/problems/surrounded-regions/", gfg:"https://www.geeksforgeeks.org/given-matrix-o-x-replace-o-x-surrounded-x/", yt:"https://youtu.be/BtdgAys4yMk", patternTags:["Graph","BFS","DFS"] },
      { id:633, name:"Number of Enclaves",                            difficulty:"Medium", lc:"https://leetcode.com/problems/number-of-enclaves/", gfg:"https://www.geeksforgeeks.org/count-cells-in-a-grid-from-which-entire-grid-cannot-be-visited/", yt:"https://youtu.be/rxKcepXQgU4", patternTags:["Graph","BFS","DFS"] },
      { id:634, name:"Word Ladder I",                                 difficulty:"Hard",   lc:"https://leetcode.com/problems/word-ladder/", gfg:"https://www.geeksforgeeks.org/word-ladder-length-of-shortest-chain-to-reach-a-target-word/", yt:"https://youtu.be/tRPda0rcf8E", patternTags:["Graph","BFS"] },
      { id:635, name:"Word Ladder II",                                difficulty:"Hard",   lc:"https://leetcode.com/problems/word-ladder-ii/", gfg:"https://www.geeksforgeeks.org/word-ladder-set-2complete-solution/", yt:"https://youtu.be/DREutrv2XD0", patternTags:["Graph","BFS"] },
      { id:636, name:"Number of Distinct Islands",                    difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/number-distinct-islands/", yt:"https://youtu.be/7zmgQSJghpo", patternTags:["Graph","DFS","Hashing"] },
      { id:637, name:"Bipartite Graph (BFS)",                         difficulty:"Medium", lc:"https://leetcode.com/problems/is-graph-bipartite/", gfg:"https://www.geeksforgeeks.org/bipartite-graph/", yt:"https://youtu.be/-vu34sct1g8", patternTags:["Graph","BFS"] },
      { id:638, name:"Bipartite Graph (DFS)",                         difficulty:"Medium", lc:"https://leetcode.com/problems/is-graph-bipartite/", gfg:"https://www.geeksforgeeks.org/bipartite-graph/", yt:"https://youtu.be/KG5YFfR0j8A", patternTags:["Graph","DFS"] },
    ]},
    { id: "15.3", title: "Topo Sort and Problems", problems: [
      { id:639, name:"Topological Sort (DFS)",                        difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/topological-sorting/", yt:"https://youtu.be/5lZ0iJMrUMk", patternTags:["Graph","DFS","Topological Sort"] },
      { id:640, name:"Topological Sort (BFS — Kahn's Algo)",         difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/topological-sorting-indegree-based-solution/", yt:"https://youtu.be/73sneFXuTEg", patternTags:["Graph","BFS","Topological Sort"] },
      { id:641, name:"Cycle Detection in Directed Graph (BFS)",       difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/detect-cycle-in-a-directed-graph-using-bfs/", yt:"https://youtu.be/iTBaI90lpDQ", patternTags:["Graph","BFS","Topological Sort"] },
      { id:642, name:"Cycle Detection in Directed Graph (DFS)",       difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/detect-cycle-in-a-graph/", yt:"https://youtu.be/9twcmtQj4DU", patternTags:["Graph","DFS"] },
      { id:643, name:"Course Schedule I",                             difficulty:"Medium", lc:"https://leetcode.com/problems/course-schedule/", gfg:"https://www.geeksforgeeks.org/find-whether-it-is-possible-to-finish-all-tasks-or-not-from-given-dependencies/", yt:"https://youtu.be/WAOfKpxYHR8", patternTags:["Graph","BFS","Topological Sort"] },
      { id:644, name:"Course Schedule II",                            difficulty:"Medium", lc:"https://leetcode.com/problems/course-schedule-ii/", gfg:"https://www.geeksforgeeks.org/find-the-ordering-of-tasks-from-given-dependencies/", yt:"https://youtu.be/qe_pQCh09yU", patternTags:["Graph","BFS","Topological Sort"] },
      { id:645, name:"Find Eventual Safe States",                     difficulty:"Medium", lc:"https://leetcode.com/problems/find-eventual-safe-states/", gfg:"https://www.geeksforgeeks.org/find-eventual-safe-states-in-a-directed-graph/", yt:"https://youtu.be/uRbJ1OF9aYM", patternTags:["Graph","DFS","Topological Sort"] },
      { id:646, name:"Alien Dictionary",                              difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/given-sorted-dictionary-find-precedence-characters/", yt:"https://youtu.be/U3N_je7tWAs", patternTags:["Graph","BFS","Topological Sort"] },
    ]},
    { id: "15.4", title: "Shortest Path Algorithms", problems: [
      { id:647, name:"Shortest Path in Undirected Graph (Unit Weights)", difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/shortest-path-unweighted-graph/", yt:"https://youtu.be/C4gxoTaI71U", patternTags:["Graph","BFS"] },
      { id:648, name:"Shortest Path in DAG",                          difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/shortest-path-for-directed-acyclic-graphs/", yt:"https://youtu.be/ZUFQfFaU-8U", patternTags:["Graph","Topological Sort"] },
      { id:649, name:"Dijkstra's Algorithm (Priority Queue)",         difficulty:"Medium", lc:"https://leetcode.com/problems/network-delay-time/", gfg:"https://www.geeksforgeeks.org/dijkstras-shortest-path-algorithm-greedy-algo-7/", yt:"https://youtu.be/V6H1qAeB-l4", patternTags:["Graph","Dijkstra","Heap"] },
      { id:650, name:"Dijkstra's Algorithm (Set)",                    difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/dijkstras-shortest-path-algorithm-using-set-in-stl/", yt:"https://youtu.be/PATgNiyd2n0", patternTags:["Graph","Dijkstra"] },
      { id:651, name:"Bellman Ford Algorithm",                        difficulty:"Medium", lc:"https://leetcode.com/problems/network-delay-time/", gfg:"https://www.geeksforgeeks.org/bellman-ford-algorithm-dp-23/", yt:"https://youtu.be/0vVofAhAYjc", patternTags:["Graph","Bellman Ford"] },
      { id:652, name:"Floyd Warshall Algorithm",                      difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/floyd-warshall-algorithm-dp-16/", yt:"https://youtu.be/YbY8cVwWAvw", patternTags:["Graph","Floyd Warshall"] },
      { id:653, name:"City With the Smallest Number of Neighbors",    difficulty:"Medium", lc:"https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/", gfg:"https://www.geeksforgeeks.org/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/", yt:"https://youtu.be/PwMVNSJ5SLI", patternTags:["Graph","Floyd Warshall"] },
      { id:654, name:"Path With Minimum Effort",                      difficulty:"Medium", lc:"https://leetcode.com/problems/path-with-minimum-effort/", gfg:"https://www.geeksforgeeks.org/path-with-minimum-effort/", yt:"https://youtu.be/0ytpZyiZFhA", patternTags:["Graph","Dijkstra","Binary Search"] },
      { id:655, name:"Cheapest Flights Within K Stops",               difficulty:"Medium", lc:"https://leetcode.com/problems/cheapest-flights-within-k-stops/", gfg:"https://www.geeksforgeeks.org/find-the-cheapest-flights-within-k-stops/", yt:"https://youtu.be/9XybHVqTHcQ", patternTags:["Graph","Bellman Ford","BFS"] },
      { id:656, name:"Minimum Multiplications to Reach End",          difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/minimum-multiplications-to-reach-end/", yt:"https://youtu.be/_BvEJ3VIDWw", patternTags:["Graph","BFS"] },
      { id:657, name:"Number of Ways to Arrive at Destination",       difficulty:"Medium", lc:"https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/", gfg:"https://www.geeksforgeeks.org/number-of-ways-to-arrive-at-destination/", yt:"https://youtu.be/_-0mx0SmYxA", patternTags:["Graph","Dijkstra"] },
    ]},
    { id: "15.5", title: "MST / Disjoint Set Union", problems: [
      { id:658, name:"Minimum Spanning Tree (Prim's Algorithm)",      difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/prims-minimum-spanning-tree-mst-greedy-algo-5/", yt:"https://youtu.be/mJcZjjKzeqk", patternTags:["Graph","MST","Heap"] },
      { id:659, name:"Disjoint Set (Union-Find)",                     difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/union-find/", yt:"https://youtu.be/aBxjDBC4M1U", patternTags:["Graph","Union Find"] },
      { id:660, name:"Kruskal's Algorithm",                           difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/kruskals-minimum-spanning-tree-algorithm-greedy-algo-2/", yt:"https://youtu.be/DMnDM_sxVig", patternTags:["Graph","MST","Union Find"] },
      { id:661, name:"Number of Operations to Make Network Connected",difficulty:"Medium", lc:"https://leetcode.com/problems/number-of-operations-to-make-network-connected/", gfg:"https://www.geeksforgeeks.org/minimize-the-number-of-weakly-connected-nodes/", yt:"https://youtu.be/FYrl7iz9_ZU", patternTags:["Graph","Union Find"] },
      { id:662, name:"Most Stones Removed with Same Row or Column",   difficulty:"Medium", lc:"https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/", gfg:"https://www.geeksforgeeks.org/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/1", yt:"https://youtu.be/OwMNX8SPavM", patternTags:["Graph","Union Find"] },
      { id:663, name:"Accounts Merge",                                difficulty:"Medium", lc:"https://leetcode.com/problems/accounts-merge/", gfg:"https://www.geeksforgeeks.org/accounts-merge/", yt:"https://youtu.be/FMwpt_aQOGw", patternTags:["Graph","Union Find"] },
      { id:664, name:"Number of Islands II",                          difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/problems/number-of-islands/1", yt:"https://youtu.be/Rn6B-Q4SNyA", patternTags:["Graph","Union Find"] },
      { id:665, name:"Making a Large Island",                         difficulty:"Hard",   lc:"https://leetcode.com/problems/making-a-large-island/", gfg:"https://www.geeksforgeeks.org/making-large-island/", yt:"https://youtu.be/lgiz9H56yfM", patternTags:["Graph","Union Find"] },
      { id:666, name:"Swim in Rising Water",                          difficulty:"Hard",   lc:"https://leetcode.com/problems/swim-in-rising-water/", gfg:"https://www.geeksforgeeks.org/swim-in-rising-water/", yt:"https://youtu.be/amvrKlMLuGY", patternTags:["Graph","Dijkstra","Union Find"] },
    ]},
    { id: "15.6", title: "Other Algorithms", problems: [
      { id:667, name:"Bridges in Graph (Tarjan's Algorithm)",         difficulty:"Hard",   lc:"https://leetcode.com/problems/critical-connections-in-a-network/", gfg:"https://www.geeksforgeeks.org/bridge-in-a-graph/", yt:"https://youtu.be/qrAub5z8FeA", patternTags:["Graph","DFS"] },
      { id:668, name:"Articulation Point",                            difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/articulation-points-or-cut-vertices-in-a-graph/", yt:"https://youtu.be/64KK9K4RpKE", patternTags:["Graph","DFS"] },
      { id:669, name:"Kosaraju's Algorithm (Strongly Connected Components)", difficulty:"Hard", lc:null, gfg:"https://www.geeksforgeeks.org/strongly-connected-components/", yt:"https://youtu.be/V8qIqJxCioo", patternTags:["Graph","DFS"] },
      { id:6691, name:"Tarjan's Algorithm (Strongly Connected Components)", difficulty:"Hard", lc:null, gfg:"https://www.geeksforgeeks.org/tarjan-algorithm-find-strongly-connected-components/", yt:"https://youtu.be/wUgWX0nc4NY", patternTags:["Graph","DFS"] },
    ]},
  ]
};

const TOPIC_DP = {
  stepId: "step16", stepTitle: "Step 16: Dynamic Programming [Patterns and Problems]", color: "#A78BFA",
  subtopics: [
    { id: "16.1", title: "Introduction to DP", problems: [
      { id:6801, name:"Introduction to Dynamic Programming",          difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/dynamic-programming/", yt:"https://youtu.be/tyB0ztf0DNY", patternTags:["DP"] },
      { id:680, name:"Climbing Stairs",                               difficulty:"Easy",   lc:"https://leetcode.com/problems/climbing-stairs/", gfg:"https://www.geeksforgeeks.org/count-ways-reach-nth-stair/", yt:"https://youtu.be/mLfjzJsN8us", patternTags:["DP"] },
      { id:681, name:"Frog Jump (DP 1D)",                             difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/minimum-cost-to-reach-destination-in-a-maze/", yt:"https://youtu.be/EgG3jsGoPvQ", patternTags:["DP"] },
      { id:682, name:"Frog Jump with K Distances",                    difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/minimum-jumps-to-reach-home/", yt:"https://youtu.be/Kmh3rhyEtB8", patternTags:["DP"] },
      { id:683, name:"Maximum Sum of Non-Adjacent Elements",          difficulty:"Medium", lc:"https://leetcode.com/problems/house-robber/", gfg:"https://www.geeksforgeeks.org/maximum-sum-such-that-no-two-elements-are-adjacent/", yt:"https://youtu.be/GrMBfJNk_NY", patternTags:["DP"] },
      { id:684, name:"House Robber II",                               difficulty:"Medium", lc:"https://leetcode.com/problems/house-robber-ii/", gfg:"https://www.geeksforgeeks.org/house-robber-ii/", yt:"https://youtu.be/3WaxQMELSkw", patternTags:["DP"] },
    ]},
    { id: "16.2", title: "2D / 3D DP and DP on Grids", problems: [
      { id:685, name:"Ninja's Training",                              difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/ninja-training/", yt:"https://youtu.be/AE39gJYuRog", patternTags:["DP"] },
      { id:686, name:"Grid Unique Paths",                             difficulty:"Medium", lc:"https://leetcode.com/problems/unique-paths/", gfg:"https://www.geeksforgeeks.org/count-possible-paths-top-left-bottom-right-nxm-matrix/", yt:"https://youtu.be/sdE0A2Oxofw", patternTags:["DP","Matrix"] },
      { id:687, name:"Grid Unique Paths II",                          difficulty:"Medium", lc:"https://leetcode.com/problems/unique-paths-ii/", gfg:"https://www.geeksforgeeks.org/unique-paths-in-a-grid-with-obstacles/", yt:"https://youtu.be/TmhpgXScLyY", patternTags:["DP","Matrix"] },
      { id:688, name:"Minimum Path Sum in Grid",                      difficulty:"Medium", lc:"https://leetcode.com/problems/minimum-path-sum/", gfg:"https://www.geeksforgeeks.org/minimum-path-sum/", yt:"https://youtu.be/_rgPMd5EZmk", patternTags:["DP","Matrix"] },
      { id:689, name:"Minimum Path Sum in Triangular Grid",           difficulty:"Medium", lc:"https://leetcode.com/problems/triangle/", gfg:"https://www.geeksforgeeks.org/minimum-sum-path-triangle/", yt:"https://youtu.be/SrP-PiLSYC0", patternTags:["DP"] },
      { id:690, name:"Minimum/Maximum Falling Path Sum",              difficulty:"Medium", lc:"https://leetcode.com/problems/minimum-falling-path-sum/", gfg:"https://www.geeksforgeeks.org/minimum-falling-path-sum/", yt:"https://youtu.be/N_aJ5pQNxWc", patternTags:["DP","Matrix"] },
      { id:691, name:"3D DP — Chocolate Pickup",                     difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/maximize-the-total-profit-of-all-the-persons/", yt:"https://youtu.be/vYSte-AB1_0", patternTags:["DP"] },
    ]},
    { id: "16.3", title: "DP on Subsequences", problems: [
      { id:692, name:"Subset Sum Equal to Target",                    difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/subset-sum-problem-dp-25/", yt:"https://youtu.be/fWX9xDmIzRI", patternTags:["DP","Subset"] },
      { id:693, name:"Partition Equal Subset Sum",                    difficulty:"Medium", lc:"https://leetcode.com/problems/partition-equal-subset-sum/", gfg:"https://www.geeksforgeeks.org/problems/subset-sum-problem2014/1", yt:"https://youtu.be/7win3dcgo3k", patternTags:["DP","Subset"] },
      { id:694, name:"Partition Set Into 2 Subsets With Min Abs Sum Diff", difficulty:"Hard", lc:null, gfg:"https://www.geeksforgeeks.org/partition-a-set-into-two-subsets-such-that-the-difference-of-subset-sums-is-minimum/", yt:"https://youtu.be/GS_OqZb2Ckc", patternTags:["DP","Subset"] },
      { id:695, name:"Count Subsets with Sum K",                      difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/count-of-subsets-with-sum-equal-to-x/", yt:"https://youtu.be/ZHyb-A2Mte4", patternTags:["DP","Subset"] },
      { id:6951, name:"Count Partitions with Given Difference",        difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/problems/partitions-with-given-difference/1", yt:"https://youtu.be/zoilQD1kYSg", patternTags:["DP","Subset"] },
      { id:696, name:"0/1 Knapsack",                                  difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/", yt:"https://youtu.be/GqOmJHQZivw", patternTags:["DP","Knapsack"] },
      { id:697, name:"Coin Change (Minimum Coins)",                   difficulty:"Medium", lc:"https://leetcode.com/problems/coin-change/", gfg:"https://www.geeksforgeeks.org/find-minimum-number-of-coins-that-make-a-change/", yt:"https://youtu.be/myPeWb3X9Gg", patternTags:["DP","Knapsack"] },
      { id:6971, name:"Target Sum",                                    difficulty:"Medium", lc:"https://leetcode.com/problems/target-sum/", gfg:"https://www.geeksforgeeks.org/problems/target-sum-1626326450/1", yt:"https://youtu.be/w5MhgmmUGio", patternTags:["DP","Knapsack"] },
      { id:698, name:"Coin Change II (Number of Ways)",               difficulty:"Medium", lc:"https://leetcode.com/problems/coin-change-ii/", gfg:"https://www.geeksforgeeks.org/coin-change-dp-7/", yt:"https://youtu.be/HgyouUi11zk", patternTags:["DP","Knapsack"] },
      { id:699, name:"Unbounded Knapsack",                            difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/unbounded-knapsack-repetition-items-allowed/", yt:"https://youtu.be/OgvOZ6OrJoY", patternTags:["DP","Knapsack"] },
      { id:700, name:"Rod Cutting Problem",                           difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/cutting-a-rod-dp-13/", yt:"https://youtu.be/mO8XpGoJwuo", patternTags:["DP","Knapsack"] },
    ]},
    { id: "16.4", title: "DP on Strings", problems: [
      { id:701, name:"Longest Common Subsequence",                    difficulty:"Medium", lc:"https://leetcode.com/problems/longest-common-subsequence/", gfg:"https://www.geeksforgeeks.org/longest-common-subsequence-dp-4/", yt:"https://youtu.be/sSno9rV8Rhg", patternTags:["DP","Strings"] },
      { id:702, name:"Print Longest Common Subsequence",              difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/printing-longest-common-subsequence/", yt:"https://youtu.be/-zI4mrF2Gu4", patternTags:["DP","Strings"] },
      { id:703, name:"Longest Common Substring",                      difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/longest-common-substring-dp-29/", yt:"https://youtu.be/_wP9mVysobI", patternTags:["DP","Strings"] },
      { id:704, name:"Longest Palindromic Subsequence",               difficulty:"Medium", lc:"https://leetcode.com/problems/longest-palindromic-subsequence/", gfg:"https://www.geeksforgeeks.org/longest-palindromic-subsequence-dp-12/", yt:"https://youtu.be/6i_T5kkfv4A", patternTags:["DP","Strings"] },
      { id:705, name:"Minimum Insertions to Make String Palindrome",  difficulty:"Hard",   lc:"https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/", gfg:"https://www.geeksforgeeks.org/minimum-insertions-to-form-a-palindrome-dp-28/", yt:"https://youtu.be/xPBLEj41rFU", patternTags:["DP","Strings"] },
      { id:706, name:"Minimum Insertions/Deletions to Convert String",difficulty:"Medium", lc:"https://leetcode.com/problems/delete-operation-for-two-strings/", gfg:"https://www.geeksforgeeks.org/minimum-number-deletions-insertions-transform-one-string-another/", yt:"https://youtu.be/yMnH0jrir0Q", patternTags:["DP","Strings"] },
      { id:707, name:"Shortest Common Supersequence",                 difficulty:"Hard",   lc:"https://leetcode.com/problems/shortest-common-supersequence/", gfg:"https://www.geeksforgeeks.org/shortest-common-supersequence/", yt:"https://youtu.be/xElxAuBcvsU", patternTags:["DP","Strings"] },
      { id:708, name:"Edit Distance",                                 difficulty:"Hard",   lc:"https://leetcode.com/problems/edit-distance/", gfg:"https://www.geeksforgeeks.org/edit-distance-dp-5/", yt:"https://youtu.be/FgnJs_zUOiU", patternTags:["DP","Strings"] },
      { id:709, name:"Wildcard Matching",                             difficulty:"Hard",   lc:"https://leetcode.com/problems/wildcard-matching/", gfg:"https://www.geeksforgeeks.org/wildcard-pattern-matching/", yt:"https://youtu.be/ZmlQ3vgAOMo", patternTags:["DP","Strings"] },
    ]},
    { id: "16.5", title: "DP on Stocks", problems: [
      { id:710, name:"Best Time to Buy and Sell Stock",               difficulty:"Easy",   lc:"https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", gfg:"https://www.geeksforgeeks.org/best-time-to-buy-and-sell-stock/", yt:"https://youtu.be/ioFPBdChabY", patternTags:["DP","Stocks","Greedy"] },
      { id:711, name:"Buy and Sell Stock II",                         difficulty:"Medium", lc:"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/", gfg:"https://www.geeksforgeeks.org/stock-buy-sell/", yt:"https://youtu.be/nGJmxkUJQGs", patternTags:["DP","Stocks","Greedy"] },
      { id:712, name:"Buy and Sell Stock III",                        difficulty:"Hard",   lc:"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/", gfg:"https://www.geeksforgeeks.org/maximum-profit-by-buying-and-selling-a-share-at-most-twice/", yt:"https://youtu.be/wuzTpONbd-8", patternTags:["DP","Stocks"] },
      { id:713, name:"Buy and Sell Stock IV",                         difficulty:"Hard",   lc:"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/", gfg:"https://www.geeksforgeeks.org/maximum-profit-by-buying-and-selling-a-share-at-most-k-times/", yt:"https://youtu.be/IV1dHbk5Zm4", patternTags:["DP","Stocks"] },
      { id:714, name:"Buy and Sell Stocks With Cooldown",             difficulty:"Medium", lc:"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/", gfg:"https://www.geeksforgeeks.org/stock-buy-sell-with-cooldown/", yt:"https://youtu.be/4Kh29-HfE3M", patternTags:["DP","Stocks"] },
      { id:715, name:"Buy and Sell Stocks With Transaction Fee",      difficulty:"Medium", lc:"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/", gfg:"https://www.geeksforgeeks.org/maximum-profit-from-stock-with-transaction-fee/", yt:"https://youtu.be/Q1oBBp7t0_M", patternTags:["DP","Stocks","Greedy"] },
    ]},
    { id: "16.6", title: "DP on LIS", problems: [
      { id:716, name:"Longest Increasing Subsequence",                difficulty:"Medium", lc:"https://leetcode.com/problems/longest-increasing-subsequence/", gfg:"https://www.geeksforgeeks.org/longest-increasing-subsequence-dp-3/", yt:"https://youtu.be/ekcwMsSIzVc", patternTags:["DP","LIS"] },
      { id:717, name:"Print Longest Increasing Subsequence",          difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/construction-of-longest-monotonically-increasing-subsequence-n-log-n/", yt:"https://youtu.be/IFfYfonAFGc", patternTags:["DP","LIS"] },
      { id:718, name:"LIS using Binary Search O(n log n)",            difficulty:"Medium", lc:"https://leetcode.com/problems/longest-increasing-subsequence/", gfg:"https://www.geeksforgeeks.org/longest-monotonically-increasing-subsequence-size-n-log-n/", yt:"https://youtu.be/on2hvxBXJH4", patternTags:["DP","LIS","Binary Search"] },
      { id:719, name:"Largest Divisible Subset",                      difficulty:"Medium", lc:"https://leetcode.com/problems/largest-divisible-subset/", gfg:"https://www.geeksforgeeks.org/largest-divisible-subset/", yt:"https://youtu.be/gDuZwBW9VvM", patternTags:["DP","LIS"] },
      { id:720, name:"Longest String Chain",                          difficulty:"Medium", lc:"https://leetcode.com/problems/longest-string-chain/", gfg:"https://www.geeksforgeeks.org/longest-string-chain/", yt:"https://youtu.be/YY8iBaYcc4g", patternTags:["DP","LIS"] },
      { id:721, name:"Longest Bitonic Subsequence",                   difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/longest-bitonic-subsequence-dp-15/", yt:"https://youtu.be/y4vN0WNdrlg", patternTags:["DP","LIS"] },
      { id:722, name:"Number of Longest Increasing Subsequences",     difficulty:"Medium", lc:"https://leetcode.com/problems/number-of-longest-increasing-subsequence/", gfg:"https://www.geeksforgeeks.org/number-of-longest-increasing-subsequences/", yt:"https://youtu.be/cKVl1TFdNXg", patternTags:["DP","LIS"] },
    ]},
    { id: "16.7", title: "MCM DP | Partition DP", problems: [
      { id:723, name:"Matrix Chain Multiplication",                   difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/", yt:"https://youtu.be/vRVfmbCFW7Y", patternTags:["DP","MCM"] },
      { id:7231, name:"Matrix Chain Multiplication — Bottom Up",      difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/", yt:"https://youtu.be/pDCXsbAeQz0", patternTags:["DP","MCM"] },
      { id:724, name:"Minimum Cost to Cut the Stick",                 difficulty:"Hard",   lc:"https://leetcode.com/problems/minimum-cost-to-cut-a-stick/", gfg:"https://www.geeksforgeeks.org/minimum-cost-to-cut-a-stick/", yt:"https://youtu.be/xwomavsC86c", patternTags:["DP","MCM"] },
      { id:725, name:"Burst Balloons",                                difficulty:"Hard",   lc:"https://leetcode.com/problems/burst-balloons/", gfg:"https://www.geeksforgeeks.org/burst-balloon-to-maximize-coins/", yt:"https://youtu.be/Yz4LlDSlkns", patternTags:["DP","MCM"] },
      { id:726, name:"Evaluate Boolean Expression to True",           difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/boolean-parenthesization-problem-dp-37/", yt:"https://youtu.be/MM7fXopgyjw", patternTags:["DP","MCM"] },
      { id:727, name:"Palindrome Partitioning II",                    difficulty:"Hard",   lc:"https://leetcode.com/problems/palindrome-partitioning-ii/", gfg:"https://www.geeksforgeeks.org/palindrome-partitioning-dp-17/", yt:"https://youtu.be/_H8V5hJUGd0", patternTags:["DP","MCM"] },
      { id:728, name:"Partition Array for Maximum Sum",               difficulty:"Medium", lc:"https://leetcode.com/problems/partition-array-for-maximum-sum/", gfg:"https://www.geeksforgeeks.org/partition-array-maximum-sum/", yt:"https://youtu.be/PhWWJmaKfMc", patternTags:["DP","MCM"] },
    ]},
    { id: "16.8", title: "DP on Squares", problems: [
      { id:729, name:"Maximum Rectangle Area with All 1's",           difficulty:"Hard",   lc:"https://leetcode.com/problems/maximal-rectangle/", gfg:"https://www.geeksforgeeks.org/maximum-size-rectangle-binary-sub-matrix-1s/", yt:"https://youtu.be/tOkVAjFHBH0", patternTags:["DP","Stack","Matrix"] },
      { id:730, name:"Count Square Submatrices with All Ones",        difficulty:"Medium", lc:"https://leetcode.com/problems/count-square-submatrices-with-all-ones/", gfg:"https://www.geeksforgeeks.org/count-of-squares-with-all-sides-1/", yt:"https://youtu.be/auS1fynpnjo", patternTags:["DP","Matrix"] },
    ]},
  ]
};

const TOPIC_TRIES = {
  stepId: "step17", stepTitle: "Step 17: Tries", color: "#F43F5E",
  subtopics: [
    { id: "17.1", title: "Theory", problems: [
      { id:740, name:"Implement Trie I (Insert, Search, StartsWith)", difficulty:"Medium", lc:"https://leetcode.com/problems/implement-trie-prefix-tree/", gfg:"https://www.geeksforgeeks.org/trie-insert-and-search/", yt:"https://youtu.be/dBGUmUQhjaM", patternTags:["Trie"] },
      { id:741, name:"Implement Trie II (Count Prefix, Complete Word)",difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/implement-a-trie-data-structure/", yt:"https://youtu.be/K5pcpkEMCN0", patternTags:["Trie"] },
    ]},
    { id: "17.2", title: "Problems", problems: [
      { id:742, name:"Longest String with All Prefixes",              difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/longest-string-where-each-character-can-be-found-in-previous-prefixes/", yt:"https://youtu.be/AWnBa91lThI", patternTags:["Trie"] },
      { id:743, name:"Number of Distinct Substrings in a String",     difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/count-distinct-substrings-of-a-string-using-suffix-trie/", yt:"https://youtu.be/RV0QETsfOf0", patternTags:["Trie"] },
      { id:7431, name:"Bit Prerequisites for TRIE Problems",          difficulty:"Medium", lc:null, gfg:"https://www.geeksforgeeks.org/trie-memory-optimization-using-hash-map/", yt:"https://youtu.be/vLet1lysSmg", patternTags:["Trie","Bit Manipulation"] },
      { id:744, name:"Maximum XOR of Two Numbers in an Array",        difficulty:"Medium", lc:"https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/", gfg:"https://www.geeksforgeeks.org/maximum-xor-of-two-numbers-in-an-array/", yt:"https://youtu.be/jCu-Pd0T48k", patternTags:["Trie","Bit Manipulation"] },
      { id:745, name:"Maximum XOR With an Element From Array",        difficulty:"Hard",   lc:"https://leetcode.com/problems/maximum-xor-with-an-element-from-array/", gfg:"https://www.geeksforgeeks.org/maximum-xor-with-an-element-from-array/", yt:"https://youtu.be/Q8LhG9Pi5KM", patternTags:["Trie","Bit Manipulation"] },
    ]},
  ]
};

const TOPIC_STRINGS_ADV = {
  stepId: "step18", stepTitle: "Step 18: Strings", color: "#EC4899",
  subtopics: [
    { id: "18.1", title: "Hard Problems", problems: [
      { id:7501, name:"Min Bracket Reversals to Balance Expression",  difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/minimum-number-of-bracket-reversals-needed-to-make-an-expression-balanced/", yt:"https://youtu.be/bNzmLrOQEyE", patternTags:["Strings","Stack"] },
      { id:7502, name:"Count and Say",                                difficulty:"Medium", lc:"https://leetcode.com/problems/count-and-say/", gfg:"https://www.geeksforgeeks.org/look-and-say-sequence/", yt:"https://youtu.be/F7Y6xyL3Bkk", patternTags:["Strings"] },
      { id:756, name:"String Hashing",                                difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/string-hashing-using-polynomial-rolling-hash-function/", yt:"https://youtu.be/WaqFggB8B30", patternTags:["Strings","Hashing"] },
      { id:753, name:"Rabin Karp Algorithm",                          difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/rabin-karp-algorithm-for-pattern-searching/", yt:"https://youtu.be/qQ8vS2btsxI", patternTags:["Strings","Hashing"] },
      { id:752, name:"Z-Function",                                    difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/z-algorithm-linear-time-pattern-searching-algorithm/", yt:"https://youtu.be/CpZh4eF8QBw", patternTags:["Strings","Z-Algorithm"] },
      { id:751, name:"KMP Algorithm / LPS (Longest Prefix Suffix)",   difficulty:"Hard",   lc:"https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/", gfg:"https://www.geeksforgeeks.org/kmp-algorithm-for-pattern-searching/", yt:"https://youtu.be/V5-7GzOfADQ", patternTags:["Strings","KMP"] },
      { id:755, name:"Shortest Palindrome",                           difficulty:"Hard",   lc:"https://leetcode.com/problems/shortest-palindrome/", gfg:"https://www.geeksforgeeks.org/minimum-characters-to-be-added-at-front-to-make-string-palindrome/", yt:"https://youtu.be/c-dMIKa3yTQ", patternTags:["Strings","KMP"] },
      { id:758, name:"Longest Substring with At Least K Repeating Characters", difficulty:"Medium", lc:"https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/", gfg:"https://www.geeksforgeeks.org/longest-substring-with-at-least-k-repeating-characters/", yt:"https://youtu.be/5e_w68zUe7o", patternTags:["Strings","Sliding Window","Divide and Conquer"] },
      { id:757, name:"Suffix Array",                                  difficulty:"Hard",   lc:null, gfg:"https://www.geeksforgeeks.org/suffix-array-set-1-introduction/", yt:"https://youtu.be/uxA__b23t2w", patternTags:["Strings"] },
    ]},
  ]
};

const ALL_TOPICS = [
  TOPIC_ARRAYS, TOPIC_BINARY_SEARCH,
  TOPIC_STRINGS, TOPIC_LINKED_LIST, TOPIC_RECURSION, TOPIC_BIT_MANIPULATION, TOPIC_STACK_QUEUES,
  TOPIC_SLIDING_WINDOW, TOPIC_HEAPS, TOPIC_GREEDY, TOPIC_BINARY_TREES,
  TOPIC_BST, TOPIC_GRAPHS, TOPIC_DP, TOPIC_TRIES, TOPIC_STRINGS_ADV,
];

const SHEET = ALL_TOPICS;

const ALL_PROBLEMS = SHEET.flatMap(step =>
  step.subtopics.flatMap(sub =>
    sub.problems.map(p => ({ ...p, stepId: step.stepId, stepTitle: step.stepTitle, stepColor: step.color, subtopicId: sub.id, subtopicTitle: sub.title }))
  )
);
const PROBLEM_BY_ID = new Map(ALL_PROBLEMS.map(p => [p.id, p]));

// ════════════════════════════════════════════════════════════════════════════
// MOTIVATIONAL QUOTES — STRIVER & PLACEMENT MINDSET
// ════════════════════════════════════════════════════════════════════════════
const QUOTES = [
  { text: "One placement can change generations.", author: "Striver" },
];

const getDailyQuoteIndex = () => {
  const today = new Date();
  return Math.floor(today.getTime() / 86400000) % QUOTES.length;
};

// ════════════════════════════════════════════════════════════════════════════
// STORAGE HELPERS (ALL ORIGINAL KEYS PRESERVED)
// ════════════════════════════════════════════════════════════════════════════
const LS = "dsa_v1";
const load = () => {
  try {
    localStorage.removeItem("dsa_notes_seed_v1");
    return JSON.parse(localStorage.getItem(LS)) || {};
  } catch { return {}; }
};
const save = (d) => { try { localStorage.setItem(LS, JSON.stringify(d)); } catch {} };

const ACTIVITY_LS = "dsa_activity_v1";
const loadActivity = () => { try { return JSON.parse(localStorage.getItem(ACTIVITY_LS)) || {}; } catch { return {}; } };
const saveActivity = (d) => { try { localStorage.setItem(ACTIVITY_LS, JSON.stringify(d)); } catch {} };

const PRACTICE_LS = "dsa_practice_v1";
const loadPractice = () => {
  try {
    const p = JSON.parse(localStorage.getItem(PRACTICE_LS));
    return p && Array.isArray(p.questionIds) ? p : null;
  } catch { return null; }
};
const savePractice = (d) => { try { localStorage.setItem(PRACTICE_LS, JSON.stringify(d)); } catch {} };

const SETTINGS_LS = "dsa_settings_v1";
const DEFAULT_SETTINGS = { dailyGoal: 3 };
const loadSettings = () => { try { return { ...DEFAULT_SETTINGS, ...(JSON.parse(localStorage.getItem(SETTINGS_LS)) || {}) }; } catch { return { ...DEFAULT_SETTINGS }; } };
const saveSettings = (d) => { try { localStorage.setItem(SETTINGS_LS, JSON.stringify(d)); } catch {} };

const PROFILE_LS = "dsa_profile_v1";
const DEFAULT_PROFILE = { name: "Sumit Singh Thakur", goal: "Crack FAANG", github: "sumit25mim10015-byte", linkedin: "sumit-singh-thakur", gfg: "sumitth8nc9", leetcode: "sumit799", codeforces: "", avatarColor: "#7C3AED" };
const loadProfile = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(PROFILE_LS)) || {};
    const merged = { ...DEFAULT_PROFILE };
    Object.keys(stored).forEach(k => {
      if (stored[k] !== "" && stored[k] !== null && stored[k] !== undefined) {
        merged[k] = stored[k];
      }
    });
    return merged;
  } catch {
    return { ...DEFAULT_PROFILE };
  }
};
const saveProfile = (d) => { try { localStorage.setItem(PROFILE_LS, JSON.stringify(d)); } catch {} };

// Local calendar date (toISOString() gives UTC date, wrong before 5:30 AM IST)
const toKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const todayKey = () => toKey(new Date());

// Streak restores
const RESTORE_LS = "dsa_restores_v1";
const RESTORES_PER_MONTH = 2;
const loadRestores = () => { try { const r = JSON.parse(localStorage.getItem(RESTORE_LS)); return Array.isArray(r) ? r : []; } catch { return []; } };
const saveRestores = (d) => { try { localStorage.setItem(RESTORE_LS, JSON.stringify(d)); } catch {} };

// Explicitly skipped Challenge Plan days (only added when user presses Skip Today!)
const SKIP_DAYS_LS = "dsa_skipped_days_v1";
const loadSkippedDays = () => {
  try {
    const r = JSON.parse(localStorage.getItem(SKIP_DAYS_LS));
    return Array.isArray(r) ? [...new Set(r.filter(x => typeof x === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x)))] : [];
  } catch { return []; }
};
const saveSkippedDays = (d) => { try { localStorage.setItem(SKIP_DAYS_LS, JSON.stringify([...new Set(d)])); } catch {} };

const bumpActivity = (activity, dateKey = todayKey(), by = 1) => {
  const next = { ...activity, [dateKey]: (activity[dateKey] || 0) + by };
  saveActivity(next);
  return next;
};

// ════════════════════════════════════════════════════════════════════════════
// HEATMAP
// ════════════════════════════════════════════════════════════════════════════
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DAYS   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

const buildHeatmap = (activity) => {
  const today = new Date();
  const dow = today.getDay();
  const start = new Date(today);
  start.setDate(today.getDate() - dow - 25 * 7);
  const weeks = [];
  for (let w = 0; w < 26; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const dt = new Date(start);
      dt.setDate(start.getDate() + w * 7 + d);
      const isFuture = dt > today;
      const dateStr = toKey(dt);
      const count = isFuture ? 0 : (activity[dateStr] || 0);
      week.push({ date: dateStr, count, isFuture });
    }
    weeks.push(week);
  }
  return weeks;
};

const getMonthLabels = (heatmap) => {
  const out = []; let last = -1;
  heatmap.forEach((wk, wi) => {
    const m = new Date(wk[0].date + "T00:00:00Z").getUTCMonth();
    if (m !== last) { out.push({ wi, m }); last = m; }
  });
  return out;
};

const heatCol = (c, f) => f ? "transparent" : ["#161B22","#0E4429","#006D32","#26A641","#39D353"][c === 0 ? 0 : c <= 2 ? 1 : c <= 4 ? 2 : c <= 7 ? 3 : 4];

// ════════════════════════════════════════════════════════════════════════════
// REVISION ENGINE
// ════════════════════════════════════════════════════════════════════════════
const REVISION_OFFSETS = [3, 10, 30];

// UTC-safe date arithmetic so dates never shift across timezones
const addDays = (dateStr, days) => {
  const d = new Date(dateStr + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

const buildRevisionHistory = (solvedDate) => REVISION_OFFSETS.map((days, i) => ({
  stage: i + 1,
  dueDate: addDays(solvedDate, days),
  done: false,
}));

const daysAgo = (dateStr) => {
  if (!dateStr) return null;
  return Math.round((new Date(todayKey() + "T00:00:00Z") - new Date(dateStr + "T00:00:00Z")) / 86400000);
};
const daysAgoLabel = (dateStr) => {
  const diff = daysAgo(dateStr);
  if (diff === null) return "Never";
  if (diff <= 0) return "Today";
  if (diff === 1) return "1 day ago";
  return `${diff} days ago`;
};
const daysAgoColor = (dateStr) => {
  const diff = daysAgo(dateStr);
  if (diff === null) return "#484F58";
  if (diff <= 7) return "#3FB950";
  if (diff <= 30) return "#E3B341";
  return "#F85149";
};

const DANGER_THRESHOLD = 60;
const getDangerZone = (progress) => {
  return ALL_PROBLEMS
    .map(p => {
      const pr = progress[p.id];
      if (!pr || !["Solved","Revised"].includes(pr.status)) return null;
      const hasCompletedRevision = (pr.revisionHistory || []).some(r => r.done);
      const lastRevisedDays = daysAgo(pr.lastRevised);
      const lastSolvedDays  = daysAgo(pr.lastSolved);
      let daysSince = null;
      if (pr.lastRevised && lastRevisedDays > DANGER_THRESHOLD) daysSince = lastRevisedDays;
      else if (!hasCompletedRevision && pr.lastSolved && lastSolvedDays > DANGER_THRESHOLD) daysSince = lastSolvedDays;
      if (daysSince === null) return null;
      return { ...p, daysSince };
    })
    .filter(Boolean)
    .sort((a, b) => b.daysSince - a.daysSince);
};

const STATUS_SOURCES = ["Solved","Revised","Attempted","Not Started"];

const generatePracticeSet = (progress, { topic, difficulties, sources, count }) => {
  let pool = ALL_PROBLEMS.filter(p => {
    if (topic && topic !== "Any" && p.stepTitle !== topic) return false;
    if (difficulties && difficulties.length && !difficulties.includes("Any") && !difficulties.includes(p.difficulty)) return false;
    const st = progress[p.id]?.status || "Not Started";
    if (sources && sources.length && !sources.includes(st)) return false;
    return true;
  });
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
};

const isValidUrl = (url) => typeof url === "string" && /^https?:\/\//.test(url.trim());

// ════════════════════════════════════════════════════════════════════════════
// CHALLENGE PLAN CONSTANTS & UTILS
// ════════════════════════════════════════════════════════════════════════════
const PLAN_START = "2026-12-28"; // Monday — new problems continue here (0 backlog from before Dec 28)
const PLAN_WEEKDAY_TARGET = 2;
const PLAN_WEEKEND_TARGET = 3;

// Every day BEFORE Monday 28 Dec 2026 is forgiven (0 carried-over problems).
const PLAN_BACKLOG_RESET = "2026-12-28";

const planNextDay = (s) => addDays(s, 1);
const planTargetFor = (s) => {
  const dow = new Date(s + "T00:00:00Z").getUTCDay(); // 0 = Sun, 6 = Sat
  return dow === 0 || dow === 6 ? PLAN_WEEKEND_TARGET : PLAN_WEEKDAY_TARGET;
};
const planLabel = (s) =>
  new Date(s + "T00:00:00Z").toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

const PLAN_ARRAY_BACKLOG_IDS = [62, 63, 64, 65]; // Pinned Array Backlog (4)
const PLAN_STEP_SEQUENCE = [
  "step4",  // Binary Search (continues from Monday!)
  "step5",  // Strings
  "step6",  // LinkedList
  "step7",  // Recursion
  "step8",  // Bit Manipulation
  "step9",  // Stack and Queues
  "step10", // Sliding Window & Two Pointer
  "step11", // Heaps
  "step12", // Greedy Algorithms
  "step13", // Binary Trees
  "step14", // Binary Search Trees
  "step15", // Graphs
  "step16", // Dynamic Programming
  "step17", // Tries
  "step18", // Strings (Advanced)
];
const PLAN_ORDER = [
  ...PLAN_STEP_SEQUENCE.flatMap(stepId => ALL_PROBLEMS.filter(p => p.stepId === stepId)),
  ...ALL_PROBLEMS.filter(p => p.subtopicId === "3.3"), // Arrays Hard after full roadmap
];
const PLAN_TOTAL = PLAN_ORDER.length;
const PLAN_DAYS = (() => {
  const out = [];
  let sum = 0;
  let d = PLAN_START;
  while (sum < PLAN_TOTAL) {
    const target = planTargetFor(d);
    out.push({ date: d, target });
    sum += target;
    d = planNextDay(d);
  }
  return out;
})();
const PLAN_END = PLAN_DAYS[PLAN_DAYS.length - 1]?.date || PLAN_START;

// FIXED LOGIC:
// 1. If you DO NOT solve problems on a day and did NOT click "Skip Today":
//    -> That day is marked "missed" (red) and those unsolved problems CARRY OVER
//       and are ADDED directly to the NEXT DAY'S target! (Never auto-skipped!)
// 2. If you EXPLICITLY click "Skip Today":
//    -> Today becomes a Rest Day (target = 0, no carry-over added to tomorrow,
//       amber dashed heatmap marker), and 1 extra day is added at the end of the plan.
//    -> You can Undo Skip anytime!
const computePlan = (progress, skippedDays = [], today = todayKey()) => {
  const isDone = (id) => ["Solved", "Revised"].includes(progress[id]?.status);
  const skippedSet = new Set(Array.isArray(skippedDays) ? skippedDays : []);

  const solvedByDate = {};
  Object.values(progress).forEach(pr => {
    if (pr.lastSolved && ["Solved", "Revised"].includes(pr.status)) {
      solvedByDate[pr.lastSolved] = (solvedByDate[pr.lastSolved] || 0) + 1;
    }
  });

  const notStarted = today < PLAN_START;
  const forgiven = today < PLAN_BACKLOG_RESET;

  const effectiveSkips = [...skippedSet].filter(d => d >= PLAN_BACKLOG_RESET && d >= PLAN_START);
  const shiftDaysCount = effectiveSkips.length;

  const cells = PLAN_DAYS.map(d => ({
    ...d,
    done: solvedByDate[d.date] || 0,
    isSkipped: skippedSet.has(d.date),
  }));

  // Extend plan end by +1 day for each explicitly skipped day
  let cursorEnd = PLAN_END;
  for (let i = 0; i < shiftDaysCount; i++) {
    cursorEnd = planNextDay(cursorEnd);
    cells.push({
      date: cursorEnd,
      target: planTargetFor(cursorEnd),
      done: solvedByDate[cursorEnd] || 0,
      isSkipped: skippedSet.has(cursorEnd),
    });
  }

  // Ensure today is represented even if past cursorEnd
  while (cursorEnd < today) {
    cursorEnd = planNextDay(cursorEnd);
    cells.push({
      date: cursorEnd,
      target: planTargetFor(cursorEnd),
      done: solvedByDate[cursorEnd] || 0,
      isSkipped: skippedSet.has(cursorEnd),
    });
  }

  // Sum solved vs expected strictly across unskipped days since reset up to yesterday
  let solvedSinceReset = 0;
  let expectedSinceReset = 0;
  cells.forEach(c => {
    if (c.date >= PLAN_BACKLOG_RESET && c.date < today) {
      solvedSinceReset += c.done;
      if (!c.isSkipped) expectedSinceReset += c.target;
    }
  });

  const todayCell = cells.find(c => c.date === today) || null;
  const todayDone = todayCell ? todayCell.done : 0;
  const isSkippedToday = skippedSet.has(today);
  const bonusOnSkippedToday = isSkippedToday ? todayDone : 0;

  const rawGap = (solvedSinceReset + bonusOnSkippedToday) - expectedSinceReset;
  const backlog = Math.max(0, -rawGap); // missed problems added to next active day!
  const aheadBy = Math.max(0, rawGap);

  const normalTarget = todayCell ? todayCell.target : planTargetFor(today);
  const baseTarget = isSkippedToday ? 0 : normalTarget;
  const rawTodayTarget = isSkippedToday ? 0 : baseTarget + backlog;
  const todayTarget = forgiven ? todayDone : rawTodayTarget;
  const remainingToday = isSkippedToday ? 0 : Math.max(0, todayTarget - todayDone);

  const end = cells[cells.length - 1].date;
  const finished = today > end && backlog === 0;
  const active = !notStarted && !finished;
  const solvedInPlan = PLAN_ORDER.filter(p => isDone(p.id)).length;

  cells.forEach(c => {
    if (c.date > today) c.state = c.isSkipped ? "skipped" : "future";
    else if (c.date === today) {
      if (c.isSkipped) c.state = "skipped";
      else if (forgiven || todayDone >= todayTarget) c.state = "met";
      else c.state = "today";
    }
    else if (c.isSkipped) c.state = "skipped";
    else if (c.date < PLAN_BACKLOG_RESET) c.state = c.done >= c.target ? "met" : "skipped";
    else c.state = c.done >= c.target ? "met" : "missed";
  });

  const suggestions = (active && remainingToday > 0)
    ? PLAN_ORDER.filter(p => !isDone(p.id)).slice(0, remainingToday)
    : [];

  const revDue = ALL_PROBLEMS.filter(p =>
    (progress[p.id]?.revisionHistory || []).some(r => !r.done && r.dueDate <= today)
  );

  const backlogList = PLAN_ARRAY_BACKLOG_IDS
    .map(id => PROBLEM_BY_ID.get(id))
    .filter(p => p && !isDone(p.id));
  const daysLeft = cells.filter(c => c.date >= today && !c.isSkipped).length;
  const skippedCount = effectiveSkips.length;

  return {
    cells, todayCell, active, notStarted, finished,
    baseTarget, normalTarget, backlog, aheadBy,
    todayTarget, todayDone, remainingToday,
    isSkippedToday, skippedCount,
    solvedInPlan, daysLeft, suggestions, revDue, end, backlogList,
  };
};

// ════════════════════════════════════════════════════════════════════════════
// STREAK + RECORDS
// ════════════════════════════════════════════════════════════════════════════
const computeStreak = (activity, restores = []) => {
  const restored = new Set(restores.map(r => r.date));
  const cursor = new Date();
  if (!((activity[toKey(cursor)] || 0) > 0)) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (true) {
    const key = toKey(cursor);
    if ((activity[key] || 0) > 0) streak++;
    else if (!restored.has(key)) break;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
};

const getRestoreInfo = (activity, restores) => {
  const month = todayKey().slice(0, 7);
  const left = Math.max(0, RESTORES_PER_MONTH - restores.filter(r => r.usedOn?.startsWith(month)).length);
  const covered = (key) => (activity[key] || 0) > 0 || restores.some(r => r.date === key);
  const cursor = new Date();
  cursor.setDate(cursor.getDate() - 1);
  const missed = [];
  while (!covered(toKey(cursor)) && missed.length <= RESTORES_PER_MONTH) {
    missed.push(toKey(cursor));
    cursor.setDate(cursor.getDate() - 1);
  }
  const canRestore = missed.length > 0 && missed.length <= left && covered(toKey(cursor));
  return { left, missed, canRestore };
};

const computePersonalRecords = (activity, restores = []) => {
  const restored = new Set(restores.map(r => r.date));
  const entries = Object.entries(activity).filter(([, count]) => count > 0);
  let bestDay = null, bestCount = 0;
  entries.forEach(([date, count]) => { if (count > bestCount) { bestCount = count; bestDay = date; } });
  const activeDates = entries.map(([date]) => date).sort();
  let longestStreak = 0, currentRun = 0, prevDate = null;
  activeDates.forEach(date => {
    if (prevDate) {
      let next = planNextDay(prevDate);
      while (restored.has(next)) next = planNextDay(next);
      currentRun = next === date ? currentRun + 1 : 1;
    } else { currentRun = 1; }
    if (currentRun > longestStreak) longestStreak = currentRun;
    prevDate = date;
  });
  return { bestDay, bestCount, longestStreak };
};

const computeSummary = (progress, activity, days) => {
  const today = new Date();
  const cutoff = new Date(today);
  cutoff.setDate(cutoff.getDate() - (days - 1));
  const cutoffKey = toKey(cutoff);
  let totalActivity = 0;
  for (let i = 0; i < days; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    totalActivity += activity[toKey(d)] || 0;
  }
  const solvedInWindow = [];
  const revisedInWindow = [];
  Object.entries(progress).forEach(([id, pr]) => {
    if (pr.lastSolved && pr.lastSolved >= cutoffKey) {
      const problem = PROBLEM_BY_ID.get(Number(id));
      if (problem) solvedInWindow.push(problem);
    }
    (pr.revisionHistory || []).forEach(r => {
      if (r.done && r.doneDate && r.doneDate >= cutoffKey) {
        const problem = PROBLEM_BY_ID.get(Number(id));
        if (problem) revisedInWindow.push(problem);
      }
    });
  });
  const byDifficulty = { Easy: 0, Medium: 0, Hard: 0 };
  solvedInWindow.forEach(p => { byDifficulty[p.difficulty] = (byDifficulty[p.difficulty] || 0) + 1; });
  const byTopic = {};
  solvedInWindow.forEach(p => { byTopic[p.stepTitle] = (byTopic[p.stepTitle] || 0) + 1; });
  let focusTopic = null, focusCount = 0;
  Object.entries(byTopic).forEach(([t, c]) => { if (c > focusCount) { focusTopic = t; focusCount = c; } });
  return { days, totalActivity, solvedCount: solvedInWindow.length, revisedCount: revisedInWindow.length, byDifficulty, focusTopic, focusCount, dailyAvg: Math.round((totalActivity / days) * 10) / 10 };
};

const exportProgress = (progress, activity, restores, skippedDays, settings, profile) => {
  const payload = {
    exportedAt: new Date().toISOString(),
    version: 2,
    progress,
    activity,
    restores,
    skippedDays,
    settings,
    profile,
    pythonPlan: (() => { try { return JSON.parse(localStorage.getItem(PY_LS)) || null; } catch { return null; } })(),
    cppCode: (() => { try { return JSON.parse(localStorage.getItem(CPP_CODE_LS)) || null; } catch { return null; } })(),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `a2z-revision-hub-backup-${todayKey()}.json`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// ════════════════════════════════════════════════════════════════════════════
// HELPERS & MILESTONES
// ════════════════════════════════════════════════════════════════════════════
const DC = d => ({ Easy:"#3FB950", Medium:"#E3B341", Hard:"#F85149" }[d] || "#8B949E");
const DB = d => ({ Easy:"rgba(63,185,80,.14)", Medium:"rgba(227,179,65,.14)", Hard:"rgba(248,81,73,.14)" }[d] || "rgba(139,148,158,.14)");
const SC = s => ({ Solved:"#3FB950", Revised:"#A78BFA", Attempted:"#E3B341", "Not Started":"#6E7681" }[s] || "#6E7681");
const SB = s => ({ Solved:"rgba(63,185,80,.14)", Revised:"rgba(167,139,250,.14)", Attempted:"rgba(227,179,65,.14)", "Not Started":"rgba(110,118,129,.12)" }[s] || "rgba(110,118,129,.12)");

const MILESTONES = [
  { id: "bronze",   label: "Bronze",   threshold: 50,   color: "#CD7F32", emoji: "🥉", glow: "rgba(205,127,50,0.45)" },
  { id: "silver",   label: "Silver",   threshold: 100,  color: "#C0C0C0", emoji: "🥈", glow: "rgba(192,192,192,0.45)" },
  { id: "gold",     label: "Gold",     threshold: 250,  color: "#FFD700", emoji: "🥇", glow: "rgba(255,215,0,0.45)" },
  { id: "diamond",  label: "Diamond",  threshold: 500,  color: "#B9F2FF", emoji: "💎", glow: "rgba(185,242,255,0.45)" },
  { id: "legend",   label: "Legend",   threshold: 1000, color: "#A78BFA", emoji: "👑", glow: "rgba(167,139,250,0.45)" },
];

const getMilestoneData = (solved) => {
  const current = [...MILESTONES].reverse().find(m => solved >= m.threshold) || null;
  const next = MILESTONES.find(m => solved < m.threshold) || null;
  const prevThreshold = current ? current.threshold : 0;
  const nextThreshold = next ? next.threshold : MILESTONES[MILESTONES.length - 1].threshold;
  const pct = next ? Math.min(100, Math.round(((solved - prevThreshold) / (nextThreshold - prevThreshold)) * 100)) : 100;
  return { current, next, pct, prevThreshold, nextThreshold };
};

// ════════════════════════════════════════════════════════════════════════════
// ANIMATION HOOKS & 3D MOTION PRIMITIVES
// ════════════════════════════════════════════════════════════════════════════
function useCountUp(target, duration = 1100, trigger = true) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let raf;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, trigger, duration]);
  return val;
}

const fadeSlideUp = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.02 } },
};

const pageVariants = {
  initial: { opacity: 0, y: 14, scale: 0.988 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -10, scale: 0.992, transition: { duration: 0.18, ease: "easeIn" } },
};

const modalBackdropVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.22, ease: "easeOut" } },
  exit: { opacity: 0, transition: { duration: 0.18, ease: "easeIn" } },
};

const modalPanelVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 24, rotateX: 8 },
  show: { opacity: 1, scale: 1, y: 0, rotateX: 0, transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 0.94, y: 12, rotateX: 4, transition: { duration: 0.18, ease: "easeIn" } },
};

// Ambient floating aurora + subtle 3D horizon grid background
function AmbientBackground() {
  return (
    <div aria-hidden="true" style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      <div className="aurora-orb aurora-1" />
      <div className="aurora-orb aurora-2" />
      <div className="aurora-orb aurora-3" />
      <div className="bg-grid" />
      <div className="bg-vignette" />
    </div>
  );
}

// 3D interactive tilt card — ZERO React re-renders on mousemove (direct DOM transform!)
function Card({ children, style, tilt = true, maxTilt = 3.5, glowColor = "rgba(167,139,250,0.16)" }) {
  const ref = useRef(null);
  const spotRef = useRef(null);

  const handleMove = (e) => {
    if (!tilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;
    ref.current.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    if (spotRef.current) {
      spotRef.current.style.background = `radial-gradient(320px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, ${glowColor}, transparent 62%)`;
      spotRef.current.style.opacity = "1";
    }
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = "";
    if (spotRef.current) spotRef.current.style.opacity = "0";
  };

  return (
    <div
      ref={ref}
      onMouseMove={tilt ? handleMove : undefined}
      onMouseLeave={tilt ? handleLeave : undefined}
      style={{
        position: "relative",
        background: "linear-gradient(155deg, rgba(16,22,32,0.94) 0%, rgba(11,15,23,0.96) 100%)",
        border: "1px solid rgba(255,255,255,0.075)",
        borderTopColor: "rgba(255,255,255,0.13)",
        borderRadius: 16,
        padding: 20,
        boxShadow: "0 10px 26px -16px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,255,255,0.05)",
        transition: "transform 0.25s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s ease",
        overflow: "hidden",
        ...style,
      }}
    >
      {tilt && (
        <div
          ref={spotRef}
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            borderRadius: "inherit",
            opacity: 0,
            transition: "opacity 0.25s ease",
            zIndex: 0,
          }}
        />
      )}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

// 3D tactile glowing button with animated sheen sweep
const BUTTON_THEMES = {
  purple: { bg: "linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)", border: "rgba(196,181,253,0.45)", shadow: "rgba(139,92,246,0.42)", color: "#FFFFFF" },
  amber:  { bg: "linear-gradient(135deg, rgba(245,158,11,0.24) 0%, rgba(217,119,6,0.16) 100%)", border: "rgba(251,191,36,0.5)", shadow: "rgba(245,158,11,0.28)", color: "#FCD34D" },
  green:  { bg: "linear-gradient(135deg, rgba(63,185,80,0.25) 0%, rgba(16,185,129,0.16) 100%)", border: "rgba(74,222,128,0.5)", shadow: "rgba(16,185,129,0.28)", color: "#4ADE80" },
  cyan:   { bg: "linear-gradient(135deg, rgba(34,211,238,0.22) 0%, rgba(56,189,248,0.14) 100%)", border: "rgba(34,211,238,0.48)", shadow: "rgba(34,211,238,0.26)", color: "#67E8F9" },
  red:    { bg: "linear-gradient(135deg, rgba(248,81,73,0.24) 0%, rgba(220,38,38,0.16) 100%)", border: "rgba(248,113,113,0.5)", shadow: "rgba(248,81,73,0.28)", color: "#FCA5A5" },
  ghost:  { bg: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)", border: "rgba(255,255,255,0.12)", shadow: "rgba(0,0,0,0.3)", color: "#C9D1D9" },
};

function GlowButton({ children, onClick, disabled, variant = "purple", size = "md", style, title, type = "button" }) {
  const th = BUTTON_THEMES[variant] || BUTTON_THEMES.purple;
  const pad = size === "sm" ? "6px 12px" : size === "lg" ? "12px 22px" : "9px 16px";
  const fontSize = size === "sm" ? 11.5 : size === "lg" ? 13.5 : 12.5;
  return (
    <motion.button
      type={type}
      title={title}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { y: -2, scale: 1.02 }}
      whileTap={disabled ? undefined : { y: 1, scale: 0.96 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className={disabled ? "" : "glow-btn"}
      style={{
        position: "relative",
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        padding: pad,
        borderRadius: 10,
        fontSize,
        fontWeight: 700,
        letterSpacing: "0.01em",
        color: th.color,
        background: th.bg,
        border: `1px solid ${th.border}`,
        boxShadow: disabled ? "none" : `0 6px 18px -6px ${th.shadow}, inset 0 1px 0 rgba(255,255,255,0.18)`,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.42 : 1,
        whiteSpace: "nowrap",
        transition: "opacity 0.2s ease, box-shadow 0.22s ease, border-color 0.22s ease",
        ...style,
      }}
    >
      <span style={{ position: "relative", zIndex: 1, display: "inline-flex", alignItems: "center", gap: 6 }}>{children}</span>
    </motion.button>
  );
}

function ProgressBar({ value, max, color, height = 5, animate = false }) {
  const realPctTarget = Math.min((value / Math.max(max, 1)) * 100, 100);
  const [pct, setPct] = useState(animate ? 0 : realPctTarget);
  useEffect(() => {
    if (!animate) { setPct(realPctTarget); return; }
    const t = setTimeout(() => setPct(realPctTarget), 100);
    return () => clearTimeout(t);
  }, [realPctTarget, animate]);
  const realPct = animate ? pct : realPctTarget;
  return (
    <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 9999, overflow: "hidden", height, boxShadow: "inset 0 1px 2px rgba(0,0,0,0.4)" }}>
      <div
        style={{
          width: `${realPct}%`,
          height: "100%",
          background: `linear-gradient(90deg, ${color}CC, ${color})`,
          borderRadius: 9999,
          transition: animate ? "width 1.1s cubic-bezier(0.22,1,0.36,1)" : "width .55s ease",
          boxShadow: realPct > 0 ? `0 0 10px ${color}88` : "none",
        }}
      />
    </div>
  );
}

function DiffBadge({ d }) {
  return <span style={{ color: DC(d), background: DB(d), border: `1px solid ${DC(d)}2E`, padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 700, lineHeight: 1.6, display: "inline-block" }}>{d}</span>;
}

function StatusBadge({ s }) {
  return <span style={{ color: SC(s), background: SB(s), border: `1px solid ${SC(s)}30`, padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 700, lineHeight: 1.6, display: "inline-flex", alignItems: "center", gap: 3, whiteSpace: "nowrap" }}>{s === "Solved" ? "✓ " : s === "Revised" ? "✦ " : ""}{s}</span>;
}

function LinkPills({ p, compact = false }) {
  const pills = [
    {
      key: "lc", label: compact ? "LC" : "LeetCode", color: "#FFA116", bg: "rgba(255,161,22,0.12)", border: "rgba(255,161,22,0.36)", url: p.lc,
      icon: (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382H10.617z" />
        </svg>
      ),
    },
    {
      key: "gfg", label: compact ? "GFG" : "GFG", color: "#2EC866", bg: "rgba(46,200,102,0.12)", border: "rgba(46,200,102,0.36)", url: p.gfg,
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.974 1.04a.967.967 0 0 0-.973.973v.001a.967.967 0 0 0 .973.972.967.967 0 0 0 .973-.972V2.01a.967.967 0 0 0-.973-.973zM11.026 1.04a.967.967 0 0 0-.973.973v.001a.967.967 0 0 0 .973.972.967.967 0 0 0 .973-.972V2.01a.967.967 0 0 0-.973-.973zM12 4.07c-5.236 0-9.474 1.96-9.474 4.39v10.43c0 2.43 4.238 4.39 9.474 4.39s9.474-1.96 9.474-4.39V8.46c0-2.43-4.238-4.39-9.474-4.39zm0 1.5c4.41 0 7.974 1.49 7.974 2.89s-3.564 2.89-7.974 2.89S4.026 9.86 4.026 8.46 7.59 5.57 12 5.57zm-7.974 5.49c1.49 1.04 4.51 1.78 7.974 1.78s6.484-.74 7.974-1.78v3.05c0 1.4-3.564 2.89-7.974 2.89S4.026 14.41 4.026 13.01v-3.05zm0 5.07c1.49 1.04 4.51 1.78 7.974 1.78s6.484-.74 7.974-1.78v3.3c0 1.4-3.564 2.89-7.974 2.89S4.026 19.93 4.026 18.53v-3.3z" />
        </svg>
      ),
    },
    {
      key: "yt", label: compact ? "YT" : "YouTube", color: "#FF4E45", bg: "rgba(255,78,69,0.12)", border: "rgba(255,78,69,0.36)", url: p.yt,
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
  ].filter(x => isValidUrl(x.url));

  if (!pills.length) return <span style={{ color: "#484F58", fontSize: 12 }}>—</span>;
  return (
    <div style={{ display: "inline-flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
      {pills.map(({ key, label, color, bg, border, url, icon }) => (
        <a
          key={key}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          title={`Open on ${key === "lc" ? "LeetCode" : key === "gfg" ? "GeeksforGeeks" : "YouTube"}`}
          onClick={e => e.stopPropagation()}
          className="brand-pill"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            color,
            background: bg,
            border: `1px solid ${border}`,
            padding: compact ? "3px 8px" : "5px 10px",
            borderRadius: 7,
            fontSize: compact ? 10.5 : 11.5,
            fontWeight: 700,
            textDecoration: "none",
            lineHeight: 1.2,
            letterSpacing: "0.01em",
            boxShadow: `0 2px 10px -4px ${color}55`,
            whiteSpace: "nowrap",
          }}
        >
          {icon}
          <span>{label}</span>
          {!compact && <span style={{ fontSize: 9.5, opacity: 0.72 }}>↗</span>}
        </a>
      ))}
    </div>
  );
}

function NotesIndicator({ progress, problemId }) {
  if (!progress[problemId]?.notes?.trim()) return null;
  return <span title="Has notes" style={{ fontSize: 12, flexShrink: 0 }}>📝</span>;
}

function PatternTags({ tags }) {
  if (!tags || !tags.length) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {tags.map(t => (
        <span key={t} style={{ color: "#79C0FF", background: "rgba(88,166,255,.12)", border: "1px solid rgba(88,166,255,.28)", padding: "2px 9px", borderRadius: 99, fontSize: 11, fontWeight: 600 }}>{t}</span>
      ))}
    </div>
  );
}

function SectionTitle({ children, style }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 700, color: "#9BA3AE", textTransform: "uppercase", letterSpacing: "0.09em", marginBottom: 10, display: "flex", alignItems: "center", gap: 6, ...style }}>
      {children}
    </div>
  );
}

function Toast({ toast, onClose }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 28, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.95 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "fixed",
            bottom: 22,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 600,
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "11px 16px",
            borderRadius: 12,
            background: "rgba(17,24,39,0.94)",
            backdropFilter: "blur(16px)",
            border: `1px solid ${toast.accent || "rgba(167,139,250,0.45)"}`,
            boxShadow: `0 18px 40px rgba(0,0,0,0.6), 0 0 24px ${toast.accent || "rgba(167,139,250,0.25)"}`,
            color: "#E6EDF3",
            fontSize: 13,
            fontWeight: 600,
            maxWidth: "92vw",
          }}
        >
          <span>{toast.message}</span>
          {toast.actionLabel && toast.onAction && (
            <button
              onClick={() => { toast.onAction(); onClose(); }}
              style={{
                padding: "4px 10px",
                borderRadius: 7,
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "#FFFFFF",
                fontSize: 11.5,
                fontWeight: 700,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {toast.actionLabel}
            </button>
          )}
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#8B949E", cursor: "pointer", fontSize: 13, padding: 0, lineHeight: 1 }}>✕</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// SOCIAL PLATFORM ICONS + CARDS
// ════════════════════════════════════════════════════════════════════════════
function SocialIcon({ platform, size = 18, color = "currentColor" }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: color, xmlns: "http://www.w3.org/2000/svg" };
  switch (platform) {
    case "github":
      return (
        <svg {...common}>
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.262.82-.58 0-.287-.01-1.04-.016-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.332-1.756-1.332-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.838 1.238 1.838 1.238 1.07 1.835 2.808 1.305 3.49.997.108-.776.41-1.305.745-1.605-2.665-.303-5.466-1.332-5.466-5.93 0-1.31.47-2.382 1.235-3.222-.123-.303-.535-1.523.117-3.176 0 0 1.008-.323 3.302 1.23A11.5 11.5 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.292-1.552 3.298-1.23 3.298-1.23.654 1.653.243 2.873.12 3.176.77.84 1.233 1.912 1.233 3.222 0 4.61-2.805 5.624-5.476 5.92.43.37.814 1.103.814 2.222 0 1.606-.015 2.9-.015 3.293 0 .32.216.697.825.58C20.565 21.795 24 17.298 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common}>
          <path d="M20.45 20.45h-3.554v-5.569c0-1.328-.025-3.036-1.852-3.036-1.853 0-2.136 1.445-2.136 2.94v5.665H9.354V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.284zM5.337 7.433a2.07 2.07 0 11.005-4.139 2.07 2.07 0 01-.005 4.139zM7.114 20.45H3.558V9h3.556v11.45zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "leetcode":
      return (
        <svg {...common}>
          <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382H10.617z" />
        </svg>
      );
    case "gfg":
      return (
        <svg {...common}>
          <path d="M12.974 1.04a.967.967 0 0 0-.973.973v.001a.967.967 0 0 0 .973.972.967.967 0 0 0 .973-.972V2.01a.967.967 0 0 0-.973-.973zM11.026 1.04a.967.967 0 0 0-.973.973v.001a.967.967 0 0 0 .973.972.967.967 0 0 0 .973-.972V2.01a.967.967 0 0 0-.973-.973zM12 4.07c-5.236 0-9.474 1.96-9.474 4.39v10.43c0 2.43 4.238 4.39 9.474 4.39s9.474-1.96 9.474-4.39V8.46c0-2.43-4.238-4.39-9.474-4.39zm0 1.5c4.41 0 7.974 1.49 7.974 2.89s-3.564 2.89-7.974 2.89S4.026 9.86 4.026 8.46 7.59 5.57 12 5.57zm-7.974 5.49c1.49 1.04 4.51 1.78 7.974 1.78s6.484-.74 7.974-1.78v3.05c0 1.4-3.564 2.89-7.974 2.89S4.026 14.41 4.026 13.01v-3.05zm0 5.07c1.49 1.04 4.51 1.78 7.974 1.78s6.484-.74 7.974-1.78v3.3c0 1.4-3.564 2.89-7.974 2.89S4.026 19.93 4.026 18.53v-3.3z" />
        </svg>
      );
    case "codeforces":
      return (
        <svg {...common}>
          <path d="M4.5 7.5C5.328 7.5 6 8.172 6 9v10.5c0 .828-.672 1.5-1.5 1.5h-3C.672 21 0 20.328 0 19.5V9c0-.828.672-1.5 1.5-1.5h3zm9-6C14.328 1.5 15 2.172 15 3v16.5c0 .828-.672 1.5-1.5 1.5h-3c-.828 0-1.5-.672-1.5-1.5V3c0-.828.672-1.5 1.5-1.5h3zm9 9c.828 0 1.5.672 1.5 1.5v7.5c0 .828-.672 1.5-1.5 1.5h-3c-.828 0-1.5-.672-1.5-1.5V12c0-.828.672-1.5 1.5-1.5h3z" />
        </svg>
      );
    default:
      return null;
  }
}

const SOCIAL_PLATFORMS = [
  { key: "github", label: "GitHub", color: "#9CA3AF", glow: "rgba(156,163,175,0.35)" },
  { key: "linkedin", label: "LinkedIn", color: "#0A66C2", glow: "rgba(10,102,194,0.4)" },
  { key: "leetcode", label: "LeetCode", color: "#FFA116", glow: "rgba(255,161,22,0.4)" },
  { key: "gfg", label: "GeeksforGeeks", color: "#2EC866", glow: "rgba(46,200,102,0.4)" },
  { key: "codeforces", label: "Codeforces", color: "#A78BFA", glow: "rgba(167,139,250,0.4)" },
];

function SocialCard({ platform, username, url, editing, onChangeUsername }) {
  const [hover, setHover] = useState(false);
  const cfg = SOCIAL_PLATFORMS.find(p => p.key === platform);
  const hasValue = !!(username && username.trim());

  const cardStyle = {
    display: "flex", alignItems: "center", gap: 12,
    padding: "11px 13px", borderRadius: 10,
    border: `1px solid ${hover && hasValue ? cfg.color + "70" : "#21262D"}`,
    background: hover && hasValue ? `${cfg.color}14` : "rgba(13,17,23,0.9)",
    transition: "all 0.2s ease",
    transform: hover && hasValue ? "translateY(-2px)" : "translateY(0)",
    boxShadow: hover && hasValue ? `0 8px 20px ${cfg.glow}` : "none",
    cursor: hasValue && !editing ? "pointer" : "default",
    textDecoration: "none",
  };

  const inner = (
    <>
      <div style={{
        width: 34, height: 34, borderRadius: 9, flexShrink: 0,
        background: `${cfg.color}18`, border: `1px solid ${cfg.color}40`,
        display: "flex", alignItems: "center", justifyContent: "center",
        color: cfg.color,
      }}>
        <SocialIcon platform={platform} size={17} color={cfg.color} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#E6EDF3" }}>{cfg.label}</div>
        {editing ? (
          <input
            value={username || ""}
            onChange={e => onChangeUsername(e.target.value)}
            placeholder="username"
            onClick={e => e.stopPropagation()}
            style={{ marginTop: 3, width: "100%", background: "#161B22", border: "1px solid #30363D", borderRadius: 6, color: "#C9D1D9", fontSize: 11.5, padding: "4px 8px", outline: "none" }}
          />
        ) : (
          <div style={{ fontSize: 11.5, color: hasValue ? "#8B949E" : "#484F58", marginTop: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {hasValue ? username : "Not Added"}
          </div>
        )}
      </div>
      {hasValue && !editing && (
        <span style={{ fontSize: 12, color: cfg.color, opacity: hover ? 1 : 0.35, transition: "opacity 0.2s ease", flexShrink: 0 }}>↗</span>
      )}
    </>
  );

  if (editing || !hasValue) return <div style={cardStyle}>{inner}</div>;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" title={url} style={cardStyle}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {inner}
    </a>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PROFILE MODAL
// ════════════════════════════════════════════════════════════════════════════
function ProfileModal({ isOpen, onClose, progress, activity, restores, profile, onSaveProfile }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(profile);
  useEffect(() => { setForm(profile); }, [profile]);

  const solved = ALL_PROBLEMS.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;
  const totalRevisions = Object.values(progress).reduce((acc, pr) => acc + (pr.revisionHistory || []).filter(r => r.done).length, 0);
  const streak = computeStreak(activity, restores);
  const records = computePersonalRecords(activity, restores);
  const milestone = getMilestoneData(solved);
  const total = ALL_PROBLEMS.length;

  const AVATAR_COLORS = ["#7C3AED","#06B6D4","#10B981","#F59E0B","#EC4899","#8B5CF6","#22D3EE","#FB923C"];
  const socialLinks = [
    { key: "github", prefix: "https://github.com/" },
    { key: "linkedin", prefix: "https://www.linkedin.com/in/" },
    { key: "leetcode", prefix: "https://leetcode.com/u/" },
    { key: "gfg", prefix: "https://www.geeksforgeeks.org/profile/" },
    { key: "codeforces", prefix: "https://codeforces.com/profile/" },
  ];

  const handleSave = () => { onSaveProfile(form); setEditing(false); };
  const initials = form.name ? form.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2) : "?";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={modalBackdropVariants} initial="hidden" animate="show" exit="exit"
          style={{ position: "fixed", inset: 0, zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)", padding: 16, perspective: 1200 }}
          onClick={onClose}
        >
          <motion.div
            variants={modalPanelVariants} onClick={e => e.stopPropagation()}
            style={{ width: "100%", maxWidth: 520, maxHeight: "90vh", overflowY: "auto", background: "linear-gradient(160deg, #101621 0%, #0A0E16 100%)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 18, boxShadow: "0 30px 90px rgba(0,0,0,0.75)" }}
          >
            <div style={{ padding: "20px 20px 0", display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#E6EDF3" }}>Profile</div>
              <GlowButton variant="ghost" size="sm" onClick={onClose}>✕</GlowButton>
            </div>

            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ position: "relative" }}>
                  <div style={{
                    width: 68, height: 68, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${form.avatarColor}, ${form.avatarColor}88)`,
                    border: `2px solid ${form.avatarColor}80`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 22, fontWeight: 800, color: "#fff",
                    boxShadow: `0 0 26px ${form.avatarColor}55`,
                    flexShrink: 0,
                  }}>
                    {initials}
                  </div>
                  {editing && (
                    <div style={{ position: "absolute", bottom: -4, right: -4, display: "flex", gap: 3, flexWrap: "wrap", width: 80 }}>
                      {AVATAR_COLORS.map(c => (
                        <button key={c} onClick={() => setForm(f => ({ ...f, avatarColor: c }))}
                          style={{ width: 14, height: 14, borderRadius: "50%", background: c, border: c === form.avatarColor ? "2px solid #fff" : "2px solid transparent", cursor: "pointer", padding: 0 }} />
                      ))}
                    </div>
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  {editing ? (
                    <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      style={{ background: "#161B22", border: "1px solid #30363D", borderRadius: 8, color: "#E6EDF3", fontSize: 16, fontWeight: 700, padding: "6px 10px", width: "100%", outline: "none" }} />
                  ) : (
                    <div style={{ fontSize: 18, fontWeight: 700, color: "#E6EDF3" }}>{form.name || "Unnamed Coder"}</div>
                  )}
                  {editing ? (
                    <input value={form.goal} onChange={e => setForm(f => ({ ...f, goal: e.target.value }))}
                      placeholder="Your current goal…"
                      style={{ background: "#161B22", border: "1px solid #30363D", borderRadius: 8, color: "#8B949E", fontSize: 12, padding: "4px 10px", width: "100%", outline: "none", marginTop: 6 }} />
                  ) : (
                    <div style={{ fontSize: 12, color: "#8B949E", marginTop: 3 }}>🎯 {form.goal || "Set your goal"}</div>
                  )}
                </div>
                <GlowButton variant={editing ? "green" : "purple"} size="sm" onClick={() => editing ? handleSave() : setEditing(true)}>
                  {editing ? "Save" : "Edit"}
                </GlowButton>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { label: "Problems Solved", value: solved, color: "#3FB950", icon: "✓" },
                  { label: "Revisions Done", value: totalRevisions, color: "#A78BFA", icon: "✦" },
                  { label: "Current Streak", value: `${streak}d`, color: "#F59E0B", icon: "🔥" },
                  { label: "Best Streak", value: `${records.longestStreak}d`, color: "#22D3EE", icon: "⚡" },
                ].map(stat => (
                  <div key={stat.label} style={{ padding: "12px 14px", background: "rgba(22,27,34,0.85)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ fontSize: 10, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 4 }}>{stat.icon} {stat.label}</div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: stat.color, fontFamily: "monospace" }}>{stat.value}</div>
                  </div>
                ))}
              </div>

              <div style={{ background: "rgba(22,27,34,0.85)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.06)", padding: 14 }}>
                <div style={{ fontSize: 11, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 12 }}>Milestones</div>
                <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
                  {MILESTONES.map((m, i) => {
                    const unlocked = solved >= m.threshold;
                    const isCurrent = unlocked && milestone.current?.id === m.id;
                    return (
                      <motion.div key={m.id} title={`${m.label}: ${m.threshold} problems`}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={isCurrent
                          ? { opacity: 1, scale: 1, boxShadow: [`0 0 4px ${m.glow}`, `0 0 18px ${m.glow}`, `0 0 4px ${m.glow}`] }
                          : { opacity: 1, scale: 1, boxShadow: "0 0 0px rgba(0,0,0,0)" }
                        }
                        transition={isCurrent
                          ? { opacity: { duration: 0.25, delay: i * 0.05 }, scale: { duration: 0.25, delay: i * 0.05 }, boxShadow: { duration: 2.2, repeat: Infinity, ease: "easeInOut" } }
                          : { duration: 0.25, delay: i * 0.05 }
                        }
                        style={{
                          padding: "6px 10px", borderRadius: 8, fontSize: 11, fontWeight: 700,
                          border: `1px solid ${unlocked ? m.color + "65" : "#21262D"}`,
                          background: unlocked ? `${m.color}16` : "#0D1117",
                          color: unlocked ? m.color : "#484F58",
                          display: "flex", alignItems: "center", gap: 5,
                        }}>
                        <span style={{ fontSize: 14 }}>{m.emoji}</span>
                        {m.label}
                        {unlocked && <span style={{ opacity: 0.75 }}>✓</span>}
                      </motion.div>
                    );
                  })}
                </div>
                {milestone.next ? (
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12 }}>
                      <span style={{ color: "#8B949E" }}>
                        Next: <span style={{ color: milestone.next.color, fontWeight: 600 }}>{milestone.next.emoji} {milestone.next.label}</span>
                      </span>
                      <span style={{ color: "#8B949E", fontFamily: "monospace" }}>{solved} / {milestone.next.threshold}</span>
                    </div>
                    <ProgressBar value={solved - (milestone.current?.threshold || 0)} max={milestone.next.threshold - (milestone.current?.threshold || 0)} color={milestone.next.color} height={6} animate />
                    <div style={{ fontSize: 11, color: "#6E7681", marginTop: 5 }}>{milestone.next.threshold - solved} more to unlock {milestone.next.label}</div>
                  </div>
                ) : (
                  <div style={{ textAlign: "center", color: "#A78BFA", fontSize: 13, fontWeight: 600 }}>👑 All milestones unlocked! You're a Legend!</div>
                )}
              </div>

              <div style={{ background: "rgba(22,27,34,0.85)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.06)", padding: 14 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <div style={{ fontSize: 11, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.07em" }}>Connect</div>
                  {!editing && <span style={{ fontSize: 10, color: "#6E7681" }}>Click a card to visit profile</span>}
                </div>
                <div className="social-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {socialLinks.map(({ key, prefix }) => (
                    <SocialCard
                      key={key} platform={key} username={form[key]}
                      url={form[key] ? `${prefix}${form[key]}` : null}
                      editing={editing}
                      onChangeUsername={(val) => setForm(f => ({ ...f, [key]: val }))}
                    />
                  ))}
                </div>
              </div>

              <div style={{ background: "rgba(22,27,34,0.85)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.06)", padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: "#8B949E" }}>Sheet Progress</span>
                  <span style={{ fontSize: 12, fontFamily: "monospace", color: "#A78BFA" }}>{solved} / {total} ({Math.round((solved / total) * 100)}%)</span>
                </div>
                <ProgressBar value={solved} max={total} color="#A78BFA" height={6} animate />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// MOTIVATION CARD (3D Glass + Striver Quotes + Cycle Control)
// ════════════════════════════════════════════════════════════════════════════
function MotivationCard({ style }) {
  const quote = QUOTES[0];
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "short", year: "numeric" });

  return (
    <Card
      maxTilt={5}
      glowColor="rgba(168,85,247,0.3)"
      style={{
        minHeight: 284,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "linear-gradient(145deg, rgba(40,18,74,0.88) 0%, rgba(14,19,32,0.96) 55%, rgba(8,36,52,0.92) 100%)",
        border: "1px solid rgba(167,139,250,0.36)",
        boxShadow: "0 20px 55px -20px rgba(124,58,237,0.38), inset 0 1px 0 rgba(255,255,255,0.14)",
        ...style,
      }}
    >
      {/* Subtle geometric rings + watermark */}
      <div aria-hidden="true" style={{ position: "absolute", top: -60, right: -60, width: 240, height: 240, borderRadius: "50%", border: "1px solid rgba(167,139,250,0.16)", background: "radial-gradient(circle, rgba(168,85,247,0.28), transparent 68%)", pointerEvents: "none" }} />
      <div aria-hidden="true" style={{ position: "absolute", bottom: -75, left: -45, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(6,182,212,0.24), transparent 70%)", pointerEvents: "none" }} />
      <div aria-hidden="true" style={{ position: "absolute", right: 18, bottom: 18, fontSize: 92, fontWeight: 900, letterSpacing: "-0.06em", color: "rgba(255,255,255,0.03)", lineHeight: 0.9, userSelect: "none", pointerEvents: "none", fontFamily: "'Inter', sans-serif" }}>A2Z</div>

      <div style={{ position: "relative", padding: "14px 12px", display: "flex", flexDirection: "column", gap: 22, justifyContent: "space-between", minHeight: 246 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 7,
            fontSize: 10.5, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase",
            color: "#EDE9FE", background: "rgba(139,92,246,0.28)", border: "1px solid rgba(196,181,253,0.45)",
            padding: "5px 12px", borderRadius: 99,
            boxShadow: "0 0 18px rgba(139,92,246,0.28)",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#C4B5FD", boxShadow: "0 0 8px #C4B5FD" }} />
            REMEMBER WHY
          </span>
          <span style={{ fontSize: 10.5, color: "#94A3B8", fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>{today}</span>
        </div>

        <div style={{ padding: "2px 0" }}>
          <blockquote style={{
            fontSize: "clamp(26px, 2.8vw, 35px)",
            fontWeight: 900,
            lineHeight: 1.2,
            letterSpacing: "-0.035em",
            margin: 0,
            background: "linear-gradient(125deg, #FFFFFF 0%, #EDE9FE 44%, #67E8F9 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 6px 22px rgba(139,92,246,0.32))",
          }}>
            “{quote.text}”
          </blockquote>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.09)" }}>
          <div style={{ width: 32, height: 3, background: "linear-gradient(90deg, #A78BFA, #22D3EE)", borderRadius: 99, boxShadow: "0 0 10px rgba(167,139,250,0.6)" }} />
          <span style={{ fontSize: 12.5, color: "#E9D5FF", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" }}>{quote.author}</span>
        </div>
      </div>
    </Card>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// 3D LAYERED RADIAL RING
// ════════════════════════════════════════════════════════════════════════════
function RadialRing({ pct, size = 152, stroke = 11, color = "#A78BFA", animate = false }) {
  const [displayPct, setDisplayPct] = useState(animate ? 0 : pct);
  useEffect(() => {
    if (!animate) { setDisplayPct(pct); return; }
    const t = setTimeout(() => setDisplayPct(pct), 140);
    return () => clearTimeout(t);
  }, [pct, animate]);

  const r = (size - stroke) / 2 - 6;
  const orbitR = size / 2 - 2;
  const circ = 2 * Math.PI * r;
  const dash = (displayPct / 100) * circ;
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: 14, borderRadius: "50%", background: "radial-gradient(circle, rgba(167,139,250,0.22), transparent 70%)", filter: "blur(8px)" }} />
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)", position: "relative", zIndex: 1 }}>
        <defs>
          <linearGradient id="ringGrad3D" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="50%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
        </defs>
        {/* Outer rotating orbit */}
        <circle cx={size / 2} cy={size / 2} r={orbitR} fill="none" stroke="rgba(167,139,250,0.22)" strokeWidth="1" strokeDasharray="3 8" className="spin-slow" style={{ transformOrigin: "center" }} />
        {/* Track */}
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
        {/* Animated gradient arc */}
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="url(#ringGrad3D)" strokeWidth={stroke}
          strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 8px ${color}99)`, transition: "stroke-dasharray 1.35s cubic-bezier(0.22,1,0.36,1)" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 2 }}>
        <span style={{ fontSize: 27, fontWeight: 800, background: "linear-gradient(135deg,#FFFFFF,#C4B5FD)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontFamily: "monospace" }}>{displayPct}%</span>
        <span style={{ fontSize: 9.5, color: "#8B949E", marginTop: 1, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>mastered</span>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// DANGER ZONE CARD
// ════════════════════════════════════════════════════════════════════════════
function DangerZoneCard({ progress, onSelectProblem }) {
  const danger = useMemo(() => getDangerZone(progress), [progress]);
  if (danger.length === 0) return null;
  return (
    <Card glowColor="rgba(248,81,73,0.22)" style={{ border: "1px solid rgba(248,81,73,0.34)", background: "linear-gradient(155deg, rgba(45,16,18,0.65) 0%, rgba(16,12,18,0.92) 100%)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
        <SectionTitle style={{ color: "#FCA5A5", marginBottom: 0 }}>🚨 Danger Zone</SectionTitle>
        <span style={{ fontSize: 11, fontFamily: "monospace", background: "rgba(248,81,73,.16)", border: "1px solid rgba(248,81,73,.3)", color: "#FCA5A5", padding: "3px 9px", borderRadius: 99, fontWeight: 700 }}>
          {danger.length} Problem{danger.length === 1 ? "" : "s"} Need Attention
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {danger.slice(0, 8).map(p => (
          <div key={p.id} className="row-hover" style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "rgba(22,27,34,0.85)", borderRadius: 10, border: "1px solid rgba(248,81,73,0.2)" }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, color: "#E6EDF3", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
              <div style={{ fontSize: 11, color: "#8B949E", marginTop: 2 }}>{p.subtopicTitle}</div>
            </div>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: "#F87171", fontFamily: "monospace", whiteSpace: "nowrap" }}>{p.daysSince}d ago</span>
            <GlowButton variant="red" size="sm" onClick={() => onSelectProblem(p)}>Review Now</GlowButton>
          </div>
        ))}
      </div>
    </Card>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PERSONAL RECORDS CARD
// ════════════════════════════════════════════════════════════════════════════
function PersonalRecordsCard({ activity, restores }) {
  const records = useMemo(() => computePersonalRecords(activity, restores), [activity, restores]);
  const formatRecDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  };
  return (
    <Card>
      <SectionTitle>🏆 Personal Records</SectionTitle>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 200px", display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: "rgba(22,27,34,0.82)", borderRadius: 12, border: "1px solid rgba(227,179,65,0.2)" }}>
          <div style={{ fontSize: 30, flexShrink: 0, filter: "drop-shadow(0 0 12px rgba(227,179,65,0.4))" }}>🏆</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 10.5, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>Most Solved in a Day</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#FCD34D", fontFamily: "monospace", lineHeight: 1.2 }}>{records.bestCount} {records.bestCount === 1 ? "problem" : "problems"}</div>
            <div style={{ fontSize: 12, color: "#8B949E", marginTop: 2 }}>{records.bestDay ? `on ${formatRecDate(records.bestDay)}` : "No activity yet"}</div>
          </div>
        </div>
        <div style={{ flex: "1 1 200px", display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: "rgba(22,27,34,0.82)", borderRadius: 12, border: "1px solid rgba(245,158,11,0.2)" }}>
          <div style={{ fontSize: 30, flexShrink: 0, filter: "drop-shadow(0 0 12px rgba(245,158,11,0.45))" }}>🔥</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 10.5, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>Longest Streak</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#F59E0B", fontFamily: "monospace", lineHeight: 1.2 }}>{records.longestStreak} {records.longestStreak === 1 ? "day" : "days"}</div>
            <div style={{ fontSize: 12, color: "#8B949E", marginTop: 2 }}>{records.longestStreak > 0 ? "Consecutive days with activity" : "Start your streak today"}</div>
          </div>
        </div>
      </div>
    </Card>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// SUMMARY CARD
// ════════════════════════════════════════════════════════════════════════════
function SummaryCard({ progress, activity }) {
  const [range, setRange] = useState("week");
  const days = range === "week" ? 7 : 30;
  const summary = useMemo(() => computeSummary(progress, activity, days), [progress, activity, days]);
  return (
    <Card>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
        <SectionTitle style={{ marginBottom: 0 }}>📊 {range === "week" ? "Weekly Summary" : "Monthly Summary"}</SectionTitle>
        <div style={{ display: "flex", gap: 6 }}>
          <GlowButton size="sm" variant={range === "week" ? "purple" : "ghost"} onClick={() => setRange("week")}>7 Days</GlowButton>
          <GlowButton size="sm" variant={range === "month" ? "purple" : "ghost"} onClick={() => setRange("month")}>30 Days</GlowButton>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
        {[
          { label: "Solved", val: summary.solvedCount, color: "#3FB950" },
          { label: "Revised", val: summary.revisedCount, color: "#A78BFA" },
          { label: "Active Solves", val: summary.totalActivity, color: "#F59E0B" },
          { label: "Avg / Day", val: summary.dailyAvg, color: "#58A6FF" },
        ].map(x => (
          <div key={x.label} style={{ flex: "1 1 100px", textAlign: "center", padding: "12px 8px", borderRadius: 12, background: "rgba(22,27,34,0.75)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: 23, fontWeight: 800, color: x.color, fontFamily: "monospace" }}>{x.val}</div>
            <div style={{ fontSize: 10.5, color: "#8B949E", marginTop: 2, textTransform: "uppercase", letterSpacing: "0.06em" }}>{x.label}</div>
          </div>
        ))}
      </div>
      {summary.solvedCount > 0 && (
        <div style={{ marginBottom: summary.focusTopic ? 12 : 0 }}>
          <div style={{ fontSize: 12, color: "#8B949E", marginBottom: 6 }}>New solves by difficulty</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Easy", "Medium", "Hard"].map(d => summary.byDifficulty[d] > 0 && (
              <span key={d} style={{ color: DC(d), background: DB(d), border: `1px solid ${DC(d)}35`, padding: "3px 10px", borderRadius: 99, fontSize: 11, fontWeight: 700 }}>{d}: {summary.byDifficulty[d]}</span>
            ))}
          </div>
        </div>
      )}
      {summary.focusTopic && (
        <div style={{ fontSize: 12, color: "#8B949E" }}>
          Focus area: <span style={{ color: "#E6EDF3", fontWeight: 600 }}>{summary.focusTopic.replace(/^Step \d+:\s*/, "")}</span>
          {" "}<span style={{ fontFamily: "monospace", color: "#A78BFA" }}>({summary.focusCount} solved)</span>
        </div>
      )}
      {summary.solvedCount === 0 && summary.revisedCount === 0 && (
        <p style={{ fontSize: 13, color: "#6E7681", textAlign: "center", padding: "8px 0", margin: 0 }}>No activity in the last {days} days yet — get solving! 💪</p>
      )}
    </Card>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// HEATMAP (with explicit Skipped Day dashed amber border)
// ════════════════════════════════════════════════════════════════════════════
function GithubHeatmap({ activity, plan }) {
  const [tip, setTip] = useState(null);
  const cellSize = 15;
  const gap = 4;
  const heatmap = useMemo(() => buildHeatmap(activity), [activity]);
  const monthLabels = useMemo(() => {
    const out = [];
    let lastM = -1;
    let lastWi = -10;
    heatmap.forEach((wk, wi) => {
      const m = new Date(wk[0].date + "T00:00:00Z").getUTCMonth();
      if (m !== lastM && wi - lastWi >= 3) {
        out.push({ wi, label: MONTHS[m] });
        lastM = m;
        lastWi = wi;
      }
    });
    return out;
  }, [heatmap]);

  const planByDate = useMemo(() => {
    const m = {};
    ((plan && plan.cells) || []).forEach(c => { m[c.date] = c; });
    return m;
  }, [plan]);

  const stats = useMemo(() => {
    let activeDays = 0;
    let totalCount = 0;
    heatmap.forEach(wk => wk.forEach(d => {
      if (!d.isFuture && d.count > 0) { activeDays++; totalCount += d.count; }
    }));
    return { activeDays, totalCount };
  }, [heatmap]);

  const cellStyle = (day) => {
    if (day.isFuture) return { background: "transparent", border: "1px solid transparent", boxShadow: "none" };
    const pc = planByDate[day.date];
    const baseBg = day.count === 0 ? "rgba(255,255,255,0.04)" : heatCol(day.count, false);
    if (pc && pc.isSkipped) {
      return { background: day.count > 0 ? baseBg : "rgba(245,158,11,0.12)", border: "1.5px dashed #F59E0B", boxShadow: "none" };
    }
    if (pc && pc.state === "met") {
      return { background: baseBg, border: "1px solid rgba(88,166,255,0.85)", boxShadow: "0 0 0 1px rgba(88,166,255,0.35), inset 0 0 0 1px rgba(88,166,255,0.2)" };
    }
    if (pc && pc.state === "missed") {
      return { background: baseBg, border: "1px solid rgba(248,81,73,0.8)", boxShadow: "0 0 0 1px rgba(248,81,73,0.3)" };
    }
    if (pc && pc.state === "today") {
      return { background: baseBg, border: "1px solid #C4B5FD", boxShadow: "0 0 0 2px rgba(167,139,250,0.45), 0 0 10px rgba(167,139,250,0.5)" };
    }
    return { background: baseBg, border: "1px solid rgba(255,255,255,0.05)", boxShadow: "none" };
  };

  const formatTipDate = (ds) =>
    new Date(ds + "T00:00:00Z").toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* Mini Summary Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <div style={{ fontSize: 12.5, color: "#94A3B8" }}>
          <b style={{ color: "#FFFFFF", fontFamily: "'JetBrains Mono', monospace" }}>{stats.totalCount}</b> activities across{" "}
          <b style={{ color: "#4ADE80", fontFamily: "'JetBrains Mono', monospace" }}>{stats.activeDays}</b> active day{stats.activeDays === 1 ? "" : "s"} in the last 6 months
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#8B949E" }}>
          <span>Less</span>
          {[0, 2, 4, 6, 9].map(c => (
            <div key={c} style={{ width: 12, height: 12, borderRadius: 3, background: c === 0 ? "rgba(255,255,255,0.05)" : heatCol(c, false), border: "1px solid rgba(255,255,255,0.06)" }} />
          ))}
          <span>More</span>
        </div>
      </div>

      {/* Responsive Centered Heatmap Grid */}
      <div style={{ overflowX: "auto", padding: "12px 14px", borderRadius: 12, background: "rgba(9,13,22,0.7)", border: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display: "inline-block", minWidth: "max-content" }}>
          <div style={{ position: "relative", height: 18, marginLeft: 34, marginBottom: 4 }}>
            {monthLabels.map(m => (
              <span
                key={m.wi}
                style={{
                  position: "absolute",
                  left: m.wi * (cellSize + gap),
                  fontSize: 10.5,
                  fontFamily: "'JetBrains Mono', monospace",
                  color: "#94A3B8",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                {m.label}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "flex-start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap, marginRight: 6, width: 28 }}>
              {DAYS.map((d, i) => (
                <div key={d} style={{ height: cellSize, fontSize: 9.5, fontFamily: "'JetBrains Mono', monospace", color: "#64748B", lineHeight: `${cellSize}px`, visibility: i % 2 === 1 ? "visible" : "hidden", textAlign: "right", paddingRight: 2 }}>
                  {d}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap }}>
              {heatmap.map((wk, wi) => (
                <div key={wi} style={{ display: "flex", flexDirection: "column", gap }}>
                  {wk.map((day, di) => {
                    const st = cellStyle(day);
                    return (
                      <div
                        key={di}
                        className={day.isFuture ? "" : "heat-cell"}
                        style={{
                          width: cellSize,
                          height: cellSize,
                          borderRadius: 4,
                          cursor: day.isFuture ? "default" : "pointer",
                          flexShrink: 0,
                          boxSizing: "border-box",
                          ...st,
                        }}
                        onMouseEnter={e => {
                          if (!day.isFuture) {
                            const r = e.currentTarget.getBoundingClientRect();
                            setTip({ x: r.left + r.width / 2, y: r.top, ...day });
                          }
                        }}
                        onMouseLeave={() => setTip(null)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Plan Ring Legend */}
      {plan && plan.cells && plan.cells.length > 0 && (
        <div style={{ display: "flex", alignItems: "center", gap: 14, justifyContent: "flex-end", fontSize: 11, color: "#94A3B8", flexWrap: "wrap" }}>
          <span style={{ fontWeight: 700, color: "#CBD5E1" }}>Plan status:</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 3, border: "1.5px solid #58A6FF", display: "inline-block" }} />Target met</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 3, border: "1.5px solid #F85149", display: "inline-block" }} />Missed</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 3, border: "1.5px solid #C4B5FD", boxShadow: "0 0 6px #A78BFA", display: "inline-block" }} />Today</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 3, border: "1.5px dashed #F59E0B", background: "rgba(245,158,11,0.14)", display: "inline-block" }} />Skipped</span>
        </div>
      )}

      {/* Viewport-clamped Tooltip */}
      {tip && (
        <div style={{
          position: "fixed",
          left: Math.min(window.innerWidth - 190, Math.max(12, tip.x - 86)),
          top: Math.max(12, tip.y - 76),
          width: 176,
          background: "rgba(15,20,30,0.97)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.16)",
          borderRadius: 10,
          padding: "8px 11px",
          fontSize: 11.5,
          color: "#F1F5F9",
          pointerEvents: "none",
          zIndex: 999,
          boxShadow: "0 14px 32px rgba(0,0,0,0.75)",
          textAlign: "center",
        }}>
          <div style={{ fontWeight: 800, fontFamily: "'JetBrains Mono', monospace", color: tip.count > 0 ? "#4ADE80" : "#CBD5E1" }}>
            {tip.count} {tip.count === 1 ? "solve/rev" : "solves/revs"}
          </div>
          <div style={{ color: "#94A3B8", fontSize: 10.5, marginTop: 2 }}>{formatTipDate(tip.date)}</div>
          {planByDate[tip.date] && (
            <div style={{ color: planByDate[tip.date].isSkipped ? "#FCD34D" : planByDate[tip.date].state === "missed" ? "#FCA5A5" : "#C4B5FD", marginTop: 3, fontSize: 10.5, fontWeight: 700 }}>
              {planByDate[tip.date].isSkipped ? "🌴 Rest Day (Skipped)" : `🎯 Plan: ${planByDate[tip.date].done}/${planByDate[tip.date].target}`}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// STREAK RESTORE CARD
// ════════════════════════════════════════════════════════════════════════════
function StreakRestoreCard({ activity, restores, onRestore }) {
  const { left, missed, canRestore } = getRestoreInfo(activity, restores);
  return (
    <Card glowColor="rgba(245,158,11,0.2)">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div>
          <SectionTitle style={{ marginBottom: 4 }}>🛟 Streak Restore</SectionTitle>
          <div style={{ fontSize: 13, color: "#C9D1D9" }}>
            <b style={{ color: "#FCD34D" }}>{left}</b> of {RESTORES_PER_MONTH} left this month
            {canRestore && <span style={{ color: "#8B949E" }}> · missed {missed.join(", ")}</span>}
          </div>
        </div>
        <GlowButton variant="amber" disabled={!canRestore} onClick={onRestore}>
          🛟 Restore Streak
        </GlowButton>
      </div>
    </Card>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// CHALLENGE PLAN DASHBOARD CARD (WITH SKIP TODAY & CARRY-OVER BREAKDOWN)
// ════════════════════════════════════════════════════════════════════════════
function PlanDashboardCard({ plan, onNavigate, onSkipToday, onUndoSkipToday }) {
  const paceText = plan.isSkippedToday
    ? "Rest Day"
    : plan.backlog > 0
      ? `${plan.backlog} carried over`
      : plan.aheadBy > 0
        ? `Ahead by ${plan.aheadBy}`
        : "On track";
  const paceColor = plan.isSkippedToday
    ? "#FCD34D"
    : plan.backlog > 0
      ? "#F87171"
      : plan.aheadBy > 0
        ? "#4ADE80"
        : "#C4B5FD";

  return (
    <Card
      glowColor={plan.isSkippedToday ? "rgba(245,158,11,0.2)" : "rgba(139,92,246,0.25)"}
      style={{
        border: `1px solid ${plan.isSkippedToday ? "rgba(245,158,11,0.38)" : "rgba(167,139,250,0.3)"}`,
        background: plan.isSkippedToday
          ? "linear-gradient(145deg, rgba(42,30,12,0.7) 0%, rgba(13,17,24,0.92) 100%)"
          : "linear-gradient(145deg, rgba(28,18,52,0.72) 0%, rgba(12,17,26,0.92) 100%)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, gap: 8, flexWrap: "wrap" }}>
        <SectionTitle style={{ marginBottom: 0, color: plan.isSkippedToday ? "#FCD34D" : "#DDD6FE" }}>
          🎯 Challenge Plan
        </SectionTitle>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          {plan.active && (
            plan.isSkippedToday ? (
              <GlowButton variant="amber" size="sm" onClick={onUndoSkipToday}>
                ↩ Undo Skip
              </GlowButton>
            ) : (
              <GlowButton variant="amber" size="sm" onClick={onSkipToday} title="Skip today's plan target without adding to tomorrow (extends end date by +1 day)">
                ⏭ Skip One Day
              </GlowButton>
            )
          )}
          <GlowButton variant="ghost" size="sm" onClick={() => onNavigate("plan")}>
            Open Plan →
          </GlowButton>
        </div>
      </div>

      {plan.notStarted && (
        <p style={{ fontSize: 13, color: "#C9D1D9", margin: 0 }}>
          Starts on <b>{planLabel(PLAN_START)}</b> — {PLAN_WEEKDAY_TARGET}/day on weekdays, {PLAN_WEEKEND_TARGET}/day on weekends.
        </p>
      )}
      {plan.finished && (
        <p style={{ fontSize: 13, color: "#C9D1D9", margin: 0 }}>
          Plan finished — you solved <b>{plan.solvedInPlan}</b> of {PLAN_TOTAL} planned problems. 🎉
        </p>
      )}

      {plan.active && (
        <>
          {plan.isSkippedToday ? (
            <div style={{ padding: "10px 14px", borderRadius: 10, background: "rgba(245,158,11,0.12)", border: "1px dashed rgba(251,191,36,0.45)", fontSize: 13, color: "#FDE68A", marginBottom: 12 }}>
              🌴 <b>Today is skipped.</b> Target is 0 today and your plan end date moved to <b>{planLabel(plan.end)}</b>.
              {plan.backlog > 0 && (
                <div style={{ fontSize: 11.5, color: "#FCD34D", marginTop: 4, opacity: 0.9 }}>
                  Note: {plan.backlog} earlier missed problem{plan.backlog === 1 ? "" : "s"} will carry over to tomorrow.
                </div>
              )}
            </div>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6, flexWrap: "wrap", gap: 6 }}>
                <span style={{ fontSize: 13, color: "#E6EDF3" }}>
                  Today's target
                  {plan.backlog > 0 && (
                    <span style={{ color: "#FCA5A5", fontWeight: 600 }}>
                      {" "}· {plan.normalTarget} daily + {plan.backlog} missed
                    </span>
                  )}
                </span>
                <span style={{ fontSize: 14, fontFamily: "monospace", fontWeight: 800, color: plan.remainingToday === 0 ? "#4ADE80" : "#C4B5FD" }}>
                  {plan.todayDone} / {plan.todayTarget}
                </span>
              </div>
              <ProgressBar value={plan.todayDone} max={Math.max(plan.todayTarget, 1)} color={plan.remainingToday === 0 ? "#3FB950" : "#A78BFA"} height={6} animate />
            </>
          )}

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
            {[
              { label: "Pace", val: paceText, color: paceColor },
              { label: "Plan solved", val: `${plan.solvedInPlan}/${PLAN_TOTAL}`, color: "#3FB950" },
              { label: "Days skipped", val: plan.skippedCount, color: "#FCD34D" },
              { label: "Days left", val: plan.daysLeft, color: "#58A6FF" },
            ].map(s => (
              <div key={s.label} style={{ flex: "1 1 95px", textAlign: "center", padding: "9px 6px", background: "rgba(13,17,23,0.75)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ fontSize: 14.5, fontWeight: 800, color: s.color, fontFamily: "monospace" }}>{s.val}</div>
                <div style={{ fontSize: 10, color: "#8B949E", marginTop: 3, textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// MISTAKE PATTERNS, COMPLEXITY ANALYZER & CONSISTENCY HELPERS
// ════════════════════════════════════════════════════════════════════════════
const MISTAKE_PATTERNS = [
  { id: "Edge Case",     color: "#FBBF24", bg: "rgba(251,191,36,0.14)" },
  { id: "Off-by-one",    color: "#F87171", bg: "rgba(248,113,113,0.14)" },
  { id: "Logic Bug",     color: "#A78BFA", bg: "rgba(167,139,250,0.14)" },
  { id: "Syntax Error",  color: "#FB7185", bg: "rgba(251,113,133,0.14)" },
  { id: "TLE / Slow TC", color: "#38BDF8", bg: "rgba(56,189,248,0.14)" },
  { id: "Overflow",      color: "#F97316", bg: "rgba(249,115,22,0.14)" },
];
const MISTAKE_STYLE = (tag) => MISTAKE_PATTERNS.find(m => m.id.toLowerCase() === String(tag).toLowerCase()) || { color: "#C4B5FD", bg: "rgba(167,139,250,0.14)" };

const classifyMistakeTag = ({ verdict, compileError, code, input, hintData }) => {
  const txt = `${hintData?.title || ""} ${hintData?.hint || ""}`.toLowerCase();
  const v = (verdict || "").toLowerCase();
  if (compileError || v.includes("compil")) return "Syntax Error";
  if (v.includes("time limit") || txt.includes("infinite") || txt.includes("slow") || txt.includes("o(n")) return "TLE / Slow TC";
  if (txt.includes("overflow") || txt.includes("long long")) return "Overflow";
  if (txt.includes("off-by-one") || txt.includes("out-of-bounds") || txt.includes("<= ")) return "Off-by-one";
  if (txt.includes("negative") || txt.includes("zero init") || txt.includes("empty") || txt.includes("single") || txt.includes("edge") || /(^|[\s\n])-\d+/.test(input || "")) return "Edge Case";
  if (v.includes("runtime") || /<=\s*[a-zA-Z_]\w*\.size\s*\(\)/.test(code || "")) return "Off-by-one";
  return "Logic Bug";
};

const COMPLEXITY_TIER_META = {
  brute: {
    label: "BRUTE FORCE",
    shortLabel: "Brute",
    icon: "🐢",
    color: "#FCA5A5",
    bg: "rgba(248,81,73,0.18)",
    border: "rgba(248,113,113,0.48)",
    cardBorder: "rgba(248,113,113,0.45)",
    toastBorder: "rgba(248,113,113,0.55)",
  },
  better: {
    label: "BETTER",
    shortLabel: "Better",
    icon: "⚡",
    color: "#FDE68A",
    bg: "rgba(245,158,11,0.18)",
    border: "rgba(251,191,36,0.48)",
    cardBorder: "rgba(251,191,36,0.45)",
    toastBorder: "rgba(251,191,36,0.55)",
  },
  optimal: {
    label: "OPTIMAL",
    shortLabel: "Optimal",
    icon: "🏆",
    color: "#4ADE80",
    bg: "rgba(63,185,80,0.18)",
    border: "rgba(74,222,128,0.48)",
    cardBorder: "rgba(74,222,128,0.42)",
    toastBorder: "rgba(74,222,128,0.55)",
  },
};

const getComplexityTier = (cx) => {
  if (!cx) return "optimal";
  if (cx.tier === "brute" || cx.tier === "better" || cx.tier === "optimal") return cx.tier;
  return cx.verdict === "improvable" ? "better" : "optimal";
};

const OPTIMAL_COMPLEXITY_MAP = {
  38: { time: "O(n)", space: "O(1)", approach: "Single Pass", hint: "Track `mx = arr[0]` in one loop — no sorting or extra array needed." },
  39: { time: "O(n)", space: "O(1)", approach: "Single Pass", hint: "Maintain `largest` and `secondLargest` together in one pass instead of sorting or two arrays." },
  40: { time: "O(n)", space: "O(1)", approach: "Single Pass", hint: "Check adjacent pairs `arr[i] > arr[(i + 1) % n]` in one pass — no extra copy needed." },
  41: { time: "O(n)", space: "O(1)", approach: "Two Pointers", extraSpaceTier: "brute", hint: "Can you optimize using **Two Pointers**? Keep slow pointer `i` for unique elements and scan with `j` — no `set` or extra `vector` needed!" },
  42: { time: "O(n)", space: "O(1)", approach: "In-place Shift", extraSpaceTier: "brute", hint: "Store `first = arr[0]`, shift elements left by 1 in-place, and put `first` at `arr[n - 1]` — zero extra array!" },
  43: { time: "O(n)", space: "O(1)", approach: "Reversal Algorithm", extraSpaceTier: "brute", hint: "Can you avoid the `temp` array? Use the **Reversal Algorithm**: reverse `[0..k-1]`, `[k..n-1]`, then `[0..n-1]` for `O(1)` space!" },
  44: { time: "O(n)", space: "O(1)", approach: "Two Pointers", extraSpaceTier: "brute", hint: "Can you optimize this to `O(1)` extra space using **Two Pointers**? Place `j` at the first `0`, scan with `i`, and whenever `nums[i] != 0` call `swap(nums[i], nums[j++])` — single pass, no `temp` vector!" },
  45: { time: "O(n)", space: "O(1)", approach: "Single Pass", hint: "Return the index immediately on match in a single scan with `O(1)` space." },
  46: { time: "O(n+m)", space: "O(1)", approach: "Two Pointers", returnsContainer: true, hint: "Since both arrays are sorted, use **Two Pointers** (`i`, `j`) instead of a `set`/`map` to build the result without the `O((n+m) log(n+m))` sort factor." },
  47: { time: "O(n)", space: "O(1)", approach: "XOR / Gauss Sum", extraSpaceTier: "better", hint: "Can you drop the hash array/set? Use **XOR** (`0..n ^ nums[i]`) or **Sum formula** `n*(n+1)/2 - sum` for `O(n)` time and `O(1)` space!" },
  48: { time: "O(n)", space: "O(1)", approach: "Running Streak", hint: "Track `cur` and `best` counters in one pass — no extra array needed." },
  49: { time: "O(n)", space: "O(1)", approach: "XOR", extraSpaceTier: "better", hint: "Can you remove the hash map? XOR all elements (`x ^ x == 0`) to isolate the single element in `O(n)` time and `O(1)` space!" },
  50: { time: "O(n)", space: "O(1)", approach: "Sliding Window", extraSpaceTier: "better", hint: "Since all values are positive, try **Sliding Window / Two Pointers** (`left`, `right`) to avoid `O(n)` prefix map space!" },
  51: { time: "O(n)", space: "O(n)", approach: "Prefix Sum + HashMap", returnsContainer: false, allowExtraSpace: true, hint: "Negatives break sliding window — optimal is **Prefix Sum + `unordered_map`** (store only the first occurrence of each prefix sum)." },
  52: { time: "O(n)", space: "O(n)", approach: "HashMap Lookup", allowExtraSpace: true, returnsContainer: true, hint: "Store seen values in an `unordered_map` and check `target - nums[i]` in `O(1)` average time instead of `O(n²)` nested loops." },
  53: { time: "O(n)", space: "O(1)", approach: "Dutch National Flag", extraSpaceTier: "brute", hint: "Can you sort `0, 1, 2` in one pass with `O(1)` space? Use **Dutch National Flag (3 pointers: `low`, `mid`, `high`)**!" },
  54: { time: "O(n)", space: "O(1)", approach: "Moore's Voting", extraSpaceTier: "better", hint: "Can you optimize from `O(n)` map space to `O(1)`? Use **Moore's Voting Algorithm** (`candidate` + `count`)!" },
  55: { time: "O(n)", space: "O(1)", approach: "Kadane's Algorithm", hint: "Use **Kadane's Algorithm**: keep `cur = max(nums[i], cur + nums[i])` and update `best` in a single `O(1)`-space pass." },
  56: { time: "O(n)", space: "O(1)", approach: "Kadane's with Indices", returnsContainer: true, hint: "Track `start`, `ansStart`, and `ansEnd` inside Kadane's single pass — no nested loops or prefix array needed." },
  57: { time: "O(n)", space: "O(1)", approach: "Greedy Min-So-Far", hint: "Track running `minPrice` and `maxProfit` in one pass — `O(n)` time, `O(1)` space." },
  58: { time: "O(n)", space: "O(n)", approach: "Even/Odd Placement", returnsContainer: true, allowExtraSpace: true, hint: "Build the answer in one pass using `posIdx = 0` and `negIdx = 1` advancing by `2`." },
  59: { time: "O(n)", space: "O(1)", approach: "Pivot + Swap + Reverse", extraSpaceTier: "brute", hint: "Find the rightmost dip `nums[i] < nums[i+1]`, swap with next greater from the right, then reverse the suffix — `O(n)` / `O(1)`!" },
  60: { time: "O(n)", space: "O(1)", approach: "Right-to-Left Max", returnsContainer: true, hint: "Scan right-to-left keeping `maxRight` so every leader is found in `O(n)` instead of `O(n²)`!" },
  61: { time: "O(n)", space: "O(n)", approach: "HashSet Sequence Start", allowExtraSpace: true, hint: "Insert into `unordered_set` and only expand when `x - 1` is absent — drops `O(n log n)` sorting to `O(n)`!" },
  62: { time: "O(n·m)", space: "O(1)", approach: "In-place First Row/Col Markers", extraSpaceTier: "better", hint: "Can you drop the `row`/`col` marker vectors to `O(1)` space? Reuse row `0` and col `0` plus one `col0` flag!" },
  63: { time: "O(n²)", space: "O(1)", approach: "Transpose + Reverse Rows", extraSpaceTier: "brute", hint: "Can you rotate in-place with `O(1)` extra space? **Transpose** the matrix, then **reverse each row** — no extra matrix needed!" },
  64: { time: "O(n·m)", space: "O(1)", approach: "4-Boundary Simulation", returnsContainer: true, hint: "Shrink `top`, `bottom`, `left`, `right` boundaries in-place — no `visited` matrix needed!" },
  65: { time: "O(n)", space: "O(n)", approach: "Prefix Sum + HashMap", allowExtraSpace: true, hint: "Count occurrences of `prefixSum - k` using an `unordered_map` to reduce `O(n²)` nested loops to `O(n)`!" },
  66: { time: "O(n²)", space: "O(1)", approach: "Row-by-Row DP", returnsContainer: true, hint: "Compute each row directly from the previous row (or `C(n, r)` iteratively) in `O(n²)` total work." },
  67: { time: "O(n)", space: "O(1)", approach: "Extended Moore's Voting", returnsContainer: true, extraSpaceTier: "better", hint: "Track **2 candidates** and **2 counts** (Extended Moore's Voting) to eliminate the `unordered_map` space!" },
  68: { time: "O(n²)", space: "O(1)", approach: "Sort + Two Pointers", returnsContainer: true, hint: "Sort once and fix `i`, then use **Two Pointers** (`l`, `r`) while skipping duplicates — drops `O(n³)` and avoids a `set`!" },
  69: { time: "O(n³)", space: "O(1)", approach: "Sort + Two Pointers", returnsContainer: true, hint: "Sort, fix `i` and `j`, then use **Two Pointers** (`l`, `r`) with duplicate skipping and `long long` sum!" },
  70: { time: "O(n)", space: "O(n)", approach: "Prefix Sum + HashMap", allowExtraSpace: true, hint: "Store the first index of each prefix sum in an `unordered_map` to jump from `O(n²)` to `O(n)`." },
  71: { time: "O(n)", space: "O(n)", approach: "Prefix XOR + HashMap", allowExtraSpace: true, hint: "Maintain running `xr` and add `freq[xr ^ k]` from an `unordered_map` for `O(n)` time." },
  72: { time: "O(n log n)", space: "O(1)", approach: "Sort + Single Merge Pass", returnsContainer: true, hint: "Sort intervals by start time and merge overlapping ends in one pass." },
  73: { time: "O(n+m)", space: "O(1)", approach: "Backward Three Pointers / Gap", extraSpaceTier: "better", hint: "Merge from the back (`i`, `j`, `k`) or use the **Gap Method** to achieve `O(1)` extra space!" },
  74: { time: "O(n)", space: "O(1)", approach: "Math Equations / XOR", extraSpaceTier: "better", hint: "Can you avoid the frequency array? Use **Sum & Sum-of-Squares** equations (with `long long`) or **XOR** for `O(1)` space!" },
  75: { time: "O(n log n)", space: "O(n)", approach: "Merge Sort Count", allowExtraSpace: true, hint: "Count cross-inversions during the **Merge Sort** merge step to drop `O(n²)` down to `O(n log n)`." },
  76: { time: "O(n log n)", space: "O(n)", approach: "Merge Sort Two-Pointer Count", allowExtraSpace: true, hint: "Count `nums[i] > 2LL * nums[j]` with a separate two-pointer sweep before merging in **Merge Sort**." },
  77: { time: "O(n)", space: "O(1)", approach: "Prefix/Suffix Product", hint: "Compute running `prefix` and `suffix` products (resetting on `0`) in one `O(1)`-space pass!" },
};

const getTimeRank = (t) => {
  const s = String(t || "").toLowerCase().replace(/\s+/g, "");
  if (s === "o(1)") return 0;
  if (s.includes("log") && !s.includes("nlog") && !s.includes("n*log")) return 1;
  if (/^o\((n|n\+m|v\+e)\)$/.test(s)) return 2;
  if (s.includes("nlog") || s.includes("n·log") || s.includes("logn)")) return 3;
  if (s.includes("n²") || s.includes("n^2") || s.includes("n·m") || s.includes("n*m")) return 4;
  if (s.includes("n³") || s.includes("n^3")) return 5;
  if (s.includes("2^")) return 6;
  return 2;
};

const getSpaceRank = (sp) => {
  const s = String(sp || "").toLowerCase().replace(/\s+/g, "");
  if (s === "o(1)") return 0;
  if (s.includes("log")) return 1;
  if (s.includes("n²") || s.includes("n^2") || s.includes("n·m") || s.includes("n*m")) return 3;
  if (s.includes("n") || s.includes("m") || s.includes("v")) return 2;
  return 0;
};

const extractSolutionBody = (raw) => {
  const c = (raw || "").replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
  const m = c.match(/\bpublic\s*:\s*[^\{]+\{/);
  if (!m) return c;
  const start = m.index + m[0].length;
  let depth = 1;
  let i = start;
  while (i < c.length && depth > 0) {
    if (c[i] === "{") depth++;
    else if (c[i] === "}") depth--;
    i++;
  }
  return c.slice(start, Math.max(start, i - 1));
};

const detectNestedLoops = (body) => {
  let depth = 0;
  const loopDepths = [];
  let maxNest = 0;
  let i = 0;
  while (i < body.length) {
    const slice = body.slice(i);
    const lm = slice.match(/^(?:for|while)\s*\(/);
    if (lm && (i === 0 || !/[a-zA-Z0-9_]/.test(body[i - 1]))) {
      let j = i + lm[0].length - 1;
      let p = 0;
      while (j < body.length) {
        if (body[j] === "(") p++;
        else if (body[j] === ")") { p--; if (p === 0) break; }
        j++;
      }
      let k = j + 1;
      while (k < body.length && /\s/.test(body[k])) k++;
      const nextDepth = loopDepths.length + 1;
      if (nextDepth > maxNest) maxNest = nextDepth;
      if (body[k] === "{") {
        loopDepths.push(depth + 1);
      }
      i = j + 1;
      continue;
    }
    const ch = body[i];
    if (ch === "{") depth++;
    else if (ch === "}") {
      while (loopDepths.length && loopDepths[loopDepths.length - 1] >= depth) {
        loopDepths.pop();
      }
      depth = Math.max(0, depth - 1);
    }
    i++;
  }
  return maxNest;
};

const detectUnusedVars = (body) => {
  const declRe = /\b(?:int|long\s+long|long|size_t|double|float)\s+([a-zA-Z_]\w*)\s*(?:=\s*[^;,]+)?\s*;/g;
  const unused = [];
  let m;
  while ((m = declRe.exec(body)) !== null) {
    const name = m[1];
    if (/^(?:i|j|k|n|m|l|r|low|high|mid|ans|res|result|ret|out)$/i.test(name)) continue;
    // Strip the declaration itself and standalone increments/decrements like `cnt++;`, `++cnt;`, `cnt += 1;`
    const withoutDecl = body.slice(0, m.index) + " " + body.slice(m.index + m[0].length);
    const incRe = new RegExp(`(?:\\b${name}\\s*(?:\\+\\+|--)|(?:\\+\\+|--)\\s*${name}\\b|\\b${name}\\s*[+\\-*/]=\\s*[^;]+)`, "g");
    const stripped = withoutDecl.replace(incRe, "");
    const useRe = new RegExp(`\\b${name}\\b`);
    if (!useRe.test(stripped)) {
      const wasUpdated = incRe.test(withoutDecl);
      unused.push({ name, wasUpdated });
    }
  }
  return unused;
};

const estimateOfflineComplexity = (input = {}) => {
  const opts = typeof input === "string" ? { code: input } : (input || {});
  const { code, problemId } = opts;
  const c = (code || "").replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
  const body = extractSolutionBody(code);
  const loops = [...body.matchAll(/\b(?:for|while)\s*\(/g)].length;
  const maxLoopNest = detectNestedLoops(body);
  const hasSort = /\bsort\s*\(/.test(body);
  const hasNested = maxLoopNest >= 2;
  const hasMid = /\bmid\b/.test(body) && /\bwhile\s*\(/.test(body) && loops <= 2 && !hasNested;
  const hasHash = /\b(?:unordered_map|unordered_set)\s*</.test(body);
  const hasOrderedMap = /\b(?:map|set|multiset|multimap)\s*</.test(body);
  const hasStackQueue = /\b(?:stack|queue|priority_queue|deque)\s*</.test(body);
  const hasLocalVec = /\bvector\s*<[^>]+>\s*[a-zA-Z_]\w*/.test(body);
  const has2DVec = /\bvector\s*<\s*vector\s*</.test(body);
  const hasDp = /\bdp\b/.test(body) || /\bmemo\b/.test(body);
  const hasSwap = /\bswap\s*\(/.test(body);
  const unusedVars = detectUnusedVars(body);

  const meta = problemId != null ? OPTIMAL_COMPLEXITY_MAP[Number(problemId)] : null;
  const retVec = /\b(?:vector|string)\s*(?:<[^>]+>)?\s+[a-zA-Z_]\w*\s*\(/.test(c);
  const isReturningOnlyContainer = Boolean(meta?.returnsContainer || retVec);
  // Count local vectors; if problem returns a vector and user has ONLY 1 named ans/res/out vector, treat as output space.
  const localVecMatches = [...body.matchAll(/\bvector\s*<[^>]+>\s*([a-zA-Z_]\w*)/g)].map(x => x[1]);
  const hasExtraVec = localVecMatches.some(v => !(isReturningOnlyContainer && localVecMatches.length === 1 && /^(?:ans|res|result|out)$/i.test(v)));
  const usesExtraDS = hasHash || hasOrderedMap || hasStackQueue || hasExtraVec;

  // Detect user's actual Time & Space
  let time = "O(n)";
  let space = usesExtraDS ? (has2DVec ? "O(n·m)" : "O(n)") : "O(1)";
  if (hasDp) {
    time = maxLoopNest >= 2 || has2DVec ? "O(n·m)" : "O(n)";
    space = has2DVec ? "O(n·m)" : (usesExtraDS ? "O(n)" : "O(1)");
  } else if (maxLoopNest >= 3) {
    time = "O(n³)";
  } else if (hasNested) {
    time = "O(n²)";
  } else if (hasSort) {
    time = "O(n log n)";
  } else if (hasOrderedMap && loops >= 1) {
    time = "O(n log n)";
  } else if (hasMid) {
    time = "O(log n)";
    space = "O(1)";
  } else if (loops === 0) {
    time = "O(1)";
  }

  // Determine optimal target
  const optimalTime = meta?.time || (hasMid ? "O(log n)" : "O(n)");
  const optimalSpace = meta?.space || (hasDp ? "O(n)" : (isReturningOnlyContainer && meta?.allowExtraSpace ? "O(n)" : "O(1)"));
  const approach = meta?.approach || (hasMid ? "Binary Search" : "Optimal Pass");

  // Compute 3-tier verdict: brute | better | optimal
  const tRank = getTimeRank(time);
  const optTRank = getTimeRank(optimalTime);
  const sRank = getSpaceRank(space);
  const optSRank = getSpaceRank(optimalSpace);

  let tier = "optimal";
  let summary = "";
  let optimizeHint = "";

  if (meta) {
    // Explicit problem-specific check
    const worseTime = tRank - optTRank;
    const worseSpace = sRank - optSRank;

    if (worseTime >= 2) {
      tier = "brute";
      summary = `Your approach runs in **${time}** time (target: **${optimalTime}** / **${optimalSpace}**). This is a brute-force pass that won't scale cleanly for large constraints.`;
      optimizeHint = meta.hint;
    } else if (worseSpace >= 1 && !meta.allowExtraSpace) {
      // Extra space used when optimal is O(1) — e.g. Move Zeros temp vector = BRUTE FORCE!
      const isBruteSpace = meta.extraSpaceTier === "brute" || (hasExtraVec && loops >= 2 && !hasSwap);
      tier = isBruteSpace ? "brute" : "better";
      summary = isBruteSpace
        ? `This is a **brute-force extra-space approach** (\`${time}\` time, \`${space}\` space${loops >= 2 ? `, ${loops} loops` : ""}). An interviewer will expect an **in-place \`${optimalSpace}\` space** solution using **${approach}**.`
        : `Works in \`${time}\` time, but uses **\`${space}\` extra space** (target: **\`${optimalTime}\` / \`${optimalSpace}\`**). One step away from optimal!`;
      optimizeHint = meta.hint;
    } else if (worseTime === 1) {
      tier = "better";
      summary = `Solid **better** approach (\`${time}\` time, \`${space}\` space), but can be tightened to **\`${optimalTime}\` / \`${optimalSpace}\`** using **${approach}**.`;
      optimizeHint = meta.hint;
    } else {
      tier = "optimal";
      summary = `Clean **${approach}** complexity (**\`${time}\`** time, **\`${space}\`** space) — matches the interview-optimal target!`;
    }
  } else {
    // Generic heuristic when problem has no entry in OPTIMAL_COMPLEXITY_MAP
    if (hasNested && !hasDp) {
      tier = "brute";
      summary = "Nested loops detected (**brute force**). Check if **HashMap**, **Two Pointers**, **Prefix Sum**, or **Binary Search** can bring time down to `O(n)` or `O(n log n)`.";
      optimizeHint = "Ask yourself: can you precompute/hash the inner loop lookup, or move two pointers monotonically instead of restarting inside the loop?";
    } else if (hasDp && has2DVec) {
      tier = "better";
      summary = "DP solution accepted! For interviews, explain how to space-optimize the 2D table down to a 1D rolling array or two variables.";
      optimizeHint = "Since each row usually depends only on the previous row, replace `dp[i][j]` with `prev[]` and `cur[]`.";
    } else if (hasSort) {
      tier = "better";
      summary = "Uses sorting (`O(n log n)`). Strong general approach — check if a single `O(n)` pass, counting, or `unordered_set` beats sorting.";
      optimizeHint = "Verify whether you truly need global order or just frequency / min-max / membership checks.";
    } else if (hasMid) {
      tier = "optimal";
      summary = "Logarithmic **Binary Search** with `O(1)` extra space — interview favorite!";
    } else if (hasExtraVec && !isReturningOnlyContainer) {
      tier = "better";
      summary = `Linear \`${time}\` time, but allocates an extra vector (**\`O(n)\` space**). Check if you can do this **in-place** in \`O(1)\` space.`;
      optimizeHint = "Can you solve it with **Two Pointers**, swapping, or prefix state variables instead of copying into a `temp` vector?";
    } else if (hasHash && !isReturningOnlyContainer && loops >= 1) {
      tier = "optimal";
      summary = `Linear **\`${time}\`** time using hashing (\`${space}\` space). Mention in interviews whether an in-place \`O(1)\` space trick applies.`;
    } else {
      tier = "optimal";
      summary = `Clean linear solution (**\`${time}\`** time, **\`${space}\`** space) — solid interview baseline!`;
    }
  }

  let cleanupNote = "";
  if (unusedVars.length > 0) {
    const names = unusedVars.slice(0, 3).map(v => `\`${v.name}\``).join(", ");
    const updated = unusedVars.some(v => v.wasUpdated);
    cleanupNote = `Unused variable ${names}${updated ? " (updated inside loop but never read)" : ""} — remove it for cleaner interview code.`;
  } else if (tier !== "optimal" && loops >= 3 && !hasNested) {
    cleanupNote = `Uses ${loops} sequential passes — optimal **${approach}** can usually finish in a single pass.`;
  }

  const verdict = tier === "optimal" ? "optimal" : "improvable";
  const followup = meta && tier !== "optimal"
    ? `Now try writing the **${approach}** version (\`${optimalTime}\` time, \`${optimalSpace}\` space) without looking at hints!`
    : "Can you explain the worst-case edge case and how this behaves for huge inputs (n = 10⁶)?";

  return {
    source: "offline",
    tier,
    verdict,
    time,
    space,
    optimalTime,
    optimalSpace,
    approach,
    summary,
    optimizeHint,
    cleanupNote,
    followup,
  };
};

const requestComplexityReview = async ({ cfg, problemId, problemName, problemHint, code }) => {
  const baseline = estimateOfflineComplexity({ code, problemId, problemName });
  const key = (cfg?.geminiApiKey || "").trim();
  if (!key) return { ...baseline, needsKey: true };

  const chosenModel = (cfg?.geminiModel || "auto").trim();
  const prompt = [
    "You are a strict Striver/FAANG senior interview coach. Classify the Time & Space Complexity of this ACCEPTED C++ solution.",
    "Be STRICT with tiers — DO NOT call brute-force extra-space or nested-loop code 'optimal'!",
    "- tier: 'brute' (e.g. extra temp array when O(1) Two Pointers exists, or nested loops when O(n)/O(n log n) exists), 'better' (good step up like HashMap/sorting when O(1) or O(n) exists), or 'optimal' (matches true interview optimal TC & SC).",
    "Reply STRICT JSON ONLY with keys: tier ('brute'|'better'|'optimal'), time (short e.g. 'O(n)'), space (short e.g. 'O(n)'), optimalTime (short), optimalSpace (short), approach (short name e.g. 'Two Pointers'), summary (1-2 crisp Hinglish/English sentences — no full code), optimizeHint (1 actionable nudge toward the optimal approach like 'Can you optimize using Two Pointers?...', empty string if already optimal), cleanupNote (note unused vars/redundant loops if any, else empty string), followup (1 sharp interview follow-up question).",
    `Problem: ${problemName}`,
    problemHint ? `Task: ${problemHint}` : "",
    baseline.optimalTime ? `Known Optimal Target: ${baseline.optimalTime} time, ${baseline.optimalSpace} space (${baseline.approach})` : "",
    `Accepted C++ Code:\n${(code || "").slice(0, 3500)}`,
  ].filter(Boolean).join("\n\n");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18000);
  try {
    let candidates = [];
    if (chosenModel && chosenModel !== "auto") candidates.push(chosenModel);
    const fastDefaults = ["gemini-2.5-flash-lite", "gemini-2.0-flash", "gemini-flash-latest", "gemini-2.5-flash"];
    const cached = loadGeminiModelCache(key);
    for (const m of (cached.length ? cached : fastDefaults)) {
      if (!candidates.includes(m)) candidates.push(m);
    }

    const callModel = async (model, { useThinking = true, useJsonMime = true } = {}) => {
      const genCfg = { temperature: 0.2, maxOutputTokens: 550 };
      if (useJsonMime) genCfg.responseMimeType = "application/json";
      if (useThinking && /^gemini-2\.5/i.test(model)) genCfg.thinkingConfig = { thinkingBudget: 0 };
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
      return fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: genCfg }),
      });
    };

    let resData = null;
    let lastErr = "No working Gemini model found";
    let usedModel = "";

    for (let i = 0; i < Math.min(candidates.length, 5); i++) {
      const model = candidates[i];
      let res = await callModel(model);
      if (res.status === 400) {
        const eb = await res.json().catch(() => ({}));
        const em = eb?.error?.message || "";
        if (/thinking/i.test(em)) {
          res = await callModel(model, { useThinking: false, useJsonMime: true });
        } else if (/responseMimeType|json|mime/i.test(em)) {
          res = await callModel(model, { useThinking: false, useJsonMime: false });
        } else {
          lastErr = `Gemini HTTP 400: ${em.slice(0, 90)}`;
          if (!/model/i.test(em)) break;
          continue;
        }
      }
      if (res.ok) {
        resData = await res.json();
        usedModel = model;
        saveGeminiModelCache(key, [model, ...candidates.filter(m => m !== model)]);
        break;
      }
      const errBody = await res.json().catch(() => ({}));
      const errMsg = errBody?.error?.message || `HTTP ${res.status}`;
      lastErr = `Gemini HTTP ${res.status}: ${errMsg.slice(0, 90)}`;
      if (![404, 429, 500, 503, 504].includes(res.status)) break;
      if (res.status === 404 && !cached.length) {
        const fresh = await discoverGeminiModels(key, controller.signal).catch(() => []);
        for (const m of fresh) if (!candidates.includes(m)) candidates.push(m);
      }
    }

    if (!resData) return { ...baseline, apiError: `${lastErr} — showing smart offline analysis.` };
    const raw = (resData?.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("\n").trim();
    const cleaned = raw.replace(/^```(?:json)?\s*/i, "").replace(/```$/, "").trim();
    const match = cleaned.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(match ? match[0] : cleaned);

    const aiTier = ["brute", "better", "optimal"].includes(parsed.tier)
      ? parsed.tier
      : (parsed.verdict === "improvable" ? "better" : baseline.tier);
    const verdict = aiTier === "optimal" ? "optimal" : "improvable";
    return {
      source: "gemini",
      model: usedModel,
      tier: aiTier,
      verdict,
      time: String(parsed.time || baseline.time).slice(0, 24),
      space: String(parsed.space || baseline.space).slice(0, 24),
      optimalTime: String(parsed.optimalTime || baseline.optimalTime).slice(0, 24),
      optimalSpace: String(parsed.optimalSpace || baseline.optimalSpace).slice(0, 24),
      approach: String(parsed.approach || baseline.approach).slice(0, 40),
      summary: String(parsed.summary || baseline.summary),
      optimizeHint: aiTier === "optimal" ? "" : String(parsed.optimizeHint || baseline.optimizeHint || ""),
      cleanupNote: String(parsed.cleanupNote || baseline.cleanupNote || ""),
      followup: parsed.followup ? String(parsed.followup) : baseline.followup,
    };
  } catch (err) {
    const reason = err?.name === "AbortError" ? "Request timed out" : (err?.message ? String(err.message).slice(0, 80) : "Invalid AI response");
    return { ...baseline, apiError: `${reason} — showing smart offline analysis.` };
  } finally {
    clearTimeout(timer);
  }
};

const downloadDailyReminderIcs = (hour = 20, minute = 0) => {
  const now = new Date();
  const y = now.getFullYear();
  const mo = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const hh = String(hour).padStart(2, "0");
  const mm = String(minute).padStart(2, "0");
  const endHh = String((hour + 1) % 24).padStart(2, "0");
  const stamp = `${y}${mo}${d}T${hh}${mm}00`;
  const endStamp = `${y}${mo}${d}T${endHh}${mm}00`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//A2Z Revision Hub//Daily DSA//EN",
    "BEGIN:VEVENT",
    `UID:a2z-daily-dsa-${Date.now()}@local`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${stamp}`,
    `DTEND:${endStamp}`,
    "RRULE:FREQ=DAILY",
    "SUMMARY:A2Z DSA Practice — Keep the Streak Alive",
    "DESCRIPTION:One placement can change generations. Complete at least 1 problem or 2 revisions in A2Z Revision Hub!",
    "BEGIN:VALARM",
    "TRIGGER:-PT10M",
    "ACTION:DISPLAY",
    "DESCRIPTION:A2Z DSA Practice starts in 10 minutes!",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "a2z-daily-dsa-reminder.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const getTimeLeftToday = () => {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  const mins = Math.max(0, Math.floor((end - now) / 60000));
  return { h: Math.floor(mins / 60), m: mins % 60 };
};

// ════════════════════════════════════════════════════════════════════════════
// DASHBOARD
// ════════════════════════════════════════════════════════════════════════════
function Dashboard({ profile, progress, activity, restores, skippedDays, onSkipToday, onUndoSkipToday, onRestore, settings, onSetDailyGoal, onNavigate, onImport, onSelectProblem, onQuickPractice, onPracticeTag }) {
  const solved = ALL_PROBLEMS.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;
  const total = ALL_PROBLEMS.length;
  const pct = total > 0 ? Math.round((solved / total) * 100) : 0;
  const easy = ALL_PROBLEMS.filter(p => p.difficulty === "Easy");
  const medium = ALL_PROBLEMS.filter(p => p.difficulty === "Medium");
  const hard = ALL_PROBLEMS.filter(p => p.difficulty === "Hard");
  const eS = easy.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;
  const mS = medium.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;
  const hS = hard.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;
  const today = todayKey();
  const solvedToday = Object.values(progress).filter(v => v.lastSolved === today).length;
  const revisedToday = Object.values(progress).filter(v => (v.revisionHistory || []).some(r => r.done && r.doneDate === today)).length;
  const plan = useMemo(() => computePlan(progress, skippedDays, today), [progress, skippedDays, today]);
  const GOAL = plan.active && !plan.isSkippedToday ? plan.todayTarget : settings.dailyGoal;
  const streak = computeStreak(activity, restores);
  const records = useMemo(() => computePersonalRecords(activity, restores), [activity, restores]);
  const milestone = getMilestoneData(solved);
  const firstName = (profile?.name || "Coder").split(" ")[0];
  const [showAllRevs, setShowAllRevs] = useState(false);
  const [timeLeft, setTimeLeft] = useState(getTimeLeftToday);
  useEffect(() => {
    const iv = setInterval(() => setTimeLeft(getTimeLeftToday()), 60000);
    return () => clearInterval(iv);
  }, []);

  // Smart Priority Revision Queue: oldest overdue + mistake-tagged first!
  const revQueue = useMemo(() => {
    return [...plan.revDue].sort((a, b) => {
      const aDue = (progress[a.id]?.revisionHistory || []).find(r => !r.done && r.dueDate <= today)?.dueDate || today;
      const bDue = (progress[b.id]?.revisionHistory || []).find(r => !r.done && r.dueDate <= today)?.dueDate || today;
      if (aDue !== bDue) return aDue < bDue ? -1 : 1;
      return (progress[b.id]?.mistakeTags?.length || 0) - (progress[a.id]?.mistakeTags?.length || 0);
    });
  }, [plan.revDue, progress, today]);

  // Top 3 Weak Mistakes Analytics
  const topMistakes = useMemo(() => {
    const map = {};
    ALL_PROBLEMS.forEach(p => {
      const mt = progress[p.id]?.mistakeTags || [];
      mt.forEach(tag => {
        if (!tag) return;
        if (!map[tag]) map[tag] = { tag, problems: [] };
        if (!map[tag].problems.some(x => x.id === p.id)) map[tag].problems.push(p);
      });
    });
    return Object.values(map).sort((a, b) => b.problems.length - a.problems.length).slice(0, 3);
  }, [progress]);

  // Weekly Consistency Scorecard (last 7 days)
  const weekly = useMemo(() => {
    const days = [];
    let activeDays = 0;
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = toKey(d);
      const count = activity[key] || 0;
      if (count > 0) activeDays++;
      days.push({ key, label: d.toLocaleDateString("en-US", { weekday: "short" }).slice(0, 1), count, isToday: i === 0 });
    }
    const sum = computeSummary(progress, activity, 7);
    const grade = activeDays >= 7 ? "S" : activeDays >= 6 ? "A" : activeDays >= 4 ? "B" : activeDays >= 2 ? "C" : "D";
    const gradeColor = { S: "#FCD34D", A: "#4ADE80", B: "#67E8F9", C: "#C4B5FD", D: "#FCA5A5" }[grade];
    return { days, activeDays, solved: sum.solvedCount, revised: sum.revisedCount, grade, gradeColor };
  }, [activity, progress]);

  const daySecured = solvedToday >= 1 || revisedToday >= 2;
  const visibleRevs = showAllRevs ? revQueue : revQueue.slice(0, 3);

  const solvedCount = useCountUp(solved, 1000, true);
  const todayCount = useCountUp(solvedToday, 800, true);
  const revisedCount = useCountUp(revisedToday, 800, true);
  const streakCount = useCountUp(streak, 800, true);

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 1440, margin: "0 auto" }}>
      {/* ── Command Hero Banner ── */}
      <motion.div
        variants={fadeSlideUp}
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 18,
          padding: "22px 24px",
          background: "linear-gradient(125deg, rgba(24,20,48,0.92) 0%, rgba(12,18,30,0.94) 55%, rgba(10,30,38,0.9) 100%)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderTopColor: "rgba(255,255,255,0.18)",
          boxShadow: "0 20px 45px -24px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
          flexWrap: "wrap",
        }}
      >
        <div aria-hidden="true" style={{ position: "absolute", top: -50, left: "30%", width: 260, height: 140, background: "radial-gradient(ellipse, rgba(139,92,246,0.22), transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
            <span style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4ADE80", background: "rgba(63,185,80,0.14)", border: "1px solid rgba(63,185,80,0.35)", padding: "3px 9px", borderRadius: 99 }}>
              ● {milestone.current ? `${milestone.current.emoji} ${milestone.current.label}` : "🚀 A2Z GRIND"}
            </span>
            <span style={{ fontSize: 11, color: "#94A3B8", fontFamily: "'JetBrains Mono', monospace" }}>
              {profile?.goal || "Crack Placements"}
            </span>
          </div>
          <h1 style={{ fontSize: "clamp(22px, 2.5vw, 29px)", fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.03em", margin: 0, lineHeight: 1.2 }}>
            Welcome back, <span style={{ background: "linear-gradient(90deg, #C4B5FD, #67E8F9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{firstName}</span>
          </h1>
          <p style={{ fontSize: 13, color: "#94A3B8", marginTop: 4 }}>
            {plan.active && !plan.isSkippedToday
              ? (plan.remainingToday === 0 ? "Daily target complete — bonus problems put you ahead!" : `${plan.remainingToday} problem${plan.remainingToday === 1 ? "" : "s"} left to hit today’s target.`)
              : plan.isSkippedToday ? "Rest day active. Come back stronger tomorrow!" : "Stay consistent and trust the process."}
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginTop: 9 }}>
            <span style={{
              fontSize: 11, fontWeight: 800, padding: "3px 10px", borderRadius: 99,
              fontFamily: "'JetBrains Mono', monospace",
              color: daySecured ? "#4ADE80" : "#FDE68A",
              background: daySecured ? "rgba(63,185,80,0.16)" : "rgba(245,158,11,0.14)",
              border: `1px solid ${daySecured ? "rgba(74,222,128,0.45)" : "rgba(251,191,36,0.38)"}`,
            }}>
              {daySecured ? "✅ Day Secured · Streak Safe" : `⏳ ${timeLeft.h}h ${timeLeft.m}m left · Min: 1 solve or 2 rev`}
            </span>
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 1, display: "flex", gap: 9, flexWrap: "wrap", alignItems: "center" }}>
          <GlowButton variant="purple" onClick={() => onNavigate("plan")}>🎯 Open Plan →</GlowButton>
          <GlowButton variant="green" onClick={() => {
            const firstNext = ALL_PROBLEMS.find(p => ALL_JUDGES[p.id] && !["Solved", "Revised"].includes(progress[p.id]?.status)) || ALL_PROBLEMS.find(p => ALL_JUDGES[p.id]);
            if (firstNext) onSelectProblem(firstNext);
          }}>
            ⚡ Solve Next (C++ IDE)
          </GlowButton>
          <GlowButton variant="ghost" onClick={onQuickPractice}>🎲 Quick 5</GlowButton>
        </div>
      </motion.div>

      {/* ── Bento Row 1: Overall Progress + Striver Poster ── */}
      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1.08fr 0.92fr", gap: 16 }}>
        <Card maxTilt={4} glowColor="rgba(56,189,248,0.2)">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <SectionTitle style={{ marginBottom: 0 }}>⚡ Overall Mastery</SectionTitle>
            <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: "#67E8F9", background: "rgba(34,211,238,0.12)", border: "1px solid rgba(34,211,238,0.3)", padding: "2px 8px", borderRadius: 99 }}>
              {solvedCount}/{total}
            </span>
          </div>
          <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
            <RadialRing pct={pct} size={160} animate />
            <div style={{ flex: 1, minWidth: 180, display: "flex", flexDirection: "column", gap: 11 }}>
              {[
                { label: "Easy", s: eS, t: easy.length, color: "#3FB950" },
                { label: "Medium", s: mS, t: medium.length, color: "#E3B341" },
                { label: "Hard", s: hS, t: hard.length, color: "#F85149" },
              ].map(x => (
                <div key={x.label} style={{ padding: "8px 11px", borderRadius: 10, background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 12, color: x.color, fontWeight: 700 }}>{x.label}</span>
                    <span style={{ fontSize: 11.5, color: "#CBD5E1", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>{x.s} <span style={{ color: "#64748B" }}>/ {x.t}</span></span>
                  </div>
                  <ProgressBar value={x.s} max={x.t} color={x.color} height={6} animate />
                </div>
              ))}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5, gap: 8 }}>
                  <span style={{ fontSize: 12, color: "#94A3B8", fontWeight: 600 }}>{plan.active && !plan.isSkippedToday ? "Plan Target" : "Daily Goal"}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button onClick={() => onSetDailyGoal(GOAL - 1)} disabled={plan.active && !plan.isSkippedToday} style={{ opacity: plan.active && !plan.isSkippedToday ? 0.3 : 1, width: 22, height: 22, borderRadius: 6, border: "1px solid #30363D", background: "#161B22", color: "#E2E8F0", fontSize: 12, fontWeight: 700, cursor: plan.active && !plan.isSkippedToday ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}>−</button>
                    <span style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: "#C4B5FD", minWidth: 42, textAlign: "center", fontWeight: 700 }}>{solvedToday} / {GOAL}</span>
                    <button onClick={() => onSetDailyGoal(GOAL + 1)} disabled={plan.active && !plan.isSkippedToday} style={{ opacity: plan.active && !plan.isSkippedToday ? 0.3 : 1, width: 22, height: 22, borderRadius: 6, border: "1px solid #30363D", background: "#161B22", color: "#E2E8F0", fontSize: 12, fontWeight: 700, cursor: plan.active && !plan.isSkippedToday ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}>+</button>
                  </div>
                </div>
                <ProgressBar value={solvedToday} max={Math.max(GOAL, 1)} color="#A78BFA" height={6} animate />
              </div>
            </div>
          </div>
        </Card>

        <MotivationCard />
      </div>

      {/* ── Challenge Plan Command Card ── */}
      <PlanDashboardCard plan={plan} onNavigate={onNavigate} onSkipToday={onSkipToday} onUndoSkipToday={onUndoSkipToday} />

      {/* ── 4-Column KPI Stat Cards ── */}
      <div className="kpi-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 13 }}>
        {[
          { icon: "🔥", label: "Current Streak", val: `${streakCount}d`, sub: streak > 0 ? "Keep it alive" : "Start today", color: "#F59E0B", glow: "rgba(245,158,11,0.22)" },
          { icon: "✓", label: "Solved Today", val: todayCount, sub: `Target: ${GOAL}`, color: "#4ADE80", glow: "rgba(74,222,128,0.22)" },
          { icon: "✦", label: "Revised Today", val: revisedCount, sub: `${revQueue.length} due now`, color: "#C4B5FD", glow: "rgba(196,181,253,0.22)" },
          { icon: "🏆", label: "Best Day", val: records.bestCount, sub: `Longest: ${records.longestStreak}d`, color: "#FCD34D", glow: "rgba(252,211,77,0.22)" },
        ].map(({ icon, label, val, sub, color, glow }) => (
          <Card key={label} maxTilt={6} glowColor={glow} style={{ padding: "16px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontSize: 10.5, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</span>
              <span style={{ width: 30, height: 30, borderRadius: 9, background: `${color}1C`, border: `1px solid ${color}38`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, color, boxShadow: `0 0 14px ${glow}` }}>{icon}</span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, color, fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.1 }}>{val}</div>
            <div style={{ fontSize: 11.5, color: "#64748B", marginTop: 5, fontWeight: 500 }}>{sub}</div>
          </Card>
        ))}
      </div>

      {/* ── Full-Width Revision Due Today Spotlight (Replaced Topic Mastery) ── */}
      <Card
        tilt={false}
        glowColor="rgba(167,139,250,0.22)"
        style={{
          border: revQueue.length > 0 ? "1px solid rgba(167,139,250,0.34)" : "1px solid rgba(255,255,255,0.08)",
          background: revQueue.length > 0
            ? "linear-gradient(155deg, rgba(30,20,56,0.72) 0%, rgba(12,17,27,0.94) 100%)"
            : "linear-gradient(155deg, rgba(16,22,32,0.88) 0%, rgba(11,15,23,0.92) 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
          <div>
            <SectionTitle style={{ marginBottom: 3, color: revQueue.length > 0 ? "#DDD6FE" : "#9BA3AE" }}>🔁 Revision Due Today</SectionTitle>
            <div style={{ fontSize: 12, color: "#94A3B8" }}>
              {revQueue.length === 0
                ? "Spaced repetition queue is clear — keep solving new problems!"
                : `${revQueue.length} problem${revQueue.length === 1 ? "" : "s"} waiting for active recall to lock into long-term memory.`}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            {revQueue.length > 3 && (
              <GlowButton variant={showAllRevs ? "purple" : "ghost"} size="sm" onClick={() => setShowAllRevs(v => !v)}>
                {showAllRevs ? "Top 3 Priority" : `Show All (${revQueue.length})`}
              </GlowButton>
            )}
            <span style={{ fontSize: 11.5, fontFamily: "'JetBrains Mono', monospace", background: revQueue.length > 0 ? "rgba(167,139,250,.22)" : "rgba(63,185,80,.16)", border: `1px solid ${revQueue.length > 0 ? "rgba(167,139,250,.45)" : "rgba(74,222,128,.35)"}`, color: revQueue.length > 0 ? "#EDE9FE" : "#4ADE80", padding: "4px 11px", borderRadius: 99, fontWeight: 800 }}>
              {revQueue.length === 0 ? "✓ ALL CAUGHT UP" : `${revQueue.length} DUE NOW`}
            </span>
          </div>
        </div>

        {revQueue.length === 0 ? (
          <div style={{ padding: "26px 16px", borderRadius: 12, background: "rgba(63,185,80,0.06)", border: "1px dashed rgba(74,222,128,0.28)", textAlign: "center", color: "#86EFAC", fontSize: 13.5, fontWeight: 600 }}>
            🔥 Zero revisions due today. Solve today’s target to stay ahead!
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: 11, maxHeight: showAllRevs ? 460 : "none", overflowY: showAllRevs ? "auto" : "visible", paddingRight: showAllRevs ? 4 : 0 }}>
            {visibleRevs.map(p => {
              const dueItem = (progress[p.id]?.revisionHistory || []).find(r => !r.done && r.dueDate <= today);
              const isOverdue = dueItem && dueItem.dueDate < today;
              const diffCol = DC(p.difficulty);
              const cx = progress[p.id]?.complexity;
              return (
                <div
                  key={p.id}
                  onClick={() => onSelectProblem(p)}
                  className="topic-card"
                  style={{
                    padding: "13px 14px",
                    borderRadius: 12,
                    background: "rgba(15,20,30,0.9)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderLeft: `3px solid ${isOverdue ? "#F87171" : "#A78BFA"}`,
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 700, color: "#F1F5F9", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: "#8B949E", marginTop: 2 }}>{p.subtopicTitle}</div>
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 800, padding: "2px 7px", borderRadius: 99, color: isOverdue ? "#FCA5A5" : "#C4B5FD", background: isOverdue ? "rgba(248,81,73,0.16)" : "rgba(167,139,250,0.16)", border: `1px solid ${isOverdue ? "rgba(248,81,73,0.35)" : "rgba(167,139,250,0.35)"}`, whiteSpace: "nowrap" }}>
                      {isOverdue ? "OVERDUE" : dueItem ? `REV ${dueItem.stage}` : "DUE"}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                      <span style={{ width: 7, height: 7, borderRadius: "50%", background: diffCol }} />
                      <span style={{ fontSize: 11, fontWeight: 700, color: diffCol }}>{p.difficulty}</span>
                      {cx?.time && (() => {
                        const tm = COMPLEXITY_TIER_META[getComplexityTier(cx)];
                        return (
                          <span style={{ fontSize: 10, fontWeight: 800, fontFamily: "'JetBrains Mono', monospace", padding: "1px 6px", borderRadius: 5, color: tm.color, background: tm.bg, border: `1px solid ${tm.border}` }}>
                            {tm.icon} {cx.time}/{cx.space}
                          </span>
                        );
                      })()}
                      <NotesIndicator progress={progress} problemId={p.id} />
                    </div>
                    <LinkPills p={p} compact />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* ── Bento Row: Top 3 Weak Mistakes + Weekly Consistency Scorecard ── */}
      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card tilt={false}>
          <SectionTitle style={{ marginBottom: 4 }}>🎯 Your Top 3 Weak Mistakes</SectionTitle>
          <p style={{ fontSize: 11.5, color: "#8B949E", marginBottom: 12 }}>Auto-logged when you hit errors or ask AI Hints. Click Practice to crush them!</p>
          {topMistakes.length === 0 ? (
            <div style={{ padding: "22px 14px", borderRadius: 11, background: "rgba(63,185,80,0.06)", border: "1px dashed rgba(74,222,128,0.28)", textAlign: "center", fontSize: 12.5, color: "#86EFAC", fontWeight: 600 }}>
              ✨ Zero repeated mistakes logged yet — solve problems or click AI Hints to build your personal mistake notebook!
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {topMistakes.map(({ tag, problems }) => {
                const st = MISTAKE_STYLE(tag);
                const maxCnt = Math.max(topMistakes[0]?.problems.length || 1, 1);
                return (
                  <div key={tag} style={{ padding: "10px 12px", borderRadius: 11, background: "rgba(15,20,30,0.9)", border: "1px solid rgba(255,255,255,0.07)", display: "flex", flexDirection: "column", gap: 7 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                        <span style={{ fontSize: 11.5, fontWeight: 800, color: st.color, background: st.bg, border: `1px solid ${st.color}45`, padding: "2px 8px", borderRadius: 99 }}>{tag}</span>
                        <span style={{ fontSize: 11.5, fontFamily: "'JetBrains Mono', monospace", color: "#CBD5E1", fontWeight: 700 }}>{problems.length}</span>
                      </div>
                      <GlowButton variant="ghost" size="sm" onClick={() => onPracticeTag?.(tag, problems)}>🔁 Practice</GlowButton>
                    </div>
                    <ProgressBar value={problems.length} max={maxCnt} color={st.color} height={5} />
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                      {problems.slice(0, 3).map(p => (
                        <button key={p.id} onClick={() => onSelectProblem(p)}
                          style={{ fontSize: 10.5, padding: "2px 7px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.04)", color: "#CBD5E1", cursor: "pointer", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {p.name}
                        </button>
                      ))}
                      {problems.length > 3 && <span style={{ fontSize: 10.5, color: "#64748B", alignSelf: "center" }}>+{problems.length - 3} more</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        <Card tilt={false}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
            <div>
              <SectionTitle style={{ marginBottom: 3 }}>📅 Weekly Consistency</SectionTitle>
              <div style={{ fontSize: 11.5, color: "#8B949E" }}>Last 7 days active habit score</div>
            </div>
            <div style={{ width: 42, height: 42, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 900, fontFamily: "'JetBrains Mono', monospace", color: weekly.gradeColor, background: `${weekly.gradeColor}1C`, border: `1px solid ${weekly.gradeColor}55` }}>
              {weekly.grade}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6, marginBottom: 14 }}>
            {weekly.days.map(d => (
              <div key={d.key} title={`${d.key}: ${d.count} actions`}
                style={{
                  textAlign: "center", padding: "9px 4px", borderRadius: 10,
                  background: d.count > 0 ? "rgba(63,185,80,0.18)" : "rgba(255,255,255,0.03)",
                  border: d.isToday ? "1px solid rgba(167,139,250,0.65)" : d.count > 0 ? "1px solid rgba(74,222,128,0.4)" : "1px solid rgba(255,255,255,0.06)",
                }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: d.isToday ? "#DDD6FE" : "#64748B", marginBottom: 4 }}>{d.label}</div>
                <div style={{ fontSize: 12, fontWeight: 900, fontFamily: "'JetBrains Mono', monospace", color: d.count > 0 ? "#4ADE80" : "#475569" }}>{d.count > 0 ? d.count : "·"}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#CBD5E1", marginBottom: 6, fontFamily: "'JetBrains Mono', monospace" }}>
            <span><b style={{ color: "#4ADE80" }}>{weekly.activeDays}/7</b> active days</span>
            <span><b style={{ color: "#67E8F9" }}>{weekly.solved}</b> solved · <b style={{ color: "#C4B5FD" }}>{weekly.revised}</b> rev</span>
          </div>
          <ProgressBar value={weekly.activeDays} max={7} color={weekly.activeDays >= 6 ? "#4ADE80" : "#A78BFA"} height={6} />

          <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 11, color: "#64748B" }}>Daily habit nudge:</span>
            <GlowButton variant="cyan" size="sm" onClick={() => downloadDailyReminderIcs(20, 0)}>⏰ Daily 8 PM Calendar (.ics)</GlowButton>
          </div>
        </Card>
      </div>

      {/* ── Bento Row 2: Summary + Personal Records ── */}
      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 16 }}>
        <SummaryCard progress={progress} activity={activity} />
        <PersonalRecordsCard activity={activity} restores={restores} />
      </div>

      <DangerZoneCard progress={progress} onSelectProblem={onSelectProblem} />

      {/* ── Heatmap ── */}
      <Card tilt={false}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <SectionTitle style={{ marginBottom: 0 }}>🟩 Activity Heatmap — Last 6 Months</SectionTitle>
        </div>
        <GithubHeatmap activity={activity} plan={plan} />
      </Card>

      {/* ── Bottom Row: Streak Restore + Backup ── */}
      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <StreakRestoreCard activity={activity} restores={restores} onRestore={onRestore} />
        <Card>
          <SectionTitle style={{ marginBottom: 4 }}>💾 Local Backup</SectionTitle>
          <p style={{ fontSize: 12, color: "#8B949E", marginBottom: 12 }}>Saves progress, C++ code, skipped days & profile.</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <GlowButton variant="purple" size="sm" onClick={() => exportProgress(progress, activity, restores, skippedDays, settings, profile)}>
              ⬇ Export JSON
            </GlowButton>
            <label className="glow-btn" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 9, fontSize: 11.5, fontWeight: 700, cursor: "pointer", border: "1px solid rgba(255,255,255,0.14)", background: "rgba(255,255,255,0.06)", color: "#E6EDF3" }}>
              ⬆ Import JSON
              <input type="file" accept="application/json" style={{ display: "none" }} onChange={e => { const f = e.target.files?.[0]; if (f) onImport(f); e.target.value = ""; }} />
            </label>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// ROADMAP
// ════════════════════════════════════════════════════════════════════════════
function Roadmap({ progress, onSelectProblem }) {
  const initExp = {};
  SHEET.forEach(st => {
    initExp[st.stepId] = true;
    st.subtopics.forEach(sub => { initExp[sub.id] = false; });
  });
  const [exp, setExp] = useState(initExp);
  const toggle = id => setExp(e => ({ ...e, [id]: !e[id] }));

  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: "#FFFFFF", marginBottom: 4, letterSpacing: "-0.02em" }}>A2Z DSA Roadmap</h2>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
        <p style={{ fontSize: 13, color: "#94A3B8", margin: 0 }}>Follow Striver’s A2Z DSA sheet step by step.</p>
        <div style={{ display: "flex", gap: 8, fontFamily: "'JetBrains Mono', monospace", fontSize: 11.5 }}>
          <span style={{ padding: "3px 9px", borderRadius: 99, background: "rgba(63,185,80,0.14)", border: "1px solid rgba(74,222,128,0.3)", color: "#4ADE80", fontWeight: 700 }}>
            {ALL_PROBLEMS.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length} Solved
          </span>
          <span style={{ padding: "3px 9px", borderRadius: 99, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "#CBD5E1", fontWeight: 700 }}>
            {ALL_PROBLEMS.length} Total
          </span>
          <GlowButton variant="ghost" size="sm" onClick={() => {
            const next = {};
            SHEET.forEach(st => { next[st.stepId] = true; st.subtopics.forEach(sub => { next[sub.id] = true; }); });
            setExp(next);
          }}>Expand All</GlowButton>
          <GlowButton variant="ghost" size="sm" onClick={() => {
            const next = {};
            SHEET.forEach(st => { next[st.stepId] = false; st.subtopics.forEach(sub => { next[sub.id] = false; }); });
            setExp(next);
          }}>Collapse All</GlowButton>
        </div>
      </div>
      {SHEET.map((step, si) => {
        const allP = step.subtopics.flatMap(s => s.problems);
        const sv = allP.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;
        const tot = allP.length;
        const open = exp[step.stepId];
        return (
          <div key={step.stepId} style={{ border: "1px solid rgba(255,255,255,0.075)", borderRadius: 14, overflow: "hidden", background: "rgba(13,17,24,0.95)", marginBottom: 11, boxShadow: "0 8px 24px -14px rgba(0,0,0,0.55)" }}>
            <button onClick={() => toggle(step.stepId)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, fontFamily: "monospace", flexShrink: 0, background: `${step.color}1C`, color: step.color, border: `1px solid ${step.color}42`, boxShadow: `0 0 14px ${step.color}20` }}>{si + 1}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#E6EDF3", display: "inline-flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>{step.stepTitle}{step.stepId === "step3" && <span style={{ fontSize: 10, fontWeight: 800, color: "#4ADE80", background: "rgba(63,185,80,.14)", border: "1px solid rgba(63,185,80,.35)", padding: "1px 7px", borderRadius: 99, letterSpacing: "0.06em" }}>⚡ C++ JUDGE BETA</span>}</span>
                  <span style={{ fontSize: 12, fontFamily: "monospace", fontWeight: 700, color: step.color, flexShrink: 0, marginLeft: 8 }}>{sv}/{tot}</span>
                </div>
                <ProgressBar value={sv} max={tot} color={step.color} height={4} />
              </div>
              <span style={{ color: "#6E7681", fontSize: 12, transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform .2s", flexShrink: 0 }}>▼</span>
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  style={{ overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.06)" }}
                >
                  {step.subtopics.map(sub => {
                    const subSv = sub.problems.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;
                    const subTot = sub.problems.length;
                    const subOpen = exp[sub.id];
                    return (
                      <div key={sub.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <button onClick={() => toggle(sub.id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "11px 20px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
                          <div style={{ width: 6, height: 6, borderRadius: "50%", background: step.color, opacity: .75, flexShrink: 0 }} />
                          <span style={{ flex: 1, fontSize: 13, color: "#C9D1D9", fontWeight: 500 }}>{sub.title}</span>
                          <span style={{ fontSize: 11, fontFamily: "monospace", color: "#8B949E", marginRight: 8 }}>{subSv}/{subTot}</span>
                          <div style={{ width: 64 }}><ProgressBar value={subSv} max={subTot} color={step.color} height={3} /></div>
                          <span style={{ color: "#6E7681", fontSize: 11, marginLeft: 8, transform: subOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform .2s", flexShrink: 0 }}>▼</span>
                        </button>
                        {subOpen && (
                          <div style={{ margin: "0 12px 10px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)", overflow: "hidden", background: "rgba(22,27,34,0.8)" }}>
                            {sub.problems.map((p, pi) => {
                              const st = progress[p.id]?.status || "Not Started";
                              const isDone = ["Solved", "Revised"].includes(st);
                              return (
                                <div key={p.id} onClick={() => onSelectProblem(p)} className="row-hover"
                                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderBottom: pi < sub.problems.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none", cursor: "pointer" }}>
                                  <div style={{ width: 18, height: 18, borderRadius: 5, border: `1px solid ${isDone ? SC(st) : "#30363D"}`, background: isDone ? `${SC(st)}22` : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                    {isDone && <span style={{ color: SC(st), fontSize: 10, fontWeight: 800 }}>✓</span>}
                                  </div>
                                  <span style={{ fontSize: 11, color: "#6E7681", fontFamily: "monospace", width: 20, flexShrink: 0 }}>{String(pi + 1).padStart(2, "0")}</span>
                                  <span style={{ flex: 1, fontSize: 13, color: "#E6EDF3", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</span>
                                  <NotesIndicator progress={progress} problemId={p.id} />
                                  <DiffBadge d={p.difficulty} />
                                  <LinkPills p={p} compact />
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PROBLEM LIST
// ════════════════════════════════════════════════════════════════════════════
function ProblemList({ progress, onSelect }) {
  const [search, setSearch] = useState("");
  const [diffF, setDiffF] = useState("");
  const [statF, setStatF] = useState("");
  const [stepF, setStepF] = useState("");
  const [tagF, setTagF] = useState("");
  const [sort, setSort] = useState({ key: "id", dir: 1 });

  const steps = [...new Set(ALL_PROBLEMS.map(p => p.stepTitle))];
  const patternTags = [...new Set(ALL_PROBLEMS.flatMap(p => p.patternTags || []))].sort();

  const list = useMemo(() => {
    return ALL_PROBLEMS
      .filter(p => {
        if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
        if (diffF && p.difficulty !== diffF) return false;
        const st = progress[p.id]?.status || "Not Started";
        if (statF && st !== statF) return false;
        if (stepF && p.stepTitle !== stepF) return false;
        if (tagF && !(p.patternTags || []).includes(tagF)) return false;
        return true;
      })
      .sort((a, b) => {
        let av = sort.key === "status" ? (progress[a.id]?.status || "Not Started") : a[sort.key];
        let bv = sort.key === "status" ? (progress[b.id]?.status || "Not Started") : b[sort.key];
        return (av < bv ? -1 : av > bv ? 1 : 0) * sort.dir;
      });
  }, [search, diffF, statF, stepF, tagF, sort, progress]);

  const SH = ({ k, label, w }) => (
    <th onClick={() => setSort(s => ({ key: k, dir: s.key === k ? -s.dir : 1 }))}
      style={{ padding: "11px 12px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#9BA3AE", textTransform: "uppercase", letterSpacing: "0.07em", cursor: "pointer", whiteSpace: "nowrap", width: w }}>
      {label} {sort.key === k && <span style={{ color: "#A78BFA" }}>{sort.dir > 0 ? "↑" : "↓"}</span>}
    </th>
  );

  const selStyle = { background: "rgba(22,27,34,0.92)", border: "1px solid rgba(255,255,255,0.1)", color: "#E6EDF3", padding: "7px 11px", borderRadius: 9, fontSize: 12, outline: "none" };

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 180 }}>
          <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#6E7681", fontSize: 13 }}>⌕</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search problems…"
            style={{ width: "100%", paddingLeft: 29, paddingRight: 12, paddingTop: 8, paddingBottom: 8, background: "rgba(22,27,34,0.92)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 9, color: "#E6EDF3", fontSize: 13, outline: "none", boxSizing: "border-box" }} />
        </div>
        <select value={diffF} onChange={e => setDiffF(e.target.value)} style={selStyle}><option value="">Difficulty</option>{["Easy", "Medium", "Hard"].map(o => <option key={o}>{o}</option>)}</select>
        <select value={statF} onChange={e => setStatF(e.target.value)} style={selStyle}><option value="">Status</option>{["Solved", "Revised", "Attempted", "Not Started"].map(o => <option key={o}>{o}</option>)}</select>
        <select value={stepF} onChange={e => setStepF(e.target.value)} style={selStyle}><option value="">Step</option>{steps.map(o => <option key={o}>{o}</option>)}</select>
        {patternTags.length > 0 && <select value={tagF} onChange={e => setTagF(e.target.value)} style={selStyle}><option value="">Pattern</option>{patternTags.map(o => <option key={o}>{o}</option>)}</select>}
        {(search || diffF || statF || stepF || tagF) && (
          <GlowButton variant="ghost" size="sm" onClick={() => { setSearch(""); setDiffF(""); setStatF(""); setStepF(""); setTagF(""); }}>✕ Clear</GlowButton>
        )}
        <span style={{ fontSize: 12, color: "#8B949E", marginLeft: 4, fontFamily: "monospace" }}>{list.length} problems</span>
      </div>
      <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, overflow: "hidden", background: "rgba(13,17,24,0.95)" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 640 }}>
            <thead style={{ background: "rgba(22,27,34,0.95)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <tr>
                <SH k="id" label="#" w={48} />
                <SH k="name" label="Problem" w="auto" />
                <SH k="difficulty" label="Difficulty" w={100} />
                <SH k="status" label="Status" w={120} />
                <th style={{ padding: "11px 12px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#9BA3AE", textTransform: "uppercase", letterSpacing: "0.07em", width: 140 }}>Links</th>
                <th style={{ padding: "11px 12px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#9BA3AE", textTransform: "uppercase", letterSpacing: "0.07em", width: 110 }}>Last Revised</th>
                <SH k="subtopicTitle" label="Section" w={140} />
              </tr>
            </thead>
            <tbody>
              {list.map((p, idx) => {
                const st = progress[p.id]?.status || "Not Started";
                const lastRevised = progress[p.id]?.lastRevised;
                return (
                  <tr key={p.id} onClick={() => onSelect(p)} className="row-hover" style={{ borderBottom: "1px solid rgba(255,255,255,0.045)", cursor: "pointer" }}>
                    <td style={{ padding: "11px 12px", fontSize: 11, color: "#6E7681", fontFamily: "monospace" }}>{String(idx + 1).padStart(3, "0")}</td>
                    <td style={{ padding: "11px 12px", fontSize: 13, color: "#E6EDF3" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span>{p.name}</span>
                        {ALL_JUDGES[p.id] && <span style={{ fontSize: 9.5, fontWeight: 800, color: "#4ADE80", background: "rgba(63,185,80,0.14)", border: "1px solid rgba(74,222,128,0.3)", padding: "1px 5px", borderRadius: 5 }}>⚡ IDE</span>}
                        <NotesIndicator progress={progress} problemId={p.id} />
                      </div>
                    </td>
                    <td style={{ padding: "11px 12px" }}><DiffBadge d={p.difficulty} /></td>
                    <td style={{ padding: "11px 12px" }}><StatusBadge s={st} /></td>
                    <td style={{ padding: "11px 12px" }}><LinkPills p={p} compact /></td>
                    <td style={{ padding: "11px 12px", fontSize: 11, fontWeight: 700, color: daysAgoColor(lastRevised) }}>{daysAgoLabel(lastRevised)}</td>
                    <td style={{ padding: "11px 12px", fontSize: 11, color: "#8B949E" }}>{p.subtopicTitle}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {list.length === 0 && <div style={{ textAlign: "center", padding: "40px 0", fontSize: 13, color: "#6E7681" }}>No problems match your filters.</div>}
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PRACTICE MODE
// ════════════════════════════════════════════════════════════════════════════
const PRACTICE_XP = (diff) => ({ Easy: 10, Medium: 25, Hard: 50 }[diff] || 15);
const fmtTimer = (sec) => {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
};

const PRACTICE_PRESETS = [
  { id: "warmup",     icon: "🔥", title: "Warmup",          desc: "5 Easy speed-run",       accent: "#4ADE80", glow: "rgba(74,222,128,0.22)" },
  { id: "interview",  icon: "⚔",  title: "Interview Grind", desc: "3 Medium + 2 Hard",      accent: "#F87171", glow: "rgba(248,113,113,0.22)" },
  { id: "arrays",     icon: "⚡", title: "Arrays Arena",    desc: "5 C++ Judge problems",   accent: "#22D3EE", glow: "rgba(34,211,238,0.22)" },
  { id: "revision",   icon: "🔄", title: "Revision Blitz",  desc: "Solved & Revised mix",   accent: "#A78BFA", glow: "rgba(167,139,250,0.22)" },
  { id: "blind",      icon: "🎲", title: "Blind Mix",       desc: "5 Random all topics",    accent: "#FBBF24", glow: "rgba(251,191,36,0.22)" },
  { id: "weak",       icon: "💪", title: "Weak Spots",      desc: "Finish Attempted items", accent: "#FB7185", glow: "rgba(251,113,133,0.22)" },
];

function buildPresetQuestions(progress, presetId) {
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  if (presetId === "warmup") {
    return { qs: generatePracticeSet(progress, { topic: "Any", difficulties: ["Easy"], sources: [...STATUS_SOURCES], count: 5 }), label: "🔥 Warmup" };
  }
  if (presetId === "interview") {
    const med = shuffle(ALL_PROBLEMS.filter(p => p.difficulty === "Medium")).slice(0, 3);
    const hard = shuffle(ALL_PROBLEMS.filter(p => p.difficulty === "Hard")).slice(0, 2);
    return { qs: [...med, ...hard], label: "⚔ Interview Grind" };
  }
  if (presetId === "arrays") {
    return { qs: shuffle(ALL_PROBLEMS.filter(p => p.stepId === "step3" && !!ALL_JUDGES[p.id])).slice(0, 5), label: "⚡ Arrays Arena" };
  }
  if (presetId === "revision") {
    const pool = ALL_PROBLEMS.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status));
    return { qs: shuffle(pool).slice(0, 5), label: "🔄 Revision Blitz", emptyMsg: "No Solved or Revised problems yet! Solve a few problems first, then launch Revision Blitz." };
  }
  if (presetId === "weak") {
    const pool = ALL_PROBLEMS.filter(p => progress[p.id]?.status === "Attempted");
    return { qs: shuffle(pool).slice(0, 5), label: "💪 Weak Spots", emptyMsg: "No Attempted problems found. Mark tricky problems as Attempted to grind them here!" };
  }
  return { qs: generatePracticeSet(progress, { topic: "Any", difficulties: ["Any"], sources: [...STATUS_SOURCES], count: 5 }), label: "🎲 Blind Mix" };
}

// Isolated timer component so 1s ticks never re-render the whole Practice Arena!
function SprintTimer({ running, onToggle, resetKey, onTimeUp }) {
  const [targetMin, setTargetMin] = useState(25);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => { setElapsed(0); }, [resetKey, targetMin]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setElapsed(e => {
        const next = e + 1;
        if (targetMin > 0 && next >= targetMin * 60) {
          onTimeUp?.();
          return targetMin * 60;
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, targetMin, onTimeUp]);

  const timeDisplay = targetMin > 0 ? fmtTimer(targetMin * 60 - elapsed) : fmtTimer(elapsed);

  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 12,
      background: running ? "rgba(34,211,238,0.12)" : "rgba(15,23,42,0.88)",
      border: `1px solid ${running ? "rgba(34,211,238,0.45)" : "rgba(255,255,255,0.1)"}`,
    }}>
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: running ? "#22D3EE" : "#475569", boxShadow: running ? "0 0 8px #22D3EE" : "none" }} />
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 16, fontWeight: 800, color: "#FFFFFF", minWidth: 54, textAlign: "center" }}>
        {timeDisplay}
      </span>
      <select
        value={targetMin}
        onChange={e => { setTargetMin(Number(e.target.value)); setElapsed(0); if (running) onToggle(); }}
        style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 7, color: "#CBD5E1", fontSize: 11, fontWeight: 700, padding: "3px 6px", outline: "none", cursor: "pointer" }}
      >
        <option value={15}>15m</option>
        <option value={25}>25m</option>
        <option value={45}>45m</option>
        <option value={0}>∞</option>
      </select>
      <GlowButton variant={running ? "amber" : "cyan"} size="sm" onClick={onToggle}>
        {running ? "⏸" : "▶"}
      </GlowButton>
      <GlowButton variant="ghost" size="sm" onClick={() => { if (running) onToggle(); setElapsed(0); }} title="Reset timer">↺</GlowButton>
    </div>
  );
}

function PracticeMode({ progress, practice, setPractice, onSelectProblem, onToast }) {
  const topics = useMemo(() => ["Any", ...SHEET.map(s => s.stepTitle)], []);
  const [topic, setTopic] = useState("Any");
  const [diffs, setDiffs] = useState(["Any"]);
  const [sources, setSources] = useState([...STATUS_SOURCES]);
  const [count, setCount] = useState(5);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState("focus"); // "focus" | "queue"
  const [focusIdx, setFocusIdx] = useState(0);
  const [showPeek, setShowPeek] = useState(false);
  const [emptyReason, setEmptyReason] = useState(null);
  const [timerOn, setTimerOn] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);

  const solvedPoolCount = useMemo(
    () => ALL_PROBLEMS.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length,
    [progress]
  );
  const weakPoolCount = useMemo(
    () => ALL_PROBLEMS.filter(p => progress[p.id]?.status === "Attempted").length,
    [progress]
  );

  const questions = useMemo(() => {
    if (!practice || !Array.isArray(practice.questionIds)) return [];
    return practice.questionIds.map(id => PROBLEM_BY_ID.get(id)).filter(Boolean);
  }, [practice]);

  // Auto-load a fresh 5-problem Blind Mix sprint if Practice Mode opens empty or with stale IDs!
  useEffect(() => {
    if (questions.length > 0) return;
    const { qs, label } = buildPresetQuestions(progress, "blind");
    if (qs.length > 0) {
      setPractice({
        questionIds: qs.map(q => q.id),
        completed: {},
        createdAt: Date.now(),
        modeLabel: label,
        presetId: "blind",
        filters: { topic: "Any", diffs: ["Any"], sources: [...STATUS_SOURCES], count: 5 },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTimeUp = useCallback(() => {
    setTimerOn(false);
    onToast?.("⏰ Time's up! Wrap up your current problem.", "rgba(251,191,36,0.55)");
  }, [onToast]);

  // Clamp focusIdx safely
  useEffect(() => {
    if (questions.length && focusIdx >= questions.length) setFocusIdx(0);
  }, [questions.length, focusIdx]);

  // Reset peek when switching focused card
  useEffect(() => { setShowPeek(false); }, [focusIdx, practice?.createdAt]);

  // Keyboard shortcuts in Focus View (← / → navigate, Space toggles timer)
  useEffect(() => {
    const onKey = (e) => {
      if (!questions.length || viewMode !== "focus") return;
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") { e.preventDefault(); setFocusIdx(i => (i + 1) % questions.length); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); setFocusIdx(i => (i - 1 + questions.length) % questions.length); }
      else if (e.key === " ") { e.preventDefault(); setTimerOn(v => !v); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [questions.length, viewMode]);

  const launchSet = (qs, label, presetId = "custom", filtersObj = null) => {
    setEmptyReason(null);
    setFocusIdx(0);
    setShowPeek(false);
    setTimerResetKey(k => k + 1);
    setTimerOn(true);
    setShowFilters(false);
    setViewMode("focus");
    setPractice({
      questionIds: qs.map(q => q.id),
      completed: {},
      createdAt: Date.now(),
      modeLabel: label,
      presetId,
      filters: filtersObj || { topic, diffs, sources, count },
    });
    onToast?.(`🚀 ${label} started (${qs.length} problems)!`, "rgba(167,139,250,0.55)");
  };

  const handlePreset = (presetId) => {
    const { qs, label, emptyMsg } = buildPresetQuestions(progress, presetId);
    if (!qs.length) {
      setEmptyReason(emptyMsg || "No matching problems found for this mode.");
      return;
    }
    launchSet(qs, label, presetId);
  };

  const handleGenerate = () => {
    const qs = generatePracticeSet(progress, { topic, difficulties: diffs, sources, count });
    if (!qs.length) {
      if (sources.length === 0) setEmptyReason("Select at least one status source to build a custom sprint.");
      else if (sources.length === 1 && sources[0] === "Solved") setEmptyReason("No Solved problems yet — solve problems on the Roadmap first!");
      else if (sources.length === 1 && sources[0] === "Revised") setEmptyReason("No Revised problems yet — complete a revision first!");
      else if (sources.length === 1 && sources[0] === "Attempted") setEmptyReason("No Attempted problems right now.");
      else setEmptyReason("No problems match those exact filters. Try broadening Topic or Difficulty.");
      return;
    }
    const topicShort = topic === "Any" ? "Custom Sprint" : topic.replace(/^Step \d+:\s*/, "").replace(/\[.*\]/, "").trim();
    launchSet(qs, `🎛 ${topicShort}`, "custom");
  };

  const toggleCompleted = (id, autoAdvance = false) => {
    if (!practice) return;
    const prevDone = practice.completed || {};
    const wasDone = !!prevDone[id];
    const nextCompleted = { ...prevDone, [id]: !wasDone };
    setPractice(p => p ? { ...p, completed: nextCompleted } : p);
    if (!wasDone) {
      const prob = PROBLEM_BY_ID.get(id);
      const gain = PRACTICE_XP(prob?.difficulty);
      const doneNow = questions.filter(q => nextCompleted[q.id]).length;
      if (doneNow === questions.length) {
        setTimerOn(false);
        onToast?.(`🏆 Sprint Complete! +${gain} XP earned!`, "rgba(74,222,128,0.6)");
      } else {
        onToast?.(`✓ Crushed! +${gain} XP`, "rgba(74,222,128,0.5)");
        if (autoAdvance) {
          const nextIdx = questions.findIndex((q, idx) => idx > focusIdx && !nextCompleted[q.id]);
          const wrapIdx = nextIdx !== -1 ? nextIdx : questions.findIndex(q => !nextCompleted[q.id]);
          if (wrapIdx !== -1) setFocusIdx(wrapIdx);
        }
      }
    }
  };

  const skipToNextUnsolved = () => {
    if (!questions.length) return;
    const after = questions.findIndex((q, idx) => idx > focusIdx && !practice?.completed?.[q.id]);
    const any = after !== -1 ? after : questions.findIndex((q, idx) => idx !== focusIdx && !practice?.completed?.[q.id]);
    setFocusIdx(any !== -1 ? any : (focusIdx + 1) % questions.length);
  };

  const replaySet = () => {
    if (!practice) return;
    setPractice(p => p ? { ...p, completed: {} } : p);
    setFocusIdx(0);
    setTimerResetKey(k => k + 1);
    setTimerOn(true);
    onToast?.("↺ Sprint reset! Round 2 begins.", "rgba(34,211,238,0.5)");
  };

  const completedMap = practice?.completed || {};
  const solvedCount = questions.filter(q => completedMap[q.id]).length;
  const totalXP = questions.reduce((sum, q) => sum + (completedMap[q.id] ? PRACTICE_XP(q.difficulty) : 0), 0);
  const maxXP = questions.reduce((sum, q) => sum + PRACTICE_XP(q.difficulty), 0);
  const allDone = questions.length > 0 && solvedCount === questions.length;
  const current = questions[focusIdx] || questions[0] || null;
  const currentDone = current ? !!completedMap[current.id] : false;
  const currentTc = useMemo(() => (current ? getTestcases(current)?.[0] : null), [current]);
  const currentHasJudge = current ? !!ALL_JUDGES[current.id] : false;
  const selStyle = { background: "rgba(22,27,34,0.92)", border: "1px solid rgba(255,255,255,0.12)", color: "#E6EDF3", padding: "8px 12px", borderRadius: 9, fontSize: 12.5, outline: "none" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 1280, margin: "0 auto" }}>
      {/* Arena Hero Header + Live Timer HUD */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.02em", marginBottom: 4 }}>
            ⚔ Practice Arena
          </h2>
          <p style={{ fontSize: 12.5, color: "#94A3B8" }}>
            Pick a sprint mode, beat the timer, and earn XP — keyboard: <code style={{ color: "#CBD5E1" }}>←</code> <code style={{ color: "#CBD5E1" }}>→</code> navigate · <code style={{ color: "#CBD5E1" }}>Space</code> timer
          </p>
        </div>

        <SprintTimer running={timerOn} onToggle={() => setTimerOn(v => !v)} resetKey={timerResetKey} onTimeUp={handleTimeUp} />
      </div>

      {/* One-Click Sprint Mode Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: 10 }}>
        {PRACTICE_PRESETS.map(p => {
          const isCurrent = practice?.presetId === p.id;
          const poolLabel = p.id === "revision" ? `${solvedPoolCount} ready` : p.id === "weak" ? `${weakPoolCount} ready` : null;
          return (
            <motion.button
              key={p.id}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handlePreset(p.id)}
              style={{
                textAlign: "left", cursor: "pointer", padding: "13px 14px", borderRadius: 14,
                background: isCurrent ? `linear-gradient(145deg, ${p.glow}, rgba(15,20,32,0.94))` : "rgba(15,20,32,0.92)",
                border: `1px solid ${isCurrent ? p.accent + "80" : "rgba(255,255,255,0.08)"}`,
                display: "flex", flexDirection: "column", gap: 4,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                <span style={{ fontSize: 20 }}>{p.icon}</span>
                <span style={{ fontSize: 10, fontWeight: 800, color: p.accent, letterSpacing: "0.06em" }}>
                  {isCurrent ? "ACTIVE" : poolLabel || "PLAY →"}
                </span>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: "#FFFFFF" }}>{p.title}</div>
              <div style={{ fontSize: 11.5, color: "#94A3B8" }}>{p.desc}</div>
            </motion.button>
          );
        })}
      </div>

      {/* Collapsible Custom Builder Trigger + Error Notice */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
        <GlowButton variant={showFilters ? "purple" : "ghost"} size="sm" onClick={() => setShowFilters(v => !v)}>
          {showFilters ? "▲ Hide Custom Filters" : "🎛 Build Custom Sprint"}
        </GlowButton>
        {practice && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: "#C4B5FD", background: "rgba(139,92,246,0.16)", border: "1px solid rgba(167,139,250,0.35)", padding: "4px 10px", borderRadius: 99 }}>
              {practice.modeLabel || "🎲 Practice Sprint"}
            </span>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: "#FCD34D", background: "rgba(251,191,36,0.14)", border: "1px solid rgba(251,191,36,0.35)", padding: "4px 10px", borderRadius: 99, fontFamily: "'JetBrains Mono', monospace" }}>
              ⚡ {totalXP} / {maxXP} XP
            </span>
            <div style={{ display: "flex", background: "rgba(15,23,42,0.85)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 9, padding: 2 }}>
              <button onClick={() => setViewMode("focus")} style={{ padding: "4px 10px", borderRadius: 7, border: "none", fontSize: 11.5, fontWeight: 700, cursor: "pointer", background: viewMode === "focus" ? "rgba(139,92,246,0.32)" : "transparent", color: viewMode === "focus" ? "#FFFFFF" : "#94A3B8" }}>🎯 Focus</button>
              <button onClick={() => setViewMode("queue")} style={{ padding: "4px 10px", borderRadius: 7, border: "none", fontSize: 11.5, fontWeight: 700, cursor: "pointer", background: viewMode === "queue" ? "rgba(139,92,246,0.32)" : "transparent", color: viewMode === "queue" ? "#FFFFFF" : "#94A3B8" }}>📋 Queue</button>
            </div>
          </div>
        )}
      </div>

      {emptyReason && (
        <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.32)", borderRadius: 10, color: "#fca5a5", fontSize: 12.5, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
          <span>🚫</span><span>{emptyReason}</span>
        </div>
      )}

      <AnimatePresence initial={false}>
        {showFilters && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: "hidden" }}>
            <Card>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, alignItems: "end" }}>
                <div>
                  <div style={{ fontSize: 11, color: "#94A3B8", marginBottom: 6, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>Topic</div>
                  <select value={topic} onChange={e => setTopic(e.target.value)} style={{ ...selStyle, width: "100%" }}>
                    {topics.map(t => <option key={t} value={t}>{t === "Any" ? "Any Topic" : t.replace(/^Step \d+:\s*/, "")}</option>)}
                  </select>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: "#94A3B8", marginBottom: 6, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>Difficulty</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {["Easy", "Medium", "Hard", "Any"].map(d => {
                      const on = diffs.includes(d);
                      return (
                        <button key={d} onClick={() => {
                          if (d === "Any") { setDiffs(["Any"]); return; }
                          setDiffs(arr => {
                            const withoutAny = arr.filter(x => x !== "Any");
                            const next = withoutAny.includes(d) ? withoutAny.filter(x => x !== d) : [...withoutAny, d];
                            return next.length ? next : ["Any"];
                          });
                        }}
                          style={{ padding: "6px 11px", borderRadius: 8, fontSize: 11.5, fontWeight: 700, cursor: "pointer", border: `1px solid ${on ? (d === "Any" ? "#A78BFA70" : DC(d) + "70") : "rgba(255,255,255,0.08)"}`, background: on ? (d === "Any" ? "rgba(167,139,250,.18)" : DB(d)) : "rgba(22,27,34,0.8)", color: on ? (d === "Any" ? "#DDD6FE" : DC(d)) : "#8B949E" }}>
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: "#94A3B8", marginBottom: 6, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>Status Source</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {STATUS_SOURCES.map(s => {
                      const on = sources.includes(s);
                      return (
                        <button key={s} onClick={() => setSources(arr => {
                          if (arr.length === STATUS_SOURCES.length) return [s];
                          const next = arr.includes(s) ? arr.filter(x => x !== s) : [...arr, s];
                          return next.length ? next : [...STATUS_SOURCES];
                        })}
                          style={{ padding: "6px 10px", borderRadius: 8, fontSize: 11, fontWeight: 700, cursor: "pointer", border: `1px solid ${on ? SC(s) + "70" : "rgba(255,255,255,0.08)"}`, background: on ? SB(s) : "rgba(22,27,34,0.8)", color: on ? SC(s) : "#8B949E" }}>
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 11, color: "#94A3B8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>Count</span>
                    <span style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: "#C4B5FD", fontWeight: 800 }}>{count}</span>
                  </div>
                  <input type="range" min={1} max={20} value={count} onChange={e => setCount(Number(e.target.value))} style={{ width: "100%", accentColor: "#A78BFA" }} />
                </div>
              </div>
              <div style={{ marginTop: 14, display: "flex", justifyContent: "flex-end" }}>
                <GlowButton variant="purple" size="md" onClick={handleGenerate}>🚀 Launch Custom Sprint</GlowButton>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Sprint Area */}
      {!practice ? (
        <Card style={{ textAlign: "center", padding: "36px 24px", background: "linear-gradient(155deg, rgba(22,16,44,0.72) 0%, rgba(10,14,24,0.92) 100%)", border: "1px dashed rgba(167,139,250,0.32)" }}>
          <div style={{ fontSize: 38, marginBottom: 10 }}>⚔</div>
          <div style={{ fontSize: 18, fontWeight: 900, color: "#FFFFFF", marginBottom: 6 }}>Ready to start a Practice Sprint?</div>
          <div style={{ fontSize: 13, color: "#94A3B8", marginBottom: 18 }}>
            Click any challenge card above — like <b style={{ color: "#4ADE80" }}>Warmup</b> or <b style={{ color: "#F87171" }}>Interview Grind</b> — to drop straight into Focus Mode.
          </div>
          <GlowButton variant="purple" size="lg" onClick={() => handlePreset("blind")}>🎲 Quick Blind Mix (5 Problems)</GlowButton>
        </Card>
      ) : (
        <>
          {/* Sprint Progress Strip */}
          <Card style={{ padding: "12px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
              <div style={{ fontSize: 12.5, color: "#CBD5E1", fontWeight: 700 }}>
                Progress: <span style={{ color: "#4ADE80", fontFamily: "'JetBrains Mono', monospace" }}>{solvedCount} / {questions.length}</span>
                {allDone && <span style={{ marginLeft: 8, color: "#FCD34D", fontWeight: 800 }}>🏆 Complete!</span>}
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <GlowButton variant="ghost" size="sm" onClick={replaySet}>↺ Replay</GlowButton>
                <GlowButton variant="ghost" size="sm" onClick={() => handlePreset(practice.presetId && practice.presetId !== "custom" ? practice.presetId : "blind")}>🔁 New Set</GlowButton>
              </div>
            </div>
            <ProgressBar value={solvedCount} max={questions.length || 1} color={allDone ? "#FBBF24" : "#3FB950"} height={7} />
          </Card>

          {/* Victory Banner */}
          {allDone && (
            <motion.div initial={{ opacity: 0, scale: 0.96, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }}>
              <Card glowColor="rgba(74,222,128,0.3)" style={{ textAlign: "center", padding: "28px 20px", background: "linear-gradient(145deg, rgba(16,44,28,0.88) 0%, rgba(28,22,48,0.92) 100%)", border: "1px solid rgba(74,222,128,0.45)" }}>
                <div style={{ fontSize: 40, marginBottom: 6 }}>🏆</div>
                <div style={{ fontSize: 22, fontWeight: 900, color: "#FFFFFF", marginBottom: 6 }}>Sprint Conquered!</div>
                <div style={{ fontSize: 13.5, color: "#86EFAC", marginBottom: 16, fontFamily: "'JetBrains Mono', monospace" }}>
                  {questions.length} Solved · ⚡ {totalXP} XP Earned
                </div>
                <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                  <GlowButton variant="green" size="lg" onClick={() => handlePreset(practice.presetId && practice.presetId !== "custom" ? practice.presetId : "interview")}>🔥 Start Next Sprint</GlowButton>
                  <GlowButton variant="ghost" size="lg" onClick={replaySet}>↺ Replay Same Set</GlowButton>
                </div>
              </Card>
            </motion.div>
          )}

          {/* FOCUS CARD ARENA */}
          {viewMode === "focus" && current && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 24, scale: 0.985 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -24, scale: 0.985 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Card
                    glowColor={currentDone ? "rgba(74,222,128,0.28)" : `${DC(current.difficulty)}2E`}
                    style={{
                      padding: 26,
                      borderTop: `3px solid ${currentDone ? "#4ADE80" : DC(current.difficulty)}`,
                      background: currentDone
                        ? "linear-gradient(155deg, rgba(16,44,28,0.82) 0%, rgba(10,14,24,0.95) 100%)"
                        : "linear-gradient(155deg, rgba(18,24,38,0.92) 0%, rgba(9,13,22,0.96) 100%)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 12, fontWeight: 900, fontFamily: "'JetBrains Mono', monospace", color: "#C4B5FD", background: "rgba(139,92,246,0.18)", border: "1px solid rgba(167,139,250,0.35)", padding: "3px 9px", borderRadius: 99 }}>
                          #{String(focusIdx + 1).padStart(2, "0")} / {String(questions.length).padStart(2, "0")}
                        </span>
                        <DiffBadge d={current.difficulty} />
                        <span style={{ fontSize: 11, fontWeight: 800, color: "#FCD34D", background: "rgba(251,191,36,0.12)", border: "1px solid rgba(251,191,36,0.3)", padding: "3px 8px", borderRadius: 99, fontFamily: "'JetBrains Mono', monospace" }}>
                          +{PRACTICE_XP(current.difficulty)} XP
                        </span>
                        {currentDone && (
                          <span style={{ fontSize: 11, fontWeight: 800, color: "#4ADE80", background: "rgba(74,222,128,0.16)", border: "1px solid rgba(74,222,128,0.4)", padding: "3px 9px", borderRadius: 99 }}>
                            ✓ DONE
                          </span>
                        )}
                      </div>
                      <span style={{ fontSize: 11.5, color: "#64748B", fontFamily: "'JetBrains Mono', monospace" }}>
                        {current.subtopicTitle}
                      </span>
                    </div>

                    <div
                      onClick={() => onSelectProblem(current)}
                      style={{ fontSize: 24, fontWeight: 900, color: currentDone ? "#94A3B8" : "#FFFFFF", textDecoration: currentDone ? "line-through" : "none", letterSpacing: "-0.02em", cursor: "pointer", lineHeight: 1.25, marginBottom: 18, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}
                    >
                      <span>{current.name}</span>
                      <NotesIndicator progress={progress} problemId={current.id} />
                    </div>

                    {/* Links & Quick Actions */}
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
                      <GlowButton variant={currentHasJudge ? "purple" : "cyan"} size="sm" onClick={() => onSelectProblem(current)}>
                        {currentHasJudge ? "⚡ Solve in C++ IDE" : "📖 Open Problem"}
                      </GlowButton>
                      <LinkPills p={current} />
                      {currentTc && (
                        <GlowButton variant={showPeek ? "amber" : "ghost"} size="sm" onClick={() => setShowPeek(v => !v)}>
                          {showPeek ? "Hide Example" : "🧪 Peek Example"}
                        </GlowButton>
                      )}
                    </div>

                    {/* Expandable LeetCode-style Peek Example */}
                    <AnimatePresence initial={false}>
                      {showPeek && currentTc && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: "hidden", marginBottom: 18 }}>
                          <div style={{ padding: 14, borderRadius: 12, background: "rgba(0,0,0,0.28)", border: "1px solid rgba(255,255,255,0.08)" }}>
                            <LeetExampleBlock tc={currentTc} index={0} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Arena Controls */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.07)", flexWrap: "wrap" }}>
                      <GlowButton variant="ghost" size="md" onClick={() => setFocusIdx(i => (i - 1 + questions.length) % questions.length)}>
                        ← Prev
                      </GlowButton>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <GlowButton variant="ghost" size="md" onClick={skipToNextUnsolved}>
                          ⏭ Skip
                        </GlowButton>
                        <GlowButton
                          variant={currentDone ? "ghost" : "green"}
                          size="lg"
                          onClick={() => toggleCompleted(current.id, true)}
                        >
                          {currentDone ? "↩ Undo Done" : `✓ Crushed It (+${PRACTICE_XP(current.difficulty)} XP)`}
                        </GlowButton>
                      </div>
                      <GlowButton variant="ghost" size="md" onClick={() => setFocusIdx(i => (i + 1) % questions.length)}>
                        Next →
                      </GlowButton>
                    </div>
                  </Card>
                </motion.div>
              </AnimatePresence>

              {/* Horizontal Sprint Queue Dots */}
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap", justifyContent: "center" }}>
                {questions.map((q, i) => {
                  const done = !!completedMap[q.id];
                  const active = i === focusIdx;
                  return (
                    <button
                      key={q.id}
                      onClick={() => setFocusIdx(i)}
                      title={`${i + 1}. ${q.name} (${q.difficulty})`}
                      style={{
                        minWidth: 36, height: 34, padding: "0 9px", borderRadius: 10, cursor: "pointer",
                        fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 800,
                        border: `1px solid ${active ? "#A78BFA" : done ? "rgba(74,222,128,0.45)" : "rgba(255,255,255,0.09)"}`,
                        background: active ? "rgba(139,92,246,0.34)" : done ? "rgba(63,185,80,0.18)" : "rgba(15,23,42,0.8)",
                        color: active ? "#FFFFFF" : done ? "#4ADE80" : "#94A3B8",
                        boxShadow: active ? "0 0 14px rgba(167,139,250,0.45)" : "none",
                      }}
                    >
                      {done ? "✓" : String(i + 1).padStart(2, "0")}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* FULL QUEUE VIEW */}
          {viewMode === "queue" && (
            <Card>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {questions.map((p, i) => {
                  const done = !!completedMap[p.id];
                  return (
                    <motion.div key={p.id} layout
                      animate={{ background: done ? "rgba(63,185,80,0.08)" : "rgba(22,27,34,0.82)" }}
                      transition={{ duration: 0.2 }}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 13px", borderRadius: 11, border: `1px solid ${done ? "rgba(63,185,80,0.3)" : "rgba(255,255,255,0.06)"}`, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 11.5, color: done ? "#4ADE80" : "#64748B", fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, width: 24 }}>{String(i + 1).padStart(2, "0")}</span>
                      <div style={{ flex: 1, minWidth: 160, cursor: "pointer" }} onClick={() => onSelectProblem(p)}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, overflow: "hidden" }}>
                          <span style={{ fontSize: 13.5, fontWeight: 700, color: done ? "#8B949E" : "#F8FAFC", textDecoration: done ? "line-through" : "none", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</span>
                          <NotesIndicator progress={progress} problemId={p.id} />
                        </div>
                        <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>{p.subtopicTitle}</div>
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 800, color: "#FCD34D", fontFamily: "'JetBrains Mono', monospace" }}>+{PRACTICE_XP(p.difficulty)}</span>
                      <DiffBadge d={p.difficulty} />
                      <LinkPills p={p} />
                      <GlowButton variant={done ? "green" : "ghost"} size="sm" onClick={() => toggleCompleted(p.id, false)}>
                        {done ? "✓ Done" : "Mark Done"}
                      </GlowButton>
                    </motion.div>
                  );
                })}
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// TESTCASE ENGINE (100% PRESERVED, LEFT-ROTATE FALLBACK FIXED)
// ════════════════════════════════════════════════════════════════════════════
const TESTCASES = { ...TESTCASES_PART1, ...TESTCASES_PART2 };

function getTestcases(problem) {
  return TESTCASES[problem?.id] || [
    { input: "Refer to problem link", output: "Expected result", explanation: "Verify edge cases including empty, single-element, and max constraints." },
  ];
}

// Exact LeetCode-style formatted Example block (left bar + monospace Input/Output/Explanation)
function LeetExampleBlock({ tc, index, onCopy }) {
  const copyText = `Input: ${tc.input}\nOutput: ${tc.output}${tc.explanation ? `\nExplanation: ${tc.explanation}` : ""}`;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <span style={{ fontSize: 13.5, fontWeight: 800, color: "#F8FAFC", letterSpacing: "-0.01em" }}>
          Example {index + 1}:
        </span>
        {onCopy && (
          <GlowButton variant="ghost" size="sm" onClick={() => onCopy(copyText)} style={{ padding: "3px 9px", fontSize: 10.5 }}>
            📋 Copy
          </GlowButton>
        )}
      </div>
      <div style={{
        borderLeft: "2.5px solid rgba(148,163,184,0.42)",
        paddingLeft: 14,
        paddingTop: 4,
        paddingBottom: 4,
        fontFamily: "'JetBrains Mono', 'Cascadia Code', monospace",
        fontSize: 12.5,
        lineHeight: 1.75,
        color: "#CBD5E1",
        background: "rgba(255,255,255,0.02)",
        borderRadius: "0 8px 8px 0",
        wordBreak: "break-word",
      }}>
        <div><strong style={{ color: "#FFFFFF" }}>Input:</strong> {tc.input}</div>
        <div><strong style={{ color: "#FFFFFF" }}>Output:</strong> <span style={{ color: "#4ADE80" }}>{tc.output}</span></div>
        {tc.explanation && (
          <div><strong style={{ color: "#FFFFFF" }}>Explanation:</strong> <span style={{ color: "#94A3B8" }}>{tc.explanation}</span></div>
        )}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// NOTES MODAL
// ════════════════════════════════════════════════════════════════════════════
const HIGHLIGHT_BG = "rgb(250, 204, 21)";
const FORMAT_RE = /(\*\*(?=\S)[^\n]*?\S\*\*|\^\^(?=\S)[^\n]*?\S\^\^)/g;
const escapeHtml = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const notesToHtml = (text) => text.split(FORMAT_RE).map((part, i) => {
  if (i % 2 === 0) return escapeHtml(part);
  const inner = notesToHtml(part.slice(2, -2));
  return part.startsWith("**") ? `<b>${inner}</b>` : `<span style="background-color: ${HIGHLIGHT_BG}">${inner}</span>`;
}).join("");

const editorToNotes = (root) => {
  const lines = [[]];
  const newLine = () => lines.push([]);
  const walk = (node, bold, mark) => {
    if (node.nodeType === 3) {
      node.nodeValue.replace(/\u00a0/g, " ").split("\n").forEach((t, i) => {
        if (i) newLine();
        if (t) lines[lines.length - 1].push({ t, bold, mark });
      });
      return;
    }
    if (node.nodeName === "BR") {
      const closesBlock = !node.nextSibling && ["DIV", "P"].includes(node.parentNode.nodeName);
      if (!closesBlock) newLine();
      return;
    }
    const block = node !== root && ["DIV", "P"].includes(node.nodeName);
    if (block && node.previousSibling && node.previousSibling.nodeName !== "BR") newLine();
    if (node !== root) {
      const { fontWeight, backgroundColor } = node.style;
      if (["B", "STRONG"].includes(node.nodeName) || fontWeight === "bold" || Number(fontWeight) >= 600) bold = true;
      if (fontWeight === "normal" || fontWeight === "400") bold = false;
      if (backgroundColor) mark = !["transparent", "rgba(0, 0, 0, 0)"].includes(backgroundColor);
    }
    node.childNodes.forEach(child => walk(child, bold, mark));
    if (block && node.nextSibling && !["DIV", "P"].includes(node.nextSibling.nodeName)) newLine();
  };
  walk(root, false, false);

  const wrap = (str, m) => str.replace(/^(\s*)([\s\S]*?)(\s*)$/, (_, l, mid, r) => mid ? l + m + mid + m + r : l + r);
  const group = (parts, key, render) => {
    let out = "";
    for (let i = 0; i < parts.length;) {
      let j = i;
      while (j < parts.length && parts[j][key] === parts[i][key]) j++;
      out += render(parts.slice(i, j), parts[i][key]);
      i = j;
    }
    return out;
  };
  return lines.map(parts => group(parts, "mark", (run, isMark) => {
    const inner = group(run, "bold", (r, isBold) => {
      const str = r.map(p => p.t).join("");
      return isBold ? wrap(str, "**") : str;
    });
    return isMark ? wrap(inner, "^^") : inner;
  })).join("\n");
};

function NotesModal({ isOpen, onClose, problemName, notes, onSave }) {
  const [text, setText] = useState(notes);
  const editorRef = useRef(null);
  const draftRef = useRef(text);
  draftRef.current = text;
  useEffect(() => { setText(notes); }, [notes]);

  const attachEditor = useRef((el) => {
    editorRef.current = el;
    if (el) el.innerHTML = notesToHtml(draftRef.current);
  }).current;
  const sync = () => { if (editorRef.current) setText(editorToNotes(editorRef.current)); };

  const toggleBold = () => {
    document.execCommand("styleWithCSS", false, false);
    document.execCommand("bold");
    sync();
  };
  const toggleHighlight = () => {
    document.execCommand("styleWithCSS", false, true);
    const current = document.queryCommandValue("backColor").replace(/\s/g, "");
    const isOn = /^rgba?\(250,204,21/.test(current);
    document.execCommand("hiliteColor", false, isOn ? "transparent" : HIGHLIGHT_BG);
    const sel = window.getSelection();
    if (!sel.isCollapsed) sel.collapseToEnd();
    sync();
  };
  const insert = (command, value) => { document.execCommand(command, false, value); sync(); };
  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={modalBackdropVariants} initial="hidden" animate="show" exit="exit"
          style={{ position: "fixed", inset: 0, zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)", padding: 16, perspective: 1200 }}
          onClick={onClose}
        >
          <motion.div
            variants={modalPanelVariants} onClick={e => e.stopPropagation()}
            style={{ width: "100%", maxWidth: 680, maxHeight: "88vh", background: "linear-gradient(160deg, #101621 0%, #0A0E16 100%)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 18, boxShadow: "0 30px 90px rgba(0,0,0,0.75)", display: "flex", flexDirection: "column" }}
          >
            <div style={{ padding: "18px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#E6EDF3" }}>📝 Notes: {problemName}</div>
              <GlowButton variant="ghost" size="sm" onClick={onClose}>✕</GlowButton>
            </div>
            <div style={{ padding: 20, flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", gap: 8 }}>
                <GlowButton variant="ghost" size="sm" onClick={toggleBold} style={{ fontWeight: 800 }}>B Bold</GlowButton>
                <GlowButton variant="amber" size="sm" onClick={toggleHighlight}>🖍 Highlight</GlowButton>
              </div>
              <style>{`
                .notes-editor [style*="background-color: rgb(250, 204, 21)"],
                .notes-editor [style*="background-color: rgb(250, 204, 21)"] * { color: #111827; }
              `}</style>
              <div
                className="notes-editor"
                ref={attachEditor}
                contentEditable
                suppressContentEditableWarning
                role="textbox"
                aria-multiline="true"
                aria-label="Notes"
                onInput={sync}
                onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); insert("insertLineBreak"); } }}
                onPaste={e => { e.preventDefault(); insert("insertText", e.clipboardData.getData("text/plain").replace(/\r/g, "")); }}
                onDrop={e => e.preventDefault()}
                style={{
                  width: "100%", background: "#161B22", border: "1px solid #30363D", borderRadius: 12,
                  color: "#C9D1D9", fontSize: 14, padding: 16, outline: "none", overflowY: "auto",
                  lineHeight: 1.6, minHeight: 320, maxHeight: "50vh", flexShrink: 0,
                  whiteSpace: "pre-wrap", wordBreak: "break-word",
                }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <span style={{ fontSize: 12, color: "#6E7681", fontFamily: "monospace" }}>{text.replace(/\*\*|\^\^/g, "").length} chars</span>
                <div style={{ display: "flex", gap: 8 }}>
                  <GlowButton variant="ghost" onClick={onClose}>Cancel</GlowButton>
                  <GlowButton variant="purple" onClick={() => { onSave(text); onClose(); }}>Save Notes</GlowButton>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

// ════════════════════════════════════════════════════════════════════════════
// TESTCASE MODAL
// ════════════════════════════════════════════════════════════════════════════
function TestcaseModal({ isOpen, onClose, problem, onToast }) {
  const testcases = useMemo(() => getTestcases(problem), [problem]);
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => onToast?.("📋 Example copied!", "rgba(63,185,80,0.45)")).catch(() => {});
  };
  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={modalBackdropVariants} initial="hidden" animate="show" exit="exit"
          style={{ position: "fixed", inset: 0, zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(2,5,12,0.84)", backdropFilter: "blur(8px)", padding: 16, perspective: 1200 }}
          onClick={onClose}
        >
          <motion.div
            variants={modalPanelVariants} onClick={e => e.stopPropagation()}
            style={{ width: "100%", maxWidth: 680, maxHeight: "88vh", background: "linear-gradient(160deg, #101621 0%, #0A0E16 100%)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 18, boxShadow: "0 30px 90px rgba(0,0,0,0.82)", display: "flex", flexDirection: "column", overflow: "hidden" }}
          >
            <div style={{ padding: "18px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexShrink: 0, background: "#111722" }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>{problem.name}</span>
                  <DiffBadge d={problem.difficulty} />
                </div>
                <div style={{ fontSize: 11.5, color: "#8B949E", marginTop: 3 }}>{problem.subtopicTitle} · {testcases.length} examples</div>
              </div>
              <GlowButton variant="ghost" size="sm" onClick={onClose}>✕</GlowButton>
            </div>
            <div style={{ padding: 22, flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 22 }}>
              {testcases.map((tc, i) => (
                <LeetExampleBlock key={i} tc={tc} index={i} onCopy={copyToClipboard} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

// ════════════════════════════════════════════════════════════════════════════
// JUDGE0 C++ COMPILER & AUTO-JUDGE (BETA — ARRAYS / STEP 3 ONLY)
// ════════════════════════════════════════════════════════════════════════════
const CPP_CODE_LS = "dsa_cpp_code_v1";
const loadCppCodeMap = () => { try { return JSON.parse(localStorage.getItem(CPP_CODE_LS)) || {}; } catch { return {}; } };
const saveCppCodeMap = (m) => { try { localStorage.setItem(CPP_CODE_LS, JSON.stringify(m)); } catch {} };

const CPP_FREE_LS = "dsa_cpp_free_v1";
const DEFAULT_FREE_CPP = `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];

    cout << "Max = " << *max_element(arr.begin(), arr.end()) << "\\n";
    return 0;
}
`;
const loadFreeCppMap = () => { try { return JSON.parse(localStorage.getItem(CPP_FREE_LS)) || {}; } catch { return {}; } };
const saveFreeCppMap = (m) => { try { localStorage.setItem(CPP_FREE_LS, JSON.stringify(m)); } catch {} };

const JUDGE_CFG_LS = "dsa_judge_cfg_v1";
const DEFAULT_JUDGE_CFG = {
  engine: "auto", // "auto" | "local" | "godbolt" | "wandbox" | "judge0"
  cppStd: "c++17", // "c++14" | "c++17" | "c++20"
  fontSize: 14,
  wordWrap: false,
  endpoint: "https://ce.judge0.com",
  languageId: 105,
  rapidApiKey: "",
  rapidApiHost: "",
  geminiApiKey: "",
  geminiModel: "auto",
  autoMarkSolved: true,
};
const loadJudgeCfg = () => { try { return { ...DEFAULT_JUDGE_CFG, ...(JSON.parse(localStorage.getItem(JUDGE_CFG_LS)) || {}) }; } catch { return { ...DEFAULT_JUDGE_CFG }; } };
const saveJudgeCfg = (c) => { try { localStorage.setItem(JUDGE_CFG_LS, JSON.stringify(c)); } catch {} };

const utf8ToBase64 = (str) => {
  const bytes = new TextEncoder().encode(str || "");
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
};

const base64ToUtf8 = (b64) => {
  if (!b64) return "";
  try {
    const bin = atob(String(b64).replace(/\s+/g, ""));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  } catch {
    return b64;
  }
};

const normalizeJudgeOutput = (s) =>
  (s || "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map(line => line.trim().replace(/[ \t]+/g, " "))
    .join("\n")
    .trim();

// Adjust g++ / Godbolt / Wandbox line numbers so errors point directly to the line inside Monaco Editor
const stripAnsi = (s) => (s || "").replace(/\x1b\[[0-9;]*[A-Za-z]/g, "");

const parseGppDiagnostics = (rawError, lineOffset = 0, userLineCount = 9999) => {
  const lines = stripAnsi(rawError).split(/\r?\n/);
  const markers = [];
  const prettyLines = lines.map(line => {
    const m = line.match(/^(?:.*solution\.cpp|.*main\.cpp|.*prog\.cc|<source>):(\d+):(\d+):\s*(error|warning|fatal error):\s*(.*)$/i);
    if (m) {
      const rawLine = Number(m[1]);
      const col = Math.max(1, Number(m[2]));
      const kind = m[3].toLowerCase();
      const msg = m[4];
      const adjLine = rawLine - lineOffset;
      if (adjLine >= 1 && adjLine <= userLineCount) {
        markers.push({
          startLineNumber: adjLine,
          endLineNumber: adjLine,
          startColumn: col,
          endColumn: col + 4,
          severity: kind.includes("warning") ? 4 : 8,
          message: msg,
        });
        return `solution.cpp:${adjLine}:${col}: ${kind}: ${msg}`;
      }
      return line.replace(/^<source>:/, "driver:");
    }
    // Also rewrite GCC/Clang code-snippet gutter line numbers (e.g. "  191 |   int n = arr.size;" -> "    5 |   int n = arr.size;")
    const snip = line.match(/^(\s*)(\d+)(\s*\|\s*.*)$/);
    if (snip) {
      const rawLn = Number(snip[2]);
      const adjLn = rawLn - lineOffset;
      if (adjLn >= 1 && adjLn <= userLineCount) {
        return `${String(adjLn).padStart(Math.max(snip[1].length + snip[2].length, 4))} ${snip[3].trimStart()}`;
      }
    }
    return line.replace(/^<source>:\s*/, "");
  });
  return { markers, formatted: prettyLines.join("\n").trim() };
};

// 0ms client-side pre-flight check catches obvious syntax mistakes BEFORE calling the cloud compiler!
const preflightCppCheck = (code) => {
  const lines = (code || "").split("\n");
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const clean = raw.replace(/\/\/.*$/, "").replace(/"(?:\\.|[^"\\])*"/g, '""');
    // Catch arr.size; / s.length; / st.top; / q.front; / v.empty; etc. missing ()
    const m = clean.match(/\b([a-zA-Z_]\w*)\s*\.\s*(size|length|empty|top|front|back|begin|end|pop|clear)\b(?!\s*\()/);
    if (m && !/\b(?:struct|class)\b/.test(clean)) {
      const col = Math.max(1, raw.indexOf(`${m[1]}.${m[2]}`) + 1);
      return {
        line: i + 1,
        col,
        tag: "Missing ()",
        message: `Did you mean '${m[1]}.${m[2]}()' with parentheses?`,
        formatted: `solution.cpp:${i + 1}:${col}: error: '${m[1]}.${m[2]}' is a member function — call it as '${m[1]}.${m[2]}()'`,
      };
    }
  }
  return null;
};

const runJudge0Single = async ({ sourceCode, stdin, cfg }) => {
  const base = (cfg.endpoint || "https://ce.judge0.com").replace(/\/+$/, "");
  const url = `${base}/submissions?base64_encoded=true&wait=true`;
  const headers = { "Content-Type": "application/json" };
  if (cfg.rapidApiKey?.trim()) {
    headers["X-RapidAPI-Key"] = cfg.rapidApiKey.trim();
    headers["X-RapidAPI-Host"] = cfg.rapidApiHost?.trim() || base.replace(/^https?:\/\//, "");
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        language_id: Number(cfg.languageId) || 105,
        source_code: utf8ToBase64(sourceCode),
        stdin: utf8ToBase64(stdin),
        cpu_time_limit: 2,
        memory_limit: 262144,
      }),
    });
    if (!res.ok) {
      return {
        statusId: -1,
        statusLabel: `Cloud Judge HTTP ${res.status}`,
        error: res.status === 502 || res.status === 503
          ? `Judge0 cloud server (${base}) is currently down (HTTP ${res.status}). Switch Engine to "Local g++" in Settings!`
          : res.status === 429
            ? "Judge0 rate limit hit (HTTP 429). Use Local g++ or add a RapidAPI key in Settings."
            : `Judge0 returned HTTP ${res.status}`,
      };
    }
    const data = await res.json();
    return {
      statusId: data?.status?.id ?? 0,
      statusLabel: data?.status?.description || "Unknown",
      stdout: base64ToUtf8(data?.stdout),
      stderr: base64ToUtf8(data?.stderr),
      compileOutput: base64ToUtf8(data?.compile_output),
      message: base64ToUtf8(data?.message),
      timeMs: data?.time ? Math.round(parseFloat(data.time) * 1000) : 0,
      memory: data?.memory ? Number(data.memory) : 0,
    };
  } catch (err) {
    return {
      statusId: -1,
      statusLabel: err.name === "AbortError" ? "Timeout" : "Network Error",
      error: `Could not reach ${base}. Use Local g++ in Settings for fast reliable compilation.`,
    };
  } finally {
    clearTimeout(timer);
  }
};

const runWandboxSingle = async ({ sourceCode, stdin, cppStd = "c++17" }) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  const start = Date.now();
  try {
    const res = await fetch("https://wandbox.org/api/compile.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        compiler: "gcc-head",
        options: ["c++14", "c++17", "c++20"].includes(cppStd) ? cppStd : "c++17",
        code: sourceCode,
        stdin: stdin || "",
      }),
    });
    const timeMs = Date.now() - start;
    if (!res.ok) {
      return {
        statusId: -1,
        statusLabel: `Cloud HTTP ${res.status}`,
        error: `Wandbox returned HTTP ${res.status}.`,
      };
    }
    const d = await res.json();
    if (d?.compiler_error && d.compiler_error.trim()) {
      return {
        statusId: 6,
        statusLabel: "Compilation Error",
        compileOutput: d.compiler_error,
        stdout: "",
        stderr: d.compiler_output || "",
        timeMs,
      };
    }
    if (d?.signal) {
      return {
        statusId: 11,
        statusLabel: `Runtime Error (${d.signal})`,
        stdout: d.program_output || "",
        stderr: d.program_error || d.signal,
        compileOutput: "",
        timeMs,
      };
    }
    const exitCode = Number(d?.status ?? 0);
    if (exitCode !== 0) {
      return {
        statusId: 11,
        statusLabel: `Runtime Error (exit ${exitCode})`,
        stdout: d.program_output || "",
        stderr: d.program_error || "",
        compileOutput: "",
        timeMs,
      };
    }
    return {
      statusId: 3,
      statusLabel: "Accepted",
      stdout: d.program_output || "",
      stderr: d.program_error || "",
      compileOutput: "",
      timeMs,
    };
  } catch (err) {
    return {
      statusId: -1,
      statusLabel: err.name === "AbortError" ? "Timeout" : "Network Error",
      error: "Could not reach Wandbox cloud compiler.",
    };
  } finally {
    clearTimeout(timer);
  }
};

const buildBatchSource = ({ prelude, userCode, driver, testcases }) => {
  const driverFn = driver.replace(/\bint\s+main\s*\(\s*\)/, "static int __a2z_driver_main()");
  const inputsArr = testcases.map(tc => JSON.stringify(tc.input || "")).join(",\n        ");
  return `${prelude}
${userCode}

${driverFn}

int main() {
    vector<string> __inputs = {
        ${inputsArr}
    };
    auto* __origIn = cin.rdbuf();
    auto* __origOut = cout.rdbuf();
    for (size_t __i = 0; __i < __inputs.size(); __i++) {
        istringstream __in(__inputs[__i]);
        ostringstream __out;
        cin.clear();
        cout.clear();
        cin.rdbuf(__in.rdbuf());
        cout.rdbuf(__out.rdbuf());
        __a2z_driver_main();
        cout.flush();
        cin.rdbuf(__origIn);
        cout.rdbuf(__origOut);
        cout << "<<<A2Z_START_" << __i << ">>>\\n" << __out.str() << "\\n<<<A2Z_END_" << __i << ">>>\\n";
    }
    return 0;
}
`;
};

const parseBatchOutputs = (raw, count) => {
  const s = raw || "";
  const out = [];
  for (let i = 0; i < count; i++) {
    const startTag = `<<<A2Z_START_${i}>>>`;
    const endTag = `<<<A2Z_END_${i}>>>`;
    const a = s.indexOf(startTag);
    const b = a === -1 ? -1 : s.indexOf(endTag, a + startTag.length);
    if (a === -1 || b === -1) out.push(null);
    else out.push(s.slice(a + startTag.length, b).replace(/^\r?\n/, "").replace(/\r?\n$/, ""));
  }
  return out;
};

const runGodboltCompiler = async ({ compilerId, sourceCode, stdin, cppStd = "c++17" }) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  const start = Date.now();
  const stdFlag = ["c++14", "c++17", "c++20"].includes(cppStd) ? cppStd : "c++17";
  try {
    const res = await fetch(`https://godbolt.org/api/compiler/${compilerId}/compile`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        source: sourceCode,
        options: {
          userArguments: `-std=${stdFlag} -O0`,
          executeParameters: { args: [], stdin: stdin || "" },
          compilerOptions: { executorRequest: true },
          filters: { execute: true },
        },
      }),
    });
    const wallMs = Date.now() - start;
    if (!res.ok) {
      return { statusId: -1, statusLabel: `Cloud HTTP ${res.status}`, error: `Godbolt (${compilerId}) returned HTTP ${res.status}.` };
    }
    const d = await res.json();
    const joinLines = (arr) => Array.isArray(arr) ? arr.map(x => x.text ?? "").join("\n") : "";
    if (d?.buildResult && d.buildResult.code !== 0) {
      return {
        statusId: 6,
        statusLabel: "Compilation Error",
        compileOutput: stripAnsi(joinLines(d.buildResult.stderr) || joinLines(d.buildResult.stdout) || "Compilation failed"),
        stdout: "",
        stderr: "",
        timeMs: wallMs,
      };
    }
    const stdout = joinLines(d?.stdout);
    const stderr = stripAnsi(joinLines(d?.stderr));
    const exitCode = Number(d?.code ?? 0);
    const timeMs = Number(d?.execTime) || wallMs;
    if (exitCode !== 0 && d?.didExecute !== false) {
      return {
        statusId: exitCode === 124 ? 5 : 11,
        statusLabel: exitCode === 124 ? "Time Limit Exceeded" : `Runtime Error (exit ${exitCode})`,
        stdout,
        stderr: stderr || (exitCode === 124 ? "Execution timed out." : ""),
        compileOutput: "",
        timeMs,
      };
    }
    return { statusId: 3, statusLabel: "Accepted", stdout, stderr, compileOutput: "", timeMs };
  } catch (err) {
    return {
      statusId: -1,
      statusLabel: err.name === "AbortError" ? "Timeout" : "Network Error",
      error: `Could not reach Godbolt (${compilerId}).`,
    };
  } finally {
    clearTimeout(timer);
  }
};

// Benchmarked fastest cloud compiler: clang1810 -O0 (1.36s vs 2.52s g141!), auto-fallback to g141
const runGodboltSingle = async ({ sourceCode, stdin, cppStd = "c++17" }) => {
  const c = await runGodboltCompiler({ compilerId: "clang1810", sourceCode, stdin, cppStd });
  if (c.statusId !== -1) return c;
  return runGodboltCompiler({ compilerId: "g141", sourceCode, stdin, cppStd });
};

const runCloudSingle = async ({ sourceCode, stdin, cfg }) => {
  if (cfg.engine === "judge0" || cfg.rapidApiKey?.trim()) {
    const j = await runJudge0Single({ sourceCode, stdin, cfg });
    if (j.statusId !== -1) return j;
    const g = await runGodboltSingle({ sourceCode, stdin, cppStd: cfg.cppStd });
    if (g.statusId !== -1) return g;
    return runWandboxSingle({ sourceCode, stdin, cppStd: cfg.cppStd });
  }
  if (cfg.engine === "wandbox") {
    const w = await runWandboxSingle({ sourceCode, stdin, cppStd: cfg.cppStd });
    if (w.statusId !== -1) return w;
    return runGodboltSingle({ sourceCode, stdin, cppStd: cfg.cppStd });
  }
  // Default fast cloud engine: Godbolt GCC 14.1 (~2-3s, CORS *, zero key!) -> Wandbox -> Judge0
  const g = await runGodboltSingle({ sourceCode, stdin, cppStd: cfg.cppStd });
  if (g.statusId !== -1) return g;
  const w = await runWandboxSingle({ sourceCode, stdin, cppStd: cfg.cppStd });
  if (w.statusId !== -1) return w;
  return runJudge0Single({ sourceCode, stdin, cfg });
};

// ════════════════════════════════════════════════════════════════════════════
// GFG-STYLE AI HINT MENTOR (GEMINI AI + INSTANT 0ms OFFLINE C++ BUG ANALYZER)
// ════════════════════════════════════════════════════════════════════════════
const extractErrorLines = (rawError) => {
  const out = [];
  const seen = new Set();
  for (const line of stripAnsi(rawError || "").split(/\r?\n/)) {
    const m = line.match(/^(?:solution\.cpp|main\.cpp):(\d+):(\d+):\s*(error|fatal error):\s*(.*)$/i);
    if (!m) continue;
    const key = `${m[1]}:${m[4]}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ line: Number(m[1]), col: Number(m[2]), message: m[4].trim() });
  }
  return out.slice(0, 6);
};

const analyzeOfflineCppHint = ({ code, verdict, compileError, input, expected, got, problemHint }) => {
  const lines = (code || "").split("\n");
  const findLine = (re) => {
    const idx = lines.findIndex(l => re.test(l) && !/^\s*\/\//.test(l));
    return idx >= 0 ? idx + 1 : null;
  };
  const v = (verdict || "").toLowerCase();

  // 1. Compilation Errors
  if (compileError) {
    const errs = extractErrorLines(compileError);
    const first = errs[0];
    const msg = (first?.message || compileError).toLowerCase();
    const ln = first?.line || null;
    if (/::(size|length|empty|top|front|back|begin|end)'?.*(to type|cannot convert|is a member function)/i.test(first?.message || compileError)) {
      const fn = (first?.message || compileError).match(/::(size|length|empty|top|front|back|begin|end)\b/)?.[1] || "size";
      const obj = ln ? (lines[ln - 1]?.match(/([a-zA-Z_]\w*)\s*\.\s*(?:size|length|empty|top|front|back|begin|end)\b/)?.[1] || "arr") : "arr";
      return { source: "offline", line: ln, badge: "Missing ()", title: `Missing () on ${obj}.${fn}()`, hint: `Line ${ln || "?"} par \`${obj}.${fn}\` ek member function hai — uske aage parentheses \`()\` lagana zaroori hai.`, tip: `Replace \`${obj}.${fn}\` with \`${obj}.${fn}()\`.` };
    }
    if (msg.includes("expected ';'")) {
      return { source: "offline", line: ln, badge: "Missing ;", title: "Missing semicolon (;)", hint: `Line ${ln || "?"} ke paas semicolon ';' miss hai. C++ mein har statement ke end mein ';' lagana zaroori hai.`, tip: ln ? "Line ke upar wali statement bhi check karo." : "" };
    }
    if (msg.includes("was not declared in this scope")) {
      const sym = first?.message?.match(/'([^']+)'/)?.[1] || "variable";
      return { source: "offline", line: ln, title: `Undeclared: '${sym}'`, hint: `'${sym}' ko use karne se pehle declare nahi kiya (ya spelling/case mismatch hai).`, tip: "Check karo variable sahi scope (loop/if ke bahar) mein declared hai ya nahi." };
    }
    if (msg.includes("has no member named")) {
      return { source: "offline", line: ln, title: "Function / member name mismatch", hint: "Starter `class Solution` ka exact function name aur parameters match karo — driver usi signature ko call karta hai.", tip: "Reset mat karo, sirf signature verify karo." };
    }
    if (msg.includes("expected '}'")) {
      return { source: "offline", line: ln, title: "Unclosed brace '{'", hint: "Ek opening '{' band nahi hua hai. Har function, loop, aur `class Solution { ... };` ka closing brace check karo.", tip: "`class Solution` ke end mein `};` zaroor hona chahiye." };
    }
    if (msg.includes("redefinition of 'int main'")) {
      return { source: "offline", line: findLine(/\bint\s+main\s*\(/), title: "Remove int main() in Judge Mode", hint: "Judge mode mein driver apna `main()` already add karta hai — sirf `class Solution` ke andar logic likho.", tip: "Standalone `main()` test karna ho toh `main.cpp (Free)` tab switch karo." };
    }
    if (msg.includes("invalid conversion") || msg.includes("cannot convert")) {
      return { source: "offline", line: ln, title: "Type mismatch", hint: `Line ${ln || "?"} par return type ya variable type expected type se match nahi kar raha.`, tip: "Function ka return type (`int`, `bool`, `vector<int>`, `long long`) check karo." };
    }
    return { source: "offline", line: ln, title: first ? `Compile error on line ${ln}` : "Compilation error", hint: first?.message || "Code compile nahi ho paya — red squiggle wali line inspect karo.", tip: "Error line pe click karke seedha Monaco editor mein jump karo." };
  }

  // 2. Runtime / TLE
  if (v.includes("time limit")) {
    return { source: "offline", line: findLine(/\bwhile\s*\(/), title: "Possible infinite loop / slow algo", hint: "Loop condition update ho rahi hai ya nahi check karo (`i++`, `l = mid + 1`, `r = mid - 1`).", tip: "Nested loops ko HashMap / Two Pointers / Binary Search se O(n) ya O(n log n) mein optimize karo." };
  }
  if (v.includes("runtime")) {
    const oob = findLine(/<=\s*[a-zA-Z_]\w*\.size\s*\(\)/);
    if (oob) return { source: "offline", line: oob, title: "Out-of-bounds loop (`<= .size()`)", hint: `Line ${oob} par \`<=\` use hua hai — last valid index \`.size() - 1\` hota hai.`, tip: "Change `<=` to `<` and check empty vector/string case." };
    return { source: "offline", line: findLine(/\[.*\]/), title: "Runtime crash / out-of-bounds", hint: "Array/vector index out of bounds, null pointer dereference, ya divide-by-zero check karo.", tip: "Failing input par single-element ya empty edge case dry-run karo." };
  }

  // 3. Wrong Answer smart pattern checks
  const hasNeg = /(^|[\s\n])-\d+/.test(input || "");
  const zeroMaxLine = findLine(/(max|maxi|largest|ans|res)\s*=\s*0\b/i);
  if (hasNeg && zeroMaxLine) {
    return { source: "offline", line: zeroMaxLine, title: "Zero init fails on negatives!", hint: `Line ${zeroMaxLine} par answer \`0\` se initialize kiya hai, par is testcase mein negative numbers hain — isliye \`0\` galat aa raha hai.`, tip: "First element `arr[0]` ya `INT_MIN` se initialize karo." };
  }
  const oobLine = findLine(/<=\s*[a-zA-Z_]\w*\.size\s*\(\)/);
  if (oobLine) {
    return { source: "offline", line: oobLine, title: "Off-by-one loop bound (`<=`)", hint: `Line ${oobLine} par \`.size()\` ke saath \`<=\` use kiya hai, jo array ke bahar read karta hai.`, tip: "Loop condition `<` rakho." };
  }
  const assignInIf = findLine(/\bif\s*\([^=!<>]*[^=!<>]=[^=][^)]*\)/);
  if (assignInIf) {
    return { source: "offline", line: assignInIf, title: "`=` instead of `==` in if-condition", hint: `Line ${assignInIf} par assignment \`=\` lag raha hai comparison \`==\` ki jagah.`, tip: "Double-check karo condition compare kar rahi hai ya assign." };
  }
  if (!(got || "").trim() && (expected || "").trim()) {
    return { source: "offline", line: null, title: "Empty output returned", hint: "Code ne kuch return/output nahi kiya. Check karo har branch mein sahi `return` statement hai ya empty vector return ho raha hai.", tip: problemHint || "" };
  }
  if (/\bint\b/.test(code || "") && !/\blong\s+long\b/.test(code || "") && /\b\d{9,}\b/.test(input || "")) {
    return { source: "offline", line: findLine(/\bint\b/), title: "Possible integer overflow", hint: "Is testcase mein bade numbers hain — `int` overflow ho sakta hai.", tip: "Sum/product variables ke liye `long long` (`0LL`, `2LL * x`) use karo." };
  }
  return {
    source: "offline",
    line: null,
    title: "Logic mismatch on this edge case",
    hint: `Expected \`${(expected || "").trim().slice(0, 40)}\` mila hona chahiye tha, par aapka output \`${(got || "").trim().slice(0, 40) || "(empty)"}\` aaya. Is input par step-by-step dry-run karo.`,
    tip: problemHint || "Edge cases check karo: single element, duplicates, negatives, sorted/unsorted.",
  };
};

const GEMINI_CACHE_LS = "dsa_gemini_models_v1";
const loadGeminiModelCache = (apiKey) => {
  try {
    const c = JSON.parse(localStorage.getItem(GEMINI_CACHE_LS));
    if (c && c.keySuffix === apiKey.slice(-8) && Array.isArray(c.models) && c.models.length > 0) return c.models;
  } catch {}
  return [];
};
const saveGeminiModelCache = (apiKey, models) => {
  try { localStorage.setItem(GEMINI_CACHE_LS, JSON.stringify({ keySuffix: apiKey.slice(-8), models })); } catch {}
};

const discoverGeminiModels = async (apiKey, signal) => {
  const cached = loadGeminiModelCache(apiKey);
  if (cached.length > 0) return cached;
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`, { signal });
  if (!res.ok) return [];
  const data = await res.json();
  const names = (data?.models || [])
    .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes("generateContent"))
    .map(m => String(m.name || "").replace(/^models\//, ""))
    .filter(n => n && !/embedding|imagen|veo|tts|audio|live|aqa|robotics/i.test(n));
  // Prioritize ultra-fast low-latency models first to avoid 503 overload & thinking delays!
  const preferred = [
    "gemini-2.5-flash-lite",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
    "gemini-flash-latest",
    "gemini-2.5-flash",
  ];
  const score = (n) => {
    const idx = preferred.indexOf(n);
    if (idx !== -1) return idx;
    if (/gemini-.*flash-lite/i.test(n)) return 10;
    if (/gemini-.*flash/i.test(n)) return 20;
    if (/gemini-.*pro/i.test(n)) return 40;
    return 100;
  };
  const sorted = [...new Set(names)].sort((a, b) => score(a) - score(b));
  if (sorted.length) saveGeminiModelCache(apiKey, sorted);
  return sorted;
};

const requestAiHint = async ({ cfg, problemName, problemHint, code, verdict, compileError, input, expected, got, level = 1 }) => {
  const key = (cfg?.geminiApiKey || "").trim();
  if (!key) {
    const off = analyzeOfflineCppHint({ code, verdict, compileError, input, expected, got, problemHint });
    return { ...off, needsKey: true };
  }
  const chosenModel = (cfg?.geminiModel || "auto").trim();
  const numbered = (code || "").split("\n").map((l, i) => `${i + 1}: ${l}`).join("\n");
  const prompt = [
    "You are GeeksforGeeks/LeetCode style C++ AI Hint Mentor. Help the student spot their mistake WITHOUT giving the full solution code.",
    `Hint strength: ${level === 1 ? "Gentle first nudge (point to the bug & ask/guide what to fix)" : "Stronger specific clue (explain the exact faulty condition/line clearly, still no full solution code)"}.`,
    "Reply in crisp Hinglish/English as STRICT JSON ONLY with keys: line (integer line number from the numbered code, or null), title (4-7 words), hint (1-3 short sentences), tip (1 short edge-case/dry-run tip).",
    `Problem: ${problemName}`,
    problemHint ? `Task: ${problemHint}` : "",
    `Verdict: ${verdict}`,
    compileError ? `Compiler Error:\n${compileError.slice(0, 1000)}` : `Failing Input:\n${(input || "").slice(0, 500)}\nExpected Output:\n${(expected || "").slice(0, 300)}\nStudent Output:\n${(got || "").slice(0, 300)}`,
    `Student C++ Code (numbered):\n${numbered.slice(0, 3200)}`,
  ].filter(Boolean).join("\n\n");

  const t0 = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 16000);
  try {
    // Fast candidate order — cached in localStorage so zero extra ListModels round-trip!
    let candidates = [];
    if (chosenModel && chosenModel !== "auto") candidates.push(chosenModel);
    const fastDefaults = ["gemini-2.5-flash-lite", "gemini-2.0-flash", "gemini-flash-latest", "gemini-2.5-flash"];
    const cached = loadGeminiModelCache(key);
    for (const m of (cached.length ? cached : fastDefaults)) {
      if (!candidates.includes(m)) candidates.push(m);
    }

    let lastErr = "No working Gemini model found";
    let resData = null;
    let usedModel = "";

    const tryModel = async (model) => {
      const genCfg = { temperature: 0.25, maxOutputTokens: 360, responseMimeType: "application/json" };
      // Disable thinking overhead on Gemini 2.5 models for ~4-6x faster hints!
      if (/^gemini-2\.5/i.test(model)) genCfg.thinkingConfig = { thinkingBudget: 0 };
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
      return fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: genCfg }),
      });
    };

    for (let i = 0; i < Math.min(candidates.length, 4); i++) {
      const model = candidates[i];
      const res = await tryModel(model);
      if (res.ok) {
        resData = await res.json();
        usedModel = model;
        // Promote fast working model to front of cache!
        const nextCache = [model, ...candidates.filter(m => m !== model)];
        saveGeminiModelCache(key, nextCache);
        break;
      }
      const errBody = await res.json().catch(() => ({}));
      const errMsg = errBody?.error?.message || `HTTP ${res.status}`;
      lastErr = `Gemini HTTP ${res.status}: ${errMsg.slice(0, 90)}`;
      // Auto-fallback on 404 (deprecated), 429 (rate limit), 500/503/504 (high demand/overloaded)!
      const retryable = [404, 429, 500, 503, 504].includes(res.status) || (res.status === 400 && /model|thinking/i.test(errMsg));
      if (!retryable) break;
      // On 404, refresh model list once from Google
      if (res.status === 404 && !cached.length) {
        const fresh = await discoverGeminiModels(key, controller.signal).catch(() => []);
        for (const m of fresh) if (!candidates.includes(m)) candidates.push(m);
      }
    }

    if (!resData) {
      const off = analyzeOfflineCppHint({ code, verdict, compileError, input, expected, got, problemHint });
      return { ...off, apiError: `${lastErr} — showing Smart Hint.` };
    }

    const parts = resData?.candidates?.[0]?.content?.parts || [];
    const rawText = parts.map(p => p.text || "").join("\n").trim();
    const cleaned = rawText.replace(/^```(?:json)?\s*/i, "").replace(/```$/, "").trim();
    const objMatch = cleaned.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(objMatch ? objMatch[0] : cleaned);
    const maxLine = (code || "").split("\n").length;
    const validLine = Number.isInteger(parsed.line) && parsed.line >= 1 && parsed.line <= maxLine ? parsed.line : null;
    return {
      source: "gemini",
      model: usedModel,
      latencyMs: Date.now() - t0,
      line: validLine,
      title: String(parsed.title || "AI Hint"),
      hint: String(parsed.hint || "Check the highlighted section carefully."),
      tip: parsed.tip ? String(parsed.tip) : "",
    };
  } catch (err) {
    const off = analyzeOfflineCppHint({ code, verdict, compileError, input, expected, got, problemHint });
    return { ...off, apiError: err.name === "AbortError" ? "AI timed out — showing Smart Hint." : `AI error (${err.message?.slice(0, 60) || "parse"}) — showing Smart Hint.` };
  } finally {
    clearTimeout(timer);
  }
};

function renderHintText(text) {
  if (!text) return null;
  const parts = String(text).split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} style={{ padding: "1px 5px", borderRadius: 5, background: "rgba(255,255,255,0.09)", color: "#FDE68A", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.92em", fontWeight: 700 }}>
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} style={{ color: "#FFFFFF", fontWeight: 800 }}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function AiHintBox({ state, onJumpLine, onStronger, onClose, onOpenSettings }) {
  if (!state) return null;
  const { loading, refining, data, level = 1 } = state;
  return (
    <div style={{
      marginTop: 8, padding: "12px 13px", borderRadius: 11,
      background: "linear-gradient(150deg, rgba(139,92,246,0.16) 0%, rgba(12,18,30,0.95) 100%)",
      border: "1px solid rgba(167,139,250,0.42)",
      boxShadow: "0 10px 26px -14px rgba(139,92,246,0.45)",
      display: "flex", flexDirection: "column", gap: 7,
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          <span style={{ fontSize: 10, fontWeight: 900, letterSpacing: "0.06em", padding: "2px 8px", borderRadius: 99, color: data?.source === "gemini" ? "#DDD6FE" : "#67E8F9", background: data?.source === "gemini" ? "rgba(139,92,246,0.3)" : "rgba(34,211,238,0.16)", border: `1px solid ${data?.source === "gemini" ? "rgba(167,139,250,0.5)" : "rgba(34,211,238,0.4)"}` }}>
            {loading ? "🤖 ANALYZING…" : data?.source === "gemini" ? `✨ GEMINI AI · HINT ${level}` : "🧠 SMART HINT"}
          </span>
          {refining && (
            <span style={{ fontSize: 10, fontWeight: 700, color: "#C4B5FD", opacity: 0.9 }}>✨ Refining with AI…</span>
          )}
          {data?.latencyMs && !loading && (
            <span style={{ fontSize: 10, fontWeight: 700, color: "#4ADE80", fontFamily: "'JetBrains Mono', monospace" }}>
              ⚡ {(data.latencyMs / 1000).toFixed(1)}s{data.model ? ` · ${data.model}` : ""}
            </span>
          )}
          {data?.line && !loading && (
            <button
              onClick={() => onJumpLine?.(data.line)}
              title={`Jump to line ${data.line} in editor`}
              style={{ fontSize: 10.5, fontWeight: 800, padding: "2px 8px", borderRadius: 99, border: "1px solid rgba(251,191,36,0.5)", background: "rgba(245,158,11,0.18)", color: "#FDE68A", cursor: "pointer", fontFamily: "'JetBrains Mono', monospace" }}
            >
              📍 Line {data.line}
            </button>
          )}
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", color: "#94A3B8", fontSize: 12, cursor: "pointer", padding: "0 4px" }} title="Hide hint">✕</button>
      </div>

      {loading && !data ? (
        <div style={{ fontSize: 12, color: "#CBD5E1" }}>Checking your code & failing case…</div>
      ) : data ? (
        <>
          <div style={{ fontSize: 13, fontWeight: 800, color: "#FFFFFF" }}>{renderHintText(data.title)}</div>
          <div style={{ fontSize: 12.2, color: "#E2E8F0", lineHeight: 1.55 }}>{renderHintText(data.hint)}</div>
          {data.tip && (
            <div style={{ fontSize: 11.5, color: "#DDD6FE", background: "rgba(255,255,255,0.045)", borderRadius: 8, padding: "6px 9px", borderLeft: "2px solid #A78BFA" }}>
              💡 <b>Tip:</b> {renderHintText(data.tip)}
            </div>
          )}
          {data.apiError && (
            <div style={{ fontSize: 10.5, color: "#FCD34D", lineHeight: 1.4 }}>⚠ {data.apiError}</div>
          )}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 2 }}>
            {level < 2 && data.source === "gemini" && (
              <GlowButton variant="purple" size="sm" onClick={onStronger}>💡 Stronger Hint</GlowButton>
            )}
            {data.needsKey && (
              <GlowButton variant="cyan" size="sm" onClick={onOpenSettings}>⚙ Add free Gemini key</GlowButton>
            )}
          </div>
        </>
      ) : null}
    </div>
  );
}

// All 40 Step 3 (Arrays) Judge0 C++ problem definitions.
// Format:
//   [id]: {
//     hint: short I/O spec shown in the judge header,
//     starter: editable C++ Solution class shown in the IDE,
//     driver: hidden main() body appended after helper prelude + user code,
//     compare: "exact" | "tokens" (default "exact" with normalized whitespace/newlines),
//     testcases: [{ input, expected, hidden?, label? }, ...]
//   }

const CPP_PRELUDE = `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <map>
#include <unordered_map>
#include <set>
#include <unordered_set>
#include <queue>
#include <stack>
#include <deque>
#include <numeric>
#include <climits>
#include <limits>
#include <cmath>
#include <sstream>
#include <functional>
#include <bitset>
#include <tuple>
#include <iomanip>
#include <cctype>
#include <cstring>
#include <array>
#include <list>
#include <utility>
#include <cstdint>
#include <iterator>
#include <memory>
#include <cassert>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode() : val(0), next(nullptr) {}
    ListNode(int x) : val(x), next(nullptr) {}
    ListNode(int x, ListNode* n) : val(x), next(n) {}
};

struct DLLNode {
    int data;
    DLLNode* prev;
    DLLNode* next;
    DLLNode(int x) : data(x), prev(nullptr), next(nullptr) {}
};

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode() : val(0), left(nullptr), right(nullptr) {}
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
    TreeNode(int x, TreeNode* l, TreeNode* r) : val(x), left(l), right(r) {}
};

static inline vector<int> __readVec(int n) {
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    return a;
}
static inline vector<long long> __readLLVec(int n) {
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    return a;
}
static inline vector<string> __readStrVec(int n) {
    vector<string> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    return a;
}
static inline vector<vector<int>> __readMat(int r, int c) {
    vector<vector<int>> m(r, vector<int>(c));
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) cin >> m[i][j];
    return m;
}
static inline void __printVec(const vector<int>& a) {
    for (int i = 0; i < (int)a.size(); i++) {
        if (i) cout << ' ';
        cout << a[i];
    }
    cout << '\\n';
}
static inline void __printLLVec(const vector<long long>& a) {
    for (int i = 0; i < (int)a.size(); i++) {
        if (i) cout << ' ';
        cout << a[i];
    }
    cout << '\\n';
}
static inline void __printStrVec(const vector<string>& a) {
    for (int i = 0; i < (int)a.size(); i++) {
        if (i) cout << ' ';
        cout << a[i];
    }
    cout << '\\n';
}
static inline void __printMat(const vector<vector<int>>& m) {
    for (const auto& r : m) __printVec(r);
}
static inline ListNode* __buildList(int n) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        tail->next = new ListNode(x);
        tail = tail->next;
    }
    return dummy.next;
}
static inline void __printList(ListNode* head) {
    bool first = true;
    int guard = 0;
    while (head && guard++ < 100000) {
        if (!first) cout << ' ';
        cout << head->val;
        first = false;
        head = head->next;
    }
    cout << '\\n';
}
static inline DLLNode* __buildDLL(int n) {
    DLLNode* head = nullptr;
    DLLNode* tail = nullptr;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        DLLNode* node = new DLLNode(x);
        if (!head) { head = tail = node; }
        else { tail->next = node; node->prev = tail; tail = node; }
    }
    return head;
}
static inline void __printDLL(DLLNode* head) {
    bool first = true;
    int guard = 0;
    while (head && guard++ < 100000) {
        if (!first) cout << ' ';
        cout << head->data;
        first = false;
        head = head->next;
    }
    cout << '\\n';
}
static inline TreeNode* __buildTree(const vector<string>& tokens) {
    if (tokens.empty() || tokens[0] == "null" || tokens[0] == "N") return nullptr;
    TreeNode* root = new TreeNode(stoi(tokens[0]));
    queue<TreeNode*> q;
    q.push(root);
    size_t i = 1;
    while (!q.empty() && i < tokens.size()) {
        TreeNode* cur = q.front(); q.pop();
        if (i < tokens.size() && tokens[i] != "null" && tokens[i] != "N") {
            cur->left = new TreeNode(stoi(tokens[i]));
            q.push(cur->left);
        }
        i++;
        if (i < tokens.size() && tokens[i] != "null" && tokens[i] != "N") {
            cur->right = new TreeNode(stoi(tokens[i]));
            q.push(cur->right);
        }
        i++;
    }
    return root;
}
static inline void __printTreeLevel(TreeNode* root) {
    if (!root) { cout << "null\\n"; return; }
    vector<string> out;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        TreeNode* cur = q.front(); q.pop();
        if (!cur) { out.push_back("null"); continue; }
        out.push_back(to_string(cur->val));
        q.push(cur->left);
        q.push(cur->right);
    }
    while (!out.empty() && out.back() == "null") out.pop_back();
    __printStrVec(out);
}
static inline TreeNode* __findTreeNode(TreeNode* root, int val) {
    if (!root) return nullptr;
    if (root->val == val) return root;
    TreeNode* l = __findTreeNode(root->left, val);
    return l ? l : __findTreeNode(root->right, val);
}
`;

const ARRAY_JUDGE = {
  // ── 3.1 Arrays — Easy ─────────────────────────────────────────────────────
  38: {
    hint: "Return the largest integer in arr.",
    starter: `class Solution {\npublic:\n    int largest(vector<int>& arr) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    cout << sol.largest(arr) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "8\n3 1 4 1 5 9 2 6", expected: "9" },
      { label: "Sample 2", input: "4\n-5 -2 -8 -1", expected: "-1" },
      { label: "Hidden 1", input: "1\n42", expected: "42", hidden: true },
      { label: "Hidden 2", input: "5\n7 7 7 7 7", expected: "7", hidden: true },
    ],
  },
  39: {
    hint: "Return the second largest DISTINCT element, or -1 if none exists.",
    starter: `class Solution {\npublic:\n    int getSecondLargest(vector<int>& arr) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    cout << sol.getSecondLargest(arr) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "5\n10 20 4 45 99", expected: "45" },
      { label: "Sample 2", input: "3\n5 5 5", expected: "-1" },
      { label: "Hidden 1", input: "4\n10 5 10 8", expected: "8", hidden: true },
      { label: "Hidden 2", input: "3\n-1 -2 -3", expected: "-2", hidden: true },
    ],
  },
  40: {
    hint: "Return true if arr is sorted in non-decreasing order, else false.",
    starter: `class Solution {\npublic:\n    bool isSorted(vector<int>& arr) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    cout << (sol.isSorted(arr) ? "true" : "false") << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "4\n1 2 3 4", expected: "true" },
      { label: "Sample 2", input: "4\n1 3 2 4", expected: "false" },
      { label: "Hidden 1", input: "5\n1 2 2 3 3", expected: "true", hidden: true },
      { label: "Hidden 2", input: "1\n99", expected: "true", hidden: true },
    ],
  },
  41: {
    hint: "Modify nums in-place to put unique elements first and return count k.",
    starter: `class Solution {\npublic:\n    int removeDuplicates(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    int k = sol.removeDuplicates(nums);\n    cout << k << '\\n';\n    vector<int> out(nums.begin(), nums.begin() + max(0, min(k, (int)nums.size())));\n    __printVec(out);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "5\n1 1 2 2 3", expected: "3\n1 2 3" },
      { label: "Sample 2", input: "6\n0 0 1 1 1 2", expected: "3\n0 1 2" },
      { label: "Hidden 1", input: "4\n5 5 5 5", expected: "1\n5", hidden: true },
      { label: "Hidden 2", input: "4\n-3 -1 0 2", expected: "4\n-3 -1 0 2", hidden: true },
    ],
  },
  42: {
    hint: "Rotate arr left by 1 place in-place.",
    starter: `class Solution {\npublic:\n    void rotateLeftOne(vector<int>& arr) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    sol.rotateLeftOne(arr);\n    __printVec(arr);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "5\n1 2 3 4 5", expected: "2 3 4 5 1" },
      { label: "Sample 2", input: "1\n10", expected: "10" },
      { label: "Hidden 1", input: "2\n7 9", expected: "9 7", hidden: true },
      { label: "Hidden 2", input: "4\n-1 0 3 5", expected: "0 3 5 -1", hidden: true },
    ],
  },
  43: {
    hint: "Rotate arr left by d places in-place (handle d >= n).",
    starter: `class Solution {\npublic:\n    void leftRotate(vector<int>& arr, int d) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n, d; if (!(cin >> n >> d)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    sol.leftRotate(arr, d);\n    __printVec(arr);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "5 2\n1 2 3 4 5", expected: "3 4 5 1 2" },
      { label: "Sample 2", input: "2 3\n1 2", expected: "2 1" },
      { label: "Hidden 1", input: "5 5\n1 2 3 4 5", expected: "1 2 3 4 5", hidden: true },
      { label: "Hidden 2", input: "6 0\n9 8 7 6 5 4", expected: "9 8 7 6 5 4", hidden: true },
    ],
  },
  44: {
    hint: "Move all 0s to the end in-place while keeping non-zero order.",
    starter: `class Solution {\npublic:\n    void moveZeroes(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    sol.moveZeroes(nums);\n    __printVec(nums);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "5\n0 1 0 3 12", expected: "1 3 12 0 0" },
      { label: "Sample 2", input: "3\n0 0 1", expected: "1 0 0" },
      { label: "Hidden 1", input: "4\n1 2 3 4", expected: "1 2 3 4", hidden: true },
      { label: "Hidden 2", input: "3\n0 0 0", expected: "0 0 0", hidden: true },
    ],
  },
  45: {
    hint: "Return the first 0-based index of target in arr, or -1 if absent.",
    starter: `class Solution {\npublic:\n    int linearSearch(vector<int>& arr, int target) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n, target; if (!(cin >> n >> target)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    cout << sol.linearSearch(arr, target) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "5 1\n4 5 1 2 3", expected: "2" },
      { label: "Sample 2", input: "2 5\n10 20", expected: "-1" },
      { label: "Hidden 1", input: "4 7\n7 7 7 7", expected: "0", hidden: true },
      { label: "Hidden 2", input: "4 -3\n1 2 -3 4", expected: "2", hidden: true },
    ],
  },
  46: {
    hint: "Return the sorted unique UNION of two sorted arrays a and b.",
    starter: `class Solution {\npublic:\n    vector<int> findUnion(vector<int>& a, vector<int>& b) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n, m; if (!(cin >> n >> m)) return 0;\n    auto a = __readVec(n);\n    auto b = __readVec(m);\n    Solution sol;\n    __printVec(sol.findUnion(a, b));\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "3 3\n1 2 3\n2 3 4", expected: "1 2 3 4" },
      { label: "Sample 2", input: "2 2\n1 1\n1 1", expected: "1" },
      { label: "Hidden 1", input: "5 5\n1 2 3 4 5\n1 2 3 6 7", expected: "1 2 3 4 5 6 7", hidden: true },
      { label: "Hidden 2", input: "3 2\n-5 -2 0\n-2 3", expected: "-5 -2 0 3", hidden: true },
    ],
  },
  47: {
    hint: "Array holds N-1 distinct numbers from 1..N. Return the missing number.",
    starter: `class Solution {\npublic:\n    int missingNumber(vector<int>& arr) {\n        // Write your code here (numbers are from 1 to arr.size() + 1)\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    cout << sol.missingNumber(arr) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "4\n1 2 4 5", expected: "3" },
      { label: "Sample 2", input: "1\n1", expected: "2" },
      { label: "Hidden 1", input: "4\n2 3 4 5", expected: "1", hidden: true },
      { label: "Hidden 2", input: "7\n8 2 4 5 3 7 1", expected: "6", hidden: true },
    ],
  },
  48: {
    hint: "Return the maximum number of consecutive 1s in the binary array.",
    starter: `class Solution {\npublic:\n    int findMaxConsecutiveOnes(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    cout << sol.findMaxConsecutiveOnes(nums) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "6\n1 1 0 1 1 1", expected: "3" },
      { label: "Sample 2", input: "3\n0 0 0", expected: "0" },
      { label: "Hidden 1", input: "5\n1 1 1 1 1", expected: "5", hidden: true },
      { label: "Hidden 2", input: "6\n1 0 1 1 0 1", expected: "2", hidden: true },
    ],
  },
  49: {
    hint: "Every element appears twice except one. Return that unique element.",
    starter: `class Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    cout << sol.singleNumber(nums) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "5\n4 1 2 1 2", expected: "4" },
      { label: "Sample 2", input: "3\n2 2 1", expected: "1" },
      { label: "Hidden 1", input: "1\n99", expected: "99", hidden: true },
      { label: "Hidden 2", input: "5\n-7 3 -7 5 3", expected: "5", hidden: true },
    ],
  },
  50: {
    hint: "Return max length of a subarray summing to k (positive integers).",
    starter: `class Solution {\npublic:\n    int longestSubarray(vector<int>& arr, int k) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n, k; if (!(cin >> n >> k)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    cout << sol.longestSubarray(arr, k) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "7 3\n1 2 3 1 1 1 1", expected: "3" },
      { label: "Sample 2", input: "3 3\n2 4 6", expected: "0" },
      { label: "Hidden 1", input: "6 15\n10 5 2 7 1 9", expected: "4", hidden: true },
      { label: "Hidden 2", input: "5 5\n5 1 1 1 2", expected: "4", hidden: true },
    ],
  },
  51: {
    hint: "Return max length of a subarray summing to k (positives, zeros & negatives).",
    starter: `class Solution {\npublic:\n    int longestSubarray(vector<int>& arr, int k) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n, k; if (!(cin >> n >> k)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    cout << sol.longestSubarray(arr, k) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "5 3\n1 -1 5 -2 3", expected: "4" },
      { label: "Sample 2", input: "3 3\n1 2 3", expected: "2" },
      { label: "Hidden 1", input: "4 0\n-1 1 0 0", expected: "4", hidden: true },
      { label: "Hidden 2", input: "5 -5\n-2 -3 1 2 -3", expected: "5", hidden: true },
    ],
  },

  // ── 3.2 Arrays — Medium ───────────────────────────────────────────────────
  52: {
    hint: "Return 0-based indices {i, j} such that nums[i] + nums[j] == target (order ignored).",
    starter: `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n, target; if (!(cin >> n >> target)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    auto ans = sol.twoSum(nums, target);\n    sort(ans.begin(), ans.end());\n    __printVec(ans);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "4 9\n2 7 11 15", expected: "0 1" },
      { label: "Sample 2", input: "3 6\n3 2 4", expected: "1 2" },
      { label: "Hidden 1", input: "2 6\n3 3", expected: "0 1", hidden: true },
      { label: "Hidden 2", input: "4 -8\n-1 -2 -3 -5", expected: "2 3", hidden: true },
    ],
  },
  53: {
    hint: "Sort array containing only 0s, 1s and 2s in-place.",
    starter: `class Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    sol.sortColors(nums);\n    __printVec(nums);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "6\n0 1 2 0 1 2", expected: "0 0 1 1 2 2" },
      { label: "Sample 2", input: "3\n2 0 1", expected: "0 1 2" },
      { label: "Hidden 1", input: "1\n2", expected: "2", hidden: true },
      { label: "Hidden 2", input: "5\n2 2 1 0 0", expected: "0 0 1 2 2", hidden: true },
    ],
  },
  54: {
    hint: "Return the element appearing strictly more than n/2 times.",
    starter: `class Solution {\npublic:\n    int majorityElement(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    cout << sol.majorityElement(nums) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "3\n3 2 3", expected: "3" },
      { label: "Sample 2", input: "7\n2 2 1 1 1 2 2", expected: "2" },
      { label: "Hidden 1", input: "1\n9", expected: "9", hidden: true },
      { label: "Hidden 2", input: "5\n-1 -1 2 -1 3", expected: "-1", hidden: true },
    ],
  },
  55: {
    hint: "Return the maximum sum of any non-empty contiguous subarray.",
    starter: `class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    cout << sol.maxSubArray(nums) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "9\n-2 1 -3 4 -1 2 1 -5 4", expected: "6" },
      { label: "Sample 2", input: "1\n1", expected: "1" },
      { label: "Hidden 1", input: "4\n-5 -2 -8 -1", expected: "-1", hidden: true },
      { label: "Hidden 2", input: "5\n5 4 -1 7 8", expected: "23", hidden: true },
    ],
  },
  56: {
    hint: "Return the contiguous subarray having the maximum sum.",
    starter: `class Solution {\npublic:\n    vector<int> maxSubArrayElements(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    __printVec(sol.maxSubArrayElements(nums));\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "9\n-2 1 -3 4 -1 2 1 -5 4", expected: "4 -1 2 1" },
      { label: "Sample 2", input: "1\n7", expected: "7" },
      { label: "Hidden 1", input: "4\n-5 -2 -8 -1", expected: "-1", hidden: true },
      { label: "Hidden 2", input: "5\n5 4 -1 7 8", expected: "5 4 -1 7 8", hidden: true },
    ],
  },
  57: {
    hint: "Return max profit from one buy and one sell (0 if no profit).",
    starter: `class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto prices = __readVec(n);\n    Solution sol;\n    cout << sol.maxProfit(prices) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "6\n7 1 5 3 6 4", expected: "5" },
      { label: "Sample 2", input: "5\n7 6 4 3 1", expected: "0" },
      { label: "Hidden 1", input: "1\n5", expected: "0", hidden: true },
      { label: "Hidden 2", input: "5\n2 4 1 7 3", expected: "6", hidden: true },
    ],
  },
  58: {
    hint: "Equal positives & negatives. Return array starting with positive, alternating +/- preserving relative order.",
    starter: `class Solution {\npublic:\n    vector<int> rearrangeArray(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    __printVec(sol.rearrangeArray(nums));\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "6\n3 1 -2 -5 2 -4", expected: "3 -2 1 -5 2 -4" },
      { label: "Sample 2", input: "2\n-1 1", expected: "1 -1" },
      { label: "Hidden 1", input: "4\n1 2 -3 -4", expected: "1 -3 2 -4", hidden: true },
      { label: "Hidden 2", input: "4\n-5 -2 4 9", expected: "4 -5 9 -2", hidden: true },
    ],
  },
  59: {
    hint: "Rearrange nums into the next lexicographically greater permutation in-place.",
    starter: `class Solution {\npublic:\n    void nextPermutation(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    sol.nextPermutation(nums);\n    __printVec(nums);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "3\n1 2 3", expected: "1 3 2" },
      { label: "Sample 2", input: "3\n3 2 1", expected: "1 2 3" },
      { label: "Hidden 1", input: "3\n1 1 5", expected: "1 5 1", hidden: true },
      { label: "Hidden 2", input: "4\n1 3 2 4", expected: "1 3 4 2", hidden: true },
    ],
  },
  60: {
    hint: "Return all leaders (elements >= every element to their right) in left-to-right order.",
    starter: `class Solution {\npublic:\n    vector<int> leaders(vector<int>& arr) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    __printVec(sol.leaders(arr));\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "6\n16 17 4 3 5 2", expected: "17 5 2" },
      { label: "Sample 2", input: "1\n1", expected: "1" },
      { label: "Hidden 1", input: "4\n10 4 4 2", expected: "10 4 4 2", hidden: true },
      { label: "Hidden 2", input: "4\n1 2 3 4", expected: "4", hidden: true },
    ],
  },
  61: {
    hint: "Return the length of the longest consecutive integer sequence.",
    starter: `class Solution {\npublic:\n    int longestConsecutive(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    cout << sol.longestConsecutive(nums) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "6\n100 4 200 1 3 2", expected: "4" },
      { label: "Sample 2", input: "10\n0 3 7 2 5 8 4 6 0 1", expected: "9" },
      { label: "Hidden 1", input: "0\n", expected: "0", hidden: true },
      { label: "Hidden 2", input: "5\n1 2 0 1 3", expected: "4", hidden: true },
    ],
  },
  62: {
    hint: "If an element is 0, set its entire row and column to 0 in-place.",
    starter: `class Solution {\npublic:\n    void setZeroes(vector<vector<int>>& matrix) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int r, c; if (!(cin >> r >> c)) return 0;\n    vector<vector<int>> mat(r, vector<int>(c));\n    for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) cin >> mat[i][j];\n    Solution sol;\n    sol.setZeroes(mat);\n    __printMat(mat);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "3 3\n1 1 1\n1 0 1\n1 1 1", expected: "1 0 1\n0 0 0\n1 0 1" },
      { label: "Sample 2", input: "3 4\n0 1 2 0\n3 4 5 2\n1 3 1 5", expected: "0 0 0 0\n0 4 5 0\n0 3 1 0" },
      { label: "Hidden 1", input: "2 2\n1 2\n3 4", expected: "1 2\n3 4", hidden: true },
      { label: "Hidden 2", input: "1 3\n1 0 3", expected: "0 0 0", hidden: true },
    ],
  },
  63: {
    hint: "Rotate the n×n matrix by 90 degrees clockwise in-place.",
    starter: `class Solution {\npublic:\n    void rotate(vector<vector<int>>& matrix) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    vector<vector<int>> mat(n, vector<int>(n));\n    for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) cin >> mat[i][j];\n    Solution sol;\n    sol.rotate(mat);\n    __printMat(mat);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "3\n1 2 3\n4 5 6\n7 8 9", expected: "7 4 1\n8 5 2\n9 6 3" },
      { label: "Sample 2", input: "2\n1 2\n3 4", expected: "3 1\n4 2" },
      { label: "Hidden 1", input: "1\n9", expected: "9", hidden: true },
      { label: "Hidden 2", input: "4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16", expected: "13 9 5 1\n14 10 6 2\n15 11 7 3\n16 12 8 4", hidden: true },
    ],
  },
  64: {
    hint: "Return all elements of the r×c matrix in spiral order.",
    starter: `class Solution {\npublic:\n    vector<int> spiralOrder(vector<vector<int>>& matrix) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int r, c; if (!(cin >> r >> c)) return 0;\n    vector<vector<int>> mat(r, vector<int>(c));\n    for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) cin >> mat[i][j];\n    Solution sol;\n    __printVec(sol.spiralOrder(mat));\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "3 3\n1 2 3\n4 5 6\n7 8 9", expected: "1 2 3 6 9 8 7 4 5" },
      { label: "Sample 2", input: "3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12", expected: "1 2 3 4 8 12 11 10 9 5 6 7" },
      { label: "Hidden 1", input: "1 3\n5 6 7", expected: "5 6 7", hidden: true },
      { label: "Hidden 2", input: "3 1\n5\n6\n7", expected: "5 6 7", hidden: true },
    ],
  },
  65: {
    hint: "Return total number of contiguous subarrays whose sum equals k.",
    starter: `class Solution {\npublic:\n    int subarraySum(vector<int>& nums, int k) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n, k; if (!(cin >> n >> k)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    cout << sol.subarraySum(nums, k) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "3 2\n1 1 1", expected: "2" },
      { label: "Sample 2", input: "3 3\n1 2 3", expected: "2" },
      { label: "Hidden 1", input: "3 0\n0 0 0", expected: "6", hidden: true },
      { label: "Hidden 2", input: "5 0\n1 -1 1 -1 0", expected: "7", hidden: true },
    ],
  },

  // ── 3.3 Arrays — Hard ─────────────────────────────────────────────────────
  66: {
    hint: "Return the first numRows rows of Pascal's Triangle.",
    starter: `class Solution {\npublic:\n    vector<vector<int>> generate(int numRows) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    Solution sol;\n    __printMat(sol.generate(n));\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "5", expected: "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1" },
      { label: "Sample 2", input: "1", expected: "1" },
      { label: "Hidden 1", input: "3", expected: "1\n1 1\n1 2 1", hidden: true },
      { label: "Hidden 2", input: "6", expected: "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1\n1 5 10 10 5 1", hidden: true },
    ],
  },
  67: {
    hint: "Return all elements appearing strictly more than floor(n/3) times (order ignored).",
    starter: `class Solution {\npublic:\n    vector<int> majorityElement(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    auto ans = sol.majorityElement(nums);\n    sort(ans.begin(), ans.end());\n    __printVec(ans);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "3\n3 2 3", expected: "3" },
      { label: "Sample 2", input: "2\n1 2", expected: "1 2" },
      { label: "Hidden 1", input: "1\n7", expected: "7", hidden: true },
      { label: "Hidden 2", input: "6\n1 1 2 2 3 4", expected: "", hidden: true },
    ],
  },
  68: {
    hint: "Return all unique triplets summing to 0 (driver sorts output automatically).",
    starter: `class Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    auto ans = sol.threeSum(nums);\n    for (auto& t : ans) sort(t.begin(), t.end());\n    sort(ans.begin(), ans.end());\n    ans.erase(unique(ans.begin(), ans.end()), ans.end());\n    __printMat(ans);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "6\n-1 0 1 2 -1 -4", expected: "-1 -1 2\n-1 0 1" },
      { label: "Sample 2", input: "3\n0 1 1", expected: "" },
      { label: "Hidden 1", input: "3\n0 0 0", expected: "0 0 0", hidden: true },
      { label: "Hidden 2", input: "6\n-2 0 1 1 2 -1", expected: "-2 0 2\n-2 1 1\n-1 0 1", hidden: true },
    ],
  },
  69: {
    hint: "Return all unique quadruplets summing to target (use long long for sums!).",
    starter: `class Solution {\npublic:\n    vector<vector<int>> fourSum(vector<int>& nums, int target) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n, target; if (!(cin >> n >> target)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    auto ans = sol.fourSum(nums, target);\n    for (auto& q : ans) sort(q.begin(), q.end());\n    sort(ans.begin(), ans.end());\n    ans.erase(unique(ans.begin(), ans.end()), ans.end());\n    __printMat(ans);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "6 0\n1 0 -1 0 -2 2", expected: "-2 -1 1 2\n-2 0 0 2\n-1 0 0 1" },
      { label: "Sample 2", input: "5 8\n2 2 2 2 2", expected: "2 2 2 2" },
      { label: "Hidden 1", input: "4 0\n1000000000 1000000000 1000000000 1000000000", expected: "", hidden: true },
      { label: "Hidden 2", input: "4 10\n1 2 3 4", expected: "1 2 3 4", hidden: true },
    ],
  },
  70: {
    hint: "Return the length of the longest subarray with sum equal to 0.",
    starter: `class Solution {\npublic:\n    int maxLen(vector<int>& arr) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    cout << sol.maxLen(arr) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "8\n15 -2 2 -8 1 7 10 23", expected: "5" },
      { label: "Sample 2", input: "3\n2 10 4", expected: "0" },
      { label: "Hidden 1", input: "5\n1 0 -4 3 1", expected: "4", hidden: true },
      { label: "Hidden 2", input: "4\n0 0 0 0", expected: "4", hidden: true },
    ],
  },
  71: {
    hint: "Return the count of subarrays whose bitwise XOR equals k.",
    starter: `class Solution {\npublic:\n    int subarrayXor(vector<int>& arr, int k) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n, k; if (!(cin >> n >> k)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    cout << sol.subarrayXor(arr, k) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "5 6\n4 2 2 6 4", expected: "4" },
      { label: "Sample 2", input: "4 5\n5 6 7 8", expected: "1" },
      { label: "Hidden 1", input: "4 0\n0 0 0 0", expected: "10", hidden: true },
      { label: "Hidden 2", input: "4 5\n5 5 5 5", expected: "6", hidden: true },
    ],
  },
  72: {
    hint: "Merge all overlapping intervals and return the merged list.",
    starter: `class Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    vector<vector<int>> iv(n, vector<int>(2));\n    for (int i = 0; i < n; i++) cin >> iv[i][0] >> iv[i][1];\n    Solution sol;\n    auto ans = sol.merge(iv);\n    sort(ans.begin(), ans.end());\n    __printMat(ans);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "4\n1 3\n2 6\n8 10\n15 18", expected: "1 6\n8 10\n15 18" },
      { label: "Sample 2", input: "2\n1 4\n4 5", expected: "1 5" },
      { label: "Hidden 1", input: "3\n6 8\n1 9\n2 4", expected: "1 9", hidden: true },
      { label: "Hidden 2", input: "1\n3 7", expected: "3 7", hidden: true },
    ],
  },
  73: {
    hint: "Merge sorted nums2 (size n) into nums1 (size m+n) in-place.",
    starter: `class Solution {\npublic:\n    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int m, n; if (!(cin >> m >> n)) return 0;\n    vector<int> nums1(m + n, 0);\n    for (int i = 0; i < m; i++) cin >> nums1[i];\n    auto nums2 = __readVec(n);\n    Solution sol;\n    sol.merge(nums1, m, nums2, n);\n    __printVec(nums1);\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "3 3\n1 2 3\n2 5 6", expected: "1 2 2 3 5 6" },
      { label: "Sample 2", input: "1 0\n1\n", expected: "1" },
      { label: "Hidden 1", input: "0 1\n\n1", expected: "1", hidden: true },
      { label: "Hidden 2", input: "3 3\n4 5 6\n1 2 3", expected: "1 2 3 4 5 6", hidden: true },
    ],
  },
  74: {
    hint: "Values from 1..n where one repeats & one is missing. Return {repeating, missing}.",
    starter: `class Solution {\npublic:\n    vector<int> findTwoElement(vector<int>& arr) {\n        // Return {repeating, missing}\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    __printVec(sol.findTwoElement(arr));\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "3\n1 3 3", expected: "3 2" },
      { label: "Sample 2", input: "6\n4 3 6 2 1 1", expected: "1 5" },
      { label: "Hidden 1", input: "2\n2 2", expected: "2 1", hidden: true },
      { label: "Hidden 2", input: "5\n1 2 3 4 4", expected: "4 5", hidden: true },
    ],
  },
  75: {
    hint: "Count pairs (i, j) with i < j and arr[i] > arr[j].",
    starter: `class Solution {\npublic:\n    long long inversionCount(vector<int>& arr) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto arr = __readVec(n);\n    Solution sol;\n    cout << sol.inversionCount(arr) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "5\n2 4 1 3 5", expected: "3" },
      { label: "Sample 2", input: "5\n5 4 3 2 1", expected: "10" },
      { label: "Hidden 1", input: "4\n1 2 3 4", expected: "0", hidden: true },
      { label: "Hidden 2", input: "4\n2 2 2 2", expected: "0", hidden: true },
    ],
  },
  76: {
    hint: "Count pairs (i, j) with i < j and (long long)nums[i] > 2LL * nums[j].",
    starter: `class Solution {\npublic:\n    int reversePairs(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    cout << sol.reversePairs(nums) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "5\n1 3 2 3 1", expected: "2" },
      { label: "Sample 2", input: "5\n2 4 3 5 1", expected: "3" },
      { label: "Hidden 1", input: "4\n2147483647 2147483647 2147483647 2147483647", expected: "0", hidden: true },
      { label: "Hidden 2", input: "3\n-5 -5 -5", expected: "3", hidden: true },
    ],
  },
  77: {
    hint: "Return the largest product of any non-empty contiguous subarray.",
    starter: `class Solution {\npublic:\n    int maxProduct(vector<int>& nums) {\n        // Write your code here\n        \n    }\n};`,
    driver: `int main() {\n    int n; if (!(cin >> n)) return 0;\n    auto nums = __readVec(n);\n    Solution sol;\n    cout << sol.maxProduct(nums) << '\\n';\n    return 0;\n}`,
    testcases: [
      { label: "Sample 1", input: "4\n2 3 -2 4", expected: "6" },
      { label: "Sample 2", input: "3\n-2 0 -1", expected: "0" },
      { label: "Hidden 1", input: "4\n-2 3 -4 1", expected: "24", hidden: true },
      { label: "Hidden 2", input: "1\n-5", expected: "-5", hidden: true },
    ],
  },
};


// Unified C++ Auto-Judge map covering ALL 16 steps (418/418 problems!)
const ALL_JUDGES = {
  ...ARRAY_JUDGE,
  ...JUDGE_BATCH_1,
  ...JUDGE_BATCH_2,
  ...JUDGE_BATCH_3,
  ...JUDGE_BATCH_4,
  ...JUDGE_BATCH_5,
  ...JUDGE_BATCH_6,
  ...JUDGE_BATCH_7,
};

function CppJudgeModal({ isOpen, onClose, problem, isSolved, onMarkSolved, savedComplexity, onSaveComplexity, onLogMistake, onToast }) {
  const spec = ALL_JUDGES[problem.id];
  const [editorMode, setEditorMode] = useState("judge"); // "judge" | "free"
  const [code, setCode] = useState(() => loadCppCodeMap()[problem.id] ?? spec?.starter ?? "");
  const [freeCode, setFreeCode] = useState(() => loadFreeCppMap()[problem.id] ?? DEFAULT_FREE_CPP);
  const [customInput, setCustomInput] = useState(() => spec?.testcases?.[0]?.input ?? "");
  const [customOut, setCustomOut] = useState(null);
  const [cfg, setCfg] = useState(loadJudgeCfg);
  const [editorTheme, setEditorTheme] = useState("vs-dark");
  const [localHealth, setLocalHealth] = useState({ checked: false, ok: false, compiler: "" });
  const [showSettings, setShowSettings] = useState(false);
  const [showDriver, setShowDriver] = useState(false);
  const [fullscreen, setFullscreen] = useState(true);
  const [showLeftPane, setShowLeftPane] = useState(true);
  const [activeTab, setActiveTab] = useState("problem"); // "problem" | "testcases" | "custom" | "results"
  const [selectedCaseIdx, setSelectedCaseIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [runAction, setRunAction] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");
  const [results, setResults] = useState(null);
  const [aiHintState, setAiHintState] = useState(null); // { key, loading, data, level }
  const [complexityState, setComplexityState] = useState(null); // { loading, data }

  const monacoRef = useRef(null);
  const editorInstRef = useRef(null);
  const hintDecoRef = useRef([]);
  const lastBatchCacheRef = useRef(null); // { key, items, compileMs } for instant 0ms Submit after Run!
  const actionRef = useRef(null);

  const activeCode = editorMode === "judge" ? code : freeCode;
  const useLocal = cfg.engine === "local" || (cfg.engine === "auto" && localHealth.ok);

  useEffect(() => {
    if (!isOpen) return;
    let alive = true;
    fetch("/api/health")
      .then(r => (r.ok && (r.headers.get("content-type") || "").includes("json")) ? r.json() : null)
      .then(d => { if (alive) setLocalHealth({ checked: true, ok: !!d?.ok, compiler: d?.compiler || "g++" }); })
      .catch(() => { if (alive) setLocalHealth({ checked: true, ok: false, compiler: "" }); });
    return () => { alive = false; };
  }, [isOpen]);

  useEffect(() => {
    const savedJudge = loadCppCodeMap()[problem.id];
    const savedFree = loadFreeCppMap()[problem.id];
    setCode(savedJudge ?? spec?.starter ?? "");
    setFreeCode(savedFree ?? DEFAULT_FREE_CPP);
    setCustomInput(spec?.testcases?.[0]?.input ?? "");
    setResults(null);
    setCustomOut(null);
    setSelectedCaseIdx(0);
    setActiveTab("problem");
    setAiHintState(null);
    setComplexityState(savedComplexity ? { loading: false, data: savedComplexity } : null);
    clearMarkers();
  }, [problem.id, spec?.starter]);

  useEffect(() => {
    if (!spec) return;
    const map = loadCppCodeMap();
    map[problem.id] = code;
    saveCppCodeMap(map);
  }, [code, problem.id, spec]);

  useEffect(() => {
    if (!spec) return;
    const map = loadFreeCppMap();
    map[problem.id] = freeCode;
    saveFreeCppMap(map);
  }, [freeCode, problem.id, spec]);

  useEffect(() => { saveJudgeCfg(cfg); }, [cfg]);

  const clearMarkers = () => {
    if (monacoRef.current && editorInstRef.current) {
      const model = editorInstRef.current.getModel();
      if (model) monacoRef.current.editor.setModelMarkers(model, "gpp", []);
      if (hintDecoRef.current.length) {
        hintDecoRef.current = editorInstRef.current.deltaDecorations(hintDecoRef.current, []);
      }
    }
  };

  const jumpToLine = (lineNum) => {
    const ed = editorInstRef.current;
    const mn = monacoRef.current;
    if (!ed || !mn || !lineNum) return;
    const maxLine = ed.getModel()?.getLineCount() || lineNum;
    const safeLine = Math.max(1, Math.min(lineNum, maxLine));
    ed.revealLineInCenter(safeLine);
    ed.setPosition({ lineNumber: safeLine, column: 1 });
    ed.focus();
    hintDecoRef.current = ed.deltaDecorations(hintDecoRef.current, [{
      range: new mn.Range(safeLine, 1, safeLine, 1),
      options: { isWholeLine: true, className: "a2z-mistake-line" },
    }]);
  };

  const askAiHint = async ({ key, verdict, compileError = "", input = "", expected = "", got = "", level = 1 }) => {
    const hasKey = !!(cfg?.geminiApiKey || "").trim();
    const instant = analyzeOfflineCppHint({
      code: activeCode,
      verdict,
      compileError,
      input,
      expected,
      got,
      problemHint: spec?.hint || "",
    });
    // Show 0ms Smart Hint immediately! No blank waiting while Gemini fetches.
    setAiHintState({
      key,
      loading: false,
      refining: hasKey,
      data: hasKey ? instant : { ...instant, needsKey: true },
      level,
    });
    if (instant?.line) jumpToLine(instant.line);
    if (level === 1 && onLogMistake) {
      onLogMistake(classifyMistakeTag({ verdict, compileError, code: activeCode, input, hintData: instant }));
    }
    if (!hasKey) return;

    const data = await requestAiHint({
      cfg,
      problemName: problem.name,
      problemHint: spec?.hint || "",
      code: activeCode,
      verdict,
      compileError,
      input,
      expected,
      got,
      level,
    });
    setAiHintState(prev => (prev && prev.key === key ? { key, loading: false, refining: false, data, level } : prev));
    if (data?.line) jumpToLine(data.line);
  };

  const analyzeComplexity = async () => {
    setComplexityState({ loading: true, data: null });
    try {
      const data = await requestComplexityReview({
        cfg,
        problemId: problem.id,
        problemName: problem.name,
        problemHint: spec?.hint || "",
        code: activeCode,
      });
      setComplexityState({ loading: false, data });
      if (data?.time && onSaveComplexity) {
        onSaveComplexity({
          time: data.time,
          space: data.space,
          tier: data.tier,
          verdict: data.verdict,
          optimalTime: data.optimalTime || "",
          optimalSpace: data.optimalSpace || "",
          approach: data.approach || "",
          summary: data.summary,
          optimizeHint: data.optimizeHint || "",
          cleanupNote: data.cleanupNote || "",
          updatedAt: todayKey(),
        });
      }
      const tm = COMPLEXITY_TIER_META[getComplexityTier(data)];
      onToast?.(`${tm.icon} ${tm.shortLabel}: ${data.time} Time · ${data.space} Space`, tm.toastBorder);
    } catch (err) {
      const fallback = {
        ...estimateOfflineComplexity({ code: activeCode, problemId: problem.id, problemName: problem.name }),
        apiError: `${err?.message ? String(err.message).slice(0, 80) : "Analysis error"} — showing offline analysis.`,
      };
      setComplexityState({ loading: false, data: fallback });
    }
  };

  const applyMarkers = (markers) => {
    if (monacoRef.current && editorInstRef.current) {
      const model = editorInstRef.current.getModel();
      if (model) monacoRef.current.editor.setModelMarkers(model, "gpp", markers || []);
    }
  };

  if (!spec) return null;

  const hasMainInJudge = editorMode === "judge" && /\bint\s+main\s*\(/.test(code);
  const preludeOffset = CPP_PRELUDE.split("\n").length;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeCode).then(() => onToast?.("📋 Code copied to clipboard!", "rgba(34,211,238,0.45)")).catch(() => {});
  };

  const handleReset = () => {
    clearMarkers();
    if (editorMode === "judge") {
      setCode(spec.starter);
      setResults(null);
    } else {
      setFreeCode(DEFAULT_FREE_CPP);
      setCustomOut(null);
    }
    onToast?.("↺ Reset editor code");
  };

  const runCustomInput = async () => {
    if (running) return;
    if (hasMainInJudge) {
      onToast?.("⚠ Switch to Free Compiler mode to run code with int main()", "rgba(251,191,36,0.55)");
      return;
    }
    clearMarkers();
    setRunning(true);
    setRunAction("custom");
    setShowLeftPane(true);
    setActiveTab("custom");
    setStatusMsg(useLocal ? "Compiling with local g++…" : "Running on Cloud g++…");

    const sourceCode = editorMode === "judge"
      ? CPP_PRELUDE + "\n" + code + "\n\n" + spec.driver
      : freeCode;
    const offset = editorMode === "judge" ? preludeOffset : 0;
    const lineCount = activeCode.split("\n").length;

    try {
      let out;
      if (useLocal) {
        const res = await fetch("/api/compile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sourceCode, stdin: customInput, cppStd: cfg.cppStd }),
        });
        const d = await res.json();
        out = {
          statusId: d.statusId,
          statusLabel: d.statusLabel,
          stdout: d.stdout || "",
          stderr: d.stderr || "",
          compileOutput: d.compileOutput || "",
          error: d.error || "",
          timeMs: d.time ? Math.round(parseFloat(d.time) * 1000) : 0,
        };
      } else {
        out = await runCloudSingle({ sourceCode, stdin: customInput, cfg });
      }

      if (out.statusId === 6) {
        const diag = parseGppDiagnostics(out.compileOutput || out.stderr, offset, lineCount);
        applyMarkers(diag.markers);
        setCustomOut({ ok: false, statusLabel: "Compilation Error", compileError: diag.formatted, stdout: "", stderr: "", timeMs: 0 });
        onToast?.("✕ Compilation Error — red squiggles added in editor!", "rgba(248,81,73,0.55)");
      } else if (out.statusId === -1) {
        setCustomOut({ ok: false, statusLabel: out.statusLabel, compileError: out.error, stdout: "", stderr: "", timeMs: 0 });
        onToast?.(`⚠ ${out.statusLabel}`, "rgba(251,191,36,0.55)");
      } else {
        setCustomOut({ ok: out.statusId === 3, statusLabel: out.statusLabel, compileError: "", stdout: out.stdout, stderr: out.stderr, timeMs: out.timeMs || 0 });
        if (out.statusId === 3) onToast?.(`✓ Executed in ${out.timeMs || 0}ms`, "rgba(63,185,80,0.5)");
      }
    } catch (e) {
      setCustomOut({ ok: false, statusLabel: "Error", compileError: e.message || "Execution failed", stdout: "", stderr: "", timeMs: 0 });
    } finally {
      setRunning(false);
      setRunAction(null);
      setStatusMsg("");
    }
  };

  const executeTests = async (mode) => {
    if (running) return;
    if (editorMode === "free") { runCustomInput(); return; }
    if (hasMainInJudge) {
      onToast?.("⚠ Remove int main() in Judge Mode (or switch to Free Compiler tab).", "rgba(251,191,36,0.55)");
      return;
    }

    // Instant 0ms client-side pre-flight check catches obvious mistakes BEFORE calling cloud compiler!
    const preErr = preflightCppCheck(code);
    if (preErr) {
      clearMarkers();
      applyMarkers([{
        startLineNumber: preErr.line,
        endLineNumber: preErr.line,
        startColumn: preErr.col,
        endColumn: preErr.col + 6,
        severity: 8,
        message: preErr.message,
      }]);
      jumpToLine(preErr.line);
      setShowLeftPane(true);
      setActiveTab("results");
      setResults({ mode, items: [], compileError: preErr.formatted, compileMs: 0, allPassed: false, passed: 0, total: spec.testcases.length, maxTime: 0, preflight: preErr });
      const instant = analyzeOfflineCppHint({ code, verdict: "Compilation Error", compileError: preErr.formatted, problemHint: spec?.hint || "" });
      setAiHintState({ key: "compile-err", loading: false, refining: false, data: instant, level: 1 });
      onLogMistake?.("Syntax Error");
      onToast?.(`⚡ Instant catch on Line ${preErr.line}: ${preErr.tag}`, "rgba(248,81,73,0.6)");
      return;
    }

    const allCases = spec.testcases;
    const cases = mode === "sample" ? allCases.filter(tc => !tc.hidden) : allCases;
    const cacheKey = `${problem.id}::${cfg.cppStd}::${cfg.engine}::${code}`;

    // Instant 0ms Submit when Sample already compiled & cached ALL testcases for this exact code!
    if (mode === "submit" && lastBatchCacheRef.current?.key === cacheKey && lastBatchCacheRef.current.items.length === allCases.length) {
      const items = lastBatchCacheRef.current.items;
      const passed = items.filter(x => x.ok).length;
      const allPassed = passed === items.length;
      const maxTime = Math.max(...items.map(x => x.timeMs || 0), 0);
      const firstFail = items.findIndex(x => !x.ok);
      setShowLeftPane(true);
      setActiveTab("results");
      setSelectedCaseIdx(firstFail >= 0 ? firstFail : 0);
      setResults({ mode, items, compileError: null, compileMs: 0, allPassed, passed, total: items.length, maxTime });
      if (allPassed) {
        onMarkSolved?.();
        onToast?.(`⚡ Instant Accepted! ${passed}/${items.length} passed (cached) — marked Solved!`, "rgba(63,185,80,0.65)");
      } else {
        onToast?.(`✕ ${passed}/${items.length} passed — inspect Case ${firstFail + 1}.`, "rgba(248,81,73,0.55)");
      }
      return;
    }

    const sourceCode = CPP_PRELUDE + "\n" + code + "\n\n" + spec.driver;
    const lineCount = code.split("\n").length;

    clearMarkers();
    setRunning(true);
    setRunAction(mode);
    setShowLeftPane(true);
    setActiveTab("results");
    setSelectedCaseIdx(0);
    setResults({ mode, items: [], compileError: null, compileMs: 0, allPassed: false, passed: 0, total: cases.length, maxTime: 0 });

    try {
      let allItems = [];
      let compileMs = 0;

      if (useLocal) {
        setStatusMsg(`Compiling (${cfg.cppStd.toUpperCase()}) & running ${allCases.length} tests…`);
        const res = await fetch("/api/judge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sourceCode, testcases: allCases, cppStd: cfg.cppStd }),
        });
        const data = await res.json();
        compileMs = data.compileMs || 0;

        if (data.error) throw new Error(data.error);
        if (data.compileError) {
          const diag = parseGppDiagnostics(data.compileError, preludeOffset, lineCount);
          applyMarkers(diag.markers);
          setResults({ mode, items: [], compileError: diag.formatted, compileMs, allPassed: false, passed: 0, total: cases.length, maxTime: 0 });
          onToast?.("✕ Compilation Error — check red underline in editor!", "rgba(248,81,73,0.55)");
          return;
        }

        allItems = allCases.map((tc, i) => {
          const r = data.results[i] || {};
          if (r.statusId !== 3) {
            return { ...tc, verdict: r.statusLabel || "Runtime Error", ok: false, got: r.stdout || "", error: r.stderr || "", timeMs: r.timeMs || 0 };
          }
          const ok = normalizeJudgeOutput(r.stdout) === normalizeJudgeOutput(tc.expected);
          return { ...tc, verdict: ok ? "Accepted" : "Wrong Answer", ok, got: r.stdout || "", error: r.stderr || "", timeMs: r.timeMs || 0 };
        });
      } else {
        setStatusMsg(`Cloud g++: compiling once & running ${allCases.length} tests…`);
        const batchSource = buildBatchSource({ prelude: CPP_PRELUDE, userCode: code, driver: spec.driver, testcases: allCases });
        const out = await runCloudSingle({ sourceCode: batchSource, stdin: "", cfg });
        compileMs = out.timeMs || 0;
        if (out.statusId === 6) {
          const diag = parseGppDiagnostics(out.compileOutput || out.stderr, preludeOffset, lineCount);
          applyMarkers(diag.markers);
          setResults({ mode, items: [], compileError: diag.formatted, compileMs, allPassed: false, passed: 0, total: cases.length, maxTime: 0 });
          onToast?.("✕ Compilation Error — check red underline in editor!", "rgba(248,81,73,0.55)");
          return;
        }
        if (out.statusId === -1 || out.statusId !== 3) {
          allItems = allCases.map(tc => ({
            ...tc,
            verdict: out.statusLabel || "Runtime Error",
            ok: false,
            got: "",
            error: out.error || out.stderr || "",
            timeMs: compileMs,
          }));
        } else {
          const parsed = parseBatchOutputs(out.stdout, allCases.length);
          allItems = allCases.map((tc, i) => {
            if (parsed[i] === null) {
              return { ...tc, verdict: "Runtime Error", ok: false, got: "", error: out.stderr || "Output marker missing (check for crash/infinite loop/exit(0)).", timeMs: compileMs };
            }
            const ok = normalizeJudgeOutput(parsed[i]) === normalizeJudgeOutput(tc.expected);
            return { ...tc, verdict: ok ? "Accepted" : "Wrong Answer", ok, got: parsed[i], error: "", timeMs: compileMs };
          });
        }
      }

      // Cache full 4-test result so Submit right after Run is 0ms instant!
      if (allItems.every(it => !it.verdict?.startsWith("Cloud HTTP") && it.verdict !== "Timeout" && it.verdict !== "Network Error")) {
        lastBatchCacheRef.current = { key: cacheKey, items: allItems, compileMs };
      }

      const items = mode === "sample" ? allItems.filter(tc => !tc.hidden) : allItems;

      const passed = items.filter(x => x.ok).length;
      const allPassed = passed === cases.length;
      const maxTime = Math.max(...items.map(x => x.timeMs || 0), 0);
      const firstFail = items.findIndex(x => !x.ok);
      setSelectedCaseIdx(firstFail >= 0 ? firstFail : 0);
      setResults({ mode, items, compileError: null, compileMs, allPassed, passed, total: cases.length, maxTime });

      if (mode === "submit" && allPassed) {
        onMarkSolved?.();
        onToast?.(`🎉 Accepted! ${passed}/${cases.length} passed — automatically added as Solved!`, "rgba(63,185,80,0.65)");
      } else if (allPassed) {
        onToast?.(`✓ Sample passed (${passed}/${cases.length}) — hit Submit All for hidden tests!`, "rgba(34,211,238,0.55)");
      } else {
        onToast?.(`✕ ${passed}/${cases.length} passed — inspect Case ${firstFail + 1}.`, "rgba(248,81,73,0.55)");
      }
    } catch (err) {
      setResults({ mode, items: [], compileError: err.message || "Judge failed", compileMs: 0, allPassed: false, passed: 0, total: cases.length, maxTime: 0 });
      onToast?.("✕ Compiler error — see panel", "rgba(248,81,73,0.55)");
    } finally {
      setRunning(false);
      setRunAction(null);
      setStatusMsg("");
    }
  };

  actionRef.current = { executeTests, runCustomInput, editorMode };

  const handleEditorMount = (editor, monaco) => {
    editorInstRef.current = editor;
    monacoRef.current = monaco;
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      if (actionRef.current.editorMode === "free") actionRef.current.runCustomInput();
      else actionRef.current.executeTests("sample");
    });
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.Enter, () => {
      if (actionRef.current.editorMode === "judge") actionRef.current.executeTests("submit");
    });
  };

  const activeResultItem = results?.items?.[selectedCaseIdx] || results?.items?.[0] || null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={modalBackdropVariants} initial="hidden" animate="show" exit="exit"
          style={{ position: "fixed", inset: 0, zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(2,5,12,0.92)", backdropFilter: "blur(10px)", padding: fullscreen ? 0 : 14 }}
          onClick={onClose}
        >
          <motion.div
            variants={modalPanelVariants} onClick={e => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: fullscreen ? "100vw" : 1340,
              height: fullscreen ? "100vh" : "93vh",
              maxHeight: fullscreen ? "100vh" : 900,
              background: "#0B0F17",
              border: fullscreen ? "none" : "1px solid rgba(255,255,255,0.13)",
              borderRadius: fullscreen ? 0 : 16,
              boxShadow: "0 36px 110px rgba(0,0,0,0.92), 0 0 0 1px rgba(139,92,246,0.18)",
              display: "flex", flexDirection: "column", overflow: "hidden",
            }}
          >
            {/* GFG/LeetCode Pro Header */}
            <div style={{ padding: "10px 14px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", background: "linear-gradient(90deg, #101624 0%, #0E131F 100%)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 99, fontSize: 10.5, fontWeight: 800, color: useLocal ? "#4ADE80" : "#67E8F9", background: useLocal ? "rgba(63,185,80,0.16)" : "rgba(34,211,238,0.16)", border: `1px solid ${useLocal ? "rgba(74,222,128,0.45)" : "rgba(34,211,238,0.45)"}`, letterSpacing: "0.05em", whiteSpace: "nowrap", flexShrink: 0 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: useLocal ? "#4ADE80" : "#67E8F9", boxShadow: useLocal ? "0 0 8px #4ADE80" : "0 0 8px #67E8F9" }} />
                  {useLocal ? "LOCAL g++" : cfg.engine === "judge0" ? "CLOUD JUDGE0" : "CLOUD g++"}
                </div>
                <div style={{ minWidth: 0, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 800, color: "#FFFFFF", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{problem.name}</span>
                  <DiffBadge d={problem.difficulty} />
                  {isSolved && <span style={{ fontSize: 10, fontWeight: 800, color: "#4ADE80", background: "rgba(63,185,80,0.15)", border: "1px solid rgba(74,222,128,0.35)", padding: "2px 7px", borderRadius: 99 }}>✓ AC</span>}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                <select value={cfg.cppStd} onChange={e => setCfg(c => ({ ...c, cppStd: e.target.value }))}
                  style={{ background: "#161B22", border: "1px solid rgba(255,255,255,0.14)", color: "#E6EDF3", padding: "5px 8px", borderRadius: 7, fontSize: 11.5, fontWeight: 700, outline: "none", fontFamily: "'JetBrains Mono', monospace" }}>
                  <option value="c++17">C++17</option>
                  <option value="c++20">C++20</option>
                  <option value="c++14">C++14</option>
                </select>
                <select value={cfg.fontSize} onChange={e => setCfg(c => ({ ...c, fontSize: Number(e.target.value) }))} title="Font size"
                  style={{ background: "#161B22", border: "1px solid rgba(255,255,255,0.14)", color: "#E6EDF3", padding: "5px 7px", borderRadius: 7, fontSize: 11.5, outline: "none", fontFamily: "'JetBrains Mono', monospace" }}>
                  {[12, 13, 14, 15, 16, 18].map(sz => <option key={sz} value={sz}>{sz}px</option>)}
                </select>
                <GlowButton variant="ghost" size="sm" onClick={() => setEditorTheme(t => t === "vs-dark" ? "hc-black" : "vs-dark")} title="Switch editor theme">
                  {editorTheme === "vs-dark" ? "🌙" : "☀"}
                </GlowButton>
                <GlowButton variant={cfg.wordWrap ? "cyan" : "ghost"} size="sm" onClick={() => setCfg(c => ({ ...c, wordWrap: !c.wordWrap }))} title="Word wrap">Wrap</GlowButton>
                <GlowButton variant="ghost" size="sm" onClick={handleCopyCode} title="Copy code">📋</GlowButton>
                <GlowButton variant={showSettings ? "purple" : "ghost"} size="sm" onClick={() => setShowSettings(s => !s)} title="Settings">⚙</GlowButton>
                <GlowButton variant="ghost" size="sm" onClick={handleReset} title="Reset code">↺</GlowButton>
                <GlowButton variant={showLeftPane ? "ghost" : "purple"} size="sm" onClick={() => setShowLeftPane(v => !v)} title={showLeftPane ? "Hide problem panel for full-width coding" : "Show problem panel"}>{showLeftPane ? "◧ Focus" : "◧ Show Panel"}</GlowButton>
                <GlowButton variant="ghost" size="sm" onClick={() => setFullscreen(f => !f)} title={fullscreen ? "Compact window" : "Full screen"}>{fullscreen ? "⤡" : "⛶"}</GlowButton>
                <GlowButton variant="ghost" size="sm" onClick={onClose} title="Close">✕</GlowButton>
              </div>
            </div>

            {/* Settings Drawer */}
            <AnimatePresence initial={false}>
              {showSettings && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  style={{ overflow: "hidden", borderBottom: "1px solid rgba(255,255,255,0.08)", background: "#141B26" }}>
                  <div style={{ padding: "11px 16px", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-end" }}>
                    <label style={{ fontSize: 11, color: "#8B949E", display: "flex", flexDirection: "column", gap: 4 }}>
                      Compiler Engine
                      <select value={cfg.engine} onChange={e => setCfg(c => ({ ...c, engine: e.target.value }))}
                        style={{ background: "#0D1117", border: "1px solid #30363D", borderRadius: 7, color: "#E6EDF3", fontSize: 12, padding: "6px 9px", outline: "none" }}>
                        <option value="auto">Auto (Local g++ → Godbolt Cloud)</option>
                        <option value="local">Local g++ only</option>
                        <option value="godbolt">Godbolt Clang 18 / GCC (Fastest, Free)</option>
                        <option value="wandbox">Wandbox Cloud g++ (Free)</option>
                        <option value="judge0">Judge0 Cloud only</option>
                      </select>
                    </label>
                    <label style={{ flex: "1 1 200px", fontSize: 11, color: "#8B949E", display: "flex", flexDirection: "column", gap: 4 }}>
                      Cloud Judge0 Endpoint
                      <input value={cfg.endpoint} onChange={e => setCfg(c => ({ ...c, endpoint: e.target.value }))}
                        style={{ background: "#0D1117", border: "1px solid #30363D", borderRadius: 7, color: "#E6EDF3", fontSize: 12, padding: "6px 9px", outline: "none" }} />
                    </label>
                    <label style={{ flex: "1 1 220px", fontSize: 11, color: "#8B949E", display: "flex", flexDirection: "column", gap: 4 }}>
                      <span>🤖 Gemini AI Key <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" style={{ color: "#67E8F9", fontWeight: 700 }}>(Get free key)</a></span>
                      <input type="password" value={cfg.geminiApiKey || ""} onChange={e => setCfg(c => ({ ...c, geminiApiKey: e.target.value }))}
                        placeholder="Paste AIza... key (saved locally)"
                        style={{ background: "#0D1117", border: "1px solid rgba(167,139,250,0.45)", borderRadius: 7, color: "#E6EDF3", fontSize: 12, padding: "6px 9px", outline: "none" }} />
                    </label>
                    <label style={{ fontSize: 11, color: "#8B949E", display: "flex", flexDirection: "column", gap: 4 }}>
                      AI Model
                      <select value={cfg.geminiModel || "auto"} onChange={e => setCfg(c => ({ ...c, geminiModel: e.target.value }))}
                        style={{ background: "#0D1117", border: "1px solid #30363D", borderRadius: 7, color: "#E6EDF3", fontSize: 12, padding: "6px 9px", outline: "none" }}>
                        <option value="auto">Auto (Best Available)</option>
                        <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
                        <option value="gemini-2.5-flash-lite">Gemini 2.5 Flash Lite</option>
                        <option value="gemini-2.0-flash">Gemini 2.0 Flash</option>
                        <option value="gemini-flash-latest">Gemini Flash Latest</option>
                      </select>
                    </label>
                    <label style={{ flex: "1 1 180px", fontSize: 11, color: "#8B949E", display: "flex", flexDirection: "column", gap: 4 }}>
                      RapidAPI Key (optional)
                      <input type="password" value={cfg.rapidApiKey} onChange={e => setCfg(c => ({ ...c, rapidApiKey: e.target.value }))}
                        placeholder="Cloud fallback only"
                        style={{ background: "#0D1117", border: "1px solid #30363D", borderRadius: 7, color: "#E6EDF3", fontSize: 12, padding: "6px 9px", outline: "none" }} />
                    </label>
                    {localHealth.checked && (
                      <div style={{ width: "100%", fontSize: 11, color: localHealth.ok ? "#4ADE80" : "#FCD34D", fontFamily: "'JetBrains Mono', monospace" }}>
                        {localHealth.ok ? `Connected to ${localHealth.compiler}` : "Local compiler not detected — using Godbolt Clang 18 (~1.3s compile-once, free, no key needed)."}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* GFG-Style Split: Left = Problem/Cases/Results, Right = Monaco Code Editor */}
            <div className="judge-split" style={{ flex: 1, display: "grid", gridTemplateColumns: showLeftPane ? "0.72fr 1.28fr" : "1fr", minHeight: 0, overflow: "hidden" }}>
              {/* Left Info & Console Pane */}
              {showLeftPane && (
              <div style={{ display: "flex", flexDirection: "column", minHeight: 0, background: "#0A0E16", borderRight: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ padding: "7px 10px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: 5, background: "#111722", flexWrap: "wrap" }}>
                  <GlowButton size="sm" variant={activeTab === "problem" ? "purple" : "ghost"} onClick={() => setActiveTab("problem")}>📋 Problem</GlowButton>
                  <GlowButton size="sm" variant={activeTab === "testcases" ? "purple" : "ghost"} onClick={() => setActiveTab("testcases")}>🧪 Cases</GlowButton>
                  <GlowButton size="sm" variant={activeTab === "custom" ? "cyan" : "ghost"} onClick={() => setActiveTab("custom")}>⌨ Custom</GlowButton>
                  <GlowButton size="sm" variant={activeTab === "results" ? (results?.allPassed ? "green" : results ? "red" : "purple") : "ghost"} onClick={() => setActiveTab("results")}>
                    📊 Results{results ? ` ${results.passed}/${results.total}` : ""}
                  </GlowButton>
                </div>

                <div style={{ flex: 1, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 12 }}>
                  {/* Problem Tab */}
                  {activeTab === "problem" && (
                    <>
                      <div>
                        <div style={{ fontSize: 17, fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.02em", marginBottom: 6 }}>{problem.name}</div>
                        <div style={{ fontSize: 12, color: "#94A3B8", marginBottom: 10 }}>{problem.subtopicTitle} · {problem.stepTitle}</div>
                        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 12 }}>
                          <DiffBadge d={problem.difficulty} />
                          <LinkPills p={problem} compact />
                        </div>
                        {problem.patternTags?.length > 0 && <PatternTags tags={problem.patternTags} />}
                      </div>

                      <div style={{ padding: "12px 14px", borderRadius: 11, background: "rgba(34,211,238,0.08)", border: "1px solid rgba(34,211,238,0.28)", fontSize: 13, color: "#E2E8F0", lineHeight: 1.55 }}>
                        <div style={{ fontSize: 10, fontWeight: 800, color: "#67E8F9", letterSpacing: "0.09em", textTransform: "uppercase", marginBottom: 4 }}>Task</div>
                        {spec.hint}
                      </div>

                      {getTestcases(problem).map((tc, i) => (
                        <LeetExampleBlock
                          key={i}
                          tc={tc}
                          index={i}
                          onCopy={(txt) => { navigator.clipboard.writeText(txt).catch(() => {}); onToast?.("📋 Example copied!", "rgba(63,185,80,0.45)"); }}
                        />
                      ))}

                      <div style={{ fontSize: 11.5, color: "#94A3B8", background: "rgba(245,158,11,0.08)", border: "1px dashed rgba(251,191,36,0.3)", borderRadius: 9, padding: "9px 11px", lineHeight: 1.5 }}>
                        🔒 Includes <b>{spec.testcases.filter(t => t.hidden).length} hidden edge-case tests</b>. Pass all <b>{spec.testcases.length}/{spec.testcases.length}</b> via <b>Submit All</b> to automatically mark this problem Solved.
                      </div>
                    </>
                  )}

                  {/* Tabbed Cases Switcher */}
                  {activeTab === "testcases" && (
                    <>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {spec.testcases.map((tc, i) => (
                          <button
                            key={i}
                            onClick={() => setSelectedCaseIdx(i)}
                            style={{
                              padding: "6px 11px", borderRadius: 8, fontSize: 11.5, fontWeight: 700, cursor: "pointer",
                              border: `1px solid ${selectedCaseIdx === i ? "rgba(167,139,250,0.65)" : "rgba(255,255,255,0.09)"}`,
                              background: selectedCaseIdx === i ? "rgba(139,92,246,0.22)" : "rgba(22,27,34,0.8)",
                              color: selectedCaseIdx === i ? "#EDE9FE" : tc.hidden ? "#FCD34D" : "#94A3B8",
                            }}
                          >
                            {tc.hidden ? `🔒 Case ${i + 1}` : `Case ${i + 1}`}
                          </button>
                        ))}
                      </div>
                      {(() => {
                        const tc = spec.testcases[selectedCaseIdx] || spec.testcases[0];
                        return (
                          <div style={{ background: "rgba(22,27,34,0.86)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 14 }}>
                            {tc.hidden ? (
                              <div style={{ textAlign: "center", padding: "28px 10px", color: "#FCD34D", fontSize: 13 }}>
                                <div style={{ fontSize: 28, marginBottom: 8 }}>🔒</div>
                                <b>Hidden Edge Case</b>
                                <div style={{ color: "#94A3B8", fontSize: 12, marginTop: 4 }}>Runs automatically when you click <b>Submit All</b>.</div>
                              </div>
                            ) : (
                              <>
                                <div style={{ fontSize: 10.5, color: "#8B949E", marginBottom: 4, textTransform: "uppercase", fontWeight: 700 }}>Input (stdin)</div>
                                <pre style={{ background: "#0D1117", border: "1px solid #21262D", borderRadius: 8, padding: 10, fontSize: 12, color: "#E6EDF3", fontFamily: "'JetBrains Mono', monospace", marginBottom: 10 }}>{tc.input || "(empty)"}</pre>
                                <div style={{ fontSize: 10.5, color: "#8B949E", marginBottom: 4, textTransform: "uppercase", fontWeight: 700 }}>Expected Output</div>
                                <pre style={{ background: "#0D1117", border: "1px solid #21262D", borderRadius: 8, padding: 10, fontSize: 12, color: "#4ADE80", fontFamily: "'JetBrains Mono', monospace" }}>{tc.expected || "(empty)"}</pre>
                              </>
                            )}
                          </div>
                        );
                      })()}
                    </>
                  )}

                  {/* Custom Input Tab */}
                  {activeTab === "custom" && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      <div>
                        <div style={{ fontSize: 10.5, color: "#8B949E", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 5 }}>Custom Input (stdin)</div>
                        <textarea value={customInput} onChange={e => setCustomInput(e.target.value)} rows={6} spellCheck={false}
                          placeholder="Enter stdin here..."
                          style={{ width: "100%", background: "#0D1117", border: "1px solid #30363D", borderRadius: 9, color: "#E6EDF3", fontSize: 12.5, fontFamily: "'JetBrains Mono', monospace", padding: 10, outline: "none", resize: "vertical" }} />
                      </div>
                      <GlowButton variant="cyan" size="sm" disabled={running} onClick={runCustomInput} style={{ alignSelf: "flex-start" }}>
                        {running && runAction === "custom" ? "⏳ Running…" : "▶ Run with Custom Input"}
                      </GlowButton>
                      {customOut && (
                        <div style={{ background: "rgba(22,27,34,0.88)", border: `1px solid ${customOut.ok ? "rgba(74,222,128,0.45)" : "rgba(248,81,73,0.45)"}`, borderRadius: 11, padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ fontSize: 12.5, fontWeight: 800, color: customOut.ok ? "#4ADE80" : "#FCA5A5" }}>{customOut.ok ? "✓" : "✕"} {customOut.statusLabel}</span>
                            {customOut.timeMs > 0 && <span style={{ fontSize: 11, color: "#9BA3AE", fontFamily: "'JetBrains Mono', monospace" }}>{customOut.timeMs}ms</span>}
                          </div>
                          {customOut.compileError ? (
                            <>
                              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                                <GlowButton variant="purple" size="sm" onClick={() => askAiHint({ key: "custom-err", verdict: "Compilation Error", compileError: customOut.compileError })}>
                                  🤖 Explain Error
                                </GlowButton>
                              </div>
                              <pre style={{ background: "#0D1117", borderRadius: 7, padding: 9, fontSize: 11.5, color: "#FCA5A5", fontFamily: "'JetBrains Mono', monospace", maxHeight: 260, overflow: "auto" }}>{customOut.compileError}</pre>
                              {aiHintState?.key === "custom-err" && (
                                <AiHintBox
                                  state={aiHintState}
                                  onJumpLine={jumpToLine}
                                  onStronger={() => askAiHint({ key: "custom-err", verdict: "Compilation Error", compileError: customOut.compileError, level: 2 })}
                                  onClose={() => setAiHintState(null)}
                                  onOpenSettings={() => setShowSettings(true)}
                                />
                              )}
                            </>
                          ) : (
                            <>
                              <div>
                                <div style={{ fontSize: 10, color: "#8B949E", textTransform: "uppercase", marginBottom: 3 }}>Output (stdout)</div>
                                <pre style={{ background: "#0D1117", borderRadius: 7, padding: 9, fontSize: 12, color: "#E6EDF3", fontFamily: "'JetBrains Mono', monospace", minHeight: 34 }}>{customOut.stdout || "(empty)"}</pre>
                              </div>
                              {customOut.stderr && (
                                <div>
                                  <div style={{ fontSize: 10, color: "#FCA5A5", textTransform: "uppercase", marginBottom: 3 }}>Stderr</div>
                                  <pre style={{ background: "rgba(248,81,73,0.1)", borderRadius: 7, padding: 9, fontSize: 11.5, color: "#FCA5A5", fontFamily: "'JetBrains Mono', monospace" }}>{customOut.stderr}</pre>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Tabbed LeetCode/GFG Pro Results Tab */}
                  {activeTab === "results" && !results && (
                    <div style={{ textAlign: "center", padding: "52px 16px", color: "#64748B", fontSize: 13 }}>
                      Hit <b style={{ color: "#67E8F9" }}>Run Sample</b> or <b style={{ color: "#4ADE80" }}>Submit All</b> to compile & judge your C++ solution.
                    </div>
                  )}

                  {activeTab === "results" && results && results.compileError && (() => {
                    const errLines = extractErrorLines(results.compileError);
                    const primary = errLines[0] || (results.preflight ? { line: results.preflight.line, col: results.preflight.col, message: results.preflight.message } : null);
                    const codeArr = activeCode.split("\n");
                    const snippetStart = primary ? Math.max(0, primary.line - 2) : 0;
                    const snippetEnd = primary ? Math.min(codeArr.length, primary.line + 1) : 0;
                    const badgeLabel = results.preflight?.tag || aiHintState?.data?.badge || "Syntax Error";
                    return (
                      <div style={{
                        background: "linear-gradient(155deg, rgba(45,16,22,0.86) 0%, rgba(15,20,30,0.96) 100%)",
                        border: "1px solid rgba(248,81,73,0.45)",
                        borderRadius: 13, padding: 14,
                        display: "flex", flexDirection: "column", gap: 10,
                        overflow: "hidden",
                      }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap", minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap", minWidth: 0 }}>
                            <span style={{ fontSize: 13.5, fontWeight: 900, color: "#FCA5A5" }}>
                              ✕ Compile Error{primary ? ` · Line ${primary.line}` : ""}
                            </span>
                            <span style={{ fontSize: 10, fontWeight: 800, padding: "2px 8px", borderRadius: 99, color: "#FECACA", background: "rgba(248,81,73,0.22)", border: "1px solid rgba(248,113,113,0.45)" }}>
                              {badgeLabel}
                            </span>
                            {results.compileMs === 0 && results.preflight && (
                              <span style={{ fontSize: 10, fontWeight: 800, color: "#4ADE80", fontFamily: "'JetBrains Mono', monospace" }}>⚡ 0ms</span>
                            )}
                          </div>
                          <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                            <GlowButton variant="purple" size="sm" onClick={() => askAiHint({ key: "compile-err", verdict: "Compilation Error", compileError: results.compileError })}>
                              🤖 AI Hint
                            </GlowButton>
                            <GlowButton variant="ghost" size="sm" onClick={() => { navigator.clipboard.writeText(results.compileError).catch(() => {}); onToast?.("📋 Error copied!"); }}>Copy</GlowButton>
                          </div>
                        </div>

                        {/* Clean Mini Code Snippet with exact Monaco line numbers */}
                        {primary && (
                          <div style={{ background: "#0B0F17", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 9, overflow: "hidden", fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
                            {codeArr.slice(snippetStart, snippetEnd).map((lnText, idx) => {
                              const lnNum = snippetStart + idx + 1;
                              const isErr = lnNum === primary.line;
                              return (
                                <div
                                  key={lnNum}
                                  onClick={() => jumpToLine(lnNum)}
                                  title="Click to jump in editor"
                                  style={{
                                    display: "flex", gap: 12, padding: "4px 10px", cursor: "pointer",
                                    background: isErr ? "rgba(248,81,73,0.2)" : "transparent",
                                    borderLeft: isErr ? "3px solid #F87171" : "3px solid transparent",
                                    color: isErr ? "#FEE2E2" : "#64748B",
                                    whiteSpace: "pre", overflowX: "auto",
                                  }}
                                >
                                  <span style={{ width: 24, textAlign: "right", flexShrink: 0, color: isErr ? "#FCA5A5" : "#475569", userSelect: "none" }}>{lnNum}</span>
                                  <span>{lnText || " "}</span>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {errLines.length > 1 && (
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                            {errLines.map((e, i) => (
                              <button
                                key={i}
                                onClick={() => {
                                  jumpToLine(e.line);
                                  askAiHint({ key: "compile-err", verdict: "Compilation Error", compileError: `solution.cpp:${e.line}:${e.col}: error: ${e.message}` });
                                }}
                                style={{ padding: "4px 9px", borderRadius: 8, fontSize: 11, fontWeight: 700, cursor: "pointer", background: "rgba(139,92,246,0.2)", border: "1px solid rgba(167,139,250,0.42)", color: "#EDE9FE", fontFamily: "'JetBrains Mono', monospace" }}
                              >
                                📍 Line {e.line} · Explain
                              </button>
                            ))}
                          </div>
                        )}

                        {aiHintState?.key === "compile-err" && (
                          <AiHintBox
                            state={aiHintState}
                            onJumpLine={jumpToLine}
                            onStronger={() => askAiHint({ key: "compile-err", verdict: "Compilation Error", compileError: results.compileError, level: 2 })}
                            onClose={() => setAiHintState(null)}
                            onOpenSettings={() => setShowSettings(true)}
                          />
                        )}

                        <details style={{ marginTop: 2 }}>
                          <summary style={{ fontSize: 11, color: "#94A3B8", cursor: "pointer", fontWeight: 600, userSelect: "none" }}>
                            ▸ View raw compiler log
                          </summary>
                          <pre style={{ marginTop: 6, background: "#0A0E16", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: 10, fontSize: 11, color: "#FCA5A5", fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.5, maxHeight: 200, overflow: "auto" }}>{results.compileError}</pre>
                        </details>
                      </div>
                    );
                  })()}

                  {activeTab === "results" && results && !results.compileError && (
                    <>
                      {!running && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                          style={{
                            padding: "14px 15px", borderRadius: 12,
                            background: results.allPassed ? "linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(16,44,32,0.5) 100%)" : "linear-gradient(135deg, rgba(239,68,68,0.18) 0%, rgba(45,16,20,0.55) 100%)",
                            border: `1px solid ${results.allPassed ? "rgba(74,222,128,0.55)" : "rgba(248,113,113,0.45)"}`,
                            boxShadow: results.allPassed ? "0 10px 28px -12px rgba(74,222,128,0.45)" : "none",
                            display: "flex", flexDirection: "column", gap: 9,
                          }}
                        >
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                            <span style={{ fontSize: 16, fontWeight: 900, color: results.allPassed ? "#4ADE80" : "#FCA5A5", letterSpacing: "-0.02em" }}>
                              {results.allPassed ? (results.mode === "submit" ? "🎉 Accepted" : "✓ Sample Passed") : "✕ Wrong Answer"}
                            </span>
                            <span style={{ fontSize: 11, color: "#CBD5E1", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
                              {results.compileMs ? `compile ${results.compileMs}ms · ` : ""}run {results.maxTime}ms
                            </span>
                          </div>
                          <ProgressBar value={results.passed} max={results.total} color={results.allPassed ? "#4ADE80" : "#F87171"} height={5} />
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: results.allPassed ? "#BBF7D0" : "#FECACA", fontWeight: 600, gap: 8, flexWrap: "wrap" }}>
                            <span>{results.passed} / {results.total} testcases passed</span>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              {results.mode === "submit" && results.allPassed && <span>✅ Added to Solved</span>}
                              {results.allPassed && (
                                <GlowButton variant="purple" size="sm" disabled={!!complexityState?.loading} onClick={analyzeComplexity}>
                                  {complexityState?.loading ? "⏳ Analyzing…" : complexityState?.data ? "↺ Re-analyze TC/SC" : "⚡ Analyze TC/SC"}
                                </GlowButton>
                              )}
                            </div>
                          </div>

                          {results.allPassed && complexityState && (() => {
                            const cxData = complexityState.data;
                            const cxTier = getComplexityTier(cxData);
                            const tm = COMPLEXITY_TIER_META[cxTier];
                            return (
                              <div style={{
                                marginTop: 4, padding: "11px 12px", borderRadius: 10,
                                background: "rgba(10,14,24,0.92)",
                                border: `1px solid ${cxData ? tm.cardBorder : "rgba(148,163,184,0.3)"}`,
                                display: "flex", flexDirection: "column", gap: 8,
                              }}>
                                {complexityState.loading ? (
                                  <div style={{ fontSize: 12, color: "#CBD5E1" }}>Analyzing Time & Space complexity of your accepted code…</div>
                                ) : cxData ? (
                                  <>
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                                        <span style={{ fontSize: 11, fontWeight: 800, fontFamily: "'JetBrains Mono', monospace", padding: "2px 8px", borderRadius: 7, color: "#67E8F9", background: "rgba(34,211,238,0.14)", border: "1px solid rgba(34,211,238,0.38)" }}>
                                          ⏱ {cxData.time}
                                        </span>
                                        <span style={{ fontSize: 11, fontWeight: 800, fontFamily: "'JetBrains Mono', monospace", padding: "2px 8px", borderRadius: 7, color: "#C4B5FD", background: "rgba(167,139,250,0.14)", border: "1px solid rgba(167,139,250,0.38)" }}>
                                          💾 {cxData.space}
                                        </span>
                                        {cxTier !== "optimal" && cxData.optimalTime && (
                                          <span style={{ fontSize: 10.5, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", padding: "2px 8px", borderRadius: 7, color: "#86EFAC", background: "rgba(34,197,94,0.12)", border: "1px solid rgba(74,222,128,0.32)" }}>
                                            🎯 Target: {cxData.optimalTime} / {cxData.optimalSpace || "O(1)"}
                                          </span>
                                        )}
                                      </div>
                                      <span style={{ fontSize: 10, fontWeight: 900, letterSpacing: "0.06em", padding: "2px 9px", borderRadius: 99, color: tm.color, background: tm.bg, border: `1px solid ${tm.border}` }}>
                                        {tm.icon} {tm.label}
                                      </span>
                                    </div>
                                    <div style={{ fontSize: 12, color: "#E2E8F0", lineHeight: 1.5 }}>{renderHintText(cxData.summary)}</div>
                                    {cxTier !== "optimal" && cxData.optimizeHint && (
                                      <div style={{ fontSize: 11.5, color: "#FEF3C7", background: "rgba(245,158,11,0.12)", border: "1px solid rgba(251,191,36,0.28)", borderRadius: 8, padding: "7px 9px", lineHeight: 1.48 }}>
                                        🚀 <b>Optimize Hint{cxData.approach ? ` (${cxData.approach})` : ""}:</b> {renderHintText(cxData.optimizeHint)}
                                      </div>
                                    )}
                                    {cxData.cleanupNote && (
                                      <div style={{ fontSize: 11.5, color: "#BFDBFE", background: "rgba(59,130,246,0.11)", border: "1px solid rgba(96,165,250,0.28)", borderRadius: 8, padding: "6px 9px", lineHeight: 1.45 }}>
                                        🧹 <b>Cleanup:</b> {renderHintText(cxData.cleanupNote)}
                                      </div>
                                    )}
                                    {cxData.followup && (
                                      <div style={{ fontSize: 11.5, color: "#DDD6FE", background: "rgba(139,92,246,0.12)", borderRadius: 7, padding: "6px 8px", lineHeight: 1.45 }}>
                                        🎤 <b>Interview Follow-up:</b> {renderHintText(cxData.followup)}
                                      </div>
                                    )}
                                    {cxData.apiError && (
                                      <div style={{ fontSize: 10.5, color: "#FCD34D" }}>⚠ {cxData.apiError}</div>
                                    )}
                                    {cxData.needsKey && (
                                      <div><GlowButton variant="cyan" size="sm" onClick={() => setShowSettings(true)}>⚙ Add free Gemini key for AI review</GlowButton></div>
                                    )}
                                  </>
                                ) : null}
                              </div>
                            );
                          })()}
                        </motion.div>
                      )}

                      {/* Case Selector Pills */}
                      {results.items.length > 0 && (
                        <>
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                            {results.items.map((it, i) => {
                              const active = selectedCaseIdx === i;
                              return (
                                <button key={i} onClick={() => setSelectedCaseIdx(i)}
                                  style={{
                                    display: "inline-flex", alignItems: "center", gap: 6,
                                    padding: "6px 11px", borderRadius: 8, fontSize: 11.5, fontWeight: 700, cursor: "pointer",
                                    border: `1px solid ${active ? (it.ok ? "rgba(74,222,128,0.7)" : "rgba(248,113,113,0.7)") : "rgba(255,255,255,0.09)"}`,
                                    background: active ? (it.ok ? "rgba(63,185,80,0.2)" : "rgba(248,81,73,0.2)") : "rgba(22,27,34,0.8)",
                                    color: it.ok ? "#4ADE80" : "#FCA5A5",
                                  }}>
                                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: it.ok ? "#4ADE80" : "#F87171" }} />
                                  Case {i + 1}
                                </button>
                              );
                            })}
                          </div>

                          {activeResultItem && (
                            <div style={{ background: "rgba(22,27,34,0.88)", border: `1px solid ${activeResultItem.ok ? "rgba(74,222,128,0.34)" : "rgba(248,113,113,0.38)"}`, borderRadius: 11, padding: 13, display: "flex", flexDirection: "column", gap: 9 }}>
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap", minWidth: 0 }}>
                                <span style={{ fontSize: 12.5, fontWeight: 800, color: activeResultItem.ok ? "#4ADE80" : "#FCA5A5", whiteSpace: "nowrap" }}>
                                  {activeResultItem.ok ? "✓" : "✕"} {activeResultItem.label || `Case ${selectedCaseIdx + 1}`} · {activeResultItem.verdict}
                                </span>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", flexShrink: 0 }}>
                                  {!activeResultItem.ok && (
                                    <GlowButton
                                      variant="purple"
                                      size="sm"
                                      onClick={() => askAiHint({
                                        key: `case-${selectedCaseIdx}`,
                                        verdict: activeResultItem.verdict,
                                        input: activeResultItem.input,
                                        expected: activeResultItem.expected,
                                        got: activeResultItem.got,
                                        compileError: activeResultItem.error || "",
                                      })}
                                    >
                                      🤖 Why did this fail?
                                    </GlowButton>
                                  )}
                                  <span style={{ fontSize: 11, color: "#94A3B8", fontFamily: "'JetBrains Mono', monospace", whiteSpace: "nowrap" }}>{activeResultItem.timeMs || 0}ms</span>
                                </div>
                              </div>
                              {!activeResultItem.ok && aiHintState?.key === `case-${selectedCaseIdx}` && (
                                <AiHintBox
                                  state={aiHintState}
                                  onJumpLine={jumpToLine}
                                  onStronger={() => askAiHint({
                                    key: `case-${selectedCaseIdx}`,
                                    verdict: activeResultItem.verdict,
                                    input: activeResultItem.input,
                                    expected: activeResultItem.expected,
                                    got: activeResultItem.got,
                                    compileError: activeResultItem.error || "",
                                    level: 2,
                                  })}
                                  onClose={() => setAiHintState(null)}
                                  onOpenSettings={() => setShowSettings(true)}
                                />
                              )}
                              <div>
                                <div style={{ fontSize: 10, color: "#8B949E", textTransform: "uppercase", marginBottom: 3, fontWeight: 700 }}>Input</div>
                                <pre style={{ background: "#0D1117", border: "1px solid #21262D", borderRadius: 7, padding: 9, fontSize: 11.5, color: "#E2E8F0", fontFamily: "'JetBrains Mono', monospace" }}>{activeResultItem.input || "(empty)"}</pre>
                              </div>
                              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                                <div>
                                  <div style={{ fontSize: 10, color: "#8B949E", textTransform: "uppercase", marginBottom: 3, fontWeight: 700 }}>Expected</div>
                                  <pre style={{ background: "#0D1117", border: "1px solid #21262D", borderRadius: 7, padding: 9, fontSize: 11.5, color: "#4ADE80", fontFamily: "'JetBrains Mono', monospace" }}>{activeResultItem.expected || "(empty)"}</pre>
                                </div>
                                <div>
                                  <div style={{ fontSize: 10, color: "#8B949E", textTransform: "uppercase", marginBottom: 3, fontWeight: 700 }}>Your Output</div>
                                  <pre style={{ background: "#0D1117", border: "1px solid #21262D", borderRadius: 7, padding: 9, fontSize: 11.5, color: activeResultItem.ok ? "#4ADE80" : "#FCA5A5", fontFamily: "'JetBrains Mono', monospace" }}>{(activeResultItem.got || "").trim() || "(empty)"}</pre>
                                </div>
                              </div>
                              {activeResultItem.error && (
                                <pre style={{ background: "rgba(248,81,73,0.12)", border: "1px solid rgba(248,81,73,0.3)", borderRadius: 7, padding: 8, fontSize: 11, color: "#FCA5A5", fontFamily: "'JetBrains Mono', monospace" }}>{activeResultItem.error}</pre>
                              )}
                            </div>
                          )}
                        </>
                      )}
                    </>
                  )}
                </div>
              </div>

              )}

              {/* Right: Monaco VS Code Editor */}
              <div style={{ display: "flex", flexDirection: "column", minHeight: 0, background: "#1E1E1E" }}>
                <div style={{ padding: "6px 12px", background: "#141A26", borderBottom: "1px solid rgba(255,255,255,0.07)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", gap: 5 }}>
                    <button onClick={() => { setEditorMode("judge"); clearMarkers(); }}
                      style={{ padding: "5px 11px", borderRadius: 7, fontSize: 11.5, fontWeight: 700, cursor: "pointer", border: `1px solid ${editorMode === "judge" ? "rgba(74,222,128,0.5)" : "transparent"}`, background: editorMode === "judge" ? "rgba(63,185,80,0.16)" : "transparent", color: editorMode === "judge" ? "#4ADE80" : "#8B949E" }}>
                      ⚡ solution.cpp (Judge)
                    </button>
                    <button onClick={() => { setEditorMode("free"); setShowLeftPane(true); setActiveTab("custom"); clearMarkers(); }}
                      style={{ padding: "5px 11px", borderRadius: 7, fontSize: 11.5, fontWeight: 700, cursor: "pointer", border: `1px solid ${editorMode === "free" ? "rgba(34,211,238,0.5)" : "transparent"}`, background: editorMode === "free" ? "rgba(34,211,238,0.16)" : "transparent", color: editorMode === "free" ? "#67E8F9" : "#8B949E" }}>
                      💻 main.cpp (Free)
                    </button>
                  </div>
                  {editorMode === "judge" && (
                    <button onClick={() => setShowDriver(d => !d)} style={{ background: "none", border: "none", color: "#79C0FF", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
                      {showDriver ? "Hide Driver" : "</> View Driver"}
                    </button>
                  )}
                </div>

                {hasMainInJudge && (
                  <div style={{ padding: "7px 14px", background: "rgba(245,158,11,0.16)", borderBottom: "1px solid rgba(251,191,36,0.35)", fontSize: 11.5, color: "#FDE68A", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                    <span>⚠ Remove <code>int main()</code> in Judge Mode — or switch to Free Compiler.</span>
                    <button onClick={() => { setFreeCode(code); setEditorMode("free"); setShowLeftPane(true); setActiveTab("custom"); }} style={{ padding: "3px 8px", borderRadius: 6, background: "rgba(251,191,36,0.22)", border: "1px solid rgba(251,191,36,0.45)", color: "#FEF3C7", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>Move to Free Mode</button>
                  </div>
                )}

                <div style={{ flex: 1, minHeight: 0, position: "relative" }}>
                  <Editor
                    height="100%"
                    language="cpp"
                    theme={editorTheme}
                    value={activeCode}
                    onChange={(val) => {
                      if (hintDecoRef.current.length && editorInstRef.current) {
                        hintDecoRef.current = editorInstRef.current.deltaDecorations(hintDecoRef.current, []);
                      }
                      editorMode === "judge" ? setCode(val ?? "") : setFreeCode(val ?? "");
                    }}
                    onMount={handleEditorMount}
                    loading={<div style={{ padding: 24, color: "#8B949E", fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>Loading VS Code C++ editor…</div>}
                    options={{
                      fontSize: cfg.fontSize,
                      fontFamily: "'JetBrains Mono', 'Cascadia Code', 'Fira Code', Consolas, monospace",
                      fontLigatures: true,
                      minimap: { enabled: false },
                      wordWrap: cfg.wordWrap ? "on" : "off",
                      tabSize: 4,
                      insertSpaces: true,
                      automaticLayout: true,
                      scrollBeyondLastLine: false,
                      smoothScrolling: true,
                      cursorBlinking: "smooth",
                      cursorSmoothCaretAnimation: "on",
                      bracketPairColorization: { enabled: true },
                      autoClosingBrackets: "always",
                      autoClosingQuotes: "always",
                      formatOnPaste: true,
                      renderLineHighlight: "all",
                      padding: { top: 14, bottom: 14 },
                    }}
                  />
                </div>

                <AnimatePresence initial={false}>
                  {showDriver && editorMode === "judge" && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 140, opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      style={{ overflow: "auto", borderTop: "1px solid rgba(255,255,255,0.08)", background: "#0A0E16", padding: "10px 14px" }}>
                      <div style={{ fontSize: 10.5, color: "#79C0FF", fontWeight: 700, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.07em" }}>Hidden Judge Driver (read-only)</div>
                      <pre style={{ fontSize: 11.5, color: "#9BA3AE", fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.5 }}>{spec.driver}</pre>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div style={{ padding: "10px 14px", background: "#111722", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, color: running ? "#67E8F9" : "#64748B", fontFamily: "'JetBrains Mono', monospace" }}>
                    {running ? statusMsg : "Ctrl+Enter: Run · Ctrl+Shift+Enter: Submit · auto-saved"}
                  </span>
                  <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                    {editorMode === "free" ? (
                      <GlowButton variant="cyan" size="sm" disabled={running} onClick={runCustomInput}>
                        {running ? "⏳ Running…" : "▶ Run Code"}
                      </GlowButton>
                    ) : (
                      <>
                        <GlowButton variant="ghost" size="sm" disabled={running} onClick={runCustomInput}>
                          {running && runAction === "custom" ? "⏳ Running…" : "⌨ Run Custom"}
                        </GlowButton>
                        <GlowButton variant="cyan" size="sm" disabled={running} onClick={() => executeTests("sample")}>
                          {running && runAction === "sample" ? "⏳ Running…" : "▶ Run Sample"}
                        </GlowButton>
                        <GlowButton variant="green" size="sm" disabled={running} onClick={() => executeTests("submit")}>
                          {running && runAction === "submit" ? "⏳ Judging…" : `🚀 Submit All (${spec.testcases.length})`}
                        </GlowButton>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function ProblemDetail({ problem, progress, onBack, onUpdate, onActivity, onToast }) {
  const pr = progress[problem.id] || {};
  const [status, setStatus] = useState(pr.status || "Not Started");
  const [timesSolved, setTimesSolved] = useState(pr.timesSolved || 0);
  const [tags, setTags] = useState(pr.mistakeTags || []);
  const [notes, setNotes] = useState(pr.notes || "");
  const [saved, setSaved] = useState(false);
  const [revCompleted, setRevCompleted] = useState(null);
  const [showNotes, setShowNotes] = useState(false);
  const [showTestcases, setShowTestcases] = useState(false);
  const [showJudge, setShowJudge] = useState(false);
  const judgeCountedThisOpenRef = useRef(false);

  const hasArrayJudge = !!ALL_JUDGES[problem.id];
  // Strict rule for Array problems: Solved / Revised unlocks ONLY after passing Submit All (4/4 AC) in C++ Judge!
  const isVerifiedSolved = !!pr.judgeAccepted || ["Solved", "Revised"].includes(pr.status);
  const canPickSolved = !hasArrayJudge || isVerifiedSolved;

  const STATUSES = ["Not Started", "Attempted", "Solved", "Revised"];
  const MTAGS = ["Logic Error", "Edge Case", "Time Complexity", "Space Complexity", "Syntax Error"];

  const handlePickStatus = (s) => {
    if (["Solved", "Revised"].includes(s) && !canPickSolved) {
      onToast?.("🔒 Pass Submit All (4/4) in C++ Judge to mark this Array problem Solved!", "rgba(251,191,36,0.55)", "Open Judge", () => setShowJudge(true));
      return;
    }
    setStatus(s);
  };

  const tickNextPendingRevision = (history, today) => {
    const list = history || [];
    if (!list.length) return { revisionHistory: list, tickedStage: null };
    const target = list.find(r => !r.done && r.dueDate <= today) || list.find(r => !r.done);
    if (!target) return { revisionHistory: list, tickedStage: null };
    return {
      revisionHistory: list.map(r => r.stage === target.stage ? { ...r, done: true, doneDate: today } : r),
      tickedStage: target.stage,
    };
  };

  const handleSave = () => {
    const today = todayKey();
    const effectiveStatus = (["Solved", "Revised"].includes(status) && !canPickSolved) ? "Attempted" : status;
    const wasDone = ["Solved", "Revised"].includes(pr.status);
    const isDone = ["Solved", "Revised"].includes(effectiveStatus);
    let revisionHistory = pr.revisionHistory || [];
    let lastSolved = pr.lastSolved;
    let lastRevised = pr.lastRevised;
    let nextTimesSolved = timesSolved;
    let tickedStage = null;
    if (isDone && !wasDone) {
      lastSolved = today;
      nextTimesSolved = Math.max(1, timesSolved);
      revisionHistory = buildRevisionHistory(today);
      onActivity(today, 1);
    } else if (effectiveStatus === "Revised" && pr.status !== "Revised") {
      lastRevised = today;
      nextTimesSolved = Math.max(1, pr.timesSolved || timesSolved || 0) + 1;
      const ticked = tickNextPendingRevision(revisionHistory, today);
      revisionHistory = ticked.revisionHistory;
      tickedStage = ticked.tickedStage;
      onActivity(today, 1);
    } else if (!isDone) {
      revisionHistory = [];
    }
    onUpdate(problem.id, { status: effectiveStatus, timesSolved: nextTimesSolved, mistakeTags: tags, notes, lastSolved, lastRevised, revisionHistory });
    setTimesSolved(nextTimesSolved);
    setStatus(effectiveStatus);
    setSaved(true);
    onToast?.(tickedStage ? `✓ Saved · Rev ${tickedStage} ticked done!` : "✓ Progress saved!", isDone ? "rgba(63,185,80,0.45)" : undefined);
    setTimeout(() => setSaved(false), 2000);
  };

  const markRevisionDone = (stage) => {
    const today = todayKey();
    const revisionHistory = (pr.revisionHistory || []).map(r => r.stage === stage ? { ...r, done: true, doneDate: today } : r);
    const nextTimesSolved = Math.max(1, pr.timesSolved || timesSolved || 0) + 1;
    onUpdate(problem.id, { revisionHistory, lastRevised: today, timesSolved: nextTimesSolved });
    setTimesSolved(nextTimesSolved);
    onActivity(today, 1);
    setRevCompleted(stage);
    onToast?.(`✦ Revision ${stage} completed! (${nextTimesSolved}× solved)`, "rgba(167,139,250,0.5)");
    setTimeout(() => setRevCompleted(null), 2000);
  };

  const diffColor = DC(problem.difficulty);
  const cleanNoteText = (notes || "").replace(/\*\*|\^\^/g, "").trim();
  const cleanNoteLen = cleanNoteText.length;

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{ maxWidth: 1280, margin: "0 auto", display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <GlowButton variant="ghost" size="sm" onClick={onBack}>← Back</GlowButton>
        <span style={{ fontSize: 11.5, color: "#64748B", fontFamily: "'JetBrains Mono', monospace" }}>{problem.stepTitle} · {problem.subtopicTitle}</span>
      </div>

      <div className="detail-grid" style={{ display: "grid", gridTemplateColumns: "1.25fr 0.75fr", gap: 16, alignItems: "start" }}>
        {/* Left Main Workspace */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card glowColor={`${diffColor}2E`} style={{ borderTop: `3px solid ${diffColor}`, padding: 24 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 10 }}>
              <DiffBadge d={problem.difficulty} />
              {hasArrayJudge && pr.judgeAccepted && (
                <span style={{ color: "#4ADE80", background: "rgba(63,185,80,.16)", border: "1px solid rgba(74,222,128,.45)", padding: "2px 9px", borderRadius: 6, fontSize: 11, fontWeight: 800 }}>
                  ✅ Judge Verified
                </span>
              )}
              {hasArrayJudge && !pr.judgeAccepted && (
                <span style={{ color: "#FCD34D", background: "rgba(245,158,11,.14)", border: "1px solid rgba(251,191,36,.38)", padding: "2px 9px", borderRadius: 6, fontSize: 11, fontWeight: 800 }}>
                  🔒 Submit in IDE to Solve
                </span>
              )}
              {pr.complexity?.time && (() => {
                const tm = COMPLEXITY_TIER_META[getComplexityTier(pr.complexity)];
                return (
                  <span style={{ color: tm.color, background: tm.bg, border: `1px solid ${tm.border}`, padding: "2px 9px", borderRadius: 6, fontSize: 11, fontWeight: 800, fontFamily: "'JetBrains Mono', monospace" }}>
                    {tm.icon} {pr.complexity.time} · {pr.complexity.space} ({tm.shortLabel})
                  </span>
                );
              })()}
            </div>

            <h1 style={{ fontSize: "clamp(22px, 2.4vw, 27px)", fontWeight: 900, color: "#FFFFFF", margin: "0 0 10px 0", lineHeight: 1.25, letterSpacing: "-0.025em" }}>{problem.name}</h1>

            {problem.patternTags && problem.patternTags.length > 0 && (
              <div style={{ marginBottom: 16 }}><PatternTags tags={problem.patternTags} /></div>
            )}

            {/* Resource Row — Array problems intentionally omit external Compiler & Sample Testcases! */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
              <LinkPills p={problem} />
              {!hasArrayJudge && (
                <>
                  <a href="https://www.underratedcoder.com/compiler" target="_blank" rel="noopener noreferrer"
                    className="link-pill"
                    style={{ color: "#79C0FF", border: "1px solid #58A6FF40", background: "#58A6FF18", padding: "3px 9px", borderRadius: 6, fontSize: 11, fontWeight: 700, textDecoration: "none", lineHeight: 1.6, display: "inline-flex", alignItems: "center", gap: 4 }}>
                    💻 Compiler
                  </a>
                  <GlowButton variant="amber" size="sm" onClick={() => setShowTestcases(true)}>🧪 Testcases</GlowButton>
                </>
              )}
              <GlowButton variant="cyan" size="sm" onClick={() => setShowNotes(true)}>
                📝 Notes{cleanNoteLen ? ` · ${cleanNoteLen} chars` : ""}
              </GlowButton>
              {hasArrayJudge && (
                <GlowButton variant={pr.judgeAccepted ? "green" : "purple"} size="sm" onClick={() => { judgeCountedThisOpenRef.current = false; setShowJudge(true); }}>
                  {pr.judgeAccepted ? "⚡ Open IDE" : "⚡ Solve in C++ IDE"}
                </GlowButton>
              )}
            </div>
          </Card>

          {/* Notes Preview Card */}
          <Card>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <SectionTitle style={{ marginBottom: 0 }}>📝 My Approach & Notes</SectionTitle>
              <GlowButton variant="ghost" size="sm" onClick={() => setShowNotes(true)}>{cleanNoteLen ? "Edit Notes" : "+ Add Notes"}</GlowButton>
            </div>
            {cleanNoteLen ? (
              <div
                onClick={() => setShowNotes(true)}
                style={{ cursor: "pointer", padding: "12px 14px", borderRadius: 10, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", color: "#CBD5E1", fontSize: 13, lineHeight: 1.6, whiteSpace: "pre-wrap", maxHeight: 190, overflow: "hidden" }}
              >
                {cleanNoteText.slice(0, 420)}{cleanNoteText.length > 420 ? "…" : ""}
              </div>
            ) : (
              <div style={{ fontSize: 12.5, color: "#64748B", padding: "8px 0" }}>
                Write your intuition, time/space complexity, or mistakes so revision takes 30 seconds.
              </div>
            )}
          </Card>
        </div>

        {/* Right Controls Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <SectionTitle style={{ marginBottom: 0 }}>Status</SectionTitle>
              {hasArrayJudge && !canPickSolved && (
                <span style={{ fontSize: 10, fontWeight: 800, color: "#FCD34D", letterSpacing: "0.05em" }}>🔒 JUDGE REQUIRED</span>
              )}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {STATUSES.map(s => {
                const locked = ["Solved", "Revised"].includes(s) && !canPickSolved;
                const active = status === s;
                return (
                  <motion.button key={s} onClick={() => handlePickStatus(s)}
                    whileTap={{ scale: 0.96 }}
                    whileHover={{ y: -1 }}
                    title={locked ? "Pass Submit All (4/4) in C++ Judge to unlock" : s}
                    style={{
                      padding: "10px 10px", borderRadius: 10, fontSize: 12, fontWeight: 700,
                      cursor: locked ? "not-allowed" : "pointer",
                      opacity: locked ? 0.45 : 1,
                      border: `1px solid ${active ? SC(s) + "80" : "rgba(255,255,255,0.08)"}`,
                      background: active ? SB(s) : "rgba(22,27,34,0.8)",
                      color: active ? SC(s) : "#94A3B8",
                      boxShadow: active ? `0 0 18px ${SC(s)}28` : "none",
                      whiteSpace: "nowrap",
                    }}>
                    {locked ? `🔒 ${s}` : s}
                  </motion.button>
                );
              })}
            </div>
          </Card>

          <Card>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ fontSize: 10, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>Times Solved</div>
                  <span style={{ fontSize: 11, fontWeight: 800, color: timesSolved > 0 ? "#C4B5FD" : "#64748B", fontFamily: "'JetBrains Mono', monospace" }}>{timesSolved}×</span>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  {[1, 2, 3, 4].map(n => {
                    const active = n === 4 ? timesSolved >= 4 : timesSolved === n;
                    return (
                      <button key={n} onClick={() => setTimesSolved(n)}
                        style={{ flex: 1, height: 36, borderRadius: 8, border: `1px solid ${active ? "#A78BFA75" : "rgba(255,255,255,0.08)"}`, background: active ? "rgba(167,139,250,.2)" : "rgba(22,27,34,0.85)", color: active ? "#EDE9FE" : "#94A3B8", fontSize: 13, fontFamily: "'JetBrains Mono', monospace", cursor: "pointer", fontWeight: 700 }}>
                        {n === 4 ? (timesSolved > 4 ? `${timesSolved}` : "4+") : n}
                      </button>
                    );
                  })}
                  <button
                    title="Increment Times Solved by 1"
                    onClick={() => {
                      const next = timesSolved + 1;
                      setTimesSolved(next);
                      onUpdate(problem.id, { timesSolved: next });
                    }}
                    style={{ width: 42, height: 36, borderRadius: 8, border: "1px solid rgba(74,222,128,0.4)", background: "rgba(34,197,94,0.14)", color: "#4ADE80", fontSize: 13, fontFamily: "'JetBrains Mono', monospace", cursor: "pointer", fontWeight: 900 }}
                  >
                    +1
                  </button>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ fontSize: 11, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: 700 }}>Last Revised</span>
                <span style={{ fontSize: 13.5, fontWeight: 800, color: daysAgoColor(pr.lastRevised), fontFamily: "'JetBrains Mono', monospace" }}>{daysAgoLabel(pr.lastRevised)}</span>
              </div>
              <div style={{ paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ fontSize: 10, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 7, fontWeight: 700 }}>Mistake Tags</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {MISTAKE_PATTERNS.map(({ id, color, bg }) => {
                    const active = (tags || []).includes(id);
                    return (
                      <button
                        key={id}
                        onClick={() => setTags(t => t.includes(id) ? t.filter(x => x !== id) : [...t, id])}
                        style={{
                          fontSize: 10.5, fontWeight: 700, padding: "4px 8px", borderRadius: 99, cursor: "pointer",
                          color: active ? color : "#64748B",
                          background: active ? bg : "rgba(255,255,255,0.03)",
                          border: `1px solid ${active ? color + "66" : "rgba(255,255,255,0.08)"}`,
                        }}
                      >
                        {active ? "✓ " : "+ "}{id}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card>

          {(pr.revisionHistory || []).length > 0 && (
            <Card>
              <SectionTitle>Spaced Repetition</SectionTitle>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {pr.revisionHistory.map(r => {
                  const due = new Date(r.dueDate + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
                  const overdue = !r.done && r.dueDate <= todayKey();
                  const dotCol = r.done ? "#4ADE80" : overdue ? "#F87171" : "#A78BFA";
                  return (
                    <div key={r.stage} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "8px 10px", borderRadius: 10, background: revCompleted === r.stage ? "rgba(63,185,80,0.16)" : "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                        <span style={{ width: 9, height: 9, borderRadius: "50%", background: dotCol, boxShadow: `0 0 8px ${dotCol}` }} />
                        <div>
                          <div style={{ fontSize: 12.5, fontWeight: 700, color: "#E2E8F0" }}>Rev {r.stage} · {REVISION_OFFSETS[r.stage - 1]}d</div>
                          <div style={{ fontSize: 11, color: dotCol, fontFamily: "'JetBrains Mono', monospace" }}>
                            {r.done ? `Done ${new Date(r.doneDate + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}` : due}
                          </div>
                        </div>
                      </div>
                      {!r.done && <GlowButton variant="green" size="sm" onClick={() => markRevisionDone(r.stage)}>Done</GlowButton>}
                    </div>
                  );
                })}
              </div>
            </Card>
          )}

          <Card>
            <SectionTitle>Mistake Tags</SectionTitle>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
              {MTAGS.map(tag => {
                const on = tags.includes(tag);
                return (
                  <button key={tag} onClick={() => setTags(t => on ? t.filter(x => x !== tag) : [...t, tag])}
                    style={{ padding: "5px 11px", borderRadius: 99, fontSize: 11.5, fontWeight: 700, cursor: "pointer", border: `1px solid ${on ? "#F8514970" : "rgba(255,255,255,0.08)"}`, background: on ? "rgba(248,81,73,.16)" : "rgba(22,27,34,0.8)", color: on ? "#FCA5A5" : "#6E7681" }}>
                    {tag}
                  </button>
                );
              })}
            </div>
          </Card>

          <GlowButton variant={saved ? "green" : "purple"} size="lg" onClick={handleSave} style={{ width: "100%" }}>
            {saved ? "✓ Saved Successfully" : "💾 Save Progress"}
          </GlowButton>
        </div>
      </div>

      <NotesModal
        key={problem.id}
        isOpen={showNotes}
        onClose={() => setShowNotes(false)}
        problemName={problem.name}
        notes={notes}
        onSave={(text) => { setNotes(text); onUpdate(problem.id, { notes: text }); onToast?.("📝 Notes saved!", "rgba(34,211,238,0.45)"); }}
      />
      {!hasArrayJudge && (
        <TestcaseModal
          isOpen={showTestcases}
          onClose={() => setShowTestcases(false)}
          problem={problem}
          onToast={onToast}
        />
      )}
      {hasArrayJudge && (
        <CppJudgeModal
          isOpen={showJudge}
          onClose={() => setShowJudge(false)}
          problem={problem}
          isSolved={!!pr.judgeAccepted || ["Solved", "Revised"].includes(status)}
          savedComplexity={pr.complexity || null}
          onSaveComplexity={(complexity) => onUpdate(problem.id, { complexity })}
          onLogMistake={(tag) => {
            if (!tag) return;
            setTags(prev => prev.includes(tag) ? prev : [...prev, tag]);
            onUpdate(problem.id, { mistakeTags: [...new Set([...(pr.mistakeTags || []), tag])] });
          }}
          onMarkSolved={() => {
            const today = todayKey();
            const wasDone = ["Solved", "Revised"].includes(pr.status);
            const currentCount = Math.max(pr.timesSolved || 0, timesSolved || 0);
            let nextTimesSolved = Math.max(1, currentCount);
            let nextRevisionHistory = pr.revisionHistory || [];
            let tickedStage = null;
            if (wasDone && !judgeCountedThisOpenRef.current) {
              nextTimesSolved = Math.max(1, currentCount) + 1;
              const ticked = tickNextPendingRevision(nextRevisionHistory, today);
              nextRevisionHistory = ticked.revisionHistory;
              tickedStage = ticked.tickedStage;
              judgeCountedThisOpenRef.current = true;
              onActivity(today, 1);
            } else if (!wasDone) {
              nextRevisionHistory = buildRevisionHistory(today);
              judgeCountedThisOpenRef.current = true;
              onActivity(today, 1);
            }
            const nextStatus = wasDone ? (pr.status === "Revised" || tickedStage ? "Revised" : "Solved") : "Solved";
            setStatus(nextStatus);
            const nextPatch = {
              status: nextStatus,
              judgeAccepted: true,
              judgeAcceptedAt: today,
              timesSolved: nextTimesSolved,
              lastSolved: wasDone ? pr.lastSolved : today,
              ...(wasDone ? { lastRevised: today } : {}),
              revisionHistory: nextRevisionHistory,
            };
            onUpdate(problem.id, nextPatch);
            setTimesSolved(nextTimesSolved);
            if (wasDone && nextTimesSolved > currentCount) {
              onToast?.(
                tickedStage
                  ? `🎉 Re-solved! Rev ${tickedStage} auto-ticked done · Times Solved → ${nextTimesSolved}×`
                  : `🎉 Re-solved! Times Solved → ${nextTimesSolved}×`,
                "rgba(74,222,128,0.55)"
              );
            }
          }}
          onToast={onToast}
        />
      )}
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// CHALLENGE PLAN PAGE (FIXED CARRY-OVER + SKIP ONE DAY CONTROL)
// ════════════════════════════════════════════════════════════════════════════
function ChallengePlan({ progress, skippedDays, onSkipToday, onUndoSkipToday, onSelectProblem, onNavigate }) {
  const today = todayKey();
  const plan = useMemo(() => computePlan(progress, skippedDays, today), [progress, skippedDays, today]);
  const solvedTotal = ALL_PROBLEMS.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;

  const statusText = plan.notStarted ? "Not started" : plan.finished ? "Finished" : plan.isSkippedToday ? "Rest Day" : plan.backlog > 0 ? `+${plan.backlog} carried over` : plan.aheadBy > 0 ? `Ahead by ${plan.aheadBy}` : "On track";
  const statusColor = plan.notStarted || plan.finished ? "#8B949E" : plan.isSkippedToday ? "#FCD34D" : plan.backlog > 0 ? "#F87171" : plan.aheadBy > 0 ? "#4ADE80" : "#C4B5FD";

  const recentSkipped = [...skippedDays].sort().reverse().slice(0, 10);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: "#FFFFFF", marginBottom: 4 }}>🎯 Challenge Plan</h2>
          <p style={{ fontSize: 13, color: "#8B949E" }}>
            {planLabel(PLAN_START)} → <b style={{ color: "#C4B5FD" }}>{planLabel(plan.end)}</b> · {PLAN_WEEKDAY_TARGET}/day weekdays, {PLAN_WEEKEND_TARGET}/day weekends · BS → Strings → LL → … → DP → Tries → Adv Strings
          </p>
        </div>
        {plan.active && (
          plan.isSkippedToday ? (
            <GlowButton variant="amber" onClick={onUndoSkipToday}>↩ Undo Skip Today</GlowButton>
          ) : (
            <GlowButton variant="amber" onClick={onSkipToday}>⏭ Skip One Day (Rest Day)</GlowButton>
          )
        )}
      </div>

      {/* How the rules work banner */}
      <Card tilt={false} style={{ padding: "12px 16px", background: "rgba(22,27,34,0.88)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 12, color: "#C9D1D9" }}>
          <span>🔁 <b>Miss a day?</b> Unsolved problems are <span style={{ color: "#FCA5A5" }}>added to the next day</span> (never skipped automatically).</span>
          <span>🌴 <b>Press Skip One Day?</b> Only then today is skipped and <span style={{ color: "#FCD34D" }}>1 extra day</span> is added at the end.</span>
        </div>
      </Card>

      {/* Today card */}
      <Card tilt={false} glowColor={plan.isSkippedToday ? "rgba(245,158,11,0.22)" : "rgba(139,92,246,0.25)"}>
        <SectionTitle>Today · {planLabel(today)}</SectionTitle>
        {plan.notStarted && (
          <p style={{ fontSize: 13, color: "#C9D1D9", margin: 0 }}>
            New daily problems start on <b style={{ color: "#C4B5FD" }}>{planLabel(PLAN_START)}</b> with <b>Binary Search</b> and automatically continue through all next steps (0 carried over). Finish the <b>{plan.backlogList.length} Array Backlog</b> problem{plan.backlogList.length === 1 ? "" : "s"} below first! 💪
          </p>
        )}
        {plan.finished && <p style={{ fontSize: 13, color: "#C9D1D9", margin: 0 }}>The plan has finished. You solved <b>{plan.solvedInPlan}</b> of {PLAN_TOTAL} planned problems. 🎉</p>}

        {plan.active && plan.isSkippedToday && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "rgba(245,158,11,0.12)", border: "1px dashed rgba(251,191,36,0.5)", borderRadius: 12, padding: "16px 18px", color: "#FDE68A", fontSize: 13.5 }}>
              🌴 <b>Today is officially skipped (Rest Day).</b> No new problems are added to tomorrow because you pressed Skip One Day. Plan end date shifted to <b>{planLabel(plan.end)}</b>.
              {plan.backlog > 0 && (
                <div style={{ fontSize: 12, color: "#FCD34D", marginTop: 6 }}>
                  ⚠ Earlier missed backlog ({plan.backlog} problem{plan.backlog === 1 ? "" : "s"}) is kept safe and will carry over to your next active day.
                </div>
              )}
            </div>
            <div>
              <GlowButton variant="ghost" onClick={onUndoSkipToday}>↩ Undo Skip & Resume Today</GlowButton>
            </div>
          </div>
        )}

        {plan.active && !plan.isSkippedToday && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6, flexWrap: "wrap", gap: 8 }}>
              <span style={{ fontSize: 13, color: "#C9D1D9" }}>
                Daily target: <b>{plan.normalTarget}</b>
                {plan.backlog > 0 && (
                  <span style={{ color: "#FCA5A5", fontWeight: 700 }}>
                    {" "}+ {plan.backlog} carried over = {plan.todayTarget} total
                  </span>
                )}
              </span>
              <span style={{ fontSize: 14, fontFamily: "monospace", fontWeight: 800, color: plan.remainingToday === 0 ? "#4ADE80" : "#C4B5FD" }}>
                {plan.todayDone} / {plan.todayTarget}
              </span>
            </div>
            <ProgressBar value={plan.todayDone} max={Math.max(plan.todayTarget, 1)} color={plan.remainingToday === 0 ? "#3FB950" : "#A78BFA"} height={7} />

            {plan.backlog > 0 && (
              <div style={{ marginTop: 12, background: "rgba(248,81,73,0.1)", border: "1px solid rgba(248,81,73,0.34)", borderRadius: 10, padding: "10px 13px", fontSize: 12.5, color: "#FCA5A5" }}>
                🔥 <b>{plan.backlog}</b> unsolved problem{plan.backlog === 1 ? "" : "s"} from earlier missed day{plan.backlog === 1 ? "" : "s"} {plan.backlog === 1 ? "has" : "have"} been added to <b>today's target</b>.
              </div>
            )}

            {plan.suggestions.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 7, marginTop: 14 }}>
                <div style={{ fontSize: 12, color: "#8B949E", fontWeight: 600 }}>Up next ({plan.suggestions.length}):</div>
                {plan.suggestions.map(p => (
                  <div key={p.id} onClick={() => onSelectProblem(p)} className="row-hover"
                    style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "rgba(22,27,34,0.92)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)", cursor: "pointer" }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, color: "#E6EDF3", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: "#8B949E", marginTop: 2 }}>{p.subtopicTitle}</div>
                    </div>
                    <DiffBadge d={p.difficulty} />
                    <LinkPills p={p} />
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: 13, color: "#4ADE80", marginTop: 12, marginBottom: 0, fontWeight: 600 }}>✓ Today's target is crushed! Anything extra puts you ahead.</p>
            )}
          </>
        )}
      </Card>

      {/* Explicitly skipped days log */}
      {recentSkipped.length > 0 && (
        <Card tilt={false}>
          <SectionTitle>🌴 Skipped Days Log ({skippedDays.length})</SectionTitle>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {recentSkipped.map(d => (
              <span key={d} style={{ padding: "4px 10px", borderRadius: 8, fontSize: 11.5, fontFamily: "monospace", fontWeight: 700, color: "#FCD34D", background: "rgba(245,158,11,0.12)", border: "1px dashed rgba(251,191,36,0.45)" }}>
                {planLabel(d)}
              </span>
            ))}
          </div>
        </Card>
      )}

      {/* Pinned 4 Array Backlog */}
      {plan.backlogList.length > 0 && (
        <Card tilt={false}>
          <SectionTitle>📌 Array Backlog ({plan.backlogList.length})</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {plan.backlogList.map(p => (
              <div key={p.id} onClick={() => onSelectProblem(p)} className="row-hover"
                style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "rgba(22,27,34,0.92)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)", cursor: "pointer" }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, color: "#E6EDF3", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: "#8B949E", marginTop: 2 }}>{p.subtopicTitle}</div>
                </div>
                <DiffBadge d={p.difficulty} />
                <LinkPills p={p} />
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Revisions Due Today (all due problems, zero truncation!) */}
      {plan.revDue.length > 0 && (
        <Card tilt={false} style={{ border: "1px solid rgba(167,139,250,0.32)" }}>
          <SectionTitle style={{ color: "#DDD6FE" }}>🔁 Revisions Due Today ({plan.revDue.length})</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 380, overflowY: "auto", paddingRight: 4 }}>
            {plan.revDue.map(p => {
              const dueItem = (progress[p.id]?.revisionHistory || []).find(r => !r.done && r.dueDate <= today);
              const isOverdue = dueItem && dueItem.dueDate < today;
              return (
                <div key={p.id} onClick={() => onSelectProblem(p)} className="row-hover"
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "rgba(22,27,34,0.92)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)", borderLeft: `3px solid ${isOverdue ? "#F87171" : "#A78BFA"}`, cursor: "pointer", flexShrink: 0 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, color: "#E6EDF3", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: "#8B949E", marginTop: 2 }}>{p.subtopicTitle}</div>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 800, padding: "2px 7px", borderRadius: 99, color: isOverdue ? "#FCA5A5" : "#C4B5FD", background: isOverdue ? "rgba(248,81,73,0.16)" : "rgba(167,139,250,0.16)", border: `1px solid ${isOverdue ? "rgba(248,81,73,0.35)" : "rgba(167,139,250,0.35)"}`, whiteSpace: "nowrap" }}>
                    {isOverdue ? "OVERDUE" : dueItem ? `REV ${dueItem.stage}` : "DUE"}
                  </span>
                  <DiffBadge d={p.difficulty} />
                  <LinkPills p={p} compact />
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Stats strip */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {[
          { val: `${plan.backlogList.length}/4`, label: "Array backlog left", color: "#FCD34D" },
          { val: statusText, label: "Pace", color: statusColor },
          { val: plan.backlog, label: "Carried over", color: plan.backlog > 0 ? "#F87171" : "#4ADE80" },
          { val: solvedTotal, label: "Total solved", color: "#58A6FF" },
          { val: plan.daysLeft, label: "Plan days left", color: "#C4B5FD" },
        ].map(s => (
          <Card key={s.label} tilt={false} style={{ flex: "1 1 120px", textAlign: "center", padding: "14px 10px" }}>
            <div style={{ fontSize: 17, fontWeight: 800, color: s.color, fontFamily: "monospace" }}>{s.val}</div>
            <div style={{ fontSize: 10.5, color: "#8B949E", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
          </Card>
        ))}
      </div>

      <div style={{ fontSize: 12, color: "#8B949E", textAlign: "center" }}>
        Your streak, activity heatmap and revisions due are on the{" "}
        <button onClick={() => onNavigate("dashboard")} style={{ color: "#C4B5FD", background: "none", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 700, padding: 0 }}>Dashboard →</button>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PYTHON 30-DAY PLAN (100% PRESERVED)
// ════════════════════════════════════════════════════════════════════════════
const PY_PLAYLIST_ID = "PLKnIA16_Rmvb1RYR-iTA_hzckhdONtSW4";
const PY_REPO = "https://github.com/campusx-official/100-days-of-python-programming";
const PY_VIDEO_IDS = {};
const pyVideoUrl = (n) => PY_VIDEO_IDS[n]
  ? `https://www.youtube.com/watch?v=${PY_VIDEO_IDS[n]}&list=${PY_PLAYLIST_ID}`
  : `https://www.youtube.com/playlist?list=${PY_PLAYLIST_ID}&playnext=1&index=${n}`;

const PY_WEEKS = [
  ["Week 1 — Foundations", "Videos 1–11", [
    ["Videos 1–2","Print, Data Types",15,"Set up Python, code along"],
    ["Videos 3–4","Comments, Variables",13,"Retype every example"],
    ["Videos 5–6","Keywords, Input",19,"Name/age input script"],
    ["Videos 7–8","Type Conversion, Literals",18,"5 conversion exercises"],
    ["Video 9","Operators",16,"Calculator logic practice"],
    ["Videos 10–11","If-else, Indentation",22,"Grade checker, BMI checker"],
    ["No new videos","Revision + Rest",0,"Rewrite all Week 1 code without watching"]
  ]],
  ["Week 2 — Loops & Strings", "Videos 12–23", [
    ["Videos 12–13","While Loop, Guessing Game",20,"Build guessing game"],
    ["Videos 14–15","For, Nested Loops",17,"Print 10 star patterns"],
    ["Videos 16–18","Break/Continue, Built-ins, Modules",28,"Explore math/random modules"],
    ["Videos 19–20","Strings, Indexing/Slicing",17,"10 slicing challenges"],
    ["Videos 21–23","String Ops, String Functions",33,"Palindrome & word-counter"],
    ["No new videos","Revision",0,"Solve 10 problems from practice set"]
  ]],
  ["Week 3 — Data Structures & Functions", "Videos 24–31", [
    ["Video 24","Lists",34,"15 list exercises"],
    ["Videos 25–26","Tuples, Sets",30,"Compare use-cases"],
    ["Video 27","Dictionary",17,"Contacts/phonebook project"],
    ["Video 28","Mutability & Garbage Collection",52,"Trace code, predict outputs"],
    ["Video 29 · part 1","Functions",30,"Write 5 small functions"],
    ["Video 29 · part 2","Functions",33,"Refactor earlier code into functions"],
    ["Video 30","Recursion",45,"Fibonacci, factorial, Hanoi"],
    ["Video 31","Lambda / Map / Filter / Reduce",35,"Solve 10 practice problems"]
  ]],
  ["Week 4 — OOP, Advanced & Projects", "Videos 32–40", [
    ["Video 32 · part 1","OOP: Classes & Objects",80,"Code along with the examples"],
    ["Video 32 · part 2","OOP: Inheritance & more",80,"Code along with the examples"],
    ["Video 32 · part 3","OOP: Polymorphism & more",80,"Bank/Student class system"],
    ["Video 33","100 Problems overview",7,"Solve 15 problems"],
    ["No new videos","Exception Handling",0,"Calculator that does not crash on wrong input"],
    ["Videos 35–36","Iterators, Generators",63,"Custom iterator + generator"],
    ["No new videos","File Handling, CSV, JSON",0,"Save and load student marks"],
    ["No new videos","Comprehensions & Scope (LEGB)",0,"Rewrite old loops as comprehensions"],
    ["No new videos","Modules, pip, venv + Final Review",0,"Split the marks program into 2–3 files"]
  ]]
];

const PY_DAYS = PY_WEEKS.flatMap(w => w[2]).map(([videos, title, minutes, task], i) => {
  const day = i + 1;
  const range = (videos.match(/^Videos? ([\d–]+)/) || [])[1];
  const part = (videos.match(/part \d/) || [""])[0];
  const items = [];
  if (range) {
    const [from, to = from] = range.split("–").map(Number);
    for (let n = from; n <= to; n++) items.push({ id: `${day}-v${n}`, video: n, text: `▶ Video ${n}${part ? " · " + part : ""}` });
  }
  items.push({ id: `${day}-task`, text: `🎯 ${task}` });
  return { day, title, minutes, items };
});

const PY_LS = "dsa_python_plan_v1";
const loadPyPlan = () => {
  try {
    const s = JSON.parse(localStorage.getItem(PY_LS));
    if (s?.start && s.done) return s;
  } catch {}
  return { start: todayKey(), done: {} };
};

function PythonPlan() {
  const [data, setData] = useState(loadPyPlan);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => { try { localStorage.setItem(PY_LS, JSON.stringify(data)); } catch {} }, [data]);

  const today = todayKey();
  const dateOf = (d) => addDays(data.start, d.day - 1);
  const completed = PY_DAYS.filter(d => d.items.every(i => data.done[i.id])).length;
  const queue = PY_DAYS.filter(d => dateOf(d) <= today)
    .map(d => ({ ...d, items: d.items.filter(i => dateOf(d) === today || !data.done[i.id] || data.done[i.id] === today) }))
    .filter(d => d.items.length);
  const left = queue.reduce((n, d) => n + d.items.filter(i => !data.done[i.id]).length, 0);

  const toggle = (id) => setData(prev => {
    const done = { ...prev.done };
    if (done[id]) delete done[id]; else done[id] = todayKey();
    return { ...prev, done };
  });
  const reset = () => { if (window.confirm("Reset Python plan progress and restart from today?")) setData({ start: todayKey(), done: {} }); };

  const renderDay = (d) => {
    const date = dateOf(d);
    const full = PY_DAYS[d.day - 1];
    const [tag, color] = full.items.every(i => data.done[i.id]) ? ["✓ Completed", "#3FB950"]
      : date < today ? ["Carried over", "#F85149"]
      : date === today ? ["Today", "#A78BFA"] : ["Upcoming", "#8B949E"];
    return (
      <Card key={d.day} style={{ borderLeft: `3px solid ${color}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#E6EDF3" }}>Day {d.day} · {d.title}</div>
            <div style={{ fontSize: 12, color: "#8B949E" }}>{planLabel(date)} · {d.minutes ? `${d.minutes} min` : "Flexible"}</div>
          </div>
          <span style={{ fontSize: 11, fontWeight: 700, color, whiteSpace: "nowrap" }}>{tag}</span>
        </div>
        {d.items.map(i => (
          <div key={i.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <label style={{ flex: 1, display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 13, color: data.done[i.id] ? "#8B949E" : "#C9D1D9", textDecoration: data.done[i.id] ? "line-through" : "none" }}>
              <input type="checkbox" checked={!!data.done[i.id]} onChange={() => toggle(i.id)} style={{ width: 17, height: 17, flexShrink: 0, accentColor: "#3FB950" }} />
              {i.text}
            </label>
            {i.video && (
              <a href={pyVideoUrl(i.video)} target="_blank" rel="noopener noreferrer" className="link-pill"
                style={{ padding: "5px 12px", borderRadius: 8, fontSize: 12, fontWeight: 700, border: "1px solid #A78BFA48", background: "rgba(167,139,250,.15)", color: "#DDD6FE" }}>
                Watch
              </a>
            )}
          </div>
        ))}
      </Card>
    );
  };

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 820, width: "100%", margin: "0 auto" }}>
      <Card>
        <SectionTitle>🐍 30-Day Python Plan · CampusX</SectionTitle>
        <div style={{ fontSize: 13, color: "#C9D1D9", marginBottom: 8 }}>
          {completed}/30 days completed ({Math.round((completed / 30) * 100)}%) · {today < data.start ? `starts ${planLabel(data.start)}` : `${left} item${left === 1 ? "" : "s"} left today`}
        </div>
        <ProgressBar value={completed} max={30} color="#A78BFA" height={6} />
        <div style={{ fontSize: 12, color: "#8B949E", margin: "10px 0" }}>35 videos · about 13h 24m · 4 days of extra practice topics</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <a href={`https://www.youtube.com/playlist?list=${PY_PLAYLIST_ID}`} target="_blank" rel="noopener noreferrer" className="link-pill"
            style={{ padding: "7px 13px", borderRadius: 9, fontSize: 12, fontWeight: 700, border: "1px solid #A78BFA48", background: "rgba(167,139,250,.15)", color: "#DDD6FE" }}>Playlist</a>
          <a href={PY_REPO} target="_blank" rel="noopener noreferrer" className="link-pill"
            style={{ padding: "7px 13px", borderRadius: 9, fontSize: 12, fontWeight: 700, border: "1px solid #A78BFA48", background: "rgba(167,139,250,.15)", color: "#DDD6FE" }}>GitHub</a>
          <GlowButton variant="purple" size="sm" onClick={() => setShowAll(v => !v)}>{showAll ? "Show today" : "Show all 30 days"}</GlowButton>
          <GlowButton variant="ghost" size="sm" onClick={reset}>Reset</GlowButton>
          <label style={{ fontSize: 12, color: "#8B949E" }}>
            Start date{" "}
            <input type="date" value={data.start} onChange={e => e.target.value && setData(p => ({ ...p, start: e.target.value }))}
              style={{ background: "#161B22", border: "1px solid #30363D", borderRadius: 7, color: "#C9D1D9", padding: "5px 8px", colorScheme: "dark" }} />
          </label>
        </div>
      </Card>
      {(showAll ? PY_DAYS : queue).map(renderDay)}
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// NAVIGATION & STANDALONE SIDEBAR COMPONENT (smooth layoutId animation!)
// ════════════════════════════════════════════════════════════════════════════
const NAV = [
  { id: "dashboard", label: "Dashboard",      icon: "🏠", section: "MAIN" },
  { id: "roadmap",   label: "A2Z Roadmap",    icon: "🗺️", section: "MAIN" },
  { id: "problems",  label: "Problems",       icon: "📋", section: "MAIN" },
  { id: "practice",  label: "Practice",       icon: "🎲", section: "TOOLS" },
  { id: "plan",      label: "Challenge Plan", icon: "🎯", section: "PLANS" },
  { id: "python",    label: "Python Plan",    icon: "🐍", section: "PLANS" },
];

function SidebarPanel({ profile, initials, activePage, solved, total, onNavigate, onOpenProfile, onCloseMobile, expanded = true, pinned = false, onTogglePin }) {
  const pct = total ? Math.round((solved / total) * 100) : 0;
  let lastSection = null;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", width: "100%", overflow: "hidden" }}>
      {/* Header / Brand + Pin toggle */}
      <div style={{
        padding: expanded ? "14px 12px" : "14px 0",
        display: "flex",
        alignItems: "center",
        justifyContent: expanded ? "space-between" : "center",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        minHeight: 65,
        gap: 8,
      }}>
        <button
          onClick={() => { onOpenProfile(); onCloseMobile?.(); }}
          title="Open Profile"
          style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", textAlign: "left", minWidth: 0, padding: 0 }}
        >
          <div style={{
            width: 38, height: 38, borderRadius: 11, flexShrink: 0,
            background: `linear-gradient(135deg, ${profile.avatarColor}, ${profile.avatarColor}99)`,
            border: `1px solid ${profile.avatarColor}88`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 900, color: "#fff",
            boxShadow: `0 0 18px ${profile.avatarColor}50`,
          }}>
            {initials}
          </div>
          {expanded && (
            <div style={{ minWidth: 0, overflow: "hidden" }}>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.25, whiteSpace: "nowrap" }}>A2Z Revision Hub</div>
              <div style={{ fontSize: 10.5, color: "#8B949E", whiteSpace: "nowrap" }}>Personal DSA Journey</div>
            </div>
          )}
        </button>

        {expanded && onTogglePin && (
          <button
            onClick={onTogglePin}
            title={pinned ? "Unpin sidebar (auto-collapse)" : "Pin sidebar open"}
            style={{
              width: 28, height: 28, borderRadius: 8, flexShrink: 0,
              border: `1px solid ${pinned ? "rgba(167,139,250,0.55)" : "rgba(255,255,255,0.1)"}`,
              background: pinned ? "rgba(139,92,246,0.22)" : "rgba(255,255,255,0.04)",
              color: pinned ? "#DDD6FE" : "#64748B",
              fontSize: 12, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            {pinned ? "📌" : "📍"}
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav style={{ flex: 1, padding: expanded ? "10px 9px" : "10px 8px", display: "flex", flexDirection: "column", gap: 4, overflowY: "auto", overflowX: "hidden" }}>
        {NAV.map(({ id, label, icon, section }) => {
          const active = activePage === id;
          const showSection = expanded && section !== lastSection;
          lastSection = section;
          return (
            <div key={id}>
              {showSection && (
                <div style={{ fontSize: 9.5, fontWeight: 800, color: "#475569", letterSpacing: "0.1em", textTransform: "uppercase", padding: "8px 10px 4px", whiteSpace: "nowrap" }}>
                  {section}
                </div>
              )}
              <motion.button
                onClick={() => onNavigate(id)}
                title={!expanded ? label : undefined}
                whileHover={!active ? { scale: 1.02 } : undefined}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.14 }}
                style={{
                  width: "100%",
                  height: 40,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: expanded ? "flex-start" : "center",
                  gap: expanded ? 11 : 0,
                  padding: expanded ? "0 12px" : 0,
                  borderRadius: 10,
                  position: "relative",
                  color: active ? "#F5F3FF" : "#94A3B8",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 13.5,
                  fontWeight: active ? 700 : 500,
                  textAlign: "left",
                  background: "transparent",
                  overflow: "hidden",
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.color = "#F8FAFC"; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.color = "#94A3B8"; }}
              >
                {active && (
                  <motion.div
                    layoutId={expanded ? "sidebar-active-pill" : "sidebar-active-rail"}
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    style={{
                      position: "absolute", inset: 0, borderRadius: 10,
                      background: expanded ? "linear-gradient(90deg, rgba(139,92,246,0.32) 0%, rgba(139,92,246,0.1) 100%)" : "linear-gradient(145deg, rgba(139,92,246,0.38) 0%, rgba(99,102,241,0.18) 100%)",
                      ...(expanded ? { borderLeft: "3px solid #A78BFA" } : { border: "1px solid rgba(167,139,250,0.48)" }),
                      boxShadow: expanded ? "0 4px 18px -6px rgba(139,92,246,0.5)" : "0 6px 18px -4px rgba(139,92,246,0.55), inset 0 1px 0 rgba(255,255,255,0.12)",
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: "relative", zIndex: 1, fontSize: 16, lineHeight: 1, width: 22, textAlign: "center", flexShrink: 0, filter: active ? "drop-shadow(0 0 8px rgba(167,139,250,0.6))" : "none" }}>
                  {icon}
                </span>
                {expanded && (
                  <span style={{ position: "relative", zIndex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {label}
                  </span>
                )}
              </motion.button>
            </div>
          );
        })}
      </nav>

      {/* Footer Progress */}
      <div style={{ padding: expanded ? "13px 14px" : "12px 8px", borderTop: "1px solid rgba(255,255,255,0.07)", flexShrink: 0 }}>
        {expanded ? (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
              <span style={{ fontSize: 10, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700, whiteSpace: "nowrap" }}>Overall Progress</span>
              <span style={{ fontSize: 10.5, fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, color: "#C4B5FD" }}>{pct}%</span>
            </div>
            <div style={{ fontSize: 14, fontFamily: "'JetBrains Mono', monospace", color: "#E6EDF3", marginBottom: 7, whiteSpace: "nowrap" }}>
              <span style={{ color: "#4ADE80", fontWeight: 800 }}>{solved}</span>
              <span style={{ color: "#64748B" }}> / {total}</span>
            </div>
            <ProgressBar value={solved} max={total} color="#A78BFA" height={4} />
          </>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, color: "#4ADE80" }}>{pct}%</span>
            <div style={{ width: "100%" }}>
              <ProgressBar value={solved} max={total} color="#A78BFA" height={4} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [selected, setSelected] = useState(null);
  const [progress, setProgress] = useState(load);
  const [activity, setActivity] = useState(loadActivity);
  const [restores, setRestores] = useState(loadRestores);
  const [skippedDays, setSkippedDays] = useState(loadSkippedDays);
  const [practice, setPractice] = useState(loadPractice);
  const [settings, setSettings] = useState(loadSettings);
  const [profile, setProfile] = useState(loadProfile);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const desktopExpanded = false;
  const [profileOpen, setProfileOpen] = useState(false);
  const [unlocked, setUnlocked] = useState(isAuthUnlocked);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => { save(progress); }, [progress]);
  useEffect(() => { saveActivity(activity); }, [activity]);
  useEffect(() => { saveRestores(restores); }, [restores]);
  useEffect(() => { saveSkippedDays(skippedDays); }, [skippedDays]);
  useEffect(() => { savePractice(practice); }, [practice]);
  useEffect(() => { saveSettings(settings); }, [settings]);
  useEffect(() => { saveProfile(profile); }, [profile]);

  const showToast = useCallback((message, accent, actionLabel, onAction) => {
    clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, accent, actionLabel, onAction });
    toastTimerRef.current = setTimeout(() => setToast(null), 4200);
  }, []);

  const updateProgress = (id, data) => setProgress(p => ({ ...p, [id]: { ...(p[id] || {}), ...data } }));
  const bumpActivityState = (dateKey, by = 1) => setActivity(a => bumpActivity(a, dateKey, by));
  const setDailyGoal = (n) => setSettings(s => ({ ...s, dailyGoal: Math.max(1, Math.min(50, n)) }));
  const navigate = (p) => { setPage(p); setSelected(null); setSidebarOpen(false); };
  const selectProblem = (p) => setSelected(p ? (PROBLEM_BY_ID.get(p.id) || p) : null);

  const skipToday = () => {
    const today = todayKey();
    if (skippedDays.includes(today)) return;
    setSkippedDays(prev => [...new Set([...prev, today])]);
    showToast("🌴 Today skipped! Plan end date moved +1 day.", "rgba(251,191,36,0.5)", "Undo", () => {
      setSkippedDays(prev => prev.filter(d => d !== today));
    });
  };

  const undoSkipToday = () => {
    const today = todayKey();
    setSkippedDays(prev => prev.filter(d => d !== today));
    showToast("↩ Skip removed! Today is active again.", "rgba(167,139,250,0.5)");
  };

  const restoreStreak = () => {
    const { canRestore, missed } = getRestoreInfo(activity, restores);
    if (!canRestore) return;
    setRestores(r => [...r, ...missed.map(date => ({ date, usedOn: todayKey() }))]);
    showToast("🛟 Streak restored!", "rgba(251,191,36,0.5)");
  };

  const startQuickPractice = () => {
    const questions = generatePracticeSet(progress, { topic: "Any", difficulties: ["Any"], sources: [...STATUS_SOURCES], count: 5 });
    setPractice({ questionIds: questions.map(q => q.id), completed: {}, createdAt: todayKey(), filters: { topic: "Any", diffs: ["Any"], sources: [...STATUS_SOURCES], count: 5 } });
    navigate("practice");
  };

  const startTagPractice = (tag, problems) => {
    const qs = (problems || []).slice(0, 10);
    if (!qs.length) return;
    setPractice({
      questionIds: qs.map(q => q.id),
      completed: {},
      createdAt: Date.now(),
      modeLabel: `🎯 Fix: ${tag}`,
      presetId: "custom",
      filters: { topic: "Any", diffs: ["Any"], sources: [...STATUS_SOURCES], count: qs.length },
    });
    navigate("practice");
    showToast(`🎯 Practice Sprint launched for "${tag}" (${qs.length} problems)!`, "rgba(167,139,250,0.55)");
  };

  const handleImport = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.progress) {
          const clean = { ...data.progress };
          [31, 32, 33, 34, 35, 36, 37].forEach(id => { delete clean[id]; delete clean[String(id)]; });
          setProgress(clean);
        }
        if (data.activity) setActivity(data.activity);
        if (Array.isArray(data.restores)) setRestores(data.restores);
        if (Array.isArray(data.skippedDays)) setSkippedDays(data.skippedDays);
        else if (Array.isArray(data.planSkips)) setSkippedDays(data.planSkips);
        if (data.settings) setSettings(s => ({ ...s, ...data.settings }));
        if (data.profile) setProfile(p => ({ ...p, ...data.profile }));
        if (data.pythonPlan) localStorage.setItem(PY_LS, JSON.stringify(data.pythonPlan));
        if (data.cppCode) localStorage.setItem(CPP_CODE_LS, JSON.stringify(data.cppCode));
        showToast("✓ Backup imported successfully!", "rgba(63,185,80,0.5)");
      } catch {
        showToast("✕ Invalid backup file.", "rgba(248,81,73,0.55)");
      }
    };
    reader.readAsText(file);
  };

  const solved = ALL_PROBLEMS.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;
  const total = ALL_PROBLEMS.length;
  const plan = useMemo(() => computePlan(progress, skippedDays), [progress, skippedDays]);
  const activePage = selected ? null : page;
  const initials = profile.name ? profile.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2) : "?";
  const viewKey = selected ? `problem-${selected.id}` : page;
  const handleLock = () => {
    clearAuthSession();
    setSidebarOpen(false);
    setProfileOpen(false);
    setUnlocked(false);
  };

  if (!unlocked) {
    return <AuthGate onUnlock={() => setUnlocked(true)} />;
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", width: "100%", background: "#03050B", fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif", color: "#E6EDF3", position: "relative" }}>
      <style>{`
        * { box-sizing:border-box; margin:0; padding:0; }
        html, body, #root { background:#03050B; min-height:100vh; width:100%; }
        ::-webkit-scrollbar{width:6px;height:6px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.14);border-radius:99px}
        ::-webkit-scrollbar-thumb:hover{background:rgba(167,139,250,0.45)}
        select option{background:#161B22;color:#E6EDF3}
        pre{white-space:pre-wrap;word-break:break-word;margin:0}
        a{text-decoration:none}
        button, input, textarea, select{font-family:inherit}

        /* Lightweight GPU-free Ambient Aurora Background (static radial gradients = buttery 60fps!) */
        .aurora-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .aurora-1 {
          width: 72vw; height: 72vw; max-width: 960px; max-height: 960px;
          top: -28%; left: -18%;
          background: radial-gradient(circle, rgba(124,58,237,0.22) 0%, rgba(124,58,237,0.06) 38%, transparent 70%);
        }
        .aurora-2 {
          width: 64vw; height: 64vw; max-width: 860px; max-height: 860px;
          bottom: -24%; right: -14%;
          background: radial-gradient(circle, rgba(6,182,212,0.18) 0%, rgba(6,182,212,0.04) 40%, transparent 70%);
        }
        .aurora-3 {
          width: 48vw; height: 48vw; max-width: 640px; max-height: 640px;
          top: 30%; right: 16%;
          background: radial-gradient(circle, rgba(236,72,153,0.11) 0%, transparent 66%);
        }

        .bg-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 46px 46px;
          mask-image: radial-gradient(ellipse at 50% 35%, black 15%, transparent 78%);
          -webkit-mask-image: radial-gradient(ellipse at 50% 35%, black 15%, transparent 78%);
        }
        .bg-vignette {
          position: absolute; inset: 0;
          background: radial-gradient(circle at center, transparent 40%, rgba(3,5,11,0.72) 100%);
        }

        /* 3D Button Sheen Sweep */
        .glow-btn::after {
          content: "";
          position: absolute;
          top: 0; left: -120%;
          width: 60%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.28), transparent);
          transform: skewX(-20deg);
          transition: left 0.52s cubic-bezier(0.22,1,0.36,1);
          pointer-events: none;
        }
        .glow-btn:hover::after { left: 160%; }

        .link-pill {
          transition: transform 0.16s ease, filter 0.16s ease;
          display: inline-block;
        }
        .link-pill:hover {
          transform: translateY(-1px) scale(1.04);
          filter: brightness(1.18);
        }

        .row-hover { transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s ease; }
        .row-hover:hover { background: rgba(167,139,250,0.08) !important; border-color: rgba(167,139,250,0.28) !important; transform: translateX(2px); }
        .topic-card { transition: transform 0.2s cubic-bezier(0.22,1,0.36,1), border-color 0.2s ease, box-shadow 0.22s ease, background 0.2s ease; }
        .brand-pill { transition: transform 0.16s cubic-bezier(0.22,1,0.36,1), filter 0.16s ease, box-shadow 0.16s ease; }
        .brand-pill:hover { transform: translateY(-1.5px) scale(1.03); filter: brightness(1.18); }
        .a2z-mistake-line { background: rgba(248,81,73,0.18) !important; border-left: 3px solid #F87171 !important; }
        .heat-cell { transition: transform 0.12s ease, filter 0.12s ease; }
        .heat-cell:hover { transform: scale(1.38); filter: brightness(1.22); z-index: 2; position: relative; }
        .topic-card:hover { transform: translateY(-4px); border-color: rgba(167,139,250,0.38) !important; background: rgba(24,32,48,0.92) !important; box-shadow: 0 14px 28px -12px rgba(0,0,0,0.65), 0 0 0 1px rgba(167,139,250,0.16); }

        .spin-slow { animation: spinSlow 28s linear infinite; }
        @keyframes spinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        .sidebar-desktop{display:flex}
        .main-offset{transition:margin-left 0.24s cubic-bezier(0.22,1,0.36,1)}
        @media (max-width:740px){
          .sidebar-desktop{display:none!important}
          .main-offset{margin-left:0!important}
          .hamburger{display:flex!important}
          .two-col{grid-template-columns:1fr!important}
          .judge-split{grid-template-columns:1fr!important;grid-template-rows:0.45fr 0.55fr!important}
          .detail-grid{grid-template-columns:1fr!important}
          .kpi-grid{grid-template-columns:1fr 1fr!important}
          .social-grid{grid-template-columns:1fr!important}
        }
        @media (prefers-reduced-motion:reduce){
          *{transition:none!important;animation:none!important}
        }
      `}</style>

      <AmbientBackground />

      <ProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        progress={progress}
        activity={activity}
        restores={restores}
        profile={profile}
        onSaveProfile={(p) => { setProfile(p); saveProfile(p); showToast("✓ Profile updated!", "rgba(167,139,250,0.5)"); }}
      />

      {/* Desktop Sidebar */}
      <aside
        className="sidebar-desktop"
        style={{
          width: 66,
          background: "rgba(9,13,22,0.95)",
          borderRight: "1px solid rgba(255,255,255,0.07)",
          flexDirection: "column",
          flexShrink: 0,
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          zIndex: 35,
        }}
      >
        <SidebarPanel
          profile={profile}
          initials={initials}
          activePage={activePage}
          solved={solved}
          total={total}
          onNavigate={navigate}
          onOpenProfile={() => setProfileOpen(true)}
          expanded={desktopExpanded}
        />
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.65)", backdropFilter: "blur(4px)", zIndex: 40 }}
            />
            <motion.aside
              initial={{ x: -240 }} animate={{ x: 0 }} exit={{ x: -240 }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              style={{ position: "fixed", top: 0, left: 0, width: 228, height: "100vh", background: "rgba(9,13,22,0.96)", borderRight: "1px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", zIndex: 50, overflowY: "auto", boxShadow: "8px 0 36px rgba(0,0,0,.65)" }}
            >
              <div style={{ display: "flex", justifyContent: "flex-end", padding: "12px 12px 0" }}>
                <GlowButton variant="ghost" size="sm" onClick={() => setSidebarOpen(false)}>✕</GlowButton>
              </div>
              <SidebarPanel
                profile={profile}
                initials={initials}
                activePage={activePage}
                solved={solved}
                total={total}
                onNavigate={navigate}
                onOpenProfile={() => setProfileOpen(true)}
                onCloseMobile={() => setSidebarOpen(false)}
                expanded={true}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="main-offset" style={{ marginLeft: 66, flex: 1, display: "flex", flexDirection: "column", minWidth: 0, minHeight: "100vh", position: "relative", zIndex: 1 }}>
        <header style={{ position: "sticky", top: 0, zIndex: 15, background: "rgba(3,5,11,0.92)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "11px 18px", display: "flex", alignItems: "center", gap: 12 }}>
          <button className="hamburger" onClick={() => setSidebarOpen(true)}
            style={{ display: "none", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#E6EDF3", cursor: "pointer", padding: "5px 9px", fontSize: 16, lineHeight: 1 }}>
            ☰
          </button>
          <span style={{ fontSize: 14.5, fontWeight: 700, color: "#FFFFFF", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {selected ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, minWidth: 0 }}>
                <span style={{ color: "#64748B", fontWeight: 500, fontSize: 12.5 }}>{selected.stepTitle?.replace(/^Step \d+:\s*/, "").replace(/\[.*\]/, "").trim() || "DSA"}</span>
                <span style={{ color: "#475569" }}>/</span>
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{selected.name}</span>
              </span>
            ) : (
              NAV.find(n => n.id === page)?.label
            )}
          </span>
          {plan.active && (
            <GlowButton
              size="sm"
              variant={plan.isSkippedToday ? "amber" : plan.remainingToday === 0 ? "green" : "purple"}
              onClick={() => navigate("plan")}
              title="Today's Challenge Plan"
            >
              {plan.isSkippedToday ? "🌴 Skipped" : `🎯 ${plan.todayDone}/${plan.todayTarget}`}
            </GlowButton>
          )}
          <motion.button whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.94 }} onClick={handleLock}
            title="Lock A2Z Revision Hub"
            aria-label="Lock A2Z Revision Hub"
            style={{ width: 34, height: 34, borderRadius: 10, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#CBD5E1", fontSize: 13.5, cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            🔒
          </motion.button>
          <motion.button whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.94 }} onClick={() => setProfileOpen(true)}
            style={{ width: 34, height: 34, borderRadius: 10, background: `${profile.avatarColor}28`, border: `1px solid ${profile.avatarColor}66`, color: "#FFFFFF", fontSize: 11.5, fontWeight: 800, cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 14px ${profile.avatarColor}30` }}>
            {initials}
          </motion.button>
          <span style={{ fontSize: 12, color: "#8B949E", fontFamily: "monospace", flexShrink: 0 }}>
            <span style={{ color: "#4ADE80", fontWeight: 800 }}>{solved}</span>
            <span style={{ color: "#6E7681" }}> / {total}</span>
          </span>
        </header>

        <main style={{ flex: 1, overflowY: "auto", padding: "14px 20px 28px" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={viewKey}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {selected
                ? <ProblemDetail key={selected.id} problem={selected} progress={progress} onBack={() => setSelected(null)} onUpdate={updateProgress} onActivity={bumpActivityState} onToast={showToast} />
                : page === "dashboard" ? <Dashboard profile={profile} progress={progress} activity={activity} restores={restores} skippedDays={skippedDays} onSkipToday={skipToday} onUndoSkipToday={undoSkipToday} onRestore={restoreStreak} settings={settings} onSetDailyGoal={setDailyGoal} onNavigate={navigate} onImport={handleImport} onSelectProblem={selectProblem} onQuickPractice={startQuickPractice} onPracticeTag={startTagPractice} />
                  : page === "roadmap" ? <Roadmap progress={progress} onSelectProblem={selectProblem} />
                    : page === "problems" ? <ProblemList progress={progress} onSelect={selectProblem} />
                      : page === "practice" ? <PracticeMode progress={progress} practice={practice} setPractice={setPractice} onSelectProblem={selectProblem} onToast={showToast} />
                        : page === "python" ? <PythonPlan />
                        : page === "plan" ? <ChallengePlan progress={progress} skippedDays={skippedDays} onSkipToday={skipToday} onUndoSkipToday={undoSkipToday} onSelectProblem={selectProblem} onNavigate={navigate} />
                        : null
              }
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
