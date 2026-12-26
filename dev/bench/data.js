window.BENCHMARK_DATA = {
  "lastUpdate": 1798260099909,
  "repoUrl": "https://github.com/PauloDuarte43/repomix",
  "entries": {
    "Repomix Performance": [
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de4c6e8a8002bd962ff605733a931e4c0387f614",
          "message": "Merge pull request #2191 from yamadashy/renovate/root-non-major-dependencies\n\nfix(deps): update root non-major dependencies",
          "timestamp": "2026-12-26T13:03:09+09:00",
          "tree_id": "c96267bbdf509d80773ba78f6e29171f44f3102f",
          "url": "https://github.com/PauloDuarte43/repomix/commit/de4c6e8a8002bd962ff605733a931e4c0387f614"
        },
        "date": 1798260099687,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 809,
            "range": "±111",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 755ms, Q3: 866ms\nAll times: 694, 710, 735, 738, 740, 742, 752, 755, 768, 772, 774, 776, 783, 791, 799, 809, 818, 822, 832, 834, 846, 852, 866, 884, 996, 999, 1029, 1063, 1128, 1182ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (macOS)",
            "value": 2829,
            "range": "±512",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 2624ms, Q3: 3136ms\nAll times: 2422, 2455, 2520, 2522, 2540, 2589, 2608, 2624, 2645, 2668, 2696, 2707, 2770, 2806, 2825, 2829, 2922, 2970, 2979, 3015, 3074, 3090, 3136, 3150, 3174, 3245, 3334, 3346, 3376, 3789ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (macOS)",
            "value": 825,
            "range": "±172",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 774ms, Q3: 946ms\nAll times: 652, 668, 676, 723, 748, 751, 763, 774, 775, 779, 781, 788, 804, 811, 818, 825, 837, 840, 876, 879, 891, 891, 946, 966, 975, 993, 1023, 1038, 1048, 1270ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (macOS)",
            "value": 661,
            "range": "±109",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 627ms, Q3: 736ms\nAll times: 531, 543, 556, 566, 569, 600, 625, 627, 628, 635, 648, 653, 654, 656, 658, 661, 664, 665, 670, 680, 683, 715, 736, 744, 750, 789, 791, 816, 871, 883ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.82 (Node median 809ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (macOS)",
            "value": 2440,
            "range": "±213",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 2305ms, Q3: 2518ms\nAll times: 2001, 2217, 2232, 2252, 2271, 2285, 2294, 2305, 2346, 2355, 2389, 2404, 2423, 2431, 2440, 2440, 2457, 2466, 2474, 2481, 2509, 2514, 2518, 2618, 2666, 2677, 2696, 2752, 2856, 2879ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.86 (Node median 2829ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 529,
            "range": "±12",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 523ms, Q3: 535ms\nAll times: 508, 520, 521, 522, 523, 523, 525, 526, 526, 526, 529, 531, 533, 533, 534, 535, 541, 555, 573, 581ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (Linux)",
            "value": 2620,
            "range": "±54",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2604ms, Q3: 2658ms\nAll times: 2579, 2581, 2597, 2599, 2600, 2604, 2605, 2615, 2619, 2619, 2620, 2620, 2621, 2635, 2646, 2658, 2659, 2678, 2691, 3225ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (Linux)",
            "value": 558,
            "range": "±14",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 553ms, Q3: 567ms\nAll times: 548, 549, 549, 549, 553, 553, 554, 555, 556, 556, 558, 560, 562, 562, 563, 567, 595, 595, 599, 601ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (Linux)",
            "value": 464,
            "range": "±15",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 459ms, Q3: 474ms\nAll times: 448, 453, 454, 459, 459, 459, 460, 462, 463, 464, 464, 466, 467, 470, 473, 474, 478, 478, 501, 507ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.88 (Node median 529ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Linux)",
            "value": 1823,
            "range": "±72",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1770ms, Q3: 1842ms\nAll times: 1623, 1640, 1663, 1741, 1764, 1770, 1795, 1798, 1812, 1814, 1823, 1827, 1829, 1839, 1841, 1842, 1868, 1873, 1927, 1952ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.70 (Node median 2620ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 784,
            "range": "±20",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 777ms, Q3: 797ms\nAll times: 766, 772, 773, 776, 776, 777, 778, 779, 782, 782, 784, 784, 785, 786, 789, 797, 804, 809, 812, 857ms\nRunner: AMD EPYC 9V74 80-Core Processor                 x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (Windows)",
            "value": 2895,
            "range": "±133",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2857ms, Q3: 2990ms\nAll times: 2765, 2839, 2841, 2844, 2857, 2857, 2858, 2869, 2873, 2880, 2895, 2897, 2903, 2910, 2919, 2990, 2993, 2995, 3215, 3448ms\nRunner: AMD EPYC 9V74 80-Core Processor                 x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (Windows)",
            "value": 802,
            "range": "±27",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 793ms, Q3: 820ms\nAll times: 785, 786, 788, 791, 791, 793, 794, 796, 797, 797, 802, 803, 803, 804, 808, 820, 836, 880, 939, 956ms\nRunner: AMD EPYC 9V74 80-Core Processor                 x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (Windows)",
            "value": 720,
            "range": "±35",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 709ms, Q3: 744ms\nAll times: 705, 706, 707, 709, 709, 709, 711, 712, 718, 719, 720, 724, 728, 730, 740, 744, 756, 815, 827, 924ms\nRunner: AMD EPYC 9V74 80-Core Processor                 x4\nRuntime: bun 1.5.0\nBun/Node: 0.92 (Node median 784ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Windows)",
            "value": 2125,
            "range": "±47",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2111ms, Q3: 2158ms\nAll times: 1927, 1936, 1937, 1984, 2099, 2111, 2111, 2114, 2117, 2121, 2125, 2128, 2136, 2137, 2153, 2158, 2181, 2254, 2551, 2612ms\nRunner: AMD EPYC 9V74 80-Core Processor                 x4\nRuntime: bun 1.5.0\nBun/Node: 0.73 (Node median 2895ms on the same runner)"
          }
        ]
      }
    ]
  }
}