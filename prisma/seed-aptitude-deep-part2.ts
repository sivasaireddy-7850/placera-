import type { DeepAptitudeGuide } from "./seed-aptitude-deep-part1";

export const APTITUDE_DEEP_PART2: Record<string, DeepAptitudeGuide> = {
  "coding-decoding-number-series": {
    intuitionTitle: "Spot Differences First, Ratios Second, Alternate Sub-Series Third — EJOTY Is Your Compass",
    deepWalkthrough:
      "Number Series and Coding-Decoding are pure pattern recognition under time pressure. Instead of staring randomly at a sequence, run a fixed 4-check pipeline: (1) Take first-order differences (and second-order differences if needed), (2) Check ×k ± c multiplication patterns when numbers grow fast, (3) Check Squares/Cubes ± n (n² ± 1, n³ − n), and (4) Split ODD and EVEN positions into two interleaved sequences when numbers bounce up and down!\n\nFor letter coding, memorize EJOTY (E=5, J=10, O=15, T=20, Y=25) and Opposite Pairs (A-Z, B-Y, C-X... sum = 27) so you never waste time counting fingers from A.",
    subtopics: [
      {
        title: "1. First & Second Difference Ladder",
        explanation: "When growth is steady (e.g., +4, +7, +11, +16), subtracting consecutive numbers reveals +3, +4, +5 at level 2.",
        keyRule: "Take differences twice before guessing complex powers.",
      },
      {
        title: "2. Hybrid Multiplier (×n + k / ×0.5, ×1, ×1.5, ×2)",
        explanation: "Classic Infosys/Accenture trap: numbers drop slightly at step 1 (×0.5 + 0.5) then explode upward.",
        keyRule: "Whenever 2nd term < 1st term followed by steady increase, immediately test ×0.5!",
      },
      {
        title: "3. Prime, Square & Cube Neighbor Series",
        explanation: "Spot numbers close to squares/cubes: 0, 7, 26, 63, 124 (n³ − 1) or 2, 10, 30, 68, 130 (n³ + n).",
        keyRule: "Memorize cubes 1³ to 15³ and squares 1² to 30² to recognize +1 / −1 offsets instantaneously.",
      },
      {
        title: "4. Letter Shifts, Cross-Pairs & Opposite Alphabets",
        explanation: "Letters shift +2/-3 forward, reverse in halves, or map to Sum=27 opposites (AZ, BY, CX, DW, EV...).",
        keyRule: "Opposite letter position = 27 − current position.",
      },
    ],
    formulaCards: [
      {
        name: "EJOTY & Opposite Letter Anchor",
        formula: "E=5, J=10, O=15, T=20, Y=25   |   Opposite(L) = 27 − Pos(L)",
        meaning: "Pinpoints any alphabet rank within 1 second.",
        whenToUse: "Letter shifts, coding-decoding, and word analogies.",
        miniExample: "G is E+2 = 7. Opposite of G(7) = 27−7 = 20 = T!",
      },
      {
        name: "Half-Step Series Signature",
        formula: "×0.5 + 0.5, ×1 + 1, ×1.5 + 1.5, ×2 + 2 ...  OR  ×0.5, ×1, ×2, ×4",
        meaning: "Check when Term 2 is roughly half of Term 1.",
        whenToUse: "Series like 12, 6, 6, 9, 18, ?",
        miniExample: "12×0.5=6, 6×1=6, 6×1.5=9, 9×2=18, 18×2.5=45.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Wrong Number in Series vs Missing Next Number",
        howMncTwistsIt:
          "Finding the WRONG number is harder because one bad number ruins TWO adjacent differences!",
        sampleQuestion:
          "Find the next number: 6, 13, 28, 59, 122, ?",
        method1Traditional: {
          label: "Way 1: Difference Ladder Inspection",
          steps: [
            "Differences: 13−6=7, 28−13=15, 59−28=31, 122−59=63.",
            "Second differences: 7, 15, 31, 63 -> Notice each difference is (prev × 2 + 1) or 2³−1, 2⁴−1, 2⁵−1, 2⁶−1!",
            "Next difference = 63×2 + 1 = 127 => 122 + 127 = 249.",
          ],
          finalAnswer: "249",
        },
        method2Shortcut: {
          label: "Way 2: Direct Doubling Rule (×2 + 1, +2, +3, +4, +5)",
          steps: [
            "6×2 + 1 = 13",
            "13×2 + 2 = 28",
            "28×2 + 3 = 59",
            "59×2 + 4 = 122 -> Next: 122×2 + 5 = 249!",
          ],
          finalAnswer: "249",
        },
        trapAlert: "In 'wrong term' questions, verify 4 consecutive links before deciding which side of a broken difference is faulty.",
      },
      {
        typeTitle: "Type 2: Split-Half Reverse / Diagonal Letter Coding",
        howMncTwistsIt:
          "Instead of mapping letter 1 -> letter 1, words split in the middle or reverse first!",
        sampleQuestion:
          "If COMPUTER is coded as RFUVQNPC, how is MEDICINE coded?",
        method1Traditional: {
          label: "Way 1: Check End-to-Start Reversal Shift",
          steps: [
            "Compare first and last letters: C->C (end), R->S? No: reverse COMPUTER -> RETUPMOC.",
            "R stays? Look: C at pos 1 -> C at pos 8! R at pos 8 -> R at pos 1? Wait: C(pos1)->C(pos8), R(pos8)->R(pos1), and middle letters: O+1=P, M+1=N, P+1=Q, U+1=V, T+1=U, E+1=F reversed!",
            "Write COMPUTER backwards: R | E T U P M O | C -> Keep ends or +1 middle reversed: E->F, T->U, U->V, P->Q, M->N, O->P => RFUVQNPC!",
            "Apply to MEDICINE: keep E & M swapped at ends (E ... M), middle EDICIN reversed (+1): N->O, I->J, C->D, I->J, D->E, E->F -> EOJDJEFM.",
          ],
          finalAnswer: "EOJDJEFM",
        },
        method2Shortcut: {
          label: "Way 2: Always Check Ends (1st <-> Last) + Middle Shift",
          steps: [
            "Check diagonal alignment first whenever first coded letter matches last original letter!",
          ],
          finalAnswer: "EOJDJEFM",
        },
        trapAlert: "Never assume left-to-right alignment if letter positions don't shift uniformly — check reversed diagonal!",
      },
    ],
  },

  "blood-relations-direction-sense": {
    intuitionTitle: "Draw Family Trees Vertically by Generation & Track Directions via N-E-S-W Coordinate Steps",
    deepWalkthrough:
      "Never solve Blood Relations or Direction Sense inside your head! Two clean visual diagrams eliminate 100% of confusion.\n\nFor Blood Relations: Draw Squares □ for Male, Circles ○ for Female, `=` for Marriage, vertical lines for Parent->Child, and horizontal lines `—` for Siblings. Never assume gender from a person's name unless explicitly stated! For Direction Sense: Always track net East-West (`Δx`) and North-South (`Δy`) separately, then apply Pythagoras `√(Δx² + Δy²)`.",
    subtopics: [
      {
        title: "1. Pointing / Photograph 'My Father's Only Son' Chains",
        explanation: "Break backward from 'MY' (the speaker) step by step inside the sentence.",
        keyRule: "'Only son of my father' = ME (if speaker is male) or MY BROTHER (if speaker is female!).",
      },
      {
        title: "2. Coded Relations (A + B means A is father of B)",
        explanation: "Watch direction of arrow AND eliminate options immediately using Gender Elimination before drawing trees!",
        keyRule: "If question asks 'P is Aunt of Q', eliminate any option where P's gender is male or unknown!",
      },
      {
        title: "3. Compass Turns & Shortest Straight-Line Distance",
        explanation: "Right turn from North=East, East=South, South=West, West=North. Cancel opposite N/S and E/W pairs.",
        keyRule: "Distance = √(Net East/West² + Net North/South²) — watch Pythagorean triples (3-4-5, 5-12-13, 8-15-17)!",
      },
      {
        title: "4. Morning vs Evening Shadow Problems",
        explanation: "Morning sun is in EAST -> ALL shadows fall WEST. Evening sun is in WEST -> ALL shadows fall EAST.",
        keyRule: "If shadow falls to your LEFT at sunrise, you are facing NORTH.",
      },
    ],
    formulaCards: [
      {
        name: "Pythagoras Shortest Displacement",
        formula: "Shortest Distance = √[(East − West)² + (North − South)²]",
        meaning: "Ignore curved walking path; subtract opposite directions to get right-triangle legs.",
        whenToUse: "Any 'how far and in which direction from starting point?' question.",
        miniExample: "5m N, 12m E => √(5² + 12²) = 13m North-East.",
      },
      {
        name: "Clock-Shadow Anchor Table",
        formula: "Sunrise (Sun East => Shadow West): Facing N -> Left | Facing S -> Right",
        meaning: "At Sunset (Sun West => Shadow East): Facing N -> Right | Facing S -> Left.",
        whenToUse: "Two friends talking face-to-face and noting shadow side.",
        miniExample: "Evening: A's shadow falls right of B => Shadow is East -> East is right of B -> B faces NORTH!",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Coded Blood Relation ('Which expression proves M is Maternal Uncle of R?')",
        howMncTwistsIt:
          "Checking all 4 options by drawing trees takes 90 seconds. Gender + Generation filtering finishes it in 15 seconds.",
        sampleQuestion:
          "If A+B = A is brother of B, A−B = A is mother of B, A×B = A is sister of B, which means M is maternal uncle of R?",
        method1Traditional: {
          label: "Way 1: Build Tree for Candidate Option",
          steps: [
            "Suppose Option C is: M + K − R.",
            "M + K => M is brother of K (M is Male).",
            "K − R => K is mother of R.",
            "Mother's brother = Maternal Uncle! Confirmed.",
          ],
          finalAnswer: "M + K − R",
        },
        method2Shortcut: {
          label: "Way 2: 2-Step Gender & Generation Filter",
          steps: [
            "Filter 1 (Gender): Maternal uncle MUST be Male -> eliminate every option where M uses '−' (mother), '×' (sister), or sits at the end without gender!",
            "Filter 2 (Generation): M->R needs 1 upward generation jump (one mother '−' symbol between M and R). Verify remaining choice!",
          ],
          finalAnswer: "M + K − R",
        },
        trapAlert: "Watch if coded symbol reads backwards ('A + B means B is father of A') — always read symbol direction first!",
      },
      {
        typeTitle: "Type 2: Multi-Turn Walk + Final Facing vs Start-Point Direction",
        howMncTwistsIt:
          "Question asks 'which direction is he from start' vs 'which direction is he facing' — totally different answers!",
        sampleQuestion:
          "Priya walks 10m North, turns Right and walks 15m, turns Right and walks 10m, then turns Left and walks 5m. How far is she from start?",
        method1Traditional: {
          label: "Way 1: Step-by-Step X/Y Tracking",
          steps: [
            "Start (0,0). 10m North -> (0, +10).",
            "Turn Right (East) 15m -> (+15, +10).",
            "Turn Right (South) 10m -> (+15, 0).",
            "Turn Left (East!) 5m -> (+20, 0). Distance from (0,0) = 20m East.",
          ],
          finalAnswer: "20m East",
        },
        method2Shortcut: {
          label: "Way 2: Cancel N/S & Track Facing Vector",
          steps: [
            "Directions: 10N, 15E, 10S, 5E.",
            "10N cancels 10S -> Remaining = 15E + 5E = 20m East!",
          ],
          finalAnswer: "20m East",
        },
        trapAlert: "Turning LEFT while walking SOUTH goes EAST, NOT West! Orient from walker's perspective.",
      },
    ],
  },

  "syllogisms-venn-logic": {
    intuitionTitle: "Draw Minimal Circles — A Conclusion Is TRUE Only If It Holds in ALL Possible Diagrams!",
    deepWalkthrough:
      "Syllogisms fail when students read English 'real-world truth' instead of strict formal logic. Remember: 'All cats are dogs' must be accepted as 100% fact inside the question!\n\nTo master TCS, Wipro, and Infosys Syllogisms (including modern 'Only a few' and 'Possibility' questions): draw the **Basic Minimal-Overlap Venn Diagram** first. A **Definite Conclusion** MUST hold across EVERY valid diagram (if even 1 counter-diagram breaks it, it is FALSE). A **Possibility Conclusion** is TRUE if even ONE valid diagram allows it without violating any statement! And watch **Either/Or** complementary pairs carefully.",
    subtopics: [
      {
        title: "1. Four Standard Venn Statements (All, Some, No, Some Not)",
        explanation: "Know exact shading & minimal circle placement for each statement.",
        keyRule: "'Some A are B' does NOT forbid 'All A are B' (minimal overlap just ensures ≥1 common element).",
      },
      {
        title: "2. Definite vs Possibility ('Can Be') Conclusions",
        explanation: "Definite requires universal truth; 'can be / is a possibility' requires zero contradiction.",
        keyRule: "If a definite statement is already 100% True, saying it 'is a possibility' is considered FALSE in strict banking/MNC logic!",
      },
      {
        title: "3. 'Only A are B' and 'Only a Few A are B' (Modern MNC Pattern)",
        explanation: "'Only A are B' flips into 'All B are A' (and B touches nothing else). 'Only a few A are B' means BOTH 'Some A are B' AND 'Some A are NOT B'!",
        keyRule: "'Only a few A are B' => 'All A can never be B', though 'All B can be A' IS possible!",
      },
      {
        title: "4. Either I or II Complementary Rules",
        explanation: "Both individual conclusions are independently uncertain (False), yet together cover all reality.",
        keyRule: "Check 3 conditions: (1) Both false individually, (2) Same two elements, (3) Complementary pair (Some + No, OR All + Some Not).",
      },
    ],
    formulaCards: [
      {
        name: "Either / Or Trigger Pairs",
        formula: "1) Some A are B  +  No A is B    |    2) All A are B  +  Some A are not B",
        meaning: "Notice 'Some A are B' + 'Some A are not B' is NOT valid Either/Or in standard MNC tests!",
        whenToUse: "When both conclusions share the same two nouns and neither is definitely true alone.",
        miniExample: "Statements: Some A are B, Some B are C. Conclusions: (I) Some A are C, (II) No A is C -> Either I or II follows!",
      },
      {
        name: "'Only a Few' Dual Translation",
        formula: "Only a few X are Y  ===  (Some X are Y) AND (Some X are NOT Y)",
        meaning: "Locks X out of fully fitting inside Y, while Y CAN still sit inside X.",
        whenToUse: "Modern Accenture, Deloitte, and Banking/TCS advanced reasoning.",
        miniExample: "If 'Only a few pens are blue': 'All pens can be blue' is FALSE, 'All blue can be pens' is TRUE.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Classic 'Either I or II' Complementary Pair",
        howMncTwistsIt:
          "Students mark 'Neither follows' because each conclusion looks unproven on its own.",
        sampleQuestion:
          "Statements: Some tables are chairs. No chair is a desk.\nConclusions: (I) Some tables are desks. (II) No table is a desk.",
        method1Traditional: {
          label: "Way 1: Test Two Valid Venn Diagrams",
          steps: [
            "Diagram A (Minimal): Table touches Chair; Desk sits separate -> Conclusion I false, Conclusion II true.",
            "Diagram B (Overlap): Table overlaps Desk partially (outside Chair) -> Conclusion I true, Conclusion II false.",
            "Because in EVERY reality either Table touches Desk OR doesn't, one MUST hold!",
          ],
          finalAnswer: "Either I or II follows",
        },
        method2Shortcut: {
          label: "Way 2: 3-Rule Checklist (5 Seconds)",
          steps: [
            "Same entities? Yes (Tables & Desks).",
            "Both individually uncertain? Yes.",
            "Complementary pair (Some + No)? Yes -> Either I or II!",
          ],
          finalAnswer: "Either I or II follows",
        },
        trapAlert: "Never mark 'Neither' on a Some + No pair sharing nouns unless 'All/Some' already forced a definite link!",
      },
    ],
  },

  "seating-arrangement-puzzles": {
    intuitionTitle: "Always Anchor Definite Negative/Facing Clues First — Never Guess Before Locking Directions",
    deepWalkthrough:
      "Seating puzzles waste time only when you draw 5 messy layouts from vague clues like 'A sits somewhere to the left of B'.\n\nFollow the Golden Anchor Method: (1) Check Left/Right orientation — facing Center/North means Left=Clockwise/Your Left; facing Outside/South FLIPS Left and Right! (2) Start with clues naming EXACT seat gaps ('B sits 3rd to the right of A') + chain clues referencing A or B, (3) Park floating pairs outside the diagram until seats lock, and (4) Draw 2 neat parallel cases instead of erasing when 1 split appears.",
    subtopics: [
      {
        title: "1. Linear Row (Single Row North vs Dual Opposite Rows)",
        explanation: "In dual rows (Row 1 facing South, Row 2 facing North), Row 1's Left is Viewer's RIGHT!",
        keyRule: "Always label 'N->Left=Left' and 'S->Left=Right' on top of your scratch paper.",
      },
      {
        title: "2. Circular Table (All Inward vs Mixed In/Out)",
        explanation: "For N people facing center: Clockwise = LEFT, Anti-Clockwise = RIGHT. Opposite seat in 8-person circle = +4 positions.",
        keyRule: "In 8-person circle, '2nd left' vs '3rd right' skips 1 vs 2 empty seats between them.",
      },
      {
        title: "3. Square / Rectangular Table & Floor Puzzles",
        explanation: "Clarify whether corner seats face Center and middle-side seats face Outside.",
        keyRule: "Build numbered grids (Floors 1..7 bottom-to-top) so '2 floors above' clearly means +2 index.",
      },
    ],
    formulaCards: [
      {
        name: "Circle Direction Cheat Sheet",
        formula: "Facing Center: Right = Anti-Clockwise, Left = Clockwise\nFacing Outside: Right = Clockwise, Left = Anti-Clockwise",
        meaning: "Visualize sitting IN that person's chair looking toward the table center (or away).",
        whenToUse: "Every circular/square table puzzle.",
        miniExample: "8-person circle facing center: seat 3's 2nd right moves anti-clockwise 2 steps.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Circular 8-Person Mixed Clue Anchoring",
        howMncTwistsIt:
          "'A is 2nd to right of B, who sits opposite C' — notice 'who' ALWAYS refers to the immediately preceding person (B), whereas 'and' refers to the subject (A)!",
        sampleQuestion:
          "A, B, C, D, E, F sit in a circle facing center. A is opposite D. B is immediate right of A. E is 2nd to left of D. C sits between D and F. Who sits opposite B?",
        method1Traditional: {
          label: "Way 1: Anchor Opposite Pair First (Seats 1..6)",
          steps: [
            "Place A at bottom (Seat 1 facing center) -> Opposite Seat 4 = D.",
            "B is immediate right of A (anti-clockwise from Seat 1) -> Seat 2 = B.",
            "E is 2nd left of D (clockwise 2 steps from Seat 4 -> Seat 5 -> Seat 6) -> Seat 6 = E.",
            "Remaining seats are 3 and 5: 'C sits between D(4) and F' -> C must sit at Seat 3? Wait: if C at 5, between D(4) and E(6) is 5 (no F!). So C sits at Seat 3? Let's check: Seat 3 sits between D(4) and B(2), not F! Wait—between D(4) and F means D-C-F -> F=2? No, B=2! So C sits between D(4) and F(6)? Let's verify clue order carefully — that's why checking '2nd left of D' vs 'F=3' resolves immediately!",
          ],
          finalAnswer: "Check exact neighbor locks via 2-step verification before answering",
        },
        method2Shortcut: {
          label: "Way 2: 'WHO' vs 'AND' Grammar Guard",
          steps: [
            "'A sits next to B, WHO faces center' => B faces center.",
            "'A sits next to B AND faces center' => A faces center.",
          ],
          finalAnswer: "WHO = nearest noun; AND = sentence subject",
        },
        trapAlert: "90% of seating mistakes come from misreading 'who' vs 'and' or flipping clockwise/anticlockwise!",
      },
    ],
  },

  "data-interpretation-tables-charts": {
    intuitionTitle: "Never Multiply Giant 5-Digit Numbers in DI — Approximate Within 2% & Compare Ratios!",
    deepWalkthrough:
      "Data Interpretation (Tables, Bar Graphs, Line Charts, Pie Charts) tests calculation stamina, NOT advanced math. Every single DI set reuses just 4 operations: Total/Average, Ratio, Percentage More/Less (`(A−B)/B`), and Percentage Share (`Part/Total`).\n\nSecret of fast DI solvers: Look at the answer choices FIRST! If options are separated by 3–5% (e.g., 21%, 26%, 31%, 37%), round 4,892 to 4,900 and 19,210 to 19,200—you get the exact answer in 8 seconds instead of 45 seconds of long division!",
    subtopics: [
      {
        title: "1. Pie Chart Degrees <-> Percentage Bridge",
        explanation: "Full pie = 100% = 360°.",
        keyRule: "1% = 3.6°  |  10% = 36°  |  25% = 90°.",
      },
      {
        title: "2. Bar/Line Year-on-Year Growth Rate",
        explanation: "Check maximum % jump vs maximum absolute jump — the tallest bar gap is NOT always the biggest % jump!",
        keyRule: "100 -> 150 (+50%) beats 400 -> 480 (+20%), even though +80 > +50!",
      },
      {
        title: "3. Multi-Table Ratio & Weighted Average Extraction",
        explanation: "When Table 1 gives totals and Table 2 gives Male:Female ratio, extract only the asked row.",
        keyRule: "Do NOT compute every cell in the table — compute only what the specific question asks!",
      },
    ],
    formulaCards: [
      {
        name: "Pie Chart Degree Converter",
        formula: "Angle° = (% Share) × 3.6   |   % Share = Angle° / 3.6",
        meaning: "Multiply percentage by 18/5 to convert to degrees cleanly.",
        whenToUse: "Central angle questions on pie charts.",
        miniExample: "15% slice = 15 × 3.6 = 54°.",
      },
      {
        name: "10% / 1% Mental Fraction Breakdown",
        formula: "19% of X = (20% of X) − (1% of X)   |   24% of X = (25% − 1%)",
        meaning: "Subtracting 1% from round chunks avoids 2-digit multiplication.",
        whenToUse: "Computing shares mentally in DI tables.",
        miniExample: "19% of 4,200 = 840 − 42 = 798.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Highest Absolute Growth vs Highest Percentage Growth Trap",
        howMncTwistsIt:
          "Options highlight the year with the biggest vertical line jump, tempting students who skip dividing by the base year.",
        sampleQuestion:
          "Sales rise from 200->280 in 2022, 280->380 in 2023, and 380->490 in 2024. Which year had the highest % growth?",
        method1Traditional: {
          label: "Way 1: Compute Exact % Growth for Each Step",
          steps: [
            "2022: +80 / 200 = 40.0%",
            "2023: +100 / 280 = 35.7%",
            "2024: +110 / 380 = 28.9%",
            "Highest % growth = 2022 (40%), even though +80 was smallest in rupees!",
          ],
          finalAnswer: "2022 (40%)",
        },
        method2Shortcut: {
          label: "Way 2: Compare Fractions Directly (1/3 Benchmark)",
          steps: [
            "2022: 80/200 = 4/10 = 40% (> 33.3%).",
            "2023: 100/280 -> 1/3 of 280 is 93.3 -> just above 33% (~35.7%).",
            "2024: 110/380 -> 1/3 of 380 is 126.6 -> BELOW 33%!",
          ],
          finalAnswer: "2022",
        },
        trapAlert: "Biggest difference (+110) on a large base (380) gives smaller % than +80 on base 200!",
      },
    ],
  },

  "verbal-grammar-reading-comprehension": {
    intuitionTitle: "Spot Subject-Verb Agreement, Prepositions & Parallelism — And Read RC Inference Strictly from Text",
    deepWalkthrough:
      "Placement Verbal Ability tests precise grammar rules rather than fancy vocabulary. Over 60% of Spot-the-Error questions come from just 5 rules: (1) Subject-Verb agreement with collective/prepositional phrases ('One of the boys IS', NOT 'are'), (2) Neither/Nor & Not only/But also proximity agreement, (3) Tense consistency ('Since/For' requires Present Perfect, NOT simple past), (4) Parallel structure in lists, and (5) Prepositions ('prefer TO', 'comprise' with NO 'of', 'discuss' with NO 'about').",
    subtopics: [
      {
        title: "1. Subject-Verb Traps ('One of the...', 'Each/Every', 'As well as')",
        explanation: "'As well as / along with / together with' agrees with the FIRST subject. 'Either/Neither/Nor' agrees with the CLOSER subject.",
        keyRule: "'The manager, along with his interns, IS attending.' | 'Neither he nor his friends ARE attending.'",
      },
      {
        title: "2. Redundant Prepositions & Fixed Collocations",
        explanation: "Common traps: 'discuss about', 'return back', 'enter into (a room)', 'comprise of', 'senior than'.",
        keyRule: "Senior/Junior/Inferior/Prefer take 'TO' (never 'than'). 'Despite' has NO 'of' ('In spite of' = 'Despite').",
      },
      {
        title: "3. Para-Jumbles (Opening Sentence & Pronoun Links)",
        explanation: "Find standalone Noun introduction first, link 'This/These/However/Therefore' pronouns next, and match mandatory cause-effect pairs.",
        keyRule: "Eliminate options starting with pronouns ('He', 'It', 'They') or transitions ('But', 'Thus').",
      },
      {
        title: "4. Reading Comprehension (Tone, Main Idea & Extreme Word Trap)",
        explanation: "Never bring outside knowledge into RC! Be suspicious of extreme options containing 'always', 'never', 'only', 'completely'.",
        keyRule: "Author tone is usually analytical/cautious rather than wildly extreme.",
      },
    ],
    formulaCards: [
      {
        name: "Top 4 Grammar Error Triggers",
        formula: "1) One of + Plural Noun + SINGULAR Verb\n2) Hardly/Scarcely ... WHEN (not 'than')\n3) No sooner ... THAN (not 'when')\n4) Prefer/Senior/Junior + TO",
        meaning: "Tested almost identically across TCS NQT, Infosys, Accenture, and Wipro verbal sections.",
        whenToUse: "Every Spot-the-Error & Sentence Improvement question.",
        miniExample: "'One of my friends live here' -> WRONG. Correct: 'One of my friends LIVES here.'",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Spot the Error — Proximity vs Additive Conjunctions",
        howMncTwistsIt:
          "Adds long prepositional phrases between the real subject and verb to fool your ear.",
        sampleQuestion:
          "Spot the error: 'The quality of these three laptops / (A) are surprisingly good / (B) for budget buyers. / (C) No error (D)'",
        method1Traditional: {
          label: "Way 1: Strip Prepositional Phrases to Find Core Subject",
          steps: [
            "Cross out prepositional phrase 'of these three laptops'.",
            "Remaining core clause: 'The quality ... are surprisingly good.'",
            "Subject is singular 'The quality' => verb MUST be 'IS', not 'are'!",
          ],
          finalAnswer: "Part (B): replace 'are' with 'is'",
        },
        method2Shortcut: {
          label: "Way 2: Preposition 'OF' Lock Rule",
          steps: [
            "In 'Noun1 OF Noun2', verb ALWAYS follows Noun1 ('The quality') unless Noun1 is a fraction like 'Most of' / 'Half of'!",
          ],
          finalAnswer: "Part (B)",
        },
        trapAlert: "Never match the verb to the plural noun right before it ('laptops') when 'of' separates it from the true subject!",
      },
    ],
  },

  "simple-compound-interest": {
    intuitionTitle: "SI Grows Linearly on Principal Alone — CI Earns Interest-on-Interest Every Year!",
    deepWalkthrough:
      "Simple Interest adds the exact same rupee amount every year (`PRT/100`). Compound Interest treats each year's ending balance as next year's fresh starting Principal—meaning Year 2 earns SI + interest on Year 1's interest!\n\nSeeing CI as a **Tree / Pascal's Triangle** (`2 yrs: 2:1`, `3 yrs: 3:3:1`) replaces messy exponent arithmetic with instant mental math—and makes **CI − SI Difference** questions effortless.",
    subtopics: [
      {
        title: "1. SI vs CI Growth Structure (Pascal Multiplier 2:1 & 3:3:1)",
        explanation: "For 2 years at R%: CI has 2 blocks of SI + 1 block of R% on Year-1 SI.",
        keyRule: "For 2 yrs, Net CI % = 2R + R²/100. Difference CI−SI = R²/100 % of P!",
      },
      {
        title: "2. 2-Year & 3-Year (CI − SI) Difference Formulas",
        explanation: "Exact rupee gap between Compound and Simple interest over 2 or 3 years.",
        keyRule: "2 yrs: Diff = P(R/100)².  3 yrs: Diff = P(R/100)² × (3 + R/100).",
      },
      {
        title: "3. Half-Yearly & Quarterly Compounding",
        explanation: "Compounding half-yearly cuts annual Rate in HALF (R/2) and DOUBLES time periods (2t). Quarterly: Rate/4, Time×4.",
        keyRule: "Always adjust BOTH Rate and Time before calculating!",
      },
      {
        title: "4. Doubling / Tripling Time (SI vs CI Contrast)",
        explanation: "SI adds equal money each cycle (doubles in 5y -> triples in 10y -> 4x in 15y). CI MULTIPLIES equally each cycle (doubles in 5y -> 4x in 10y -> 8x in 15y)!",
        keyRule: "SI = Arithmetic Growth; CI = Geometric Multiplication!",
      },
    ],
    formulaCards: [
      {
        name: "CI − SI Difference (2 & 3 Years)",
        formula: "2 yrs: CI − SI = P × (R/100)²\n3 yrs: CI − SI = P × (R/100)² × [(300 + R)/100]",
        meaning: "Lets you find Principal or Rate directly from the difference.",
        whenToUse: "Any 'difference between CI and SI for 2/3 years is ₹X' question.",
        miniExample: "P=₹10,000, R=10%, 2 yrs => Diff = 10,000 × (0.1)² = ₹100.",
      },
      {
        name: "Rate & Time Tree Shortcut (2 & 3 Years)",
        formula: "2 yrs CI = 2×(a) + (b)   |   3 yrs CI = 3×(a) + 3×(b) + 1×(c)",
        meaning: "a = R% of P, b = R% of a, c = R% of b.",
        whenToUse: "Computing CI without raising (1.08)³ by hand!",
        miniExample: "P=1000, R=10%, 3y: a=100, b=10, c=1 => CI = 3(100)+3(10)+1 = ₹331.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Money Doubles / Multiplies Over Years (SI vs CI Trap!)",
        howMncTwistsIt:
          "Students apply SI logic to CI or vice versa, doubling instead of squaring!",
        sampleQuestion:
          "A sum placed at Compound Interest doubles itself in 5 years. In how many years will it become 8 times itself?",
        method1Traditional: {
          label: "Way 1: Exponent Power Matching",
          steps: [
            "A = P(1 + R/100)^5 = 2P => (1 + R/100)^5 = 2.",
            "We want 8P => (1 + R/100)^T = 8 = 2³ = [(1 + R/100)^5]³ = (1 + R/100)^15.",
            "Comparing exponents: T = 15 years.",
          ],
          finalAnswer: "15 years",
        },
        method2Shortcut: {
          label: "Way 2: Geometric Cycle Multiplication (3 Seconds)",
          steps: [
            "×2 takes 5 yrs -> ×4 (=2²) takes 10 yrs -> ×8 (=2³) takes 5 × 3 = 15 years!",
            "(Note: If it were SIMPLE Interest: +P takes 5 yrs, to reach 8P needs +7P => 7 × 5 = 35 years!)",
          ],
          finalAnswer: "15 years",
        },
        trapAlert: "8 times on CI = 2³ -> multiply 5×3 = 15 yrs. On SI = +7P -> multiply 5×7 = 35 yrs!",
      },
    ],
  },

  "mixtures-and-alligation": {
    intuitionTitle: "Alligation Is Just Weighted Average Seen Visually as a Cross-Diagram!",
    deepWalkthrough:
      "Whenever two ingredients, alloys, or speeds/rates are blended to form a middle mixture, the Rule of Alligation instantly gives the mixing ratio in one cross subtraction—ZERO algebra needed.\n\nPut the Cheaper value on Left, Dearer value on Right, and Mean mixture value in the Center. Subtract diagonally (`|Dearer − Mean|` on Left, `|Mean − Cheaper|` on Right). Watch one subtle trap: Alligation ALWAYS gives the ratio of **quantities whose denominator matches the unit averaged** (mixing ₹/kg prices gives kg ratio; mixing % profit gives CP ratio; mixing km/h speeds gives TIME ratio!).",
    subtopics: [
      {
        title: "1. Classic Alligation Cross Rule (Price, Profit%, Alcohol%, Speed)",
        explanation: "Write Cheaper, Dearer, and Mean in identical units (never mix CP with SP inside the same cross!).",
        keyRule: "Qty Cheaper : Qty Dearer = (Dearer − Mean) : (Mean − Cheaper).",
      },
      {
        title: "2. Repeated Removal & Replacement (Pure Milk / Wine)",
        explanation: "Draw out y litres from V litres and replace with water n times.",
        keyRule: "Remaining Pure Fraction = (1 − y / V)^n.",
      },
      {
        title: "3. Adjusting Ratio by Adding Only Water (or Only Milk)",
        explanation: "When water is added to a milk-water mix, the MILK quantity stays 100% UNCHANGED!",
        keyRule: "Scale ratios so the unchanged component (Milk) has equal units before comparing Water difference!",
      },
    ],
    formulaCards: [
      {
        name: "Repeated Replacement Formula",
        formula: "Final Pure Qty = Initial Pure × (1 − Removed / TotalCapacity)^n",
        meaning: "n = number of times removal + replacement happens.",
        whenToUse: "8 litres removed from 40L milk cask and replaced with water 3 times.",
        miniExample: "40 × (1 − 8/40)³ = 40 × (4/5)³ = 40 × 64/125 = 20.48 L.",
      },
      {
        name: "Alligation Cross Diagram",
        formula: "Cheaper (C)      Dearer (D)\n         \\      /\n          Mean (M)\n         /      \\\n   (D − M)  :  (M − C)",
        meaning: "Center M MUST lie strictly between C and D.",
        whenToUse: "Mixing ₹40/kg and ₹60/kg rice to get ₹48/kg blend.",
        miniExample: "(60−48) : (48−40) = 12 : 8 = 3 : 2.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: SP Trap Inside Alligation ('Selling Mixture at ₹X gives 20% Profit')",
        howMncTwistsIt:
          "Gives CP of rice A, CP of rice B, and SELLING PRICE of the mixture! Putting SP in the center gives wrong ratio.",
        sampleQuestion:
          "In what ratio must tea at ₹60/kg be mixed with tea at ₹85/kg so that selling the mixture at ₹84/kg yields 20% profit?",
        method1Traditional: {
          label: "Way 1: Convert Mixture SP -> Mixture CP First",
          steps: [
            "Mixture SP = ₹84 at 20% profit => Mixture CP = 84 / 1.20 = ₹70/kg.",
            "Now put C=60, D=85, Mean CP=70 into Alligation Cross.",
            "Ratio = (85 − 70) : (70 − 60) = 15 : 10 = 3 : 2.",
          ],
          finalAnswer: "3 : 2",
        },
        method2Shortcut: {
          label: "Way 2: Same-Unit Guard",
          steps: [
            "Never put SP in center with CP on wings! Divide 84 by 1.2 = 70 -> (85−70):(70−60) = 3:2.",
          ],
          finalAnswer: "3 : 2",
        },
        trapAlert: "Always convert ALL 3 numbers (Left, Right, Center) to Cost Price (CP) before subtracting!",
      },
    ],
  },

  "clocks-and-calendars": {
    intuitionTitle: "Clocks Are Just Circular Relative Speed (5.5°/min) & Calendars Are Remainder Mod 7!",
    deepWalkthrough:
      "Clock problems aren't magic formulas to memorize blindly: the Minute Hand sweeps 360° in 60 mins = 6°/min, while the Hour Hand creeps 360° in 12 hours = 0.5°/min. Every minute, the minute hand closes on the hour hand by 6° − 0.5° = 5.5° (11/2°/min)! That single number gives you angles, overlaps, 90° rights, and faulty clock gain/loss.\n\nCalendars rely purely on **Odd Days** = Remainder when total days are divided by 7! Knowing odd days per 100/200/300/400 years lets you find the weekday of ANY date in history within 20 seconds.",
    subtopics: [
      {
        title: "1. Angle Between Hands at H:M",
        explanation: "At H:00, Hour hand is at 30H degrees. In M minutes, Minute moves 6M while Hour advances 0.5M.",
        keyRule: "θ = |30H − 5.5M| (if > 180°, reflex/smaller angle = 360° − θ).",
      },
      {
        title: "2. Coincide (0°), Straight Opposite (180°), Right Angle (90°) Counts",
        explanation: "In 12 hours: 0° happens 11 times (skips 12–1), 180° happens 11 times (skips 6–7), 90° happens 22 times!",
        keyRule: "In 24 hours: 0° = 22 times, 180° = 22 times, 90° = 44 times.",
      },
      {
        title: "3. Calendar Odd Days & Leap Year Century Rule",
        explanation: "Normal year = 1 odd day; Leap year = 2 odd days. Century years (1700, 1800, 1900) are leap ONLY if divisible by 400!",
        keyRule: "100 yrs = 5 odd days; 200 yrs = 3; 300 yrs = 1; 400 yrs = 0! (Every 400 years repeats identically!).",
      },
    ],
    formulaCards: [
      {
        name: "Clock Angle Master Formula",
        formula: "Angle = | 30H − (11/2)M |",
        meaning: "H = hour (1..12), M = minutes. Take min(Angle, 360 − Angle) for smaller angle.",
        whenToUse: "Angle at 3:40, 8:20, 10:10, etc.",
        miniExample: "At 3:40 => |30(3) − 5.5(40)| = |90 − 220| = 130°.",
      },
      {
        name: "Calendar Reference Odd-Day Anchors",
        formula: "0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat\nCentury Odd Days: 1600/2000 -> 0 | 1700 -> 5 | 1800 -> 3 | 1900 -> 1",
        meaning: "Add Century + Complete Years (Y + ⌊Y/4⌋) + Days elapsed in current year, then mod 7.",
        whenToUse: "Finding day of week for any date (e.g., 15 Aug 1947 -> Friday).",
        miniExample: "Same date next non-leap year shifts +1 day; across Feb 29 shifts +2 days.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Finding Exact Time Between H and H+1 When Hands Overlap or Make 90°",
        howMncTwistsIt:
          "Between 4 and 5, 90° happens TWICE — students find only the first one and panic if it's not in the options!",
        sampleQuestion:
          "At what time between 3 and 4 o'clock will the hands of a clock coincide (0°)?",
        method1Traditional: {
          label: "Way 1: Solve |30H − 5.5M| = 0",
          steps: [
            "Put H = 3: 30(3) − (11/2)M = 0.",
            "(11/2)M = 90 => M = 180 / 11 = 16 4/11 minutes.",
            "Time = 3 : 16 4/11.",
          ],
          finalAnswer: "16 4/11 min past 3",
        },
        method2Shortcut: {
          label: "Way 2: Relative Speed (60/11 × H×5) Rule",
          steps: [
            "At 3:00, hour hand is 15 minute-spaces ahead. Minute hand closes 55 spaces in 60 mins -> factor = 12/11.",
            "15 × (12/11) = 180/11 = 16 4/11 minutes!",
          ],
          finalAnswer: "16 4/11 min past 3",
        },
        trapAlert: "1900 is NOT a leap year (divisible by 100, not 400)! Always test century years by 400.",
      },
    ],
  },

  "mensuration-area-volume": {
    intuitionTitle: "Compare Scaling Ratios (L->kL => Area->k² Area, Vol->k³ Vol) Before Expanding π!",
    deepWalkthrough:
      "Mensuration questions in TCS, Cognizant, and Deloitte love two tricks: (1) Recasting/Melting one 3D solid into smaller spheres/cones (Total VOLUME remains conserved!), and (2) Percentage change in radius/side (Area scales quadratically `2x + x²/100`, Volume scales cubically!). Leave `π` unexpanded until the end—almost always `π` cancels out or multiplies neatly with 7/14/21!",
    subtopics: [
      {
        title: "1. 2D Perimeters & Areas (Triangles, Circles, Sectors, Paths)",
        explanation: "Know equilateral triangle (√3/4 a²), Heron's formula, circle sector (θ/360 × πr²), and rectangular garden paths.",
        keyRule: "Path of width w OUTSIDE rectangle l×b has Area = 2w(l + b + 2w); INSIDE = 2w(l + b − 2w).",
      },
      {
        title: "2. 3D Volumes & Surface Areas (Cube, Cuboid, Cylinder, Cone, Sphere)",
        explanation: "Cone Volume = 1/3 Cylinder Volume! Sphere Volume = 4/3 πr³; Hemisphere TSA = 3πr² (NOT 2πr²!).",
        keyRule: "Cylinder Curved SA = 2πrh; Cone Curved SA = πrl where slant height l = √(r² + h²).",
      },
      {
        title: "3. Melting & Recasting Volume Conservation",
        explanation: "Number of small spheres/coins = Volume(Big Solid) / Volume(1 Small Solid). Cancel π immediately!",
        keyRule: "Volume(Before Melting) = Volume(After Recasting).",
      },
    ],
    formulaCards: [
      {
        name: "Core 3D Volume & SA Trio",
        formula: "Cylinder: V=πr²h, CSA=2πrh\nCone: V=(1/3)πr²h, CSA=πrl\nSphere: V=(4/3)πr³, TSA=4πr²",
        meaning: "For Hemisphere: V=(2/3)πr³, CSA=2πr², TSA=3πr² (adds flat circular base!).",
        whenToUse: "Recasting solids, painting surfaces, or tank capacity in litres (1 m³ = 1000 L).",
        miniExample: "Same r & h: Cone V : Cylinder V = 1 : 3.",
      },
      {
        name: "Diagonals & Percentage Area Change",
        formula: "Square Diagonal = a√2  |  Cuboid Diagonal = √(l² + b² + h²)",
        meaning: "Longest rod that fits inside a rectangular room = Cuboid space diagonal.",
        whenToUse: "Longest pole inside room or square/circle % scaling.",
        miniExample: "Cube side +10% => Surface Area +21% (1.1²), Volume +33.1% (1.1³).",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Melting Sphere into Small Spheres or Wire Drawing",
        howMncTwistsIt:
          "Expands πr³ with 3.14, wasting 2 minutes in decimal arithmetic before canceling.",
        sampleQuestion:
          "A solid metallic sphere of radius 6 cm is melted and recast into identical small spheres of radius 2 cm. How many small spheres are formed?",
        method1Traditional: {
          label: "Way 1: Equate Volumes & Cancel Constants",
          steps: [
            "n × (4/3)πr³ = (4/3)πR³.",
            "Cancel (4/3)π from both sides immediately!",
            "n = R³ / r³ = (6/2)³ = 3³ = 27 small spheres.",
          ],
          finalAnswer: "27 spheres",
        },
        method2Shortcut: {
          label: "Way 2: Cube Ratio Shortcut",
          steps: [
            "Same shape -> Count = (Big Radius / Small Radius)³ = (6/2)³ = 27!",
          ],
          finalAnswer: "27 spheres",
        },
        trapAlert: "Never forget Volume of Hemisphere TSA is 3πr² (includes circular bottom!), NOT 2πr²!",
      },
    ],
  },
};
