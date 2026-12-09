import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ════════════════════════════════════════════════════════════════════════════
// TOPIC DATA
// ════════════════════════════════════════════════════════════════════════════

const TOPIC_SORTING = {
    stepId: "step2", stepTitle: "Step 2: Sorting Techniques", color: "#06B6D4",
    subtopics: [
      { id: "2.1", title: "Sorting I", problems: [
        { id:31, name:"Selection Sort",                          difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3ppA6YJ", yt:"https://youtu.be/HGk_ypEuS24?t=166" },
        { id:32, name:"Bubble Sort",                             difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3w6yQx8", yt:"https://youtu.be/HGk_ypEuS24?t=1061" },
        { id:33, name:"Insertion Sort",                          difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3JVcqot", yt:"https://youtu.be/HGk_ypEuS24?t=1901" },
      ]},
      { id: "2.2", title: "Sorting II", problems: [
        { id:34, name:"Merge Sort",                              difficulty:"Medium", lc:null, gfg:"https://bit.ly/3A30Anw", yt:"https://youtu.be/ogjf7ORKfd8" },
        { id:35, name:"Recursive Bubble Sort",                   difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3QV65vI", yt:null },
        { id:36, name:"Recursive Insertion Sort",                difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3PxAWx1", yt:null },
        { id:37, name:"Quick Sort",                              difficulty:"Medium", lc:null, gfg:"https://bit.ly/3dsEbIK", yt:"https://youtu.be/WIrA4YexLRQ" },
      ]},
    ]
};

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
        { id:201, name:"Implement Lower Bound",                          difficulty:"Easy",   lc:null, gfg:"https://www.geeksforgeeks.org/problems/implement-lower-bound/1", yt:"https://youtu.be/asWf1wHosCM", patternTags:["Binary Search"] },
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
        { id:394, name:"Next Greater Element",                   difficulty:"Easy",   lc:"https://leetcode.com/problems/next-greater-element-i/", gfg:"https://bit.ly/3SVSdJP", yt:"https://youtu.be/Class2_C--A", patternTags:["Stack", "Monotonic Stack"] },
        { id:395, name:"Next Greater Element II (Circular Array)",difficulty:"Medium", lc:"https://leetcode.com/problems/next-greater-element-ii/", gfg:"https://bit.ly/3FggKqz", yt:"https://youtu.be/Class2_C--A", patternTags:["Stack", "Monotonic Stack"] },
        { id:396, name:"Next Smaller Element",                   difficulty:"Easy",   lc:null, gfg:"https://bit.ly/3CSkmza", yt:"https://youtu.be/Class2_C--A", patternTags:["Stack", "Monotonic Stack"] },
        { id:397, name:"Number of NGEs to the Right",            difficulty:"Medium", lc:null, gfg:"https://bit.ly/3SVSrJj", yt:"https://youtu.be/Class2_C--A", patternTags:["Stack", "Monotonic Stack"] },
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
  TOPIC_SORTING, TOPIC_ARRAYS, TOPIC_BINARY_SEARCH,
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


// ════════════════════════════════════════════════════════════════════════════
// MOTIVATIONAL QUOTES
// ════════════════════════════════════════════════════════════════════════════
const QUOTES = [
  { text: "Success in DSA isn't solving 10 problems in one day. It's solving 1 problem every day for 100 days.", author: "A2Z Revision Hub" },
  { text: "Every problem you struggle with today becomes an interview question you won't fear tomorrow.", author: "A2Z Revision Hub" },
  { text: "Consistency beats motivation. Show up even when you don't feel like coding.", author: "A2Z Revision Hub" },
  { text: "The difference between a beginner and an expert is thousands of mistakes they refused to quit on.", author: "A2Z Revision Hub" },
  { text: "One solved problem may not change your future, but a habit of solving problems will.", author: "A2Z Revision Hub" },
  { text: "Don't compare your chapter 1 to someone else's chapter 20. Focus on your own journey.", author: "A2Z Revision Hub" },
  { text: "The hardest problem often teaches the most valuable lesson.", author: "A2Z Revision Hub" },
  { text: "A placement offer is earned long before interview day. It is built through daily practice.", author: "A2Z Revision Hub" },
  { text: "Progress is not measured by speed. It is measured by persistence.", author: "A2Z Revision Hub" },
  { text: "Every time you revisit a topic, you are strengthening the foundation of your future career.", author: "A2Z Revision Hub" },
  { text: "Great programmers are not born. They are built one bug, one concept, and one problem at a time.", author: "A2Z Revision Hub" },
  { text: "The version of you that cracks placements is created by the choices you make today.", author: "A2Z Revision Hub" },
  { text: "Mastering DSA is not about intelligence. It is about patience, repetition, and discipline.", author: "A2Z Revision Hub" },
  { text: "Small daily improvements eventually create extraordinary results.", author: "A2Z Revision Hub" },
  { text: "Keep solving. Keep learning. Keep improving. Your future self will thank you.", author: "A2Z Revision Hub" },
];

const getDailyQuote = () => {
  const today = new Date();
  const dayIndex = Math.floor(today.getTime() / 86400000) % QUOTES.length;
  return QUOTES[dayIndex];
};

// ════════════════════════════════════════════════════════════════════════════
// STORAGE HELPERS
// ════════════════════════════════════════════════════════════════════════════
const LS = "dsa_v1";
// One-time import of notes from the Sep 2026 backup. Only fills problems whose
// note is still empty, and never touches status, revisions or activity.
const NOTES_SEED_LS = "dsa_notes_seed_v1";
const NOTES_SEED = {
  31: "First, find the size of the array",
  38: "optimal approach by comparing the arr[i] == largest.",
  41: "error in return value type",
  42: "store arr[0] in a temp variable and traverse the array and use arr[i-1] = arr[i],\nafter traversing arr[n-1] = temp.",
  43: "use reverse function fot optimal approach",
  44: "FOR BRUTE FORCE: first store the non-zero element in the temp variable, then copy the non-zero to the original array (arr=temp), then add zero in the last, then print the array\n\nFOR OPTIMAL: initialize j = -1, then loop from 1 to n, then check if arr == 0. If 0, then do j = i and break the loop again. If j != -1, loop from j + 1 to n, then check if arr != 0, then swap and print the result",
  45: "traverse the loop on the array, then compare arr == num; if found, return true, else false",
  46: "FOR UNION (BRUTE FORCE): Create an empty set and insert both arrays in the set, then create an empty vector, and then insert all elements of the set in the vector. \n\nFOR INTERSECTION (BRUTE FORCE): Create an empty array for ans and one for the visited array of size arr2, then run two nested loop and compare arr1[i]==arr2[j]  and visited arr = 0, then add it into ans and mark visited arr = 1 and break, then print the ans",
  47: "BRUTE FORCE: inner loop from 1 to n and initialize flag = 0 and outer loop from 0 to n-1, then compare arr[j] = i, then put flag = 1 and break the loop. After ending the outer loop, check if (flag == 0) return i\n\nBETTER SOLUTION: Initialize size = size()+1, then create a hash array of size n+1, 0, then loop from 0 to n-1, do hash[arr]=1, then loop from 1 to n, check if hash==0. return i at the end return -1 \n\nOPTIMAL: use the sum formula, then the for loop from arr, then sum-int_sum",
  48: "Initialize count = 0 and maxi = 0. Traverse the array and check if arr[i] == 1. Count++ and maxi = max(count, maxi), and else count = 0, then return the maxi",
  49: "BETTER SOL: first find the maximum in an array, then create a hash of max+1 with 0 elements and traverse the loop and mark in the hash, then if hash[arr]==1, return arr[i]\n\nOPTIMAL = use xor ",
  50: "BRUTE FORCE APPROACH:\n\nInitialize:\narr = given array.\nk = required sum.\nlength = 0 // stores maximum subarray length.\nn = arr.size() // stores size of array.\nMain Processing:\nFor each starting index i from 0 to n-1:\na. sum = 0 // stores sum of current subarray.\nb. For each ending index j from i to n-1:\ni. Add arr[j] to sum.\nii. If (sum == k):\nCalculate current length as (j - i) + 1.\nUpdate length = max(length, current length).\niii. Continue checking the remaining elements.\n\nhttps://www.underratedcoder.com/compiler/wupp44j3t\n\n\n\n\n\n\n\nBETTER APPROACH =\n1. Initialize:\n- prefixSum = 0\n- maxLen = 0\n- map = {}  // stores {prefix_sum: first_occurrence_index}\n\n2. For each element arr[i] from i = 0 to n-1:\na. prefixSum += arr[i]\n   \nb. If prefixSum == k:\nmaxLen = i + 1   // subarray from 0 to i has sum k\n   \nc. If (prefixSum - k) exists in the map:\nsubarrayLen = i - map[prefix Sum [k]\nmaxLen = max(maxLen, subarrayLen)\n   \nd. If prefixSum is NOT in the map:\nmap[prefixSum] = i // store FIRST occurrence only",
  51: "BRUTE FORCE APPROACH:\n\nInitialize:\narr = given array.\nk = required sum.\nlength = 0 // stores maximum subarray length.\nn = arr.size() // stores size of array.\nMain Processing:\nFor each starting index i from 0 to n-1:\na. sum = 0 // stores sum of current subarray.\nb. For each ending index j from i to n-1:\ni. Add arr[j] to sum.\nii. If (sum == k):\nCalculate current length as (j - i) + 1.\nUpdate length = max(length, current length).\niii. Continue checking the remaining elements.\n\nhttps://www.underratedcoder.com/compiler/wupp44j3t\n\n\n\n\n\n\n\nOPTIMAL APPROACH =\n1. Initialize:\n- prefixSum = 0\n- maxLen = 0\n- map = {}  // stores {prefix_sum: first_occurrence_index}\n\n2. For each element arr[i] from i = 0 to n-1:\na. prefixSum += arr[i]\n   \nb. If prefixSum == k:\nmaxLen = i + 1   // subarray from 0 to i has sum k\n   \nc. If (prefixSum - k) exists in the map:\nsubarrayLen = i - map[prefix Sum [k]\nmaxLen = max(maxLen, subarrayLen)\n   \nd. If prefixSum is NOT in the map:\nmap[prefixSum] = i // store FIRST occurrence only",
  52: "BRUTE FORCE APPROACH = initialize a function vector 2 sum, then inner loop run from 0 to n and outer loop run from i+1 to n and check if arr[i]+arr[j] == target, return {i,}}\nUse this code in the int main function: vector<int> ans = two_sum();\nif (!ans.empty())\ncout << ans[0] << \" \" << ans[1];\nelse\ncout << \"No solution found\";\n}\n"
};
const applyNotesSeed = (data) => {
  try {
    if (localStorage.getItem(NOTES_SEED_LS)) return data;
    const merged = { ...data };
    Object.entries(NOTES_SEED).forEach(([id, note]) => {
      const cur = merged[id] || {};
      if (!(cur.notes || "").trim()) merged[id] = { ...cur, notes: note };
    });
    localStorage.setItem(LS, JSON.stringify(merged));
    localStorage.setItem(NOTES_SEED_LS, "1");
    return merged;
  } catch { return data; }
};
const load = () => { try { return applyNotesSeed(JSON.parse(localStorage.getItem(LS)) || {}); } catch { return {}; } };
const save = (d) => { try { localStorage.setItem(LS, JSON.stringify(d)); } catch {} };

const ACTIVITY_LS = "dsa_activity_v1";
const loadActivity = () => { try { return JSON.parse(localStorage.getItem(ACTIVITY_LS)) || {}; } catch { return {}; } };
const saveActivity = (d) => { try { localStorage.setItem(ACTIVITY_LS, JSON.stringify(d)); } catch {} };

const PRACTICE_LS = "dsa_practice_v1";
const loadPractice = () => { try { return JSON.parse(localStorage.getItem(PRACTICE_LS)) || null; } catch { return null; } };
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
    // Only let a stored value override the default if it's actually non-empty.
    // This prevents stale blank strings (saved before defaults existed) from
    // permanently masking newly-added default values.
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

// Local calendar date (toISOString() gives the UTC date, which is wrong before 5:30 AM in India)
const toKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const todayKey = () => toKey(new Date());

// Streak restores
const RESTORE_LS = "dsa_restores_v1";
const RESTORES_PER_MONTH = 2;
const loadRestores = () => { try { const r = JSON.parse(localStorage.getItem(RESTORE_LS)); return Array.isArray(r) ? r : []; } catch { return []; } };
const saveRestores = (d) => { try { localStorage.setItem(RESTORE_LS, JSON.stringify(d)); } catch {} };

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
    const m = new Date(wk[0].date).getMonth();
    if (m !== last) { out.push({ wi, m }); last = m; }
  });
  return out;
};

const heatCol = (c, f) => f ? "transparent" : ["#161B22","#0E4429","#006D32","#26A641","#39D353"][c === 0 ? 0 : c <= 2 ? 1 : c <= 4 ? 2 : c <= 7 ? 3 : 4];

// ════════════════════════════════════════════════════════════════════════════
// REVISION ENGINE
// ════════════════════════════════════════════════════════════════════════════
const REVISION_OFFSETS = [3, 10, 30];

const addDays = (dateStr, days) => {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

const buildRevisionHistory = (solvedDate) => REVISION_OFFSETS.map((days, i) => ({
  stage: i + 1,
  dueDate: addDays(solvedDate, days),
  done: false,
}));

const daysAgo = (dateStr) => {
  if (!dateStr) return null;
  return Math.round((new Date(todayKey()) - new Date(dateStr)) / 86400000);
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
// STREAK + RECORDS
// ════════════════════════════════════════════════════════════════════════════
// A restored day keeps the streak alive but does not add to it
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

// Only the unbroken gap right before today can be restored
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
      const problem = ALL_PROBLEMS.find(p => p.id === Number(id));
      if (problem) solvedInWindow.push(problem);
    }
    (pr.revisionHistory || []).forEach(r => {
      if (r.done && r.doneDate && r.doneDate >= cutoffKey) {
        const problem = ALL_PROBLEMS.find(p => p.id === Number(id));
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

const exportProgress = (progress, activity, restores, planSkips = []) => {
  const payload = { exportedAt: new Date().toISOString(), version: 1, progress, activity, restores, planSkips };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `dsa-tracker-backup-${todayKey()}.json`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// ════════════════════════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════════════════════════
const DC = d => ({ Easy:"#3FB950", Medium:"#E3B341", Hard:"#F85149" }[d] || "#8B949E");
const DB = d => ({ Easy:"rgba(63,185,80,.12)", Medium:"rgba(227,179,65,.12)", Hard:"rgba(248,81,73,.12)" }[d] || "rgba(139,148,158,.12)");
const SC = s => ({ Solved:"#3FB950", Revised:"#A78BFA", Attempted:"#E3B341", "Not Started":"#484F58" }[s] || "#484F58");
const SB = s => ({ Solved:"rgba(63,185,80,.12)", Revised:"rgba(167,139,250,.12)", Attempted:"rgba(227,179,65,.12)", "Not Started":"rgba(72,79,88,.12)" }[s] || "rgba(72,79,88,.12)");

// ════════════════════════════════════════════════════════════════════════════
// MILESTONE SYSTEM
// ════════════════════════════════════════════════════════════════════════════
const MILESTONES = [
  { id: "bronze",   label: "Bronze",   threshold: 50,   color: "#CD7F32", emoji: "🥉", glow: "rgba(205,127,50,0.4)" },
  { id: "silver",   label: "Silver",   threshold: 100,  color: "#C0C0C0", emoji: "🥈", glow: "rgba(192,192,192,0.4)" },
  { id: "gold",     label: "Gold",     threshold: 250,  color: "#FFD700", emoji: "🥇", glow: "rgba(255,215,0,0.4)" },
  { id: "diamond",  label: "Diamond",  threshold: 500,  color: "#B9F2FF", emoji: "💎", glow: "rgba(185,242,255,0.4)" },
  { id: "legend",   label: "Legend",   threshold: 1000, color: "#A78BFA", emoji: "👑", glow: "rgba(167,139,250,0.4)" },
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
// ANIMATED COUNT-UP HOOK
// ════════════════════════════════════════════════════════════════════════════
function useCountUp(target, duration = 1200, trigger = true) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = null;
    const from = 0;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(from + (target - from) * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, trigger]);
  return val;
}

// ════════════════════════════════════════════════════════════════════════════
// SHARED FRAMER MOTION VARIANTS
// Kept fast (200-400ms) and restrained — no bounce/spin, just fade+slide.
// ════════════════════════════════════════════════════════════════════════════
const fadeSlideUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] } },
};

// Stagger container — children fire 60ms apart, capped so long lists don't
// take forever to finish entering.
const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.03 } },
};

const modalBackdropVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.2, ease: "easeOut" } },
  exit: { opacity: 0, transition: { duration: 0.18, ease: "easeIn" } },
};

const modalPanelVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 16 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.28, ease: [0.34, 1.2, 0.64, 1] } },
  exit: { opacity: 0, scale: 0.96, y: 8, transition: { duration: 0.18, ease: "easeIn" } },
};

// Page/section switch — quick fade + tiny slide, never more than ~250ms

// Card hover — translateY(-4px) + soft glow, per spec
const cardHoverTransition = { duration: 0.22, ease: [0.22, 1, 0.36, 1] };

function ProgressBar({ value, max, color, height = 4, animate = false }) {
  const [pct, setPct] = useState(animate ? 0 : Math.min((value / Math.max(max, 1)) * 100, 100));
  useEffect(() => {
    if (!animate) return;
    const t = setTimeout(() => setPct(Math.min((value / Math.max(max, 1)) * 100, 100)), 100);
    return () => clearTimeout(t);
  }, [value, max, animate]);
  const realPct = animate ? pct : Math.min((value / Math.max(max, 1)) * 100, 100);
  return (
    <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 9999, overflow: "hidden", height }}>
      <div style={{ width: `${realPct}%`, height: "100%", background: color, borderRadius: 9999, transition: animate ? "width 1.2s cubic-bezier(0.22,1,0.36,1)" : "width .6s ease", boxShadow: `0 0 6px ${color}66` }} />
    </div>
  );
}

function DiffBadge({ d }) {
  return <span style={{ color: DC(d), background: DB(d), padding: "2px 7px", borderRadius: 5, fontSize: 11, fontWeight: 600, lineHeight: 1.6, display: "inline-block" }}>{d}</span>;
}

function StatusBadge({ s }) {
  return <span style={{ color: SC(s), background: SB(s), padding: "2px 7px", borderRadius: 5, fontSize: 11, fontWeight: 600, lineHeight: 1.6, display: "inline-flex", alignItems: "center", gap: 3, whiteSpace: "nowrap" }}>{s === "Solved" ? "✓ " : s === "Revised" ? "✦ " : ""}{s}</span>;
}

function LinkPills({ p }) {
  const pills = [
    { key: "lc", label: "LC", color: "#E3B341", url: p.lc },
    { key: "gfg", label: "GFG", color: "#2EC866", url: p.gfg },
    { key: "yt", label: "YT", color: "#F85149", url: p.yt },
  ].filter(x => isValidUrl(x.url));
  if (!pills.length) return <span style={{ color: "#484F58", fontSize: 12 }}>—</span>;
  return (
    <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
      {pills.map(({ key, label, color, url }) => (
        <a key={key} href={url} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
          style={{ color, border: `1px solid ${color}33`, background: `${color}12`, padding: "2px 6px", borderRadius: 4, fontSize: 11, fontWeight: 700, textDecoration: "none", lineHeight: 1.6 }}>
          {label}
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
        <span key={t} style={{ color: "#58A6FF", background: "rgba(88,166,255,.12)", border: "1px solid rgba(88,166,255,.25)", padding: "2px 8px", borderRadius: 99, fontSize: 11, fontWeight: 600 }}>{t}</span>
      ))}
    </div>
  );
}

function Card({ children, style }) {
  return (
    <motion.div
      variants={fadeSlideUp}
      whileHover={{ y: -4, boxShadow: "0 12px 28px rgba(0,0,0,0.4), 0 0 0 1px rgba(167,139,250,0.08)" }}
      transition={cardHoverTransition}
      style={{
        background: "#0D1117", border: "1px solid #21262D", borderRadius: 12, padding: 20,
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({ children }) {
  return <div style={{ fontSize: 11, fontWeight: 600, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>{children}</div>;
}

// ════════════════════════════════════════════════════════════════════════════
// SOCIAL PLATFORM ICONS (official-style SVG marks) + CONFIG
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
    background: hover && hasValue ? `${cfg.color}10` : "#0D1117",
    transition: "all 0.2s ease",
    transform: hover && hasValue ? "translateY(-2px)" : "translateY(0)",
    boxShadow: hover && hasValue ? `0 6px 18px ${cfg.glow}` : "none",
    cursor: hasValue && !editing ? "pointer" : "default",
    position: "relative",
    textDecoration: "none",
  };

  const inner = (
    <>
      <div style={{
        width: 34, height: 34, borderRadius: 9, flexShrink: 0,
        background: `${cfg.color}16`, border: `1px solid ${cfg.color}35`,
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
        <span style={{ fontSize: 11, color: cfg.color, opacity: hover ? 1 : 0, transition: "opacity 0.2s ease", flexShrink: 0 }}>↗</span>
      )}
    </>
  );

  if (editing || !hasValue) {
    return <div style={cardStyle}>{inner}</div>;
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={url}
      style={cardStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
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
          variants={modalBackdropVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          style={{
            position: "fixed", inset: 0, zIndex: 200,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "rgba(0,0,0,0.7)",
            padding: 16,
          }} onClick={onClose}>
          <motion.div
            variants={modalPanelVariants}
            onClick={e => e.stopPropagation()}
            style={{
              width: "100%", maxWidth: 520, maxHeight: "90vh", overflowY: "auto",
              background: "#0D1117", border: "1px solid #30363D", borderRadius: 16,
              boxShadow: "0 24px 80px rgba(0,0,0,0.7)",
            }}>
        {/* Header */}
        <div style={{ padding: "20px 20px 0", display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#E6EDF3" }}>Profile</div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid #30363D", borderRadius: 8, color: "#8B949E", cursor: "pointer", padding: "4px 10px", fontSize: 13, lineHeight: 1.5 }}>✕</button>
        </div>

        <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Avatar + name */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ position: "relative" }}>
              <div style={{
                width: 68, height: 68, borderRadius: "50%",
                background: `linear-gradient(135deg, ${form.avatarColor}, ${form.avatarColor}88)`,
                border: `2px solid ${form.avatarColor}60`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, fontWeight: 700, color: "#fff",
                boxShadow: `0 0 20px ${form.avatarColor}40`,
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
            <button onClick={() => editing ? handleSave() : setEditing(true)}
              style={{ padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer", border: `1px solid ${editing ? "#3FB95040" : "#A78BFA40"}`, background: editing ? "rgba(63,185,80,.12)" : "rgba(167,139,250,.12)", color: editing ? "#3FB950" : "#A78BFA", whiteSpace: "nowrap", flexShrink: 0 }}>
              {editing ? "Save" : "Edit"}
            </button>
          </div>

          {/* Stats grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "Problems Solved", value: solved, color: "#3FB950", icon: "✓" },
              { label: "Revisions Done", value: totalRevisions, color: "#A78BFA", icon: "✦" },
              { label: "Current Streak", value: `${streak}d`, color: "#F59E0B", icon: "🔥" },
              { label: "Best Streak", value: `${records.longestStreak}d`, color: "#22D3EE", icon: "⚡" },
            ].map(stat => (
              <div key={stat.label} style={{ padding: "12px 14px", background: "#161B22", borderRadius: 10, border: "1px solid #21262D" }}>
                <div style={{ fontSize: 10, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 4 }}>{stat.icon} {stat.label}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: stat.color, fontFamily: "monospace" }}>{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Milestones */}
          <div style={{ background: "#161B22", borderRadius: 10, border: "1px solid #21262D", padding: 14 }}>
            <div style={{ fontSize: 11, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 12 }}>Milestones</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
              {MILESTONES.map((m, i) => {
                const unlocked = solved >= m.threshold;
                const isCurrent = unlocked && milestone.current?.id === m.id;
                return (
                  <motion.div key={m.id} title={`${m.label}: ${m.threshold} problems`}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={isCurrent
                      ? { opacity: 1, scale: 1, boxShadow: [`0 0 4px ${m.glow}`, `0 0 16px ${m.glow}`, `0 0 4px ${m.glow}`] }
                      : { opacity: 1, scale: 1, boxShadow: "0 0 0px rgba(0,0,0,0)" }
                    }
                    transition={isCurrent
                      ? { opacity: { duration: 0.25, delay: i * 0.05 }, scale: { duration: 0.25, delay: i * 0.05 }, boxShadow: { duration: 2.2, repeat: Infinity, ease: "easeInOut" } }
                      : { duration: 0.25, delay: i * 0.05 }
                    }
                    style={{
                      padding: "6px 10px", borderRadius: 8, fontSize: 11, fontWeight: 700,
                      border: `1px solid ${unlocked ? m.color + "60" : "#21262D"}`,
                      background: unlocked ? `${m.color}12` : "#0D1117",
                      color: unlocked ? m.color : "#484F58",
                      display: "flex", alignItems: "center", gap: 5,
                    }}>
                    <span style={{ fontSize: 14 }}>{m.emoji}</span>
                    {m.label}
                    {unlocked && <span style={{ opacity: 0.7 }}>✓</span>}
                  </motion.div>
                );
              })}
            </div>
            {milestone.next && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12 }}>
                  <span style={{ color: "#8B949E" }}>
                    Next: <span style={{ color: milestone.next.color, fontWeight: 600 }}>{milestone.next.emoji} {milestone.next.label}</span>
                  </span>
                  <span style={{ color: "#8B949E", fontFamily: "monospace" }}>{solved} / {milestone.next.threshold}</span>
                </div>
                <ProgressBar value={solved - (milestone.current?.threshold || 0)} max={milestone.next.threshold - (milestone.current?.threshold || 0)} color={milestone.next.color} height={6} animate />
                <div style={{ fontSize: 11, color: "#484F58", marginTop: 4 }}>{milestone.next.threshold - solved} more to unlock {milestone.next.label}</div>
              </div>
            )}
            {!milestone.next && (
              <div style={{ textAlign: "center", color: "#A78BFA", fontSize: 13, fontWeight: 600 }}>👑 All milestones unlocked! You're a Legend!</div>
            )}
          </div>

          {/* Connect — Social Links */}
          <div style={{ background: "#161B22", borderRadius: 10, border: "1px solid #21262D", padding: 14 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ fontSize: 11, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.07em" }}>Connect</div>
              {!editing && (
                <span style={{ fontSize: 10, color: "#484F58" }}>Click a card to visit profile</span>
              )}
            </div>
            <div className="social-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {socialLinks.map(({ key, prefix }) => (
                <SocialCard
                  key={key}
                  platform={key}
                  username={form[key]}
                  url={form[key] ? `${prefix}${form[key]}` : null}
                  editing={editing}
                  onChangeUsername={(val) => setForm(f => ({ ...f, [key]: val }))}
                />
              ))}
            </div>
          </div>

          {/* Progress toward total */}
          <div style={{ background: "#161B22", borderRadius: 10, border: "1px solid #21262D", padding: 14 }}>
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
// MOTIVATION CARD
// ════════════════════════════════════════════════════════════════════════════
function MotivationCard({ style }) {
  const quote = useMemo(() => getDailyQuote(), []);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [quoteKey, setQuoteKey] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(t1);
  }, []);

  useEffect(() => { setQuoteKey(k => k + 1); }, [quote.text]);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <div
      style={{
        borderRadius: 12, border: "1px solid #21262D",
        position: "relative", display: "flex", flexDirection: "column",
        justifyContent: "center",
        minHeight: 280, background: "#0D1117",
        transition: "transform 0.25s ease, box-shadow 0.3s ease",
        isolation: "isolate",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        boxShadow: hovered ? "0 10px 36px rgba(167,139,250,0.18), 0 8px 28px rgba(0,0,0,0.45)" : "none",
        ...style,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Subtle purple glow */}
      <div style={{
        position: "absolute", top: "40%", left: "50%", transform: "translate(-50%, -50%)",
        width: "70%", height: "60%",
        background: "radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Quote section */}
      <div
        key={quoteKey}
        style={{
          position: "relative", padding: "36px 36px 32px",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
          display: "flex", flexDirection: "column", gap: 20,
        }}
      >
        {/* Quote mark */}
        <div style={{ fontSize: 72, lineHeight: 0.6, color: "#A78BFA", opacity: 0.55, fontFamily: "Georgia, serif", userSelect: "none" }}>"</div>

        {/* Quote text — large and prominent */}
        <blockquote style={{
          fontSize: 22, fontWeight: 700, color: "#E6EDF3", lineHeight: 1.55,
          letterSpacing: "-0.02em", margin: 0, fontStyle: "normal",
        }}>
          {quote.text}
        </blockquote>

        {/* Author + date row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 2, background: "linear-gradient(90deg, #A78BFA, #7C3AED)", borderRadius: 1 }} />
            <span style={{ fontSize: 13, color: "#8B949E", fontWeight: 600 }}>{quote.author}</span>
          </div>
          <span style={{ fontSize: 11, color: "#484F58", fontFamily: "monospace" }}>{today}</span>
        </div>
      </div>
    </div>
  );
}
// ════════════════════════════════════════════════════════════════════════════
// RADIAL RING
// ════════════════════════════════════════════════════════════════════════════
function RadialRing({ pct, size = 140, stroke = 10, color = "#A78BFA", animate = false }) {
  const [displayPct, setDisplayPct] = useState(animate ? 0 : pct);
  useEffect(() => {
    if (!animate) return;
    const t = setTimeout(() => setDisplayPct(pct), 150);
    return () => clearTimeout(t);
  }, [pct, animate]);

  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (displayPct / 100) * circ;
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${color})`, transition: "stroke-dasharray 1.4s cubic-bezier(0.22,1,0.36,1)" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 24, fontWeight: 700, color, fontFamily: "monospace" }}>{displayPct}%</span>
        <span style={{ fontSize: 10, color: "#8B949E", marginTop: 2, textTransform: "uppercase", letterSpacing: "0.08em" }}>done</span>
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
    <Card style={{ border: "1px solid #F8514940", background: "rgba(248,81,73,.05)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "#F85149", textTransform: "uppercase", letterSpacing: "0.08em" }}>🚨 Danger Zone</div>
        <span style={{ fontSize: 11, fontFamily: "monospace", background: "rgba(248,81,73,.15)", color: "#F85149", padding: "2px 8px", borderRadius: 99 }}>
          {danger.length} Problem{danger.length === 1 ? "" : "s"} Need Attention
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {danger.slice(0, 8).map(p => (
          <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "#161B22", borderRadius: 8, border: "1px solid #F8514926" }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, color: "#C9D1D9", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
              <div style={{ fontSize: 11, color: "#8B949E", marginTop: 2 }}>{p.subtopicTitle}</div>
            </div>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#F85149", fontFamily: "monospace", whiteSpace: "nowrap" }}>{p.daysSince} days ago</span>
            <button onClick={() => onSelectProblem(p)}
              style={{ padding: "6px 12px", borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer", border: "1px solid #F8514950", background: "rgba(248,81,73,.12)", color: "#F85149", whiteSpace: "nowrap", flexShrink: 0 }}>
              Review Now
            </button>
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
  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };
  return (
    <Card>
      <SectionTitle>Personal Records</SectionTitle>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 200px", display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: "#161B22", borderRadius: 10, border: "1px solid #21262D" }}>
          <div style={{ fontSize: 28, flexShrink: 0 }}>🏆</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 11, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>Most Solved in a Day</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#E3B341", fontFamily: "monospace", lineHeight: 1.2 }}>{records.bestCount} {records.bestCount === 1 ? "problem" : "problems"}</div>
            <div style={{ fontSize: 12, color: "#8B949E", marginTop: 2 }}>{records.bestDay ? `on ${formatDate(records.bestDay)}` : "No activity yet"}</div>
          </div>
        </div>
        <div style={{ flex: "1 1 200px", display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: "#161B22", borderRadius: 10, border: "1px solid #21262D" }}>
          <div style={{ fontSize: 28, flexShrink: 0 }}>🔥</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 11, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>Longest Streak</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#F59E0B", fontFamily: "monospace", lineHeight: 1.2 }}>{records.longestStreak} {records.longestStreak === 1 ? "day" : "days"}</div>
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
  const tabBtn = (key, label) => (
    <button onClick={() => setRange(key)}
      style={{ padding: "5px 12px", borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer", border: `1px solid ${range === key ? "#A78BFA60" : "#21262D"}`, background: range === key ? "rgba(167,139,250,.12)" : "#161B22", color: range === key ? "#A78BFA" : "#8B949E" }}>
      {label}
    </button>
  );
  return (
    <Card>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <SectionTitle>{range === "week" ? "Weekly Summary" : "Monthly Summary"}</SectionTitle>
        <div style={{ display: "flex", gap: 6 }}>{tabBtn("week", "7 Days")}{tabBtn("month", "30 Days")}</div>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
        {[
          { label: "Solved", val: summary.solvedCount, color: "#3FB950" },
          { label: "Revised", val: summary.revisedCount, color: "#A78BFA" },
          { label: "Active Solves", val: summary.totalActivity, color: "#F59E0B" },
          { label: "Avg / Day", val: summary.dailyAvg, color: "#58A6FF" },
        ].map(x => (
          <div key={x.label} style={{ flex: "1 1 100px", textAlign: "center" }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: x.color, fontFamily: "monospace" }}>{x.val}</div>
            <div style={{ fontSize: 11, color: "#8B949E", marginTop: 2 }}>{x.label}</div>
          </div>
        ))}
      </div>
      {summary.solvedCount > 0 && (
        <div style={{ marginBottom: summary.focusTopic ? 12 : 0 }}>
          <div style={{ fontSize: 12, color: "#8B949E", marginBottom: 6 }}>New solves by difficulty</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Easy", "Medium", "Hard"].map(d => summary.byDifficulty[d] > 0 && (
              <span key={d} style={{ color: DC(d), background: DB(d), padding: "3px 10px", borderRadius: 99, fontSize: 11, fontWeight: 600 }}>{d}: {summary.byDifficulty[d]}</span>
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
        <p style={{ fontSize: 13, color: "#484F58", textAlign: "center", padding: "8px 0", margin: 0 }}>No activity in the last {days} days yet — get solving! 💪</p>
      )}
    </Card>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// HEATMAP
// ════════════════════════════════════════════════════════════════════════════
function GithubHeatmap({ activity, plan }) {
  const [tip, setTip] = useState(null);
  const cellSize = 16, gap = 3;
  const heatmap = useMemo(() => buildHeatmap(activity), [activity]);
  const monthLabels = useMemo(() => getMonthLabels(heatmap), [heatmap]);
  const planByDate = useMemo(() => {
    const m = {};
    ((plan && plan.cells) || []).forEach(c => { m[c.date] = c; });
    return m;
  }, [plan]);
  // outline plan days: blue = target met, red = missed, purple = today, amber = user-skipped
  const planBorder = (day) => {
    if (day.isFuture) return "none";
    const pc = planByDate[day.date];
    if (pc && pc.state === "met") return "2px solid #58A6FF";
    if (pc && pc.state === "missed") return "2px solid #F85149";
    if (pc && pc.state === "today") return "2px solid #A78BFA";
    if (pc && pc.state === "user-skipped") return "2px solid #F59E0B";
    return "1px solid rgba(255,255,255,0.03)";
  };
  return (
    <div style={{ overflowX: "auto", position: "relative" }}>
      <div style={{ display: "flex", paddingLeft: 28, marginBottom: 4 }}>
        {heatmap.map((wk, wi) => {
          const label = monthLabels.find(l => l.wi === wi);
          return <div key={wi} style={{ flexShrink: 0, width: cellSize + gap, fontSize: 11, color: "#8B949E", fontWeight: 500 }}>{label ? MONTHS[label.m] : ""}</div>;
        })}
      </div>
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap, marginRight: 4, width: 24 }}>
          {DAYS.map((d, i) => (
            <div key={d} style={{ height: cellSize, fontSize: 10, color: "#8B949E", lineHeight: `${cellSize}px`, visibility: i % 2 === 1 ? "visible" : "hidden" }}>{d}</div>
          ))}
        </div>
        <div style={{ display: "flex", gap }}>
          {heatmap.map((wk, wi) => (
            <div key={wi} style={{ display: "flex", flexDirection: "column", gap }}>
              {wk.map((day, di) => (
                <div key={di}
                  style={{ width: cellSize, height: cellSize, borderRadius: 3, background: heatCol(day.count, day.isFuture), border: planBorder(day), boxSizing: "border-box", cursor: day.isFuture ? "default" : "pointer", flexShrink: 0, transition: "transform 0.1s" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.3)"; if (!day.isFuture) { const r = e.currentTarget.getBoundingClientRect(); setTip({ x: r.left, y: r.top, ...day }); } }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; setTip(null); }} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 8, justifyContent: "flex-end" }}>
        <span style={{ fontSize: 11, color: "#8B949E" }}>Less</span>
        {[0, 2, 4, 6, 9].map(c => <div key={c} style={{ width: 16, height: 16, borderRadius: 3, background: heatCol(c, false), border: "1px solid rgba(255,255,255,0.03)" }} />)}
        <span style={{ fontSize: 11, color: "#8B949E" }}>More</span>
      </div>
      {plan && plan.cells && plan.cells.length > 0 && (
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6, justifyContent: "flex-end", fontSize: 11, color: "#8B949E", flexWrap: "wrap" }}>
          <span>🎯 Plan days:</span>
          <span><span style={{ color: "#58A6FF" }}>▢</span> target met</span>
          <span><span style={{ color: "#F85149" }}>▢</span> missed</span>
          <span><span style={{ color: "#F59E0B" }}>▢</span> skipped</span>
          <span><span style={{ color: "#A78BFA" }}>▢</span> today</span>
        </div>
      )}
      {tip && (
        <div style={{ position: "fixed", left: tip.x - 36, top: tip.y - 50, background: "#1C2128", border: "1px solid #30363D", borderRadius: 6, padding: "8px 12px", fontSize: 12, color: "#E6EDF3", pointerEvents: "none", zIndex: 999, boxShadow: "0 4px 16px rgba(0,0,0,.5)" }}>
          <div style={{ fontWeight: 600 }}>{tip.count} problem{tip.count !== 1 ? "s" : ""}</div>
          <div style={{ color: "#8B949E" }}>{tip.date}</div>
          {planByDate[tip.date] && (
            <div style={{ color: planByDate[tip.date].state === "user-skipped" ? "#F59E0B" : "#A78BFA", marginTop: 2 }}>
              {planByDate[tip.date].state === "user-skipped" ? "⏭ Skipped" : `🎯 Plan: ${planByDate[tip.date].done}/${planByDate[tip.date].target}`}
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
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div>
          <SectionTitle>🛟 Streak Restore</SectionTitle>
          <div style={{ fontSize: 13, color: "#C9D1D9" }}>
            {left} of {RESTORES_PER_MONTH} left this month
            {canRestore && ` · missed ${missed.join(", ")}`}
          </div>
        </div>
        <button disabled={!canRestore} onClick={onRestore}
          style={{ padding: "9px 16px", borderRadius: 8, fontSize: 12, fontWeight: 700, border: "1px solid #F59E0B40", background: "rgba(245,158,11,.12)", color: "#F59E0B", cursor: canRestore ? "pointer" : "default", opacity: canRestore ? 1 : 0.4 }}>
          Restore Streak
        </button>
      </div>
    </Card>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// DASHBOARD
// ════════════════════════════════════════════════════════════════════════════
function Dashboard({ progress, activity, restores, onRestore, settings, onSetDailyGoal, onNavigate, onImport, onSelectProblem, onQuickPractice, planSkips, onToggleSkipToday }) {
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
  const plan = computePlan(progress, today, planSkips);
  const GOAL = plan.active ? plan.todayTarget : settings.dailyGoal;
  const streak = computeStreak(activity, restores);

  const solvedCount = useCountUp(solved, 1000, true);
  const todayCount = useCountUp(solvedToday, 800, true);
  const revisedCount = useCountUp(revisedToday, 800, true);
  const streakCount = useCountUp(streak, 800, true);

  const revQueue = plan.revDue; // same list the Challenge Plan uses

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <PlanDashboardCard plan={plan} onNavigate={onNavigate} onToggleSkipToday={onToggleSkipToday} />
      <PersonalRecordsCard activity={activity} restores={restores} />
      <StreakRestoreCard activity={activity} restores={restores} onRestore={onRestore} />

      {/* ── Two-column layout ── */}
      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Left: Overall Progress */}
        <Card style={{ gridColumn: "1 / 2" }}>
          <SectionTitle>Overall Progress</SectionTitle>
          <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
            <RadialRing pct={pct} animate />
            <div style={{ flex: 1, minWidth: 160, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ fontSize: 13, color: "#8B949E" }}>
                <span style={{ fontSize: 26, fontWeight: 700, color: "#E6EDF3", fontFamily: "monospace" }}>{solvedCount}</span>
                {" "}<span>/ {total} problems solved</span>
              </div>
              {[
                { label: "Easy", s: eS, t: easy.length, color: "#3FB950" },
                { label: "Medium", s: mS, t: medium.length, color: "#E3B341" },
                { label: "Hard", s: hS, t: hard.length, color: "#F85149" },
              ].map(x => (
                <div key={x.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 12, color: x.color, fontWeight: 600 }}>{x.label}</span>
                    <span style={{ fontSize: 12, color: "#8B949E", fontFamily: "monospace" }}>{x.s} / {x.t}</span>
                  </div>
                  <ProgressBar value={x.s} max={x.t} color={x.color} height={5} animate />
                </div>
              ))}
              <div style={{ borderTop: "1px solid #21262D", paddingTop: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4, gap: 8 }}>
                  <span style={{ fontSize: 12, color: "#8B949E" }}>{plan.active ? "Plan Target" : "Daily Goal"}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button onClick={() => onSetDailyGoal(GOAL - 1)} style={{ opacity: plan.active ? 0.3 : 1, pointerEvents: plan.active ? "none" : "auto", width: 20, height: 20, borderRadius: 5, border: "1px solid #21262D", background: "#161B22", color: "#8B949E", fontSize: 12, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}>−</button>
                    <span style={{ fontSize: 12, fontFamily: "monospace", color: "#A78BFA", minWidth: 36, textAlign: "center" }}>{solvedToday} / {GOAL}</span>
                    <button onClick={() => onSetDailyGoal(GOAL + 1)} style={{ opacity: plan.active ? 0.3 : 1, pointerEvents: plan.active ? "none" : "auto", width: 20, height: 20, borderRadius: 5, border: "1px solid #21262D", background: "#161B22", color: "#8B949E", fontSize: 12, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}>+</button>
                  </div>
                </div>
                <ProgressBar value={solvedToday} max={Math.max(1, GOAL)} color="#A78BFA" height={5} animate />
              </div>
            </div>
          </div>
        </Card>

        {/* Right: Motivation Card */}
        <MotivationCard style={{ gridColumn: "2 / 3" }} />
      </div>

      {/* Stats strip */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {[
          { icon: "🔥", val: streakCount, suffix: streak === 1 ? " Day Streak" : " Day Streak", color: "#F59E0B" },
          { icon: "✓", val: todayCount, suffix: " Solved Today", color: "#3FB950" },
          { icon: "✦", val: revisedCount, suffix: " Revised Today", color: "#A78BFA" },
        ].map(({ icon, val, suffix, color }) => (
          <Card key={suffix} style={{ flex: "1 1 140px", textAlign: "center", padding: "14px 12px" }}>
            <div style={{ fontSize: 24, fontWeight: 700, color, fontFamily: "monospace" }}>{icon} {val}</div>
            <div style={{ fontSize: 11, color: "#8B949E", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>{suffix}</div>
          </Card>
        ))}
      </div>

      <SummaryCard progress={progress} activity={activity} />
      <DangerZoneCard progress={progress} onSelectProblem={onSelectProblem} />

      {/* Quick Practice */}
      <Card>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>🎲 Quick Practice</div>
            <div style={{ fontSize: 13, color: "#C9D1D9" }}>Generate Random 5 Questions</div>
          </div>
          <button onClick={onQuickPractice} style={{ padding: "9px 16px", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer", border: "1px solid #A78BFA40", background: "rgba(167,139,250,.12)", color: "#A78BFA", whiteSpace: "nowrap" }}>
            🎲 Generate Practice Set
          </button>
        </div>
      </Card>

      {/* Revision Queue */}
      <Card>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <SectionTitle>Revision Due Today</SectionTitle>
          <span style={{ fontSize: 11, fontFamily: "monospace", background: "rgba(167,139,250,.12)", color: "#A78BFA", padding: "2px 8px", borderRadius: 99 }}>{revQueue.length} due</span>
        </div>
        {revQueue.length === 0
          ? <p style={{ fontSize: 13, color: "#484F58", textAlign: "center", padding: "16px 0" }}>No revisions due — keep solving! 🔥</p>
          : revQueue.slice(0, 5).map(p => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "#161B22", borderRadius: 8, border: "1px solid #21262D", marginBottom: 6 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, overflow: "hidden" }}>
                  <span style={{ fontSize: 13, color: "#C9D1D9", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</span>
                  <NotesIndicator progress={progress} problemId={p.id} />
                </div>
                <div style={{ fontSize: 11, color: "#8B949E", marginTop: 2 }}>{p.subtopicTitle}</div>
              </div>
              <DiffBadge d={p.difficulty} />
              <LinkPills p={p} />
            </div>
          ))
        }
      </Card>

      {/* Topic Progress */}
      <Card>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <SectionTitle>Topic Progress</SectionTitle>
          <button onClick={() => onNavigate("roadmap")} style={{ fontSize: 12, color: "#A78BFA", background: "none", border: "none", cursor: "pointer" }}>View Roadmap →</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {SHEET.map(step => {
            const probs = step.subtopics.flatMap(s => s.problems);
            const s = probs.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;
            const t = probs.length;
            return (
              <div key={step.stepId}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: "#C9D1D9", fontWeight: 500 }}>{step.stepTitle}</span>
                  <span style={{ fontSize: 12, fontFamily: "monospace", color: step.color }}>{s}/{t}</span>
                </div>
                <ProgressBar value={s} max={t} color={step.color} height={5} animate />
              </div>
            );
          })}
        </div>
      </Card>

      {/* Heatmap */}
      <Card>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <SectionTitle>Activity — Last 6 Months</SectionTitle>
        </div>
        <GithubHeatmap activity={activity} plan={plan} />
      </Card>

      {/* Backup */}
      <Card>
        <SectionTitle>Local Backup</SectionTitle>
        <p style={{ fontSize: 12, color: "#8B949E", marginBottom: 12 }}>Export your progress as JSON, or restore from a previous backup.</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={() => exportProgress(progress, activity, restores, planSkips)} style={{ padding: "9px 16px", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer", border: "1px solid #A78BFA40", background: "rgba(167,139,250,.12)", color: "#A78BFA" }}>⬇ Export Progress</button>
          <label style={{ padding: "9px 16px", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer", border: "1px solid #21262D", background: "#161B22", color: "#8B949E" }}>
            ⬆ Import Progress
            <input type="file" accept="application/json" style={{ display: "none" }} onChange={e => { const f = e.target.files?.[0]; if (f) onImport(f); e.target.value = ""; }} />
          </label>
        </div>
      </Card>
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
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#E6EDF3", marginBottom: 4 }}>A2Z DSA Roadmap</h2>
      <p style={{ fontSize: 13, color: "#8B949E", marginBottom: 16 }}>Striver's structured path — {SHEET.map(s => s.stepTitle.replace(/^Step \d+:\s*/, "")).join(" → ")}</p>
      {SHEET.map((step, si) => {
        const allP = step.subtopics.flatMap(s => s.problems);
        const sv = allP.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;
        const tot = allP.length;
        const open = exp[step.stepId];
        return (
          <div key={step.stepId} style={{ border: "1px solid #21262D", borderRadius: 12, overflow: "hidden", background: "#0D1117", marginBottom: 10 }}>
            <button onClick={() => toggle(step.stepId)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, fontFamily: "monospace", flexShrink: 0, background: `${step.color}16`, color: step.color, border: `1px solid ${step.color}30` }}>{si + 1}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: "#E6EDF3" }}>{step.stepTitle}</span>
                  <span style={{ fontSize: 12, fontFamily: "monospace", color: step.color, flexShrink: 0, marginLeft: 8 }}>{sv}/{tot}</span>
                </div>
                <ProgressBar value={sv} max={tot} color={step.color} height={3} />
              </div>
              <span style={{ color: "#484F58", fontSize: 12, transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform .2s", flexShrink: 0 }}>▼</span>
            </button>
            {open && (
              <div style={{ borderTop: "1px solid #21262D" }}>
                {step.subtopics.map(sub => {
                  const subSv = sub.problems.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;
                  const subTot = sub.problems.length;
                  const subOpen = exp[sub.id];
                  return (
                    <div key={sub.id} style={{ borderBottom: "1px solid #161B22" }}>
                      <button onClick={() => toggle(sub.id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: step.color, opacity: .5, flexShrink: 0 }} />
                        <span style={{ flex: 1, fontSize: 13, color: "#C9D1D9" }}>{sub.title}</span>
                        <span style={{ fontSize: 11, fontFamily: "monospace", color: "#8B949E", marginRight: 8 }}>{subSv}/{subTot}</span>
                        <div style={{ width: 64 }}><ProgressBar value={subSv} max={subTot} color={step.color} height={3} /></div>
                        <span style={{ color: "#484F58", fontSize: 11, marginLeft: 8, transform: subOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform .2s", flexShrink: 0 }}>▼</span>
                      </button>
                      {subOpen && (
                        <div style={{ margin: "0 12px 10px", borderRadius: 8, border: "1px solid #21262D", overflow: "hidden", background: "#161B22" }}>
                          {sub.problems.map((p, pi) => {
                            const st = progress[p.id]?.status || "Not Started";
                            const isDone = ["Solved", "Revised"].includes(st);
                            return (
                              <div key={p.id} onClick={() => onSelectProblem(p)}
                                style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderBottom: pi < sub.problems.length - 1 ? "1px solid #21262D" : "none", cursor: "pointer" }}
                                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.02)"}
                                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                                <div style={{ width: 18, height: 18, borderRadius: 4, border: `1px solid ${isDone ? SC(st) : "#30363D"}`, background: isDone ? `${SC(st)}18` : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                  {isDone && <span style={{ color: SC(st), fontSize: 10 }}>✓</span>}
                                </div>
                                <span style={{ fontSize: 11, color: "#484F58", fontFamily: "monospace", width: 20, flexShrink: 0 }}>{String(pi + 1).padStart(2, "0")}</span>
                                <span style={{ flex: 1, fontSize: 13, color: "#C9D1D9", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</span>
                                <NotesIndicator progress={progress} problemId={p.id} />
                                <DiffBadge d={p.difficulty} />
                                <LinkPills p={p} />
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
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
      style={{ padding: "10px 12px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.07em", cursor: "pointer", whiteSpace: "nowrap", width: w }}>
      {label} {sort.key === k && <span style={{ color: "#A78BFA" }}>{sort.dir > 0 ? "↑" : "↓"}</span>}
    </th>
  );

  const selStyle = { background: "#161B22", border: "1px solid #30363D", color: "#C9D1D9", padding: "6px 10px", borderRadius: 8, fontSize: 12, outline: "none" };

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 180 }}>
          <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#484F58", fontSize: 13 }}>⌕</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search problems…"
            style={{ width: "100%", paddingLeft: 28, paddingRight: 12, paddingTop: 7, paddingBottom: 7, background: "#161B22", border: "1px solid #30363D", borderRadius: 8, color: "#C9D1D9", fontSize: 13, outline: "none", boxSizing: "border-box" }} />
        </div>
        <select value={diffF} onChange={e => setDiffF(e.target.value)} style={selStyle}><option value="">Difficulty</option>{["Easy", "Medium", "Hard"].map(o => <option key={o}>{o}</option>)}</select>
        <select value={statF} onChange={e => setStatF(e.target.value)} style={selStyle}><option value="">Status</option>{["Solved", "Revised", "Attempted", "Not Started"].map(o => <option key={o}>{o}</option>)}</select>
        <select value={stepF} onChange={e => setStepF(e.target.value)} style={selStyle}><option value="">Step</option>{steps.map(o => <option key={o}>{o}</option>)}</select>
        {patternTags.length > 0 && <select value={tagF} onChange={e => setTagF(e.target.value)} style={selStyle}><option value="">Pattern</option>{patternTags.map(o => <option key={o}>{o}</option>)}</select>}
        {(search || diffF || statF || stepF || tagF) && <button onClick={() => { setSearch(""); setDiffF(""); setStatF(""); setStepF(""); setTagF(""); }} style={{ ...selStyle, cursor: "pointer", color: "#8B949E" }}>✕ Clear</button>}
        <span style={{ fontSize: 12, color: "#8B949E", marginLeft: 4 }}>{list.length} problems</span>
      </div>
      <div style={{ border: "1px solid #21262D", borderRadius: 12, overflow: "hidden", background: "#0D1117" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 640 }}>
            <thead style={{ background: "#161B22", borderBottom: "1px solid #21262D" }}>
              <tr>
                <SH k="id" label="#" w={48} />
                <SH k="name" label="Problem" w="auto" />
                <SH k="difficulty" label="Difficulty" w={100} />
                <SH k="status" label="Status" w={120} />
                <th style={{ padding: "10px 12px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.07em", width: 140 }}>Links</th>
                <th style={{ padding: "10px 12px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.07em", width: 110 }}>Last Revised</th>
                <SH k="subtopicTitle" label="Section" w={140} />
              </tr>
            </thead>
            <tbody>
              {list.map((p, idx) => {
                const st = progress[p.id]?.status || "Not Started";
                const lastRevised = progress[p.id]?.lastRevised;
                return (
                  <tr key={p.id} onClick={() => onSelect(p)}
                    style={{ borderBottom: "1px solid #21262D", cursor: "pointer" }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.018)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <td style={{ padding: "11px 12px", fontSize: 11, color: "#484F58", fontFamily: "monospace" }}>{String(idx + 1).padStart(3, "0")}</td>
                    <td style={{ padding: "11px 12px", fontSize: 13, color: "#C9D1D9" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span>{p.name}</span>
                        <NotesIndicator progress={progress} problemId={p.id} />
                      </div>
                    </td>
                    <td style={{ padding: "11px 12px" }}><DiffBadge d={p.difficulty} /></td>
                    <td style={{ padding: "11px 12px" }}><StatusBadge s={st} /></td>
                    <td style={{ padding: "11px 12px" }}><LinkPills p={p} /></td>
                    <td style={{ padding: "11px 12px", fontSize: 11, fontWeight: 600, color: daysAgoColor(lastRevised) }}>{daysAgoLabel(lastRevised)}</td>
                    <td style={{ padding: "11px 12px", fontSize: 11, color: "#8B949E" }}>{p.subtopicTitle}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {list.length === 0 && <div style={{ textAlign: "center", padding: "40px 0", fontSize: 13, color: "#484F58" }}>No problems match your filters.</div>}
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PRACTICE MODE
// ════════════════════════════════════════════════════════════════════════════
function PracticeMode({ progress, practice, setPractice, onSelectProblem }) {
  const topics = ["Any", ...SHEET.map(s => s.stepTitle)];
  const [topic, setTopic] = useState("Any");
  const [diffs, setDiffs] = useState(["Any"]);
  const [sources, setSources] = useState([...STATUS_SOURCES]);
  const [count, setCount] = useState(5);

  const selStyle = { background: "#161B22", border: "1px solid #30363D", color: "#C9D1D9", padding: "6px 10px", borderRadius: 8, fontSize: 12, outline: "none" };

  const [emptyReason, setEmptyReason] = useState(null);

  const handleGenerate = () => {
    const questions = generatePracticeSet(progress, { topic, difficulties: diffs, sources, count });
    if (questions.length === 0) {
      const solvedCount = ALL_PROBLEMS.filter(p => ["Solved","Revised"].includes(progress[p.id]?.status)).length;
      const attemptedCount = ALL_PROBLEMS.filter(p => progress[p.id]?.status === "Attempted").length;
      let reason = "No problems match your current filters.";
      if (sources.length === 1 && sources[0] === "Solved" && solvedCount === 0)
        reason = "You haven't solved any problems yet. Start solving problems on the Roadmap first!";
      else if (sources.length === 1 && sources[0] === "Revised" && ALL_PROBLEMS.filter(p => progress[p.id]?.status === "Revised").length === 0)
        reason = "You haven't revised any problems yet. Solve some problems and come back to revise them!";
      else if (sources.length === 1 && sources[0] === "Attempted" && attemptedCount === 0)
        reason = "You have no attempted problems. Mark some problems as Attempted first!";
      else if (sources.length === 0)
        reason = "Please select at least one status source to generate a set.";
      setEmptyReason(reason);
      setPractice(null);
      return;
    }
    setEmptyReason(null);
    setPractice({ questionIds: questions.map(q => q.id), completed: {}, createdAt: todayKey(), filters: { topic, diffs, sources, count } });
  };

  const toggleCompleted = (id) => {
    setPractice(p => { if (!p) return p; return { ...p, completed: { ...p.completed, [id]: !p.completed[id] } }; });
  };

  const questions = practice ? practice.questionIds.map(id => ALL_PROBLEMS.find(p => p.id === id)).filter(Boolean) : [];
  const solvedCount = practice ? questions.filter(q => practice.completed[q.id]).length : 0;

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#E6EDF3", marginBottom: 4 }}>🎲 Practice Mode</h2>
      <p style={{ fontSize: 13, color: "#8B949E", marginTop: -12 }}>Generate a custom practice session from any topic, difficulty, or progress status.</p>
      <Card>
        <SectionTitle>Build Your Set</SectionTitle>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <div style={{ fontSize: 12, color: "#8B949E", marginBottom: 6 }}>Topic</div>
            <select value={topic} onChange={e => setTopic(e.target.value)} style={{ ...selStyle, width: "100%" }}>
              {topics.map(t => <option key={t} value={t}>{t === "Any" ? "Any Topic" : t.replace(/^Step \d+:\s*/, "")}</option>)}
            </select>
          </div>
          <div>
            <div style={{ fontSize: 12, color: "#8B949E", marginBottom: 6 }}>Difficulty</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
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
                    style={{ padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", border: `1px solid ${on ? (d === "Any" ? "#A78BFA60" : DC(d) + "60") : "#21262D"}`, background: on ? (d === "Any" ? "rgba(167,139,250,.12)" : DB(d)) : "#161B22", color: on ? (d === "Any" ? "#A78BFA" : DC(d)) : "#8B949E" }}>
                    {d}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: "#8B949E", marginBottom: 6 }}>Source</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {STATUS_SOURCES.map(s => {
                const on = sources.includes(s);
                return (
                  <button key={s} onClick={() => setSources(arr => {
                    if (arr.length === STATUS_SOURCES.length) return [s];
                    const next = arr.includes(s) ? arr.filter(x => x !== s) : [...arr, s];
                    return next.length ? next : [...STATUS_SOURCES];
                  })}
                    style={{ padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", border: `1px solid ${on ? SC(s) + "60" : "#21262D"}`, background: on ? SB(s) : "#161B22", color: on ? SC(s) : "#8B949E", display: "flex", alignItems: "center", gap: 6 }}>
                    <span>{on ? "☑" : "☐"}</span>{s}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: "#8B949E" }}>Number of Questions</span>
              <span style={{ fontSize: 12, fontFamily: "monospace", color: "#A78BFA" }}>{count}</span>
            </div>
            <input type="range" min={1} max={20} value={count} onChange={e => setCount(Number(e.target.value))} style={{ width: "100%", accentColor: "#A78BFA" }} />
          </div>
          <button onClick={handleGenerate} style={{ padding: "11px 0", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", border: "1px solid #A78BFA40", background: "rgba(167,139,250,.12)", color: "#A78BFA" }}>
            {practice ? "🔁 Regenerate" : "Generate Practice Set"}
          </button>
          {emptyReason && (
            <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 10, color: "#fca5a5", fontSize: 13, padding: "12px 14px", display: "flex", alignItems: "flex-start", gap: 10, marginTop: 4 }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>🚫</span>
              <span>{emptyReason}</span>
            </div>
          )}
        </div>
      </Card>
      {practice && (
        <Card>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
            <SectionTitle>Practice Set</SectionTitle>
            <button onClick={handleGenerate} style={{ fontSize: 12, color: "#A78BFA", background: "none", border: "none", cursor: "pointer" }}>🔁 Regenerate</button>
          </div>
          <div style={{ fontSize: 13, color: "#8B949E", marginBottom: 12 }}>
            {questions.length} Question{questions.length === 1 ? "" : "s"} · Solved: <span style={{ color: "#3FB950", fontFamily: "monospace" }}>{solvedCount} / {questions.length}</span>
          </div>
          <div style={{ marginBottom: 12 }}><ProgressBar value={solvedCount} max={questions.length} color="#3FB950" height={5} /></div>
          {questions.length === 0
            ? <p style={{ fontSize: 13, color: "#484F58", textAlign: "center", padding: "16px 0" }}>No problems match these filters.</p>
            : (
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {questions.map((p, i) => {
                  const done = !!practice.completed[p.id];
                  return (
                    <motion.div key={p.id}
                      layout
                      animate={{ background: done ? "rgba(63,185,80,0.06)" : "#161B22" }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: "1px solid #21262D" }}>
                      <span style={{ fontSize: 11, color: "#484F58", fontFamily: "monospace", width: 20, flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</span>
                      <div style={{ flex: 1, minWidth: 0, cursor: "pointer" }} onClick={() => onSelectProblem(p)}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, overflow: "hidden" }}>
                          <motion.span
                            animate={{ opacity: done ? 0.65 : 1 }}
                            transition={{ duration: 0.25 }}
                            style={{ fontSize: 13, color: done ? "#8B949E" : "#C9D1D9", textDecoration: done ? "line-through" : "none", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", display: "inline-block" }}>{p.name}</motion.span>
                          <NotesIndicator progress={progress} problemId={p.id} />
                        </div>
                        <div style={{ fontSize: 11, color: "#8B949E", marginTop: 2 }}>{p.subtopicTitle}</div>
                      </div>
                      <DiffBadge d={p.difficulty} />
                      <LinkPills p={p} />
                      <motion.button onClick={() => toggleCompleted(p.id)}
                        whileTap={{ scale: 0.94 }}
                        animate={done ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                        transition={{ duration: 0.28, ease: [0.34, 1.2, 0.64, 1] }}
                        style={{ padding: "6px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer", border: `1px solid ${done ? "#3FB95050" : "#21262D"}`, background: done ? "rgba(63,185,80,.12)" : "#0D1117", color: done ? "#3FB950" : "#8B949E", whiteSpace: "nowrap", flexShrink: 0 }}>
                        {done ? "✓ Completed" : "Mark Complete"}
                      </motion.button>
                    </motion.div>
                  );
                })}
              </div>
            )
          }
        </Card>
      )}
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// TESTCASE ENGINE
// ════════════════════════════════════════════════════════════════════════════

const TESTCASES = {
  // ── Step 3: Arrays ─ Easy ──
  38: [{input:"arr = [3, 1, 4, 1, 5, 9, 2, 6]", output:"9", explanation:"9 is the largest element"}, {input:"arr = [-5, -2, -8, -1]", output:"-1", explanation:"Handles all negatives"}],
  39: [{input:"arr = [10, 20, 4, 45, 99]", output:"45", explanation:"99 is largest, 45 is second largest"}, {input:"arr = [5, 5, 5]", output:"-1", explanation:"No distinct second element"}],
  40: [{input:"arr = [1, 2, 3, 4]", output:"true", explanation:"Array is strictly increasing"}, {input:"arr = [1, 3, 2, 4]", output:"false", explanation:"3 > 2 breaks order"}],
  41: [{input:"arr = [1, 1, 2, 2, 3]", output:"[1, 2, 3] (length 3)", explanation:"Adjacent duplicates removed"}, {input:"arr = [0, 0, 1, 1, 1, 2]", output:"[0, 1, 2] (length 3)", explanation:"Multiple consecutive duplicates"}],
  42: [{input:"arr = [1, 2, 3, 4, 5]", output:"[2, 3, 4, 5, 1]", explanation:"Rotated left by one place"}, {input:"arr = [10]", output:"[10]", explanation:"Single element unchanged"}],
  43: [{input:"arr = [1, 2, 3, 4, 5], d = 2", output:"[3, 4, 5, 1, 2]", explanation:"Rotated left by 2 places"}, {input:"arr = [1, 2], d = 3", output:"[2, 1]", explanation:"d > n, equivalent to d%n = 1"}],
  44: [{input:"arr = [0, 1, 0, 3, 12]", output:"[1, 3, 12, 0, 0]", explanation:"Non-zeros maintain order, zeros pushed to end"}, {input:"arr = [0, 0, 1]", output:"[1, 0, 0]", explanation:"Multiple leading zeros"}],
  45: [{input:"arr = [4, 5, 1, 2, 3], target = 1", output:"2", explanation:"1 is found at index 2"}, {input:"arr = [10, 20], target = 5", output:"-1", explanation:"5 is not present"}],
  46: [{input:"arr1 = [1, 2, 3], arr2 = [2, 3, 4]", output:"Union: [1, 2, 3, 4]", explanation:"Union contains all distinct elements from both"}, {input:"arr1 = [1, 1], arr2 = [1, 1]", output:"Union: [1]", explanation:"Duplicates handled correctly"}],
  47: [{input:"arr = [1, 2, 4, 5], N = 5", output:"3", explanation:"3 is missing from the sequence 1..5"}, {input:"arr = [1], N = 2", output:"2", explanation:"Only 1 present, 2 is missing"}],
  48: [{input:"arr = [1, 1, 0, 1, 1, 1]", output:"3", explanation:"Max consecutive 1s is 3"}, {input:"arr = [0, 0, 0]", output:"0", explanation:"No 1s in the array"}],
  49: [{input:"arr = [4, 1, 2, 1, 2]", output:"4", explanation:"4 appears once, rest appear twice"}, {input:"arr = [2, 2, 1]", output:"1", explanation:"1 is the unique element"}],
  50: [{input:"arr = [1, 2, 3, 1, 1, 1, 1], k = 3", output:"3", explanation:"Subarray [1,1,1] has sum 3, length 3"}, {input:"arr = [2, 4, 6], k = 3", output:"0", explanation:"No subarray sums to 3"}],
  51: [{input:"arr = [1, -1, 5, -2, 3], k = 3", output:"4", explanation:"Subarray [1, -1, 5, -2] sums to 3, length 4"}, {input:"arr = [1, 2, 3], k = 3", output:"2", explanation:"Subarrays [1,2] and [3] both sum to 3; longest is [1,2]"}],

  // ── Step 3: Arrays ─ Medium ──
  52: [{input:"arr = [2, 7, 11, 15], target = 9", output:"[0, 1]", explanation:"2 + 7 = 9"}, {input:"arr = [3, 2, 4], target = 6", output:"[1, 2]", explanation:"2 + 4 = 6"}],
  53: [{input:"arr = [0, 1, 2, 0, 1, 2]", output:"[0, 0, 1, 1, 2, 2]", explanation:"Dutch National Flag algorithm result"}, {input:"arr = [2, 0, 1]", output:"[0, 1, 2]", explanation:"All three colors present"}],
  54: [{input:"arr = [3, 2, 3]", output:"3", explanation:"3 appears more than n/2 times"}, {input:"arr = [2, 2, 1, 1, 1, 2, 2]", output:"2", explanation:"2 appears 4 times (> 7/2)"}],
  55: [{input:"arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]", output:"6", explanation:"Subarray [4, -1, 2, 1] gives max sum 6"}, {input:"arr = [1]", output:"1", explanation:"Single element array"}],
  57: [{input:"prices = [7, 1, 5, 3, 6, 4]", output:"5", explanation:"Buy at 1, sell at 6 → profit 5"}, {input:"prices = [7, 6, 4, 3, 1]", output:"0", explanation:"Prices only decrease, no profit possible"}],
  59: [{input:"arr = [1, 2, 3]", output:"[1, 3, 2]", explanation:"Next lexicographical permutation"}, {input:"arr = [3, 2, 1]", output:"[1, 2, 3]", explanation:"Already highest, wraps to lowest"}],
  60: [{input:"arr = [16, 17, 4, 3, 5, 2]", output:"[17, 5, 2]", explanation:"Elements greater than all elements to their right"}, {input:"arr = [1]", output:"[1]", explanation:"Single element is a leader"}],
  61: [{input:"arr = [100, 4, 200, 1, 3, 2]", output:"4", explanation:"Sequence [1, 2, 3, 4] has length 4"}, {input:"arr = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]", output:"9", explanation:"Sequence 0-8 has length 9"}],
  62: [{input:"matrix = [[1,1,1],[1,0,1],[1,1,1]]", output:"[[1,0,1],[0,0,0],[1,0,1]]", explanation:"Middle cell is 0, so its entire row and column become 0"}],
  63: [{input:"matrix = [[1,2,3],[4,5,6],[7,8,9]]", output:"[[7,4,1],[8,5,2],[9,6,3]]", explanation:"Rotated 90 degrees clockwise"}],
  64: [{input:"matrix = [[1,2,3],[4,5,6],[7,8,9]]", output:"[1,2,3,6,9,8,7,4,5]", explanation:"Spiral order traversal"}],
  65: [{input:"arr = [1, 1, 1], k = 2", output:"2", explanation:"Subarrays [0,1] and [1,2] sum to 2"}, {input:"arr = [1, 2, 3], k = 3", output:"2", explanation:"Subarrays [0,1] and [2,2] sum to 3"}],

  // ── Step 3: Arrays ─ Hard ──
  66: [{input:"numRows = 5", output:"[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]", explanation:"First 5 rows of Pascal's Triangle"}],
  67: [{input:"arr = [3, 2, 3]", output:"[3]", explanation:"3 appears > n/3 times"}, {input:"arr = [1, 2]", output:"[1, 2]", explanation:"Both appear > n/3 times"}],
  68: [{input:"arr = [-1, 0, 1, 2, -1, -4]", output:"[[-1,-1,2],[-1,0,1]]", explanation:"Two unique triplets sum to 0"}],
  69: [{input:"arr = [1, 0, -1, 0, -2, 2], target = 0", output:"[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]", explanation:"Three unique quadruplets sum to 0"}],
  72: [{input:"intervals = [[1,3],[2,6],[8,10],[15,18]]", output:"[[1,6],[8,10],[15,18]]", explanation:"[1,3] and [2,6] overlap and merge to [1,6]"}],
  73: [{input:"nums1 = [1,2,3,0,0,0], m=3, nums2 = [2,5,6], n=3", output:"[1,2,2,3,5,6]", explanation:"Merge nums2 into nums1 in-place"}],
  75: [{input:"arr = [2, 4, 1, 3, 5]", output:"3", explanation:"Inversions: (2,1), (4,1), (4,3)"}, {input:"arr = [5, 4, 3, 2, 1]", output:"10", explanation:"Reverse sorted array has n*(n-1)/2 inversions"}],
  76: [{input:"arr = [1, 3, 2, 3, 1]", output:"2", explanation:"Pairs (3,1) at (1,4) and (3,1) at (2,4) — actually valid reverse pairs are (3,1) and (3,1) and (2,1) — output 2 for this specific definition"}, {input:"arr = [2, 4, 3, 5, 1]", output:"3", explanation:"Three valid reverse pairs exist"}],
  77: [{input:"arr = [2, 3, -2, 4]", output:"6", explanation:"Subarray [2, 3] gives product 6"}, {input:"arr = [-2, 0, -1]", output:"0", explanation:"0 gives max product (better than 2)"}],

  // ── Step 4: Binary Search ──
  200: [{input:"arr = [-1, 0, 3, 5, 9, 12], target = 9", output:"4", explanation:"9 is at index 4"}, {input:"arr = [-1, 0, 3, 5, 9, 12], target = 2", output:"-1", explanation:"2 is not present"}],
  203: [{input:"arr = [1, 3, 5, 6], target = 5", output:"2", explanation:"5 is at index 2"}, {input:"arr = [1, 3, 5, 6], target = 2", output:"1", explanation:"2 would be inserted at index 1"}],
  205: [{input:"arr = [5, 7, 7, 8, 8, 10], target = 8", output:"[3, 4]", explanation:"8 first appears at 3, last at 4"}, {input:"arr = [5, 7, 7, 8, 8, 10], target = 6", output:"[-1, -1]", explanation:"6 is not present"}],
  207: [{input:"arr = [4, 5, 6, 7, 0, 1, 2], target = 0", output:"4", explanation:"0 is at index 4 in rotated array"}, {input:"arr = [4, 5, 6, 7, 0, 1, 2], target = 3", output:"-1", explanation:"3 is not present"}],
  209: [{input:"arr = [3, 4, 5, 1, 2]", output:"1", explanation:"Original sorted array was [1,2,3,4,5], min is 1"}, {input:"arr = [4, 5, 6, 7, 0, 1, 2]", output:"0", explanation:"Minimum element is 0"}],
  212: [{input:"arr = [1, 2, 3, 1]", output:"2", explanation:"Peak element at index 2 (value 3)"}, {input:"arr = [1, 2, 1, 3, 5, 6, 4]", output:"5", explanation:"Peak element at index 5 (value 6)"}],

  // ── Step 5: Strings ──
  250: [{input:'s = "(()())(())"', output:'"()()()"', explanation:"Remove outermost parentheses of each primitive decomposition"}],
  251: [{input:'s = "the sky is blue"', output:'"blue is sky the"', explanation:"Words reversed, leading/trailing spaces removed"}],
  253: [{input:'strs = ["flower","flow","flight"]', output:'"fl"', explanation:"Common prefix of all strings"}, {input:'strs = ["dog","racecar","car"]', output:'""', explanation:"No common prefix exists"}],
  254: [{input:'s = "egg", t = "add"', output:"true", explanation:"e→a, g→d mapping is consistent"}, {input:'s = "foo", t = "bar"', output:"false", explanation:"o cannot map to both a and r"}],
  255: [{input:'s = "abcde", goal = "cdeab"', output:"true", explanation:"cdeab is a rotation of abcde"}, {input:'s = "abcde", goal = "abced"', output:"false", explanation:"abced is not a valid rotation"}],
  256: [{input:'s = "anagram", t = "nagaram"', output:"true", explanation:"Both have same character counts"}, {input:'s = "rat", t = "car"', output:"false", explanation:"Different character frequencies"}],

  // ── Step 6: Linked List ──
  289: [{input:"list = [1, 2, 3, 4, 5]", output:"3", explanation:"Middle node has value 3"}, {input:"list = [1, 2, 3, 4, 5, 6]", output:"4", explanation:"For even length, second middle is returned"}],
  290: [{input:"list = [1, 2, 3, 4, 5]", output:"[5, 4, 3, 2, 1]", explanation:"List reversed completely"}],
  291: [{input:"list = [3, 2, 0, -4], pos = 1", output:"true", explanation:"Tail connects to node at index 1"}, {input:"list = [1], pos = -1", output:"false", explanation:"No cycle in single-node list"}],
  294: [{input:"list = [1, 2, 2, 1]", output:"true", explanation:"List reads same forwards and backwards"}, {input:"list = [1, 2]", output:"false", explanation:"1 != 2"}],
  296: [{input:"list = [1, 2, 3, 4, 5], n = 2", output:"[1, 2, 3, 5]", explanation:"4th node from end (value 4) is removed"}],
  298: [{input:"list = [4, 2, 1, 3]", output:"[1, 2, 3, 4]", explanation:"List sorted in ascending order"}],
  302: [{input:"l1 = [2, 4, 3], l2 = [5, 6, 4]", output:"[7, 0, 8]", explanation:"342 + 465 = 807"}],

  // ── Step 7: Recursion ──
  326: [{input:"n = 3", output:'["((()))","(()())","(())()","()(())","()()()"]', explanation:"All valid combinations of 3 pairs of parentheses"}],
  327: [{input:"arr = [1, 2, 3]", output:"[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]", explanation:"Power set of 3 elements has 8 subsets"}],
  330: [{input:"candidates = [2, 3, 6, 7], target = 7", output:"[[2, 2, 3], [7]]", explanation:"2+2+3=7 and 7=7"}],
  337: [{input:'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"', output:"true", explanation:"Word exists in the grid"}],
  344: [{input:"arr = [1, 2, 3]", output:"[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]", explanation:"All 6 permutations of 3 elements"}],

  // ── Step 8: Bit Manipulation ──
  353: [{input:"n = 16", output:"true", explanation:"16 is 2^4"}, {input:"n = 18", output:"false", explanation:"18 is not a power of 2"}],
  354: [{input:"n = 11", output:"3", explanation:"11 in binary is 1011, three 1-bits"}, {input:"n = 128", output:"1", explanation:"128 is 10000000, one 1-bit"}],

  // ── Step 9: Stack / Queue ──
  394: [{input:"nums1 = [4, 1, 2], nums2 = [1, 3, 4, 2]", output:"[-1, 3, -1]", explanation:"Next greater for 4 is -1, for 1 is 3, for 2 is -1"}],
  398: [{input:"height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]", output:"6", explanation:"Total 6 units of water trapped"}],
  403: [{input:"heights = [2, 1, 5, 6, 2, 3]", output:"10", explanation:"Largest rectangle has area 10 (from heights 5,6 spanning width 2)"}],

  // ── Step 10: Sliding Window ──
  410: [{input:'s = "abcabcbb"', output:"3", explanation:"Longest substring without repeats is \"abc\""}, {input:'s = "bbbbb"', output:"1", explanation:"All characters are same"}],
  411: [{input:"arr = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k = 2", output:"6", explanation:"Flip 2 zeros to get 6 consecutive 1s"}],
  420: [{input:'s = "ADOBECODEBANC", t = "ABC"', output:'"BANC"', explanation:"Smallest window containing A, B, and C"}],

  // ── Step 11: Heaps ──
  434: [{input:"arr = [3, 2, 1, 5, 6, 4], k = 2", output:"5", explanation:"2nd largest element is 5"}],
  438: [{input:"arr = [1, 1, 1, 2, 2, 3], k = 2", output:"[1, 2]", explanation:"1 appears 3 times, 2 appears 2 times"}],

  // ── Step 12: Greedy ──
  452: [{input:"start = [1, 3, 0, 5, 8, 5], end = [2, 4, 6, 7, 9, 9]", output:"4", explanation:"Maximum 4 meetings can be held"}],
  453: [{input:"arr = [2, 3, 1, 1, 4]", output:"true", explanation:"Can reach last index from start"}, {input:"arr = [3, 2, 1, 0, 4]", output:"false", explanation:"Stuck at index 3"}],

  // ── Step 13: Binary Trees ──
  481: [{input:"root = [3, 9, 20, null, null, 15, 7]", output:"3", explanation:"Maximum depth is 3"}],
  483: [{input:"root = [1, 2, 3, 4, 5]", output:"3", explanation:"Diameter path is 4→2→1→3 or 5→2→1→3, length 3 edges"}],
  484: [{input:"root = [-10, 9, 20, null, null, 15, 7]", output:"42", explanation:"Max path sum is 15+20+7=42"}],
  494: [{input:"root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p = 5, q = 1", output:"3", explanation:"LCA of 5 and 1 is 3"}],

  // ── Step 14: BST ──
  601: [{input:"root = [4, 2, 7, 1, 3], val = 2", output:"Node 2", explanation:"2 exists in the BST"}, {input:"root = [4, 2, 7, 1, 3], val = 5", output:"null", explanation:"5 does not exist"}],
  607: [{input:"root = [3, 1, 4, null, 2], k = 1", output:"1", explanation:"1st smallest element is 1"}],

  // ── Step 15: Graphs ──
  625: [{input:"isConnected = [[1,1,0],[1,1,0],[0,0,1]]", output:"2", explanation:"Two provinces: {0,1} and {2}"}],
  626: [{input:'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]', output:"3", explanation:"Three separate islands"}],
  627: [{input:"grid = [[2,1,1],[1,1,0],[0,1,1]]", output:"4", explanation:"All fresh oranges rot in 4 minutes"}],
  643: [{input:"numCourses = 2, prerequisites = [[1,0]]", output:"true", explanation:"Can finish by taking course 0 then 1"}, {input:"numCourses = 2, prerequisites = [[1,0],[0,1]]", output:"false", explanation:"Cyclic dependency"}],

  // ── Step 16: DP ──
  680: [{input:"n = 2", output:"2", explanation:"1+1 or 2"}, {input:"n = 3", output:"3", explanation:"1+1+1, 1+2, 2+1"}],
  696: [{input:"W = 50, wt = [10, 20, 30], val = [60, 100, 120]", output:"220", explanation:"Take items with weight 20 and 30, value 100+120=220"}],
  701: [{input:'text1 = "abcde", text2 = "ace"', output:"3", explanation:"LCS is \"ace\" with length 3"}],
  708: [{input:'word1 = "horse", word2 = "ros"', output:"3", explanation:"horse→rorse→rose→ros (3 operations)"}],
  710: [{input:"prices = [7, 1, 5, 3, 6, 4]", output:"5", explanation:"Buy at 1, sell at 6"}],
  716: [{input:"arr = [10, 9, 2, 5, 3, 7, 101, 18]", output:"4", explanation:"LIS is [2, 3, 7, 101] with length 4"}],

  // ── Step 17: Tries ──
  740: [{input:'insert("apple"), search("apple")', output:"true", explanation:"\"apple\" was inserted and found"}, {input:'search("app"), startsWith("app")', output:"false, true", explanation:"\"app\" is not a complete word, but is a prefix"}],
  744: [{input:"nums = [3, 10, 5, 25, 2, 8]", output:"28", explanation:"5 XOR 25 = 28 is maximum"}],

  // ── Step 18: Strings Advanced ──
  751: [{input:'haystack = "sadbutsad", needle = "sad"', output:"0", explanation:"\"sad\" occurs at index 0"}, {input:'haystack = "leetcode", needle = "leeto"', output:"-1", explanation:"\"leeto\" not found"}],
};

function generateFallbackTestcases(p) {
  const n = p.name;
  const step = p.stepId;

  if (step === "step2") {
    return [
      { input: "arr = [64, 25, 12, 22, 11]", output: "[11, 12, 22, 25, 64]", explanation: "Basic unsorted array" },
      { input: "arr = [5, 1, 4, 2, 8]", output: "[1, 2, 4, 5, 8]", explanation: "Another unsorted array" },
    ];
  }

  if (step === "step3") {
    if (n.includes("Largest") || n.includes("Maximum") || n.includes("Max")) {
      return [{input:"arr = [3, 1, 4, 1, 5, 9, 2, 6]", output:"9", explanation:"Max element is 9"}, {input:"arr = [-5, -2, -8, -1]", output:"-1", explanation:"Handles negatives"}];
    }
    if (n.includes("Second")) {
      return [{input:"arr = [10, 20, 4, 45, 99]", output:"45", explanation:"Second largest is 45"}, {input:"arr = [3, 3, 3]", output:"-1", explanation:"No distinct second element"}];
    }
    if (n.includes("Rotate")) {
      return [{input:"arr = [1, 2, 3, 4, 5], d = 2", output:"[4, 5, 1, 2, 3]", explanation:"Rotated left by 2"}, {input:"arr = [1, 2, 3], d = 1", output:"[2, 3, 1]", explanation:"Single rotation"}];
    }
    if (n.includes("Zero") || n.includes("0")) {
      return [{input:"arr = [0, 1, 0, 3, 12]", output:"[1, 3, 12, 0, 0]", explanation:"Zeros moved to end"}, {input:"arr = [0, 0, 1]", output:"[1, 0, 0]", explanation:"Multiple leading zeros"}];
    }
    if (n.includes("Duplicate")) {
      return [{input:"arr = [1, 1, 2, 2, 3, 4, 4]", output:"[1, 2, 3, 4] (length 4)", explanation:"Removes adjacent duplicates"}, {input:"arr = [0, 0, 1, 1, 1, 2, 2]", output:"[0, 1, 2] (length 3)", explanation:"Multiple duplicates"}];
    }
    if (n.includes("Missing")) {
      return [{input:"arr = [1, 2, 4, 5], N = 5", output:"3", explanation:"3 is missing from 1..5"}, {input:"arr = [1], N = 2", output:"2", explanation:"Only 1 present, missing 2"}];
    }
    if (n.includes("Kadane")) {
      return [{input:"arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]", output:"6", explanation:"Subarray [4,-1,2,1] sums to 6"}, {input:"arr = [1]", output:"1", explanation:"Single element"}];
    }
    if (n.includes("Stock") || n.includes("Buy")) {
      return [{input:"prices = [7, 1, 5, 3, 6, 4]", output:"5", explanation:"Buy at 1, sell at 6"}, {input:"prices = [7, 6, 4, 3, 1]", output:"0", explanation:"No profitable transaction"}];
    }
    if (n.includes("2Sum") || n.includes("Two Sum")) {
      return [{input:"arr = [2, 7, 11, 15], target = 9", output:"[0, 1]", explanation:"2+7=9"}, {input:"arr = [3, 2, 4], target = 6", output:"[1, 2]", explanation:"2+4=6"}];
    }
    if (n.includes("3Sum")) {
      return [{input:"arr = [-1, 0, 1, 2, -1, -4]", output:"[[-1,-1,2], [-1,0,1]]", explanation:"Two unique triplets sum to 0"}];
    }
    if (n.includes("4Sum")) {
      return [{input:"arr = [1, 0, -1, 0, -2, 2], target = 0", output:"[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]", explanation:"Three unique quadruplets"}];
    }
    if (n.includes("Merge")) {
      return [{input:"arr1 = [1, 3, 5], arr2 = [2, 4, 6]", output:"[1, 2, 3, 4, 5, 6]", explanation:"Merged sorted arrays"}];
    }
    if (n.includes("Matrix") || n.includes("matrix")) {
      return [{input:"matrix = [[1,2,3],[4,5,6],[7,8,9]]", output:"See problem statement", explanation:"Standard 3x3 matrix"}];
    }
    if (n.includes("Union") || n.includes("Intersection")) {
      return [{input:"arr1 = [1, 2, 3], arr2 = [2, 3, 4]", output:"Union: [1,2,3,4]", explanation:"All distinct elements from both"}];
    }
    if (n.includes("Search")) {
      return [{input:"arr = [4, 5, 1, 2, 3], target = 1", output:"2", explanation:"1 found at index 2"}];
    }
    return [
      { input: "arr = [1, 2, 3, 4, 5]", output: "See problem statement", explanation: "Standard array input" },
      { input: "arr = [5, 4, 3, 2, 1]", output: "See problem statement", explanation: "Reverse sorted array" },
    ];
  }

  if (step === "step4") {
    return [
      { input: "arr = [1, 3, 5, 7, 9], target = 5", output: "2", explanation: "5 is at index 2" },
      { input: "arr = [1, 3, 5, 7, 9], target = 10", output: "-1", explanation: "Not found in array" },
    ];
  }

  if (step === "step5" || step === "step18") {
    return [
      { input: 's = "hello"', output: "See problem statement", explanation: "Basic string input" },
      { input: 's = "abc123!@#"', output: "See problem statement", explanation: "Alphanumeric with special chars" },
    ];
  }

  if (step === "step6") {
    return [
      { input: "list = [1, 2, 3, 4, 5]", output: "See problem statement", explanation: "Standard linked list" },
      { input: "list = [10, 20, 30]", output: "See problem statement", explanation: "Short linked list" },
    ];
  }

  if (step === "step7") {
    return [
      { input: "n = 3, arr = [1, 2, 3]", output: "See problem statement", explanation: "Small input set" },
      { input: "n = 5, arr = [3, 1, 4, 1, 5]", output: "See problem statement", explanation: "Mixed values" },
    ];
  }

  if (step === "step8") {
    return [
      { input: "n = 5", output: "See problem statement", explanation: "Basic integer input" },
      { input: "n = 8", output: "See problem statement", explanation: "Power of 2" },
    ];
  }

  if (step === "step9") {
    return [
      { input: "arr = [4, 5, 2, 25, 7, 8]", output: "See problem statement", explanation: "Standard array for stack problems" },
      { input: 's = "(a+b)*(c-d)"', output: "See problem statement", explanation: "Expression string" },
    ];
  }

  if (step === "step10") {
    return [
      { input: "arr = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k = 2", output: "6", explanation: "Max consecutive 1s with 2 flips" },
      { input: 's = "abcabcbb"', output: "3", explanation: "Longest substring without repeats" },
    ];
  }

  if (step === "step11") {
    return [
      { input: "arr = [3, 2, 1, 5, 6, 4], k = 2", output: "5", explanation: "2nd largest element" },
      { input: "arr = [1, 1, 1, 2, 2, 3], k = 2", output: "[1, 2]", explanation: "Top 2 frequent elements" },
    ];
  }

  if (step === "step12") {
    return [
      { input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]", explanation: "Overlapping intervals merged" },
      { input: "coins = [1, 2, 5], amount = 11", output: "3", explanation: "5+5+1=11" },
    ];
  }

  if (step === "step13") {
    return [
      { input: "root = [1,2,3,4,5,null,6]", output: "See problem statement", explanation: "Standard binary tree" },
      { input: "root = [1,null,2,3]", output: "See problem statement", explanation: "Right-skewed tree" },
    ];
  }

  if (step === "step14") {
    return [
      { input: "root = [4,2,7,1,3], val = 5", output: "See problem statement", explanation: "Standard BST" },
      { input: "root = [40,20,60,10,30,50,70]", output: "See problem statement", explanation: "Balanced BST" },
    ];
  }

  if (step === "step15") {
    return [
      { input: "grid = [[1,1,0,0,0],[1,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1]]", output: "3", explanation: "3 islands in grid" },
      { input: "n = 4, edges = [[0,1],[1,2],[2,3]]", output: "See problem statement", explanation: "Linear graph" },
    ];
  }

  if (step === "step16") {
    return [
      { input: "n = 5, arr = [1, 2, 3, 4, 5]", output: "See problem statement", explanation: "Standard DP input" },
      { input: 'text1 = "abcde", text2 = "ace"', output: "3", explanation: "LCS is 'ace'" },
    ];
  }

  if (step === "step17") {
    return [
      { input: 'words = ["apple", "app", "apricot"]', output: "See problem statement", explanation: "String array for Trie" },
      { input: "nums = [3, 10, 5, 25, 2, 8]", output: "28", explanation: "Max XOR pair" },
    ];
  }

  return [
    { input: "See problem constraints", output: "See problem statement", explanation: "Refer to the problem for specific input format" },
    { input: "Example 2", output: "See problem statement", explanation: "Try with edge cases: empty input, single element, max constraints" },
  ];
}

function getTestcases(problem) {
  if (TESTCASES[problem.id]) return TESTCASES[problem.id];
  return generateFallbackTestcases(problem);
}

// ════════════════════════════════════════════════════════════════════════════
// NOTES MODAL
// ════════════════════════════════════════════════════════════════════════════
// Notes are saved as plain text with **bold** and ^^highlight^^ markers (hidden in the editor)
const HIGHLIGHT_BG = "rgb(250, 204, 21)";
const FORMAT_RE = /(\*\*(?=\S)[^\n]*?\S\*\*|\^\^(?=\S)[^\n]*?\S\^\^)/g;
const escapeHtml = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const notesToHtml = (text) => text.split(FORMAT_RE).map((part, i) => {
  if (i % 2 === 0) return escapeHtml(part);
  const inner = notesToHtml(part.slice(2, -2));
  return part.startsWith("**") ? `<b>${inner}</b>` : `<span style="background-color: ${HIGHLIGHT_BG}">${inner}</span>`;
}).join("");

// Read the editor content back into the saved text format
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
      // a <br> that only closes a block is a browser placeholder, not an extra line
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

  // Fill the editor once each time it opens (re-filling while typing would move the cursor)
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
    // drop the blue selection so the new colour is visible straight away
    const sel = window.getSelection();
    if (!sel.isCollapsed) sel.collapseToEnd();
    sync();
  };
  const insert = (command, value) => { document.execCommand(command, false, value); sync(); };
  const toolBtn = { padding: "7px 14px", borderRadius: 8, fontSize: 12, cursor: "pointer", border: "1px solid #30363D", background: "#161B22", color: "#C9D1D9" };
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={modalBackdropVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          style={{
            position: "fixed", inset: 0, zIndex: 200,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "rgba(0,0,0,0.7)", padding: 16,
          }}
          onClick={onClose}>
          <motion.div
            variants={modalPanelVariants}
            onClick={e => e.stopPropagation()}
            style={{
              width: "100%", maxWidth: 680, maxHeight: "88vh",
              background: "#0D1117", border: "1px solid #30363D", borderRadius: 16,
              boxShadow: "0 24px 80px rgba(0,0,0,0.7)",
              display: "flex", flexDirection: "column",
            }}>
            <div style={{ padding: "18px 20px", borderBottom: "1px solid #21262D", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#E6EDF3" }}>📝 Notes: {problemName}</div>
              <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid #30363D", borderRadius: 8, color: "#8B949E", cursor: "pointer", padding: "4px 10px", fontSize: 13, lineHeight: 1.5 }}>✕</button>
            </div>
            <div style={{ padding: 20, flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", gap: 8 }}>
                <button onMouseDown={e => e.preventDefault()} onClick={toggleBold} style={{ ...toolBtn, fontWeight: 800 }}>B Bold</button>
                <button onMouseDown={e => e.preventDefault()} onClick={toggleHighlight} style={{ ...toolBtn, fontWeight: 700 }}>🖍 Highlight</button>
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
                <span style={{ fontSize: 12, color: "#484F58", fontFamily: "monospace" }}>{text.replace(/\*\*|\^\^/g, "").length} chars</span>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={onClose} style={{ padding: "10px 20px", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", border: "1px solid #21262D", background: "#161B22", color: "#8B949E" }}>Cancel</button>
                  <button onClick={() => { onSave(text); onClose(); }}
                    style={{ padding: "10px 24px", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", border: "1px solid #A78BFA40", background: "rgba(167,139,250,.12)", color: "#A78BFA" }}>
                    Save Notes
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// TESTCASE MODAL
// ════════════════════════════════════════════════════════════════════════════
function TestcaseModal({ isOpen, onClose, problem }) {
  const testcases = useMemo(() => getTestcases(problem), [problem]);
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).catch(() => {});
  };
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={modalBackdropVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          style={{
            position: "fixed", inset: 0, zIndex: 200,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "rgba(0,0,0,0.7)", padding: 16,
          }}
          onClick={onClose}>
          <motion.div
            variants={modalPanelVariants}
            onClick={e => e.stopPropagation()}
            style={{
              width: "100%", maxWidth: 640, maxHeight: "88vh",
              background: "#0D1117", border: "1px solid #30363D", borderRadius: 16,
              boxShadow: "0 24px 80px rgba(0,0,0,0.7)",
              display: "flex", flexDirection: "column",
            }}>
            <div style={{ padding: "18px 20px", borderBottom: "1px solid #21262D", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#E6EDF3" }}>🧪 Testcases: {problem.name}</div>
              <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid #30363D", borderRadius: 8, color: "#8B949E", cursor: "pointer", padding: "4px 10px", fontSize: 13, lineHeight: 1.5 }}>✕</button>
            </div>
            <div style={{ padding: 20, flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 14 }}>
              {testcases.map((tc, i) => (
                <div key={i} style={{ background: "#161B22", border: "1px solid #21262D", borderRadius: 12, padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#A78BFA", textTransform: "uppercase", letterSpacing: "0.06em" }}>Testcase {i + 1}</span>
                    <button onClick={() => copyToClipboard(`Input:
${tc.input}\n\nOutput:
${tc.output}\n\nExplanation:
${tc.explanation}`)}
                      style={{ fontSize: 11, color: "#8B949E", background: "rgba(255,255,255,0.05)", border: "1px solid #21262D", borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontWeight: 600 }}>
                      📋 Copy
                    </button>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 5, fontWeight: 600 }}>Input</div>
                    <pre style={{ margin: 0, background: "#0D1117", border: "1px solid #21262D", borderRadius: 8, padding: 12, color: "#E6EDF3", fontSize: 12, fontFamily: "'SF Mono', Monaco, 'Cascadia Code', monospace", overflowX: "auto", lineHeight: 1.5 }}>{tc.input}</pre>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 5, fontWeight: 600 }}>Output</div>
                    <pre style={{ margin: 0, background: "#0D1117", border: "1px solid #21262D", borderRadius: 8, padding: 12, color: "#3FB950", fontSize: 12, fontFamily: "'SF Mono', Monaco, 'Cascadia Code', monospace", overflowX: "auto", lineHeight: 1.5 }}>{tc.output}</pre>
                  </div>
                  {tc.explanation && (
                    <div>
                      <div style={{ fontSize: 10, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 5, fontWeight: 600 }}>Explanation</div>
                      <div style={{ fontSize: 12, color: "#C9D1D9", lineHeight: 1.5 }}>{tc.explanation}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PROBLEM DETAIL
// ════════════════════════════════════════════════════════════════════════════
function ProblemDetail({ problem, progress, onBack, onUpdate, onActivity }) {
  const pr = progress[problem.id] || {};
  const [status, setStatus] = useState(pr.status || "Not Started");
  const [timesSolved, setTimesSolved] = useState(pr.timesSolved || 0);
  const [tags, setTags] = useState(pr.mistakeTags || []);
  const [notes, setNotes] = useState(pr.notes || "");
  const [saved, setSaved] = useState(false);
  const [revCompleted, setRevCompleted] = useState(null);
  const [showNotes, setShowNotes] = useState(false);
  const [showTestcases, setShowTestcases] = useState(false);

  const STATUSES = ["Not Started", "Attempted", "Solved", "Revised"];
  const MTAGS = ["Logic Error", "Edge Case", "Time Complexity", "Space Complexity", "Syntax Error"];

  const handleSave = () => {
    const today = todayKey();
    const wasDone = ["Solved", "Revised"].includes(pr.status);
    const isDone = ["Solved", "Revised"].includes(status);
    let revisionHistory = pr.revisionHistory || [];
    let lastSolved = pr.lastSolved;
    if (isDone && !wasDone) {
      lastSolved = today;
      revisionHistory = buildRevisionHistory(today);
      onActivity(today, 1);
    } else if (!isDone) {
      revisionHistory = [];
    }
    onUpdate(problem.id, { status, timesSolved, mistakeTags: tags, notes, lastSolved, revisionHistory });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const markRevisionDone = (stage) => {
    const today = todayKey();
    const revisionHistory = (pr.revisionHistory || []).map(r => r.stage === stage ? { ...r, done: true, doneDate: today } : r);
    onUpdate(problem.id, { revisionHistory, lastRevised: today });
    onActivity(today, 1);
    setRevCompleted(stage);
    setTimeout(() => setRevCompleted(null), 2000);
  };

  const diffColor = DC(problem.difficulty);

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{ maxWidth: 560, margin: "0 auto", display: "flex", flexDirection: "column", gap: 14 }}>
      <button onClick={onBack} style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: "#8B949E", background: "none", border: "none", cursor: "pointer", padding: 0 }}>← Back</button>

      {/* ── Problem Header Card ── */}
      <Card style={{ borderLeft: `3px solid ${diffColor}`, position: "relative", overflow: "hidden" }}>
        {/* Subtle difficulty glow */}
        <div style={{ position: "absolute", top: 0, right: 0, width: "40%", height: "100%", background: `radial-gradient(circle at top right, ${diffColor}08, transparent 70%)`, pointerEvents: "none" }} />

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "flex-start", marginBottom: 8, position: "relative", zIndex: 1 }}>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: "#E6EDF3", flex: 1, margin: 0, lineHeight: 1.3 }}>{problem.name}</h1>
          <DiffBadge d={problem.difficulty} />
        </div>
        <div style={{ fontSize: 12, color: "#8B949E", marginBottom: 12, position: "relative", zIndex: 1 }}>{problem.subtopicTitle} · {problem.stepTitle}</div>

        {/* Action Row: Links + Compiler + Testcases + Notes */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", marginBottom: 10, position: "relative", zIndex: 1 }}>
          <LinkPills p={problem} />
          <a href="https://www.underratedcoder.com/compiler" target="_blank" rel="noopener noreferrer"
            style={{ color: "#58A6FF", border: "1px solid #58A6FF33", background: "#58A6FF12", padding: "3px 8px", borderRadius: 4, fontSize: 11, fontWeight: 700, textDecoration: "none", lineHeight: 1.6, display: "inline-flex", alignItems: "center", gap: 4, transition: "all .15s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "#58A6FF22"; e.currentTarget.style.borderColor = "#58A6FF55"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#58A6FF12"; e.currentTarget.style.borderColor = "#58A6FF33"; }}>
            💻 Compiler
          </a>
          <button onClick={() => setShowTestcases(true)}
            style={{ color: "#F59E0B", border: "1px solid #F59E0B33", background: "#F59E0B12", padding: "3px 8px", borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: "pointer", lineHeight: 1.6, display: "inline-flex", alignItems: "center", gap: 4, transition: "all .15s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "#F59E0B22"; e.currentTarget.style.borderColor = "#F59E0B55"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#F59E0B12"; e.currentTarget.style.borderColor = "#F59E0B33"; }}>
            🧪 Testcases
          </button>
          <button onClick={() => setShowNotes(true)}
            style={{ color: "#EC4899", border: "1px solid #EC489933", background: "#EC489912", padding: "3px 8px", borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: "pointer", lineHeight: 1.6, display: "inline-flex", alignItems: "center", gap: 4, transition: "all .15s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "#EC489922"; e.currentTarget.style.borderColor = "#EC489955"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#EC489912"; e.currentTarget.style.borderColor = "#EC489933"; }}>
            📝 Notes {notes?.trim() ? "· " + notes.trim().length + " chars" : ""}
          </button>
        </div>

        {problem.patternTags && problem.patternTags.length > 0 && <div style={{ position: "relative", zIndex: 1 }}><PatternTags tags={problem.patternTags} /></div>}
      </Card>

      {/* ── Status Card ── */}
      <Card>
        <SectionTitle>Status</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))", gap: 8 }}>
          {STATUSES.map(s => (
            <motion.button key={s} onClick={() => setStatus(s)}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.15 }}
              style={{ padding: "9px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", border: `1px solid ${status === s ? SC(s) + "60" : "#21262D"}`, background: status === s ? SB(s) : "#161B22", color: status === s ? SC(s) : "#8B949E", transition: "background 0.2s ease, border 0.2s ease, color 0.2s ease", whiteSpace: "nowrap" }}>
              {s}
            </motion.button>
          ))}
        </div>
      </Card>

      {/* ── Quick Stats: Times Solved + Last Revised ── */}
      <Card>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 140 }}>
            <div style={{ fontSize: 10, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8, fontWeight: 600 }}>Times Solved</div>
            <div style={{ display: "flex", gap: 8 }}>
              {[1, 2, 3, 4].map(n => (
                <button key={n} onClick={() => setTimesSolved(n)}
                  style={{ flex: 1, height: 36, borderRadius: 8, border: `1px solid ${timesSolved === n ? "#A78BFA60" : "#21262D"}`, background: timesSolved === n ? "rgba(167,139,250,.12)" : "#161B22", color: timesSolved === n ? "#A78BFA" : "#8B949E", fontSize: 13, fontFamily: "monospace", cursor: "pointer", fontWeight: 700, transition: "all .15s" }}>
                  {n === 4 ? "4+" : n}
                </button>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, minWidth: 140 }}>
            <div style={{ fontSize: 10, color: "#8B949E", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8, fontWeight: 600 }}>Last Revised</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: daysAgoColor(pr.lastRevised), padding: "7px 0" }}>{daysAgoLabel(pr.lastRevised)}</div>
          </div>
        </div>
      </Card>

      {/* ── Revision Schedule ── */}
      {(pr.revisionHistory || []).length > 0 && (
        <Card>
          <SectionTitle>Spaced Repetition Schedule</SectionTitle>
          {pr.revisionHistory.map(r => {
            const due = new Date(r.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" });
            const overdue = !r.done && r.dueDate <= todayKey();
            const justDone = revCompleted === r.stage;
            return (
              <motion.div key={r.stage}
                animate={{ background: justDone ? "rgba(63,185,80,0.12)" : "rgba(63,185,80,0)" }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", fontSize: 13, borderBottom: "1px solid #21262D" }}>
                <span style={{ color: "#8B949E" }}>Revision {r.stage} ({REVISION_OFFSETS[r.stage - 1]} days)</span>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={r.done ? "done" : "pending"}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, ease: [0.34, 1.2, 0.64, 1] }}
                      style={{ color: r.done ? "#3FB950" : overdue ? "#F85149" : "#A78BFA", fontFamily: "monospace", fontSize: 12, display: "inline-block" }}>
                      {r.done ? `Done ${new Date(r.doneDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}` : due}
                    </motion.span>
                  </AnimatePresence>
                  {!r.done && (
                    <motion.button onClick={() => markRevisionDone(r.stage)}
                      whileTap={{ scale: 0.93 }}
                      style={{ padding: "3px 9px", borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer", border: "1px solid #3FB95040", background: "rgba(63,185,80,.1)", color: "#3FB950" }}>
                      Mark Done
                    </motion.button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </Card>
      )}

      {/* ── Mistake Tags ── */}
      <Card>
        <SectionTitle>Mistake Tags</SectionTitle>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {MTAGS.map(tag => {
            const on = tags.includes(tag);
            return (
              <button key={tag} onClick={() => setTags(t => on ? t.filter(x => x !== tag) : [...t, tag])}
                style={{ padding: "5px 12px", borderRadius: 99, fontSize: 11, fontWeight: 600, cursor: "pointer", border: `1px solid ${on ? "#F8514960" : "#21262D"}`, background: on ? "rgba(248,81,73,.1)" : "#161B22", color: on ? "#F85149" : "#484F58", transition: "all .15s" }}>
                {tag}
              </button>
            );
          })}
        </div>
      </Card>

      {/* ── Save Button ── */}
      <motion.button
        onClick={handleSave}
        animate={saved ? { scale: [1, 1.03, 1] } : { scale: 1 }}
        transition={{ duration: 0.32, ease: [0.34, 1.2, 0.64, 1] }}
        style={{ padding: "12px 0", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", border: `1px solid ${saved ? "#3FB95040" : "#A78BFA40"}`, background: saved ? "rgba(63,185,80,.12)" : "rgba(167,139,250,.12)", color: saved ? "#3FB950" : "#A78BFA", transition: "background 0.25s ease, border 0.25s ease, color 0.25s ease" }}>
        {saved ? "✓ Saved" : "Save Progress"}
      </motion.button>

      {/* ── Modals ── */}
      <NotesModal
        isOpen={showNotes}
        onClose={() => setShowNotes(false)}
        problemName={problem.name}
        notes={notes}
        onSave={(text) => { setNotes(text); onUpdate(problem.id, { notes: text }); }}
      />
      <TestcaseModal
        isOpen={showTestcases}
        onClose={() => setShowTestcases(false)}
        problem={problem}
      />
    </motion.div>
  );
}
// ════════════════════════════════════════════════════════════════════════════
// DAILY STUDY PLANNER
// ════════════════════════════════════════════════════════════════════════════
const PLANNER_KEY = "dsa_daily_planner_v1";
function loadPlanner() { try { const s = localStorage.getItem(PLANNER_KEY); return s ? JSON.parse(s) : { tasks: [], history: [] }; } catch { return { tasks: [], history: [] }; } }
function savePlanner(data) { try { localStorage.setItem(PLANNER_KEY, JSON.stringify(data)); } catch {} }
function formatDate(iso) { const d = new Date(iso); return d.toLocaleDateString("en-US", { day: "numeric", month: "long" }); }

function DailyPlanner() {
  const todayISO = todayKey();
  const [data, setData] = useState(() => {
    const saved = loadPlanner();
    const carryForward = [], completedOld = [];
    (saved.tasks || []).forEach(t => {
      if (t.date === todayISO) carryForward.push(t);
      else if (t.done) completedOld.push({ ...t, movedOn: todayISO });
      else carryForward.push(t);
    });
    const history = [...(saved.history || []), ...completedOld].slice(-100);
    const newData = { tasks: carryForward, history };
    if (JSON.stringify(newData) !== JSON.stringify(saved)) savePlanner(newData);
    return newData;
  });
  const [input, setInput]       = useState("");
  const [filter, setFilter]     = useState("all");
  const [showHist, setShowHist] = useState(false);
  const inputRef = useRef(null);
  const persist = (next) => { setData(next); savePlanner(next); };

  function addTask() {
    const text = input.trim(); if (!text) return;
    persist({ ...data, tasks: [...data.tasks, { id: Date.now(), text, done: false, date: todayISO }] });
    setInput(""); inputRef.current?.focus();
  }
  function toggleTask(id) { persist({ ...data, tasks: data.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t) }); }
  function deleteTask(id) { persist({ ...data, tasks: data.tasks.filter(t => t.id !== id) }); }
  function clearCompleted() {
    const completed = data.tasks.filter(t => t.done).map(t => ({ ...t, movedOn: todayISO }));
    persist({ tasks: data.tasks.filter(t => !t.done), history: [...data.history, ...completed].slice(-100) });
  }

  const total = data.tasks.length;
  const done  = data.tasks.filter(t => t.done).length;
  const pct   = total ? Math.round((done / total) * 100) : 0;
  const isOverdue = t => t.date < todayISO && !t.done;

  const sorted = [...data.tasks]
    .filter(t => filter === "pending" ? !t.done : filter === "done" ? t.done : true)
    .sort((a, b) => {
      if (isOverdue(a) && !isOverdue(b)) return -1;
      if (!isOverdue(a) && isOverdue(b)) return 1;
      if (!a.done && b.done) return -1;
      if (a.done && !b.done) return 1;
      return a.id - b.id;
    });

  const cardBg = "rgba(255,255,255,0.04)", border = "1px solid rgba(255,255,255,0.08)";

  return (
    <motion.div variants={fadeSlideUp} initial="hidden" animate="show" style={{ maxWidth: 620, margin: "0 auto", padding: "8px 0" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 10 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#E6EDF3", letterSpacing: "-0.01em" }}>📅 Daily Study Planner</div>
          <div style={{ fontSize: 12, color: "#8B949E", marginTop: 3 }}>{new Date().toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div>
        </div>
        {data.history.length > 0 && (
          <button onClick={() => setShowHist(h => !h)}
            style={{ background: "rgba(255,255,255,0.05)", border, borderRadius: 10, color: "#8B949E", cursor: "pointer", fontSize: 12, fontWeight: 600, padding: "7px 14px" }}>
            {showHist ? "Hide History" : `History (${data.history.length})`}
          </button>
        )}
      </div>

      {total > 0 && (
        <div style={{ background: cardBg, border, borderRadius: 14, padding: "14px 18px", marginBottom: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#E6EDF3" }}>Today's Progress</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: done === total ? "#34d399" : "#A78BFA", fontFamily: "monospace" }}>{done} / {total} · {pct}%</span>
          </div>
          <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${pct}%`, background: done === total ? "linear-gradient(90deg,#34d399,#059669)" : "linear-gradient(90deg,#8b5cf6,#6366f1)", borderRadius: 3, transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)" }} />
          </div>
          {done === total && total > 0 && <div style={{ marginTop: 8, fontSize: 12, color: "#34d399", fontWeight: 600, textAlign: "center" }}>🎉 All tasks done! Great work today.</div>}
        </div>
      )}

      <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
        <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && addTask()}
          placeholder="Add a study task... (press Enter)"
          style={{ flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, color: "#E6EDF3", fontSize: 14, padding: "11px 16px", outline: "none" }} />
        <button onClick={addTask} style={{ background: "linear-gradient(135deg,#8b5cf6,#6366f1)", border: "none", borderRadius: 12, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 700, padding: "11px 20px" }}>+ Add</button>
      </div>

      {total > 0 && (
        <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 6 }}>
            {[["all","All"],["pending","Pending"],["done","Done"]].map(([val,lbl]) => (
              <button key={val} onClick={() => setFilter(val)}
                style={{ background: filter===val?"rgba(139,92,246,0.2)":"rgba(255,255,255,0.04)", border:`1px solid ${filter===val?"rgba(139,92,246,0.5)":"rgba(255,255,255,0.08)"}`, borderRadius:8, color:filter===val?"#c4b5fd":"#8B949E", cursor:"pointer", fontSize:12, fontWeight:600, padding:"5px 12px" }}>
                {lbl}
              </button>
            ))}
          </div>
          {done > 0 && (
            <button onClick={clearCompleted} style={{ background:"rgba(239,68,68,0.08)", border:"1px solid rgba(239,68,68,0.2)", borderRadius:8, color:"#fca5a5", cursor:"pointer", fontSize:12, fontWeight:600, padding:"5px 12px" }}>
              Clear Completed
            </button>
          )}
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {sorted.length === 0 && (
          <div style={{ background: cardBg, border, borderRadius: 14, padding: "36px 20px", textAlign: "center" }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>{filter==="done"?"✅":"📝"}</div>
            <div style={{ color: "#8B949E", fontSize: 14 }}>
              {filter==="done"?"No completed tasks yet.":filter==="pending"?"No pending tasks!":"No tasks yet. Add your first study task above."}
            </div>
          </div>
        )}
        <AnimatePresence>
          {sorted.map(task => {
            const overdue = isOverdue(task);
            return (
              <motion.div key={task.id} initial={{ opacity:0, y:-6 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, x:40 }} transition={{ duration:0.2 }}
                style={{ background: task.done?"rgba(52,211,153,0.05)":overdue?"rgba(239,68,68,0.05)":cardBg, border:`1px solid ${task.done?"rgba(52,211,153,0.2)":overdue?"rgba(239,68,68,0.25)":"rgba(255,255,255,0.08)"}`, borderRadius:12, padding:"13px 16px", display:"flex", alignItems:"center", gap:12 }}>
                <button onClick={() => toggleTask(task.id)}
                  style={{ width:22, height:22, borderRadius:6, border:`2px solid ${task.done?"#34d399":overdue?"#ef4444":"rgba(255,255,255,0.2)"}`, background:task.done?"rgba(52,211,153,0.2)":"transparent", cursor:"pointer", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  {task.done && <span style={{ color:"#34d399", fontSize:13, fontWeight:700 }}>✓</span>}
                </button>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:14, color:task.done?"#484F58":"#E6EDF3", textDecoration:task.done?"line-through":"none", wordBreak:"break-word" }}>{task.text}</div>
                  <div style={{ display:"flex", gap:6, marginTop:4, flexWrap:"wrap", alignItems:"center" }}>
                    {overdue && <span style={{ background:"rgba(239,68,68,0.15)", border:"1px solid rgba(239,68,68,0.35)", borderRadius:5, color:"#fca5a5", fontSize:10, fontWeight:700, padding:"2px 7px" }}>⚠ Due: {formatDate(task.date)}</span>}
                    {task.done && <span style={{ background:"rgba(52,211,153,0.12)", border:"1px solid rgba(52,211,153,0.25)", borderRadius:5, color:"#6ee7b7", fontSize:10, fontWeight:600, padding:"2px 7px" }}>✓ Done</span>}
                    {!overdue && !task.done && <span style={{ color:"#484F58", fontSize:10 }}>Added {formatDate(task.date)}</span>}
                  </div>
                </div>
                <button onClick={() => deleteTask(task.id)}
                  style={{ background:"none", border:"none", color:"#484F58", cursor:"pointer", fontSize:16, padding:"4px", borderRadius:6, flexShrink:0, lineHeight:1 }}
                  onMouseEnter={e => e.target.style.color="#fca5a5"} onMouseLeave={e => e.target.style.color="#484F58"}>✕</button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {showHist && data.history.length > 0 && (
        <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} style={{ marginTop:24 }}>
          <div style={{ fontSize:12, fontWeight:600, color:"#8B949E", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:10 }}>Completed History</div>
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            {[...data.history].reverse().map(t => (
              <div key={t.id+t.movedOn} style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:10, padding:"10px 14px", display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ color:"#34d399", fontSize:13 }}>✓</span>
                <span style={{ flex:1, color:"#484F58", fontSize:13, textDecoration:"line-through", wordBreak:"break-word" }}>{t.text}</span>
                <span style={{ color:"#30363D", fontSize:11, flexShrink:0 }}>{formatDate(t.movedOn||t.date)}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// CHALLENGE PLAN  (2 problems on weekdays, 3 on weekends — missed ones add days at the end)
// ════════════════════════════════════════════════════════════════════════════
const PLAN_START = "2026-11-17";
const PLAN_END = "2027-03-17";
const PLAN_WEEKDAY_TARGET = 2;
const PLAN_WEEKEND_TARGET = 3;

// Every day BEFORE this date is forgiven: no carry-over, no red "missed" outline.
// Today (Nov 29) also counts as complete. Carry-over starts fresh on this date.
// To clear a backlog again later, just change this date.
const PLAN_BACKLOG_RESET = "2026-11-30";

const planNextDay = (s) => {
  const d = new Date(s + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};
const planTargetFor = (s) => {
  const dow = new Date(s + "T00:00:00Z").getUTCDay(); // 0 = Sun, 6 = Sat
  return dow === 0 || dow === 6 ? PLAN_WEEKEND_TARGET : PLAN_WEEKDAY_TARGET;
};
const planLabel = (s) =>
  new Date(s + "T00:00:00Z").toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

const PLAN_DAYS = (() => {
  const out = [];
  for (let d = PLAN_START; d <= PLAN_END; d = planNextDay(d)) out.push({ date: d, target: planTargetFor(d) });
  return out;
})();
const PLAN_TOTAL = PLAN_DAYS.reduce((sum, d) => sum + d.target, 0);

// Order in which the plan picks problems (subtopic ids or step ids).
// BS, then Strings, then Array Hard. The rest follows in sheet order.
// PLAN_BACKLOG_TOPICS are NOT part of the daily picks: they are listed separately.
const PLAN_SEQUENCE = [
  "step4", // Binary Search
  "step5", // Strings
  "3.3",   // Arrays Hard
];
const PLAN_BACKLOG_TOPICS = ["3.1", "3.2"]; // Arrays Easy + Medium (unsolved ones)
const PLAN_ORDER = (() => {
  const rank = (p) => {
    if (PLAN_BACKLOG_TOPICS.includes(p.subtopicId)) return PLAN_SEQUENCE.length + 2; // very last
    const i = PLAN_SEQUENCE.findIndex(key => key === p.subtopicId || key === p.stepId);
    if (i !== -1) return i;
    return p.stepId === "step2" ? PLAN_SEQUENCE.length + 1 : PLAN_SEQUENCE.length;
  };
  return [...ALL_PROBLEMS].sort((a, b) => rank(a) - rank(b));
})();

const PLAN_SKIP_LS = "dsa_plan_skips_v1";
const loadPlanSkips = () => {
  try {
    const r = JSON.parse(localStorage.getItem(PLAN_SKIP_LS));
    return Array.isArray(r) ? r : [];
  } catch { return []; }
};
const savePlanSkips = (d) => { try { localStorage.setItem(PLAN_SKIP_LS, JSON.stringify(d)); } catch {} };

// One function that the Dashboard (card, heatmap, revisions), the topbar and the
// plan page all read from, so the numbers can never disagree with each other.
const computePlan = (progress, today = todayKey(), skippedDays = []) => {
  const isDone = (id) => ["Solved", "Revised"].includes(progress[id]?.status);
  const skippedSet = new Set(skippedDays);

  // problems solved per calendar date (uses the lastSolved date your tracker already saves)
  const solvedByDate = {};
  Object.values(progress).forEach(pr => {
    if (pr.lastSolved && ["Solved", "Revised"].includes(pr.status)) {
      solvedByDate[pr.lastSolved] = (solvedByDate[pr.lastSolved] || 0) + 1;
    }
  });

  const notStarted = today < PLAN_START;

  // Days before the reset date are forgiven, including today if today is before it
  const forgiven = today < PLAN_BACKLOG_RESET;

  // Build base schedule starting at PLAN_START; each skipped day gets target 0
  // and extends the plan by +1 day at the end.
  const cells = [];
  let plannedSum = 0;
  let d = PLAN_START;
  let guard = 0;
  while (plannedSum < PLAN_TOTAL && guard < 1000) {
    guard++;
    if (skippedSet.has(d)) {
      cells.push({ date: d, target: 0, done: solvedByDate[d] || 0, skipped: true });
    } else {
      const t = Math.min(planTargetFor(d), PLAN_TOTAL - plannedSum);
      cells.push({ date: d, target: t, done: solvedByDate[d] || 0, skipped: false });
      plannedSum += t;
    }
    d = planNextDay(d);
  }

  const baseEnd = cells[cells.length - 1].date;
  const addDay = (date, target, skipped = false) =>
    cells.push({ date, target, done: solvedByDate[date] || 0, skipped });

  // extra days that have already passed (only once we are beyond baseEnd)
  for (let cur = planNextDay(baseEnd); cur < today; cur = planNextDay(cur)) {
    addDay(cur, skippedSet.has(cur) ? 0 : planTargetFor(cur), skippedSet.has(cur));
  }

  let solvedSinceReset = 0, expectedSinceReset = 0;
  cells.forEach(c => {
    if (c.date >= PLAN_BACKLOG_RESET && c.date < today) {
      solvedSinceReset += c.done;
      if (c.date <= baseEnd) expectedSinceReset += c.target;
    }
  });

  // MISSED PROBLEMS: they are not added to today, they add days at the end
  const rawGap = solvedSinceReset - expectedSinceReset;   // >0 ahead, <0 behind
  const backlog = Math.max(0, -rawGap);
  const aheadBy = Math.max(0, rawGap);
  const todayBaseCell = cells.find(c => c.date === today);
  const todayBaseTarget = todayBaseCell ? todayBaseCell.target : 0;
  const bonusToday = today <= baseEnd ? Math.max(0, (solvedByDate[today] || 0) - todayBaseTarget) : 0;
  let left = Math.max(0, backlog - bonusToday);
  for (let cur = today > baseEnd ? today : planNextDay(baseEnd); left > 0 && guard < 2000; cur = planNextDay(cur)) {
    guard++;
    if (cur === today && todayBaseCell) continue;
    if (skippedSet.has(cur)) {
      if (cur >= today) addDay(cur, 0, true);
      continue;
    }
    const t = Math.min(planTargetFor(cur), left);
    addDay(cur, t, false);
    left -= t;
  }

  const end = cells[cells.length - 1].date;
  const finished = today > end;
  const active = !notStarted && !finished;
  const solvedInPlan = cells.reduce((sum, c) => sum + c.done, 0);

  const todayCell = cells.find(c => c.date === today) || null;
  const todaySkipped = !!(todayCell && todayCell.skipped);
  const todayDone = todayCell ? todayCell.done : 0;

  const baseTarget = todayCell ? todayCell.target : 0;

  // If today is before the reset date or skipped, today is treated as complete
  const todayTarget = (forgiven || todaySkipped) ? todayDone : baseTarget;
  const remainingToday = active ? Math.max(0, todayTarget - todayDone) : 0;

  // state per day — the Dashboard heatmap uses this to outline plan days
  cells.forEach(c => {
    if (c.skipped) c.state = "user-skipped";
    else if (c.date > today) c.state = "future";
    else if (c.date === today) c.state = (forgiven || c.done >= c.target) ? "met" : "today";
    else if (c.date < PLAN_BACKLOG_RESET) c.state = c.done >= c.target ? "met" : "skipped";
    else c.state = c.done >= c.target ? "met" : "missed";
  });

  // next unsolved problems in sheet order
  const suggestions = remainingToday > 0
    ? PLAN_ORDER.filter(p => !isDone(p.id)).slice(0, remainingToday)
    : [];

  // revisions due — the Dashboard's Revision Due Today section reads this
  const revDue = ALL_PROBLEMS.filter(p =>
    (progress[p.id]?.revisionHistory || []).some(r => !r.done && r.dueDate <= today)
  );

  // unsolved Array Easy / Medium problems, shown as a separate backlog list
  const backlogList = ALL_PROBLEMS.filter(p => PLAN_BACKLOG_TOPICS.includes(p.subtopicId) && !isDone(p.id));

  const daysLeft = cells.filter(c => c.date >= today).length;

  return {
    cells, todayCell, active, notStarted, finished, todaySkipped,
    baseTarget, backlog, aheadBy, todayTarget, todayDone, remainingToday,
    solvedInPlan, daysLeft, suggestions, revDue, end, backlogList,
  };
};

// Small card shown at the top of the Dashboard
function PlanDashboardCard({ plan, onNavigate, onToggleSkipToday }) {
  const paceText = plan.backlog > 0 ? `Behind by ${plan.backlog}` : plan.aheadBy > 0 ? `Ahead by ${plan.aheadBy}` : "On track";
  const paceColor = plan.backlog > 0 ? "#F85149" : plan.aheadBy > 0 ? "#3FB950" : "#A78BFA";

  return (
    <Card style={{ border: "1px solid rgba(167,139,250,0.25)", background: "rgba(167,139,250,0.04)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, gap: 8, flexWrap: "wrap" }}>
        <SectionTitle>🎯 Challenge Plan</SectionTitle>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {plan.active && (
            <button onClick={onToggleSkipToday}
              style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 6, cursor: "pointer",
                border: `1px solid ${plan.todaySkipped ? "#A78BFA50" : "#F59E0B50"}`,
                background: plan.todaySkipped ? "rgba(167,139,250,0.12)" : "rgba(245,158,11,0.12)",
                color: plan.todaySkipped ? "#A78BFA" : "#F59E0B" }}>
              {plan.todaySkipped ? "↩ Undo Skip" : "⏭ Skip Today (+1d)"}
            </button>
          )}
          <button onClick={() => onNavigate("plan")} style={{ fontSize: 12, color: "#A78BFA", background: "none", border: "none", cursor: "pointer" }}>Open Plan →</button>
        </div>
      </div>

      {plan.notStarted && <p style={{ fontSize: 13, color: "#C9D1D9", margin: 0 }}>Starts on <b>{planLabel(PLAN_START)}</b> — {PLAN_WEEKDAY_TARGET}/day on weekdays, {PLAN_WEEKEND_TARGET}/day on weekends.</p>}
      {plan.finished && <p style={{ fontSize: 13, color: "#C9D1D9", margin: 0 }}>Plan finished — you solved <b>{plan.solvedInPlan}</b> of {PLAN_TOTAL} planned problems. 🎉</p>}

      {plan.active && (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 13, color: "#C9D1D9" }}>
              {plan.todaySkipped ? (
                <span style={{ color: "#F59E0B" }}>⏭ Today skipped — rescheduled to tomorrow (+1 day)</span>
              ) : (
                <>
                  Today's target
                  {plan.backlog > 0 && <span style={{ color: "#F59E0B" }}> · {plan.backlog} missed, moved to extra days</span>}
                </>
              )}
            </span>
            <span style={{ fontSize: 13, fontFamily: "monospace", color: "#A78BFA", whiteSpace: "nowrap" }}>
              {plan.todaySkipped ? "Skipped" : `${plan.todayDone} / ${plan.todayTarget}`}
            </span>
          </div>
          <ProgressBar value={plan.todayDone} max={Math.max(1, plan.todayTarget)} color={plan.todaySkipped ? "#F59E0B" : plan.remainingToday === 0 ? "#3FB950" : "#A78BFA"} height={6} animate />

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
            {[
              { label: "Pace", val: paceText, color: paceColor },
              { label: "Plan solved", val: `${plan.solvedInPlan}/${PLAN_TOTAL}`, color: "#3FB950" },
              { label: "Days left", val: plan.daysLeft, color: "#58A6FF" },
            ].map(s => (
              <div key={s.label} style={{ flex: "1 1 100px", textAlign: "center", padding: "8px 6px", background: "#161B22", borderRadius: 8, border: "1px solid #21262D" }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: s.color, fontFamily: "monospace" }}>{s.val}</div>
                <div style={{ fontSize: 10, color: "#8B949E", marginTop: 3, textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  );
}

// The plan page itself is only about the daily target. Streak, heatmap and
// revisions live on the Dashboard and read from computePlan().
function ChallengePlan({ progress, onSelectProblem, onNavigate, planSkips, onToggleSkipToday }) {
  const today = todayKey();
  const plan = useMemo(() => computePlan(progress, today, planSkips), [progress, today, planSkips]);
  const solvedTotal = ALL_PROBLEMS.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;

  const statusText = plan.notStarted ? "Not started" : plan.finished ? "Finished" : plan.backlog > 0 ? `Behind by ${plan.backlog}` : plan.aheadBy > 0 ? `Ahead by ${plan.aheadBy}` : "On track";
  const statusColor = plan.notStarted || plan.finished ? "#8B949E" : plan.backlog > 0 ? "#F85149" : plan.aheadBy > 0 ? "#3FB950" : "#A78BFA";

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#E6EDF3", marginBottom: 4 }}>🎯 Challenge Plan</h2>
        <p style={{ fontSize: 13, color: "#8B949E" }}>
          {planLabel(PLAN_START)} → {planLabel(plan.end)} · {PLAN_WEEKDAY_TARGET}/day on weekdays, {PLAN_WEEKEND_TARGET}/day on weekends · {PLAN_TOTAL} problems total
        </p>
      </div>

      {/* Today */}
      <Card>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, gap: 8, flexWrap: "wrap" }}>
          <SectionTitle>Today</SectionTitle>
          {plan.active && (
            <button onClick={onToggleSkipToday}
              style={{
                padding: "6px 12px", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer",
                border: `1px solid ${plan.todaySkipped ? "#A78BFA50" : "#F59E0B50"}`,
                background: plan.todaySkipped ? "rgba(167,139,250,0.12)" : "rgba(245,158,11,0.12)",
                color: plan.todaySkipped ? "#A78BFA" : "#F59E0B",
              }}>
              {plan.todaySkipped ? "↩ Undo Skip Today" : "⏭ Skip Today (+1 Day)"}
            </button>
          )}
        </div>
        {plan.notStarted && <p style={{ fontSize: 13, color: "#C9D1D9", margin: 0 }}>Your plan starts on <b>{planLabel(PLAN_START)}</b>. Get ready! 💪</p>}
        {plan.finished && <p style={{ fontSize: 13, color: "#C9D1D9", margin: 0 }}>The plan has finished. You solved <b>{plan.solvedInPlan}</b> of {PLAN_TOTAL} planned problems. 🎉</p>}

        {plan.active && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: "#C9D1D9" }}>
                {planLabel(today)} · {plan.todaySkipped ? "Skipped (moved to tomorrow)" : `normal target ${plan.baseTarget}`}
              </span>
              <span style={{ fontSize: 13, fontFamily: "monospace", color: "#A78BFA" }}>
                {plan.todaySkipped ? "Skipped" : `${plan.todayDone} / ${plan.todayTarget}`}
              </span>
            </div>
            <ProgressBar value={plan.todayDone} max={Math.max(1, plan.todayTarget)} color={plan.todaySkipped ? "#F59E0B" : plan.remainingToday === 0 ? "#3FB950" : "#A78BFA"} height={6} animate />

            {plan.todaySkipped && (
              <div style={{ marginTop: 12, background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 8, padding: "10px 12px", fontSize: 12, color: "#F59E0B" }}>
                ⏭ Today is skipped due to workload. Today's problems are rescheduled to tomorrow and +1 day was added to your plan (new end: {planLabel(plan.end)}).
              </div>
            )}

            {plan.backlog > 0 && (
              <div style={{ marginTop: 12, background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 8, padding: "10px 12px", fontSize: 12, color: "#F59E0B" }}>
                ⚠ {plan.backlog} problem{plan.backlog === 1 ? "" : "s"} missed earlier. Your plan now ends on {planLabel(plan.end)}.
              </div>
            )}

            {plan.todaySkipped ? null : plan.suggestions.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 14 }}>
                <div style={{ fontSize: 12, color: "#8B949E" }}>Up next from your sheet:</div>
                {plan.suggestions.map(p => (
                  <div key={p.id} onClick={() => onSelectProblem(p)}
                    style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "#161B22", borderRadius: 8, border: "1px solid #21262D", cursor: "pointer" }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, color: "#C9D1D9", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: "#8B949E", marginTop: 2 }}>{p.subtopicTitle}</div>
                    </div>
                    <DiffBadge d={p.difficulty} />
                    <LinkPills p={p} />
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: 13, color: "#3FB950", marginTop: 12, marginBottom: 0 }}>✓ Today's target is done. Anything extra is a bonus and reduces your extra days!</p>
            )}
          </>
        )}
      </Card>

      {/* Array backlog */}
      {plan.backlogList.length > 0 && (
        <Card>
          <SectionTitle>📌 Array Backlog ({plan.backlogList.length})</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 280, overflowY: "auto" }}>
            {plan.backlogList.map(p => (
              <div key={p.id} onClick={() => onSelectProblem(p)}
                style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "#161B22", borderRadius: 8, border: "1px solid #21262D", cursor: "pointer", flexShrink: 0 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, color: "#C9D1D9", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: "#8B949E", marginTop: 2 }}>{p.subtopicTitle}</div>
                </div>
                <DiffBadge d={p.difficulty} />
                <LinkPills p={p} />
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Stats strip */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {[
          { val: `${plan.solvedInPlan}/${PLAN_TOTAL}`, label: "Solved in plan", color: "#3FB950" },
          { val: statusText, label: "Pace", color: statusColor },
          { val: solvedTotal, label: "Total solved", color: "#58A6FF" },
          { val: plan.daysLeft, label: "Days left", color: "#58A6FF" },
        ].map(s => (
          <Card key={s.label} style={{ flex: "1 1 120px", textAlign: "center", padding: "14px 12px" }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: s.color, fontFamily: "monospace" }}>{s.val}</div>
            <div style={{ fontSize: 11, color: "#8B949E", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
          </Card>
        ))}
      </div>

      <div style={{ fontSize: 12, color: "#8B949E", textAlign: "center" }}>
        Your streak, activity heatmap and revisions due are on the{" "}
        <button onClick={() => onNavigate("dashboard")} style={{ color: "#A78BFA", background: "none", border: "none", cursor: "pointer", fontSize: 12, padding: 0 }}>Dashboard →</button>
      </div>
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PYTHON 30-DAY PLAN  (unfinished items carry over to the next day)
// ════════════════════════════════════════════════════════════════════════════
const PY_PLAYLIST_ID = "PLKnIA16_Rmvb1RYR-iTA_hzckhdONtSW4";
const PY_REPO = "https://github.com/campusx-official/100-days-of-python-programming";
// Optional exact links: videoNumber: "YouTube video ID" (the part after v= in the URL)
const PY_VIDEO_IDS = {};
const pyVideoUrl = (n) => PY_VIDEO_IDS[n]
  ? `https://www.youtube.com/watch?v=${PY_VIDEO_IDS[n]}&list=${PY_PLAYLIST_ID}`
  : `https://www.youtube.com/playlist?list=${PY_PLAYLIST_ID}&playnext=1&index=${n}`;

// [videos, title, minutes, task]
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
    if (s?.start && s.done) {
      return { start: s.start, done: s.done, skipped: Array.isArray(s.skipped) ? s.skipped : [] };
    }
  } catch {}
  return { start: todayKey(), done: {}, skipped: [] }; // done: { itemId: date ticked }
};

function PythonPlan() {
  const [data, setData] = useState(loadPyPlan);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => { try { localStorage.setItem(PY_LS, JSON.stringify(data)); } catch {} }, [data]);

  const today = todayKey();
  const skipped = data.skipped || [];
  const todaySkipped = skipped.includes(today);

  // Map Day 1..30 onto calendar dates starting from data.start, jumping over skipped dates
  const dayDates = useMemo(() => {
    const skippedSet = new Set(skipped);
    const map = {};
    let cur = data.start;
    let guard = 0;
    for (let i = 0; i < PY_DAYS.length && guard < 1000; guard++) {
      if (!skippedSet.has(cur)) {
        map[PY_DAYS[i].day] = cur;
        i++;
      }
      cur = planNextDay(cur);
    }
    return map;
  }, [data.start, skipped]);

  const dateOf = (d) => dayDates[d.day];
  const endDate = dayDates[PY_DAYS[PY_DAYS.length - 1].day];
  const canSkipToday = today >= data.start && (today <= endDate || todaySkipped);

  const completed = PY_DAYS.filter(d => d.items.every(i => data.done[i.id])).length;
  // today's items + everything unfinished from earlier days (hidden when today is skipped)
  const queue = todaySkipped
    ? []
    : PY_DAYS.filter(d => dateOf(d) <= today)
        .map(d => ({ ...d, items: d.items.filter(i => dateOf(d) === today || !data.done[i.id] || data.done[i.id] === today) }))
        .filter(d => d.items.length);
  const left = queue.reduce((n, d) => n + d.items.filter(i => !data.done[i.id]).length, 0);

  const toggle = (id) => setData(prev => {
    const done = { ...prev.done };
    if (done[id]) delete done[id]; else done[id] = todayKey();
    return { ...prev, done };
  });
  const toggleSkipToday = () => setData(prev => {
    const cur = prev.skipped || [];
    const next = cur.includes(today) ? cur.filter(d => d !== today) : [...cur, today];
    return { ...prev, skipped: next };
  });
  const reset = () => { if (window.confirm("Reset Python plan progress and restart from today?")) setData({ start: todayKey(), done: {}, skipped: [] }); };

  const linkStyle = { padding: "6px 12px", borderRadius: 8, fontSize: 12, fontWeight: 700, border: "1px solid #A78BFA40", background: "rgba(167,139,250,.12)", color: "#A78BFA" };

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
          <div key={i.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderTop: "1px solid #21262D" }}>
            <label style={{ flex: 1, display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 13, color: data.done[i.id] ? "#8B949E" : "#C9D1D9", textDecoration: data.done[i.id] ? "line-through" : "none" }}>
              <input type="checkbox" checked={!!data.done[i.id]} onChange={() => toggle(i.id)} style={{ width: 17, height: 17, flexShrink: 0, accentColor: "#3FB950" }} />
              {i.text}
            </label>
            {i.video && <a href={pyVideoUrl(i.video)} target="_blank" rel="noopener noreferrer" style={linkStyle}>Watch</a>}
          </div>
        ))}
      </Card>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 820, width: "100%", margin: "0 auto" }}>
      <Card>
        <SectionTitle>🐍 30-Day Python Plan · CampusX</SectionTitle>
        <div style={{ fontSize: 13, color: "#C9D1D9", marginBottom: 8 }}>
          {completed}/30 days completed ({Math.round((completed / 30) * 100)}%) · {today < data.start ? `starts ${planLabel(data.start)}` : todaySkipped ? "today skipped (resumes tomorrow)" : `${left} item${left === 1 ? "" : "s"} left today`} · ends {planLabel(endDate)}
        </div>
        <ProgressBar value={completed} max={30} color="#A78BFA" height={6} />
        <div style={{ fontSize: 12, color: "#8B949E", margin: "10px 0" }}>
          35 videos · about 13h 24m · 4 days of extra practice topics{skipped.length > 0 ? ` · ${skipped.length} day${skipped.length === 1 ? "" : "s"} skipped` : ""}
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <a href={`https://www.youtube.com/playlist?list=${PY_PLAYLIST_ID}`} target="_blank" rel="noopener noreferrer" style={linkStyle}>Playlist</a>
          <a href={PY_REPO} target="_blank" rel="noopener noreferrer" style={linkStyle}>GitHub</a>
          {canSkipToday && (
            <button onClick={toggleSkipToday} style={{
              ...linkStyle, cursor: "pointer",
              borderColor: todaySkipped ? "#A78BFA50" : "#F59E0B50",
              background: todaySkipped ? "rgba(167,139,250,.12)" : "rgba(245,158,11,.12)",
              color: todaySkipped ? "#A78BFA" : "#F59E0B",
            }}>
              {todaySkipped ? "↩ Undo Skip Today" : "⏭ Skip Today (+1 Day)"}
            </button>
          )}
          <button onClick={() => setShowAll(v => !v)} style={{ ...linkStyle, cursor: "pointer" }}>{showAll ? "Show today" : "Show all 30 days"}</button>
          <button onClick={reset} style={{ ...linkStyle, cursor: "pointer", color: "#8B949E", borderColor: "#21262D", background: "#161B22" }}>Reset</button>
          <label style={{ fontSize: 12, color: "#8B949E" }}>
            Start date{" "}
            <input type="date" value={data.start} onChange={e => e.target.value && setData(p => ({ ...p, start: e.target.value }))}
              style={{ background: "#161B22", border: "1px solid #21262D", borderRadius: 6, color: "#C9D1D9", padding: "4px 8px", colorScheme: "dark" }} />
          </label>
        </div>
      </Card>
      {!showAll && todaySkipped && (
        <Card style={{ borderLeft: "3px solid #F59E0B", background: "rgba(245,158,11,0.06)" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#F59E0B", marginBottom: 4 }}>⏭ Today is skipped</div>
          <div style={{ fontSize: 13, color: "#C9D1D9" }}>
            Today's Python tasks have been rescheduled to tomorrow, and +1 day was added to your schedule (new end date: <b>{planLabel(endDate)}</b>).
          </div>
        </Card>
      )}
      {(showAll ? PY_DAYS : queue).map(renderDay)}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// NAV
// ════════════════════════════════════════════════════════════════════════════
const NAV = [
  { id: "dashboard", label: "Dashboard",     icon: "⬡" },
  { id: "roadmap",   label: "A2Z Roadmap",   icon: "◈" },
  { id: "problems",  label: "Problems",       icon: "≡" },
  { id: "practice",  label: "🎲 Practice",   icon: "" },
  { id: "planner",   label: "📅 Daily Planner", icon: "" },
  { id: "plan",      label: "🎯 Challenge Plan", icon: "" },
  { id: "python",    label: "🐍 Python Plan", icon: "" },
];

// ════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [selected, setSelected] = useState(null);
  const [progress, setProgress] = useState(load);
  const [activity, setActivity] = useState(loadActivity);
  const [restores, setRestores] = useState(loadRestores);
  const [planSkips, setPlanSkips] = useState(loadPlanSkips);
  const [practice, setPractice] = useState(loadPractice);
  const [settings, setSettings] = useState(loadSettings);
  const [profile, setProfile] = useState(loadProfile);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => { save(progress); }, [progress]);
  useEffect(() => { saveActivity(activity); }, [activity]);
  useEffect(() => { saveRestores(restores); }, [restores]);
  useEffect(() => { savePlanSkips(planSkips); }, [planSkips]);
  useEffect(() => { savePractice(practice); }, [practice]);
  useEffect(() => { saveSettings(settings); }, [settings]);
  useEffect(() => { saveProfile(profile); }, [profile]);

  const updateProgress = (id, data) => setProgress(p => ({ ...p, [id]: { ...(p[id] || {}), ...data } }));
  const bumpActivityState = (dateKey, by = 1) => setActivity(a => bumpActivity(a, dateKey, by));
  const setDailyGoal = (n) => setSettings(s => ({ ...s, dailyGoal: Math.max(1, Math.min(50, n)) }));
  const navigate = (p) => { setPage(p); setSelected(null); setSidebarOpen(false); };

  const togglePlanSkipToday = () => {
    const today = todayKey();
    setPlanSkips(prev => prev.includes(today) ? prev.filter(d => d !== today) : [...prev, today]);
  };

  const restoreStreak = () => {
    const { canRestore, missed } = getRestoreInfo(activity, restores);
    if (!canRestore) return;
    setRestores(r => [...r, ...missed.map(date => ({ date, usedOn: todayKey() }))]);
  };

  const startQuickPractice = () => {
    const questions = generatePracticeSet(progress, { topic: "Any", difficulties: ["Any"], sources: [...STATUS_SOURCES], count: 5 });
    setPractice({ questionIds: questions.map(q => q.id), completed: {}, createdAt: todayKey(), filters: { topic: "Any", diffs: ["Any"], sources: [...STATUS_SOURCES], count: 5 } });
    navigate("practice");
  };

  const handleImport = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.progress) setProgress(data.progress);
        if (data.activity) setActivity(data.activity);
        if (Array.isArray(data.restores)) setRestores(data.restores);
        if (Array.isArray(data.planSkips)) setPlanSkips(data.planSkips);
      } catch { alert("Invalid backup file."); }
    };
    reader.readAsText(file);
  };

  const solved = ALL_PROBLEMS.filter(p => ["Solved", "Revised"].includes(progress[p.id]?.status)).length;
  const total = ALL_PROBLEMS.length;
  const plan = useMemo(() => computePlan(progress, todayKey(), planSkips), [progress, planSkips]);
  const activePage = selected ? null : page;

  const initials = profile.name ? profile.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2) : "?";

  const SidebarContent = () => (
    <>
      {/* Logo / header — clickable to open profile */}
      <button onClick={() => { setProfileOpen(true); setSidebarOpen(false); }}
        style={{ width: "100%", padding: "16px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "none", border: "none", borderBottom: "1px solid #21262D", cursor: "pointer", textAlign: "left" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Avatar */}
          <div style={{
            width: 34, height: 34, borderRadius: 9, flexShrink: 0,
            background: `linear-gradient(135deg, ${profile.avatarColor}, ${profile.avatarColor}88)`,
            border: `1px solid ${profile.avatarColor}50`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, fontWeight: 800, color: "#fff",
            boxShadow: `0 0 10px ${profile.avatarColor}30`,
          }}>
            {initials}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#E6EDF3", lineHeight: 1.3 }}>A2Z Revision Hub</div>
            <div style={{ fontSize: 10, color: "#8B949E" }}>Personal DSA Journey</div>
          </div>
        </div>
        <span style={{ color: "#484F58", fontSize: 10 }}>→</span>
      </button>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 3, position: "relative" }}>
        {NAV.map(({ id, label }) => {
          const active = activePage === id;
          return (
            <motion.button key={id} onClick={() => navigate(id)}
              whileHover={!active ? { x: 2 } : {}}
              transition={{ duration: 0.15, ease: "easeOut" }}
              style={{
                width: "100%", display: "flex", alignItems: "center", gap: 10,
                padding: "10px 12px 10px 10px", borderRadius: 7,
                position: "relative",
                color: active ? "#C4B5FD" : "#8B949E",
                border: "none",
                cursor: "pointer", fontSize: 14, fontWeight: active ? 600 : 400,
                textAlign: "left",
                background: "transparent",
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.color = "#C9D1D9"; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.color = "#8B949E"; }}>
              {active && (
                <motion.div
                  layoutId="sidebar-active-pill"
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: "absolute", inset: 0, borderRadius: 7,
                    background: "rgba(167,139,250,.15)",
                    borderLeft: "3px solid #A78BFA",
                    zIndex: 0,
                  }}
                />
              )}
              <span style={{ position: "relative", zIndex: 1, width: 7, height: 7, borderRadius: "50%", flexShrink: 0, background: active ? "#A78BFA" : "transparent", border: active ? "none" : "1px solid #484F58" }} />
              <span style={{ position: "relative", zIndex: 1 }}>{label}</span>
            </motion.button>
          );
        })}
      </nav>

      {/* Stats footer */}
      <div style={{ padding: "14px 16px", borderTop: "1px solid #21262D", flexShrink: 0 }}>
        <div style={{ fontSize: 11, color: "#8B949E", marginBottom: 4 }}>Overall Progress</div>
        <div style={{ fontSize: 14, fontFamily: "monospace", color: "#E6EDF3", marginBottom: 6 }}>
          <span style={{ color: "#3FB950", fontWeight: 700 }}>{solved}</span>
          <span style={{ color: "#484F58" }}> / {total}</span>
        </div>
        <ProgressBar value={solved} max={total} color="#A78BFA" height={3} />
      </div>
    </>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", width: "100%", background: "#010409", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#E6EDF3" }}>
      <style>{`
        * { box-sizing:border-box; margin:0; padding:0; }
        html, body, #root { background:#010409; min-height:100vh; width:100%; }
        ::-webkit-scrollbar{width:5px;height:5px}
        ::-webkit-scrollbar-track{background:#0D1117}
        ::-webkit-scrollbar-thumb{background:#30363D;border-radius:3px}
        select option{background:#161B22;color:#E6EDF3}
        pre{white-space:pre-wrap;word-break:break-word;margin:0}
        a{text-decoration:none}
        button{font-family:inherit}
        input,textarea,select{font-family:inherit}
        .sidebar-desktop{display:flex}
        .main-offset{margin-left:210px}
        @media (max-width:700px){
          .sidebar-desktop{display:none!important}
          .main-offset{margin-left:0!important}
          .hamburger{display:flex!important}
          .two-col{grid-template-columns:1fr!important}
          .social-grid{grid-template-columns:1fr!important}
        }
        @media (prefers-reduced-motion:reduce){
          *{transition:none!important;animation:none!important}
        }
      `}</style>

      {/* Profile Modal */}
      <ProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        progress={progress}
        activity={activity}
        restores={restores}
        profile={profile}
        onSaveProfile={(p) => { setProfile(p); saveProfile(p); }}
      />

      {/* Desktop Sidebar */}
      <aside className="sidebar-desktop" style={{ width: 210, background: "#0D1117", borderRight: "1px solid #21262D", flexDirection: "column", flexShrink: 0, position: "fixed", top: 0, left: 0, height: "100vh", zIndex: 30, overflowY: "auto" }}>
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <>
          <div onClick={() => setSidebarOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.65)", zIndex: 40 }} />
          <aside style={{ position: "fixed", top: 0, left: 0, width: 220, height: "100vh", background: "#0D1117", borderRight: "1px solid #21262D", display: "flex", flexDirection: "column", zIndex: 50, overflowY: "auto", boxShadow: "4px 0 20px rgba(0,0,0,.5)" }}>
            <div style={{ display: "flex", justifyContent: "flex-end", padding: "12px 12px 0" }}>
              <button onClick={() => setSidebarOpen(false)} style={{ background: "none", border: "1px solid #21262D", borderRadius: 6, color: "#8B949E", cursor: "pointer", padding: "4px 10px", fontSize: 14 }}>✕</button>
            </div>
            <SidebarContent />
          </aside>
        </>
      )}

      {/* Main content */}
      <div className="main-offset" style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "#010409", minHeight: "100vh" }}>
        {/* Topbar */}
        <header style={{ position: "sticky", top: 0, zIndex: 10, background: "rgba(1,4,9,.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid #21262D", padding: "11px 16px", display: "flex", alignItems: "center", gap: 12 }}>
          <button className="hamburger" onClick={() => setSidebarOpen(true)}
            style={{ display: "none", alignItems: "center", justifyContent: "center", background: "none", border: "1px solid #21262D", borderRadius: 6, color: "#8B949E", cursor: "pointer", padding: "5px 8px", fontSize: 16, lineHeight: 1 }}>
            ☰
          </button>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#E6EDF3", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {selected ? selected.name : NAV.find(n => n.id === page)?.label}
          </span>
          {plan.active && (
            <button onClick={() => navigate("plan")} title="Today's Challenge Plan"
              style={{ padding: "4px 10px", borderRadius: 8, fontSize: 12, fontWeight: 700, fontFamily: "monospace", cursor: "pointer", flexShrink: 0,
                border: `1px solid ${plan.todaySkipped ? "#F59E0B50" : plan.remainingToday === 0 ? "#3FB95050" : "#A78BFA50"}`,
                background: plan.todaySkipped ? "rgba(245,158,11,.12)" : plan.remainingToday === 0 ? "rgba(63,185,80,.12)" : "rgba(167,139,250,.12)",
                color: plan.todaySkipped ? "#F59E0B" : plan.remainingToday === 0 ? "#3FB950" : "#A78BFA" }}>
              {plan.todaySkipped ? "⏭ Skipped" : `🎯 ${plan.todayDone}/${plan.todayTarget}`}
            </button>
          )}
          {/* Profile button in topbar */}
          <button onClick={() => setProfileOpen(true)}
            style={{ width: 32, height: 32, borderRadius: 8, background: `${profile.avatarColor}18`, border: `1px solid ${profile.avatarColor}40`, color: "#E6EDF3", fontSize: 11, fontWeight: 800, cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {initials}
          </button>
          <span style={{ fontSize: 12, color: "#8B949E", fontFamily: "monospace", flexShrink: 0 }}>
            <span style={{ color: "#3FB950" }}>{solved}</span>
            <span style={{ color: "#484F58" }}> / {total}</span>
          </span>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
          {selected
            ? <ProblemDetail problem={selected} progress={progress} onBack={() => setSelected(null)} onUpdate={updateProgress} onActivity={bumpActivityState} />
            : page === "dashboard" ? <Dashboard progress={progress} activity={activity} restores={restores} onRestore={restoreStreak} settings={settings} onSetDailyGoal={setDailyGoal} onNavigate={navigate} onImport={handleImport} onSelectProblem={p => setSelected(p)} onQuickPractice={startQuickPractice} planSkips={planSkips} onToggleSkipToday={togglePlanSkipToday} />
              : page === "roadmap" ? <Roadmap progress={progress} onSelectProblem={p => setSelected(p)} />
                : page === "problems" ? <ProblemList progress={progress} onSelect={p => setSelected(p)} />
                  : page === "practice" ? <PracticeMode progress={progress} practice={practice} setPractice={setPractice} onSelectProblem={p => setSelected(p)} />
                    : page === "planner" ? <DailyPlanner />
                    : page === "python" ? <PythonPlan />
                    : page === "plan" ? <ChallengePlan progress={progress} onSelectProblem={p => setSelected(p)} onNavigate={navigate} planSkips={planSkips} onToggleSkipToday={togglePlanSkipToday} />
                    : null
          }
        </main>
      </div>
    </div>
  );
}
