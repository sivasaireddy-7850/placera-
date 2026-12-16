export interface DeepFormulaCard {
  name: string;
  formula: string;
  meaning: string;
  whenToUse: string;
  miniExample: string;
}

export interface DeepSubtopic {
  title: string;
  explanation: string;
  keyRule: string;
}

export interface QuestionVariationWay {
  typeTitle: string;
  howMncTwistsIt: string;
  sampleQuestion: string;
  method1Traditional: {
    label: string;
    steps: string[];
    finalAnswer: string;
  };
  method2Shortcut: {
    label: string;
    steps: string[];
    finalAnswer: string;
  };
  trapAlert: string;
}

export interface DeepAptitudeGuide {
  intuitionTitle: string;
  deepWalkthrough: string;
  subtopics: DeepSubtopic[];
  formulaCards: DeepFormulaCard[];
  questionTypesAndWays: QuestionVariationWay[];
}

export const APTITUDE_DEEP_PART1: Record<string, DeepAptitudeGuide> = {
  "percentages-successive-change": {
    intuitionTitle: "Think of Percentage as 'Per 100 Shares' — Master the Base First",
    deepWalkthrough:
      "A percentage is simply a standardized fraction whose denominator is always 100. When you hear '25% increase', never ask '25% of what?' last—ask it FIRST. Almost every error in campus placements happens because students confuse the initial base (100%) with the new changed value.\n\nIn placement exams (TCS NQT, Infosys, Wipro, Accenture, Goldman Sachs), questions test three mental shifts: (1) Fraction-to-percentage speed (knowing 16.67% = 1/6 saves 30 seconds of long division), (2) Base-switching (if A is 25% more than B, A has base B, whereas comparing B to A switches the denominator to A), and (3) Successive multipliers (multiplying ratios like 6/5 × 9/10 instead of adding percentages blindly).",
    subtopics: [
      {
        title: "1. Fraction-to-Percentage Equivalence Table",
        explanation:
          "Converting ugly percentages like 14.28%, 16.67%, 37.5%, or 83.33% into clean fractions eliminates decimal multiplication.",
        keyRule: "1/2=50%, 1/3=33.33%, 1/4=25%, 1/5=20%, 1/6=16.67%, 1/7=14.28%, 1/8=12.5%, 1/9=11.11%, 1/11=9.09%, 1/12=8.33%.",
      },
      {
        title: "2. Base-Switching (A vs B Reverse Comparison)",
        explanation:
          "When A is x% more than B, A is measured on B's base. When asked how much % B is less than A, the denominator flips from B to A.",
        keyRule: "If A = B(1 + x/100), then B less than A = [x / (100 + x)] × 100%.",
      },
      {
        title: "3. Successive Percentage Change (2 or 3 Steps)",
        explanation:
          "Salary hikes, consecutive discounts, or area/population growth apply the second percentage on the already updated amount, never on the original.",
        keyRule: "2 steps: a + b + (ab/100)%. For 3+ steps, multiply fraction factors: New = Old × (1 ± r1) × (1 ± r2) × (1 ± r3).",
      },
      {
        title: "4. Price × Consumption = Constant Expenditure",
        explanation:
          "When budget is fixed, price and quantity move inversely. If price rises from 4 units to 5 units, quantity must drop from 5 units to 4 units.",
        keyRule: "Price ratio a:b => Consumption ratio b:a to keep total spend identical.",
      },
      {
        title: "5. Election Votes, Valid/Invalid Shares & Pass-Fail Marks",
        explanation:
          "Multi-layer word problems deduct invalid/absent votes sequentially before splitting winner vs loser share, or equate two exam score equations for 100% max marks.",
        keyRule: "Map Pass Marks = Score1 + Shortfall = Score2 - Excess to equate % gap to mark gap directly.",
      },
      {
        title: "6. Two-Set Venn Percentage Overlap",
        explanation:
          "Survey questions (% passing Math, % passing English, % passing both or neither) use union-intersection balance.",
        keyRule: "Total (100%) = Passed A + Passed B - Passed Both + Failed Both.",
      },
    ],
    formulaCards: [
      {
        name: "Percentage Change",
        formula: "% Change = [(New Value − Old Value) / Old Value] × 100",
        meaning: "Always divide difference by the ORIGINAL/OLD reference base.",
        whenToUse: "When comparing before vs after salary, price, or revenue.",
        miniExample: "Price moves ₹80 -> ₹100: (20/80) × 100 = 25% increase.",
      },
      {
        name: "Successive Two-Step Formula",
        formula: "Net % = a + b + (a × b) / 100",
        meaning: "Use + for increase/hike and − for decrease/discount.",
        whenToUse: "Two consecutive hikes, discounts, or length×breadth rectangle area changes.",
        miniExample: "+20% then −10%: 20 − 10 + (20×−10)/100 = +8%.",
      },
      {
        name: "Reverse Comparison / Constant Budget",
        formula: "Reduction % = [r / (100 + r)] × 100  |  Increase % = [r / (100 − r)] × 100",
        meaning: "Fraction numerator stays r; denominator becomes 100+r when reversing an increase.",
        whenToUse: "Price rises r%, how much must consumption drop? Or A is r% taller than B.",
        miniExample: "Price +25% => 25/125 = 1/5 = 20% cut.",
      },
      {
        name: "Compound Population / Depreciation",
        formula: "Value after n yrs = P × (1 ± R/100)^n",
        meaning: "P = present value, R = annual rate, n = number of years.",
        whenToUse: "Population growth or machine depreciation over 2–3 years (work backwards by dividing).",
        miniExample: "10,000 growing 10% for 2 yrs = 10,000 × (11/10)² = 12,100.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Reverse Base Comparison ('A is x% more than B -> B is what % less than A?')",
        howMncTwistsIt:
          "Companies put 25% right in Option A expecting you to think '+25% reverses to -25%'. Because the base switches from B to A, the percentage shrinks.",
        sampleQuestion:
          "Ravi's salary is 25% more than Arjun's. By what percentage is Arjun's salary less than Ravi's?",
        method1Traditional: {
          label: "Way 1: Assume Base = 100 Step-by-Step",
          steps: [
            "Let Arjun's salary (base) = ₹100.",
            "Since Ravi earns 25% more, Ravi's salary = 100 + 25 = ₹125.",
            "Difference = 125 − 100 = ₹25.",
            "Now compare difference against Ravi's salary (125): (25 / 125) × 100 = 20%.",
          ],
          finalAnswer: "20% less",
        },
        method2Shortcut: {
          label: "Way 2: Fraction Flip Trick (5 Seconds)",
          steps: [
            "Write +25% as fraction +1/4 (Arjun=4, Ravi=4+1=5).",
            "To reverse from Ravi back to Arjun, keep numerator 1 and add numerator to denominator: 1 / (4+1) = −1/5.",
            "1/5 = 20% decrease!",
          ],
          finalAnswer: "20% less",
        },
        trapAlert: "Never answer 25%! Going up by +1/n always comes down by -1/(n+1).",
      },
      {
        typeTitle: "Type 2: Price Hike & Expenditure Change (Budget Not Fully Fixed!)",
        howMncTwistsIt:
          "Standard questions keep budget fixed. Harder TCS/Amazon questions increase budget by 10% while price increases by 25%.",
        sampleQuestion:
          "Sugar price rises by 25%. A family decides to increase its monthly sugar spending by only 10%. By what % should consumption change?",
        method1Traditional: {
          label: "Way 1: Price × Consumption = Spend Table",
          steps: [
            "Assume initial Price = ₹100/kg and initial Consumption = 100 kg -> Initial Spend = ₹10,000.",
            "New Price (+25%) = ₹125/kg. Allowed New Spend (+10%) = ₹11,000.",
            "New Consumption = New Spend / New Price = 11,000 / 125 = 88 kg.",
            "Drop in consumption = 100 − 88 = 12 kg out of 100 kg = 12% decrease.",
          ],
          finalAnswer: "12% reduction",
        },
        method2Shortcut: {
          label: "Way 2: Direct Multiplier Shortcut",
          steps: [
            "Consumption Multiplier = Spend Multiplier / Price Multiplier = 110 / 125.",
            "Simplify 110 / 125 = 22 / 25 = 88 / 100.",
            "88/100 means 12% below 100!",
          ],
          finalAnswer: "12% reduction",
        },
        trapAlert: "Do not subtract 25% - 10% = 15%; dividing Spend/Price ratios (110/125) is exact.",
      },
      {
        typeTitle: "Type 3: Exam Marks Gap (Failed by X vs Scored Y Extra)",
        howMncTwistsIt:
          "Instead of giving Pass Marks directly, the problem creates two students around the passing cutoff.",
        sampleQuestion:
          "Candidate A scores 30% and fails by 20 marks. Candidate B scores 42% and gets 28 marks above the pass mark. Find Maximum Marks and Pass %.",
        method1Traditional: {
          label: "Way 1: Linear Algebra Equation",
          steps: [
            "Let Maximum Marks = M and Pass Marks = P.",
            "Eq 1: 0.30M + 20 = P  |  Eq 2: 0.42M − 28 = P.",
            "Equate P: 0.42M − 28 = 0.30M + 20 -> 0.12M = 48.",
            "M = 48 / 0.12 = 400 marks. Pass Marks = 0.30(400) + 20 = 140 -> Pass % = (140/400)×100 = 35%.",
          ],
          finalAnswer: "Max = 400, Pass % = 35%",
        },
        method2Shortcut: {
          label: "Way 2: Gap Alignment (10 Seconds)",
          steps: [
            "% Gap between A and B = 42% − 30% = 12%.",
            "Marks Gap (below pass + above pass) = 20 + 28 = 48 marks.",
            "12% = 48 => 1% = 4 marks => 100% = 400 marks!",
            "Since 1% = 4 marks, 20 marks shortfall = 5% => Pass % = 30% + 5% = 35%.",
          ],
          finalAnswer: "Max = 400, Pass % = 35%",
        },
        trapAlert: "If both candidates fail, SUBTRACT shortfalls; if one fails and one passes, ADD marks!",
      },
    ],
  },

  "profit-loss-discount": {
    intuitionTitle: "Keep the 3 Prices Separate: Cost Price (CP), Selling Price (SP), Marked Price (MP)",
    deepWalkthrough:
      "Every Profit & Loss problem revolves around three distinct numbers: Cost Price (what the shopkeeper paid), Marked Price (tag price shown to customer), and Selling Price (final cash collected).\n\nProfit or Loss is ALWAYS calculated on Cost Price (unless a question explicitly says 'on selling price'). Discount is ALWAYS calculated on Marked Price. Confusion only happens when students mix CP and MP in the same fraction! Once you draw the flow CP --(Profit %)--> SP <--(Discount %)-- MP, even tricky dishonest-weight and successive-discount problems break down cleanly.",
    subtopics: [
      {
        title: "1. CP, SP, Profit% and Loss% Fundamentals",
        explanation: "SP = CP × (100 ± P/L) / 100. Always move between CP and SP using multiplying fractions.",
        keyRule: "Profit % and Loss % always have CP in the denominator unless specified otherwise.",
      },
      {
        title: "2. Marked Price, Discount% & Successive Discounts",
        explanation: "Shopkeepers mark up above CP, then offer a discount on MP to land at SP.",
        keyRule: "CP / MP Ratio Shortcut: CP : MP = (100 − Discount%) : (100 + Profit%).",
      },
      {
        title: "3. Same SP for Two Items (+x% Profit & -x% Loss)",
        explanation: "Selling two different items at the EXACT SAME SP where one gives x% profit and the other x% loss ALWAYS causes a net loss.",
        keyRule: "Net Loss % = (x² / 100)% ALWAYS (never no profit no loss!).",
      },
      {
        title: "4. CP of M articles = SP of N articles",
        explanation: "Quantity-based profit without rupees given: compare cost units vs sold units.",
        keyRule: "Profit % = [(M − N) / N] × 100 (divide by SOLD quantity N, not M!).",
      },
      {
        title: "5. Dishonest Shopkeeper / False Weight Problems",
        explanation: "A trader claims to sell at CP (or profit) while giving 800g instead of 1000g.",
        keyRule: "Multiplier = (Weight Charged / Weight Actually Given) × (Price Charged / Cost).",
      },
    ],
    formulaCards: [
      {
        name: "CP to MP Direct Ratio",
        formula: "CP / MP = (100 − D%) / (100 + P%)",
        meaning: "Links Cost Price and Marked Price in 1 line without finding SP.",
        whenToUse: "Given Discount % and desired Profit %, find markup % or MP.",
        miniExample: "20% discount & 20% profit => CP/MP = 80/120 = 2/3 (+50% markup).",
      },
      {
        name: "Same SP Two-Article Theorem",
        formula: "Overall Loss % = (x² / 100)%",
        meaning: "Applies ONLY when Selling Price of both items is equal.",
        whenToUse: "Two phones sold for ₹12,000 each: one at 20% gain, one at 20% loss.",
        miniExample: "Net loss = 20²/100 = 4% loss.",
      },
      {
        name: "False Weight Profit",
        formula: "Profit % = [(True Weight − False Weight) / False Weight] × 100",
        meaning: "Denominator is what actually leaves the shopkeeper's hand.",
        whenToUse: "Shopkeeper sells at CP using 800g weight instead of 1kg.",
        miniExample: "(1000 − 800)/800 × 100 = 25% profit.",
      },
      {
        name: "Buy X Get Y Free Effective Discount",
        formula: "Effective Discount % = [Free Items / Total Items Taken] × 100",
        meaning: "Customer gets X+Y items while paying only for X.",
        whenToUse: "Retail offers like 'Buy 3 Get 1 Free'.",
        miniExample: "Buy 3 Get 1 Free => 1 / (3+1) = 25% discount.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Dishonest Dealer Using False Weight + Price Markup",
        howMncTwistsIt:
          "Instead of selling at CP, TCS/Amazon asks: dealer marks up by 20% AND uses 900g weight for 1kg.",
        sampleQuestion:
          "A trader marks his goods 20% above cost price and sells 800g instead of 1kg at the marked price. Find his actual profit %.",
        method1Traditional: {
          label: "Way 1: 1g = ₹1 Cost Assumption",
          steps: [
            "Assume 1000g costs the shopkeeper ₹1000 (₹1/g).",
            "He actually gives customer 800g -> His real CP = ₹800.",
            "He charges 1000g rate marked up by 20% -> SP = 1000 × 1.20 = ₹1200.",
            "Profit = 1200 − 800 = ₹400 on CP ₹800 => (400/800) × 100 = 50%.",
          ],
          finalAnswer: "50% profit",
        },
        method2Shortcut: {
          label: "Way 2: Ratio Multiplier Stack",
          steps: [
            "Markup multiplier = 120/100 = 6/5.",
            "Weight multiplier (received vs given) = 1000/800 = 5/4.",
            "Net SP/CP = (6/5) × (5/4) = 6/4 = 1.50 => 50% profit!",
          ],
          finalAnswer: "50% profit",
        },
        trapAlert: "Never add 20% + 25% = 45%! Multipliers multiply: 1.20 × 1.25 = 1.50 (50%).",
      },
      {
        typeTitle: "Type 2: Quantity Equation ('CP of 12 pens = SP of 10 pens')",
        howMncTwistsIt:
          "Can be asked both ways: sometimes CP > SP count (profit), sometimes SP count > CP count (loss).",
        sampleQuestion:
          "If the cost price of 15 articles equals the selling price of 12 articles, find the profit or loss percentage.",
        method1Traditional: {
          label: "Way 1: Assume Total Value = LCM(15,12) = ₹60",
          steps: [
            "CP of 15 articles = ₹60 => CP of 1 article = ₹4.",
            "SP of 12 articles = ₹60 => SP of 1 article = ₹5.",
            "Profit per article = ₹5 − ₹4 = ₹1 => Profit % = (1/4)×100 = 25%.",
          ],
          finalAnswer: "25% profit",
        },
        method2Shortcut: {
          label: "Way 2: Direct Formula [(15 − 12)/12] × 100",
          steps: [
            "Check items: 15 bought = money of 12 sold => 3 items extra profit!",
            "Divide extra by SOLD count (12): (3/12) × 100 = 25% profit.",
          ],
          finalAnswer: "25% profit",
        },
        trapAlert: "Dividing by 15 gives wrong answer 20%! Always divide by the SP article count.",
      },
      {
        typeTitle: "Type 3: Same SP Gain & Loss Trap",
        howMncTwistsIt:
          "Sometimes asks for actual RUPEE loss instead of %, forcing you to find total CP.",
        sampleQuestion:
          "A dealer sells two laptops at ₹24,000 each, gaining 20% on one and losing 20% on the other. Find net rupee gain or loss.",
        method1Traditional: {
          label: "Way 1: Calculate Each CP Separately",
          steps: [
            "Laptop 1: CP1 = 24,000 / 1.20 = ₹20,000.",
            "Laptop 2: CP2 = 24,000 / 0.80 = ₹30,000.",
            "Total CP = ₹50,000; Total SP = 24,000 × 2 = ₹48,000.",
            "Net Loss = ₹50,000 − ₹48,000 = ₹2,000 loss.",
          ],
          finalAnswer: "₹2,000 loss",
        },
        method2Shortcut: {
          label: "Way 2: 4% Loss Directly on Total CP",
          steps: [
            "Net Loss % = 20²/100 = 4% (so Total SP = 96% of Total CP).",
            "Loss = Total SP × (4 / 96) = 48,000 × (1/24) = ₹2,000!",
          ],
          finalAnswer: "₹2,000 loss",
        },
        trapAlert: "Taking 4% of ₹48,000 (₹1,920) is wrong because 4% loss is on CP (96% base = SP).",
      },
    ],
  },

  "ratio-proportion-partnerships": {
    intuitionTitle: "Ratios Compare Parts — Never Mix Unscaled Parts Across Two Different Ratios",
    deepWalkthrough:
      "A ratio a : b means if a has k shares, b has the corresponding share of the SAME unit size. You cannot add A:B = 2:3 and B:C = 4:5 directly because 'B' is 3 units in the first ratio and 4 units in the second. Scaling B to LCM(3,4) = 12 aligns both ratios onto one common ruler.\n\nPartnerships are just ratios over time: Profit Share = Capital Invested × Time Duration. Meanwhile Coins, Income-Savings, and Proportions rely on setting a clear multiplier x or using Cross-Difference Method.",
    subtopics: [
      {
        title: "1. Merging Multiple Ratios (A:B and B:C -> A:B:C)",
        explanation: "Make the bridging variable equal via LCM or Zig-Zag multiplication.",
        keyRule: "If A:B = a:b and B:C = c:d, then A:B:C = (a×c) : (b×c) : (b×d).",
      },
      {
        title: "2. Mean, Third & Fourth Proportional",
        explanation: "Four numbers a, b, c, d are in proportion when a/b = c/d.",
        keyRule: "Mean proportional of a, b = √(ab). Third proportional of a, b = b²/a. Fourth = (b×c)/a.",
      },
      {
        title: "3. Partnerships (Time × Capital Profit Split)",
        explanation: "Partners who invest different amounts for different months share profit strictly by Capital × Months.",
        keyRule: "If capital changes mid-year, split into segments: C1×t1 + C2×t2.",
      },
      {
        title: "4. Coin Bag Denominations (₹1, 50p, 25p)",
        explanation: "Distinguish between 'ratio of number of coins' vs 'ratio of total coin values'.",
        keyRule: "Total Value = Σ (Coin Count Ratio × Coin Denomination).",
      },
      {
        title: "5. Income, Expenditure & Savings Cross-Product Method",
        explanation: "When Income ratio is a:b, Expenditure ratio is c:d, and both save S1 and S2, avoid long equations.",
        keyRule: "Use cross-product difference: |ad − bc| units = |c×S2 − d×S1|.",
      },
    ],
    formulaCards: [
      {
        name: "Partnership Profit Ratio",
        formula: "Profit A : Profit B = (Capital_A × Time_A) : (Capital_B × Time_B)",
        meaning: "Sum each partner's rupee-months if they deposit or withdraw mid-year.",
        whenToUse: "Any business partnership / sleeping partner question.",
        miniExample: "₹5,000 for 12m vs ₹6,000 for 8m => 60,000 : 48,000 = 5 : 4.",
      },
      {
        name: "Proportions Suite",
        formula: "Mean(a,b) = √(ab)  |  Third(a,b) = b²/a  |  Fourth(a,b,c) = bc/a",
        meaning: "Derived directly from a:b :: b:c (continued) and a:b :: c:d.",
        whenToUse: "Direct TCS/Wipro 10-second quantitative questions.",
        miniExample: "Mean proportional of 4 and 9 = √36 = 6.",
      },
      {
        name: "Cross-Multiplication Gap Trick",
        formula: "(a + k)/(b + k) = c/d  =>  Equalize difference when k added to both",
        meaning: "Adding the same number k to two numbers never changes the DIFFERENCE between them.",
        whenToUse: "Two numbers in ratio 3:5, add 10 to both -> becomes 5:7.",
        miniExample: "Diff of 3:5 is 2; diff of 5:7 is 2 -> +2 units = +10 -> 1 unit = 5!",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Adding Same Value to Both Terms ('Ratio changes from 3:5 to 5:7')",
        howMncTwistsIt:
          "Sometimes the raw difference doesn't match immediately (e.g., 2:3 becomes 5:7).",
        sampleQuestion:
          "Two numbers are in the ratio 2:3. When 9 is added to each, the ratio becomes 5:7. Find the original numbers.",
        method1Traditional: {
          label: "Way 1: Cross-Multiply Equation",
          steps: [
            "Let numbers be 2x and 3x.",
            "(2x + 9) / (3x + 9) = 5 / 7.",
            "Cross-multiply: 14x + 63 = 15x + 45 => x = 18.",
            "Original numbers: 2(18) = 36 and 3(18) = 54.",
          ],
          finalAnswer: "36 and 54",
        },
        method2Shortcut: {
          label: "Way 2: Same-Difference Scaling Trick",
          steps: [
            "Gap of 2:3 is 1 unit; gap of 5:7 is 2 units.",
            "Scale 2:3 by 2 so both gaps equal 2 => 4:6 -> 5:7.",
            "Both terms grew by +1 unit (4->5 and 6->7)! That +1 unit = 9.",
            "Numbers = 4×9 = 36 and 6×9 = 54.",
          ],
          finalAnswer: "36 and 54",
        },
        trapAlert: "Never compare 2->5 directly before equalizing the internal ratio gap!",
      },
      {
        typeTitle: "Type 2: Mid-Year Capital Change in Partnerships",
        howMncTwistsIt:
          "A joins late, or B withdraws half of capital after 4 months.",
        sampleQuestion:
          "A invests ₹40,000. After 4 months, A withdraws ₹10,000 and B joins with ₹50,000. At year end, total profit is ₹53,000. Find B's share.",
        method1Traditional: {
          label: "Way 1: Month-by-Month Capital Sum",
          steps: [
            "A's capital-months: (40,000 × 4) + (30,000 × 8) = 160,000 + 240,000 = 400,000.",
            "B stays for 12 − 4 = 8 months: 50,000 × 8 = 400,000.",
            "Ratio A:B = 400,000 : 400,000 = 1:1 (wait—check if A=400k, B=400k => equal!).",
            "B's share = 53,000 × (1/2) = ₹26,500.",
          ],
          finalAnswer: "₹26,500",
        },
        method2Shortcut: {
          label: "Way 2: Drop Common Zeroes Before Multiplying",
          steps: [
            "Drop 10,000 from all capitals: A has 4 for 4m + 3 for 8m = 16 + 24 = 40.",
            "B has 5 for 8m = 40.",
            "40 : 40 = 1 : 1 -> Instant ₹26,500!",
          ],
          finalAnswer: "₹26,500",
        },
        trapAlert: "Remember B works for (12 − 4) = 8 months, NOT 4 months!",
      },
    ],
  },

  "time-and-work": {
    intuitionTitle: "Replace Ugly Fractions (1/A + 1/B) with an Integer 'Total Units of Work' via LCM",
    deepWalkthrough:
      "Traditional textbooks force you to add 1/12 + 1/15 + 1/20, which wastes time on fractions and causes silly errors when workers leave midway. Instead, invent a concrete job size—say '120 bricks'—using LCM(12, 15, 20).\n\nIf the total work is 60 units and A takes 12 days, A's daily speed (efficiency) is simply 60 ÷ 12 = 5 units/day! Everything turns into clean whole-number addition and subtraction. Plus, remember: Efficiency × Days = Total Work, and Wages are ALWAYS split in the ratio of WORK DONE (not necessarily days if efficiencies differ).",
    subtopics: [
      {
        title: "1. LCM Total Work Method (Core Engine)",
        explanation: "Assume Total Work = LCM of individual days; divide to get daily units per person.",
        keyRule: "Efficiency (units/day) = Total Work / Total Days.",
      },
      {
        title: "2. Leaving After X Days vs Leaving Y Days Before Completion",
        explanation: "Notice the critical distinction: 'left after 3 days' subtracts their 3-day work; 'left 3 days before end' lets the other worker finish alone for the last 3 days (or pretend they stayed!).",
        keyRule: "If A leaves k days before finish, pretend A stayed by adding k × Eff(A) to Total Work, then divide by Eff(A+B)!",
      },
      {
        title: "3. Alternate-Day Working (A Day 1, B Day 2)",
        explanation: "Pair 2 days into one repeating cycle, multiply cycles up to just below Total Work, then assign the remaining units day-by-day!",
        keyRule: "Never divide Total Work directly by 2-day average without checking the final partial cycle!",
      },
      {
        title: "4. Chain Rule (M1 × D1 × H1 / W1 = M2 × D2 × H2 / W2)",
        explanation: "Handles groups of men/women/hours building walls or roads of different lengths.",
        keyRule: "Men, Days, Hours stay on top; Work done stays in the denominator.",
      },
      {
        title: "5. Efficiency Ratio & AND vs OR Men-Women Equations",
        explanation: "'4 men OR 6 women' equates 4M = 6W directly. '4 men AND 6 women' sets up simultaneous efficiency ratios.",
        keyRule: "If A is 50% more efficient than B (3:2), A takes time in inverse ratio 2:3.",
      },
    ],
    formulaCards: [
      {
        name: "Chain Rule Identity",
        formula: "(M1 × D1 × H1) / W1 = (M2 × D2 × H2) / W2",
        meaning: "M = workers, D = days, H = hours/day, W = work completed.",
        whenToUse: "Multi-variable contractor or team scaling problems.",
        miniExample: "10 men × 6 days / 1 wall = 5 men × D / 1 wall => D = 12 days.",
      },
      {
        name: "Two-Worker Combined Time",
        formula: "Time = (A × B) / (A + B)",
        meaning: "Product over sum works for any two positive workers.",
        whenToUse: "Fast check for 2 workers or 2 inlet pipes.",
        miniExample: "A=10, B=15 => (10×15)/25 = 6 days.",
      },
      {
        name: "Efficiency vs Wages",
        formula: "Wage Share Ratio = Work Done Ratio = (Eff × Days Worked)",
        meaning: "If all work together from start to finish, wage splits by efficiency ratio.",
        whenToUse: "Splitting ₹4,500 contract between A, B, and helper C.",
        miniExample: "If C helps for 2 days and does 1/6th of total work, C gets 1/6th of wages.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Worker Leaves 'k Days Before Finish' (Infosys Favorite Trap)",
        howMncTwistsIt:
          "Students confuse 'left after 2 days' with 'left 2 days before completion'.",
        sampleQuestion:
          "A completes a job in 12 days and B in 15 days. Both start together, but A leaves 3 days before completion. In how many total days is the job finished?",
        method1Traditional: {
          label: "Way 1: Work Backwards from Last 3 Days (LCM = 60)",
          steps: [
            "Total Work = LCM(12, 15) = 60 units. Eff(A) = 5/day, Eff(B) = 4/day.",
            "Last 3 days B worked ALONE: Work = 3 × 4 = 12 units.",
            "Remaining work done together = 60 − 12 = 48 units.",
            "Together days = 48 / (5+4) = 48/9 = 5⅓ days -> Total = 5⅓ + 3 = 8⅓ days.",
          ],
          finalAnswer: "8⅓ days (25/3 days)",
        },
        method2Shortcut: {
          label: "Way 2: 'Force A to Stay' Trick (5 Seconds)",
          steps: [
            "Pretend A did NOT leave for those 3 days -> Extra work = 3 × 5 = 15 units.",
            "Adjusted Total Work = 60 + 15 = 75 units.",
            "Both worked all days: Total Days = 75 / (5 + 4) = 75/9 = 25/3 = 8⅓ days!",
          ],
          finalAnswer: "8⅓ days",
        },
        trapAlert: "Adding 3×Eff(A) works cleanly ONLY for 'leaves k days before end' — don't mix with 'leaves after k days'!",
      },
      {
        typeTitle: "Type 2: Alternate-Day Working Order Matters!",
        howMncTwistsIt:
          "Swapping whether A starts or B starts changes the final day fraction.",
        sampleQuestion:
          "A takes 10 days and B takes 15 days. Working on alternate days starting with A, when does the work finish?",
        method1Traditional: {
          label: "Way 1: Cycle-by-Cycle Remainder Method",
          steps: [
            "Total Work = LCM(10,15) = 30 units. Eff(A) = 3, Eff(B) = 2.",
            "1 Cycle (Day 1 A + Day 2 B) = 2 days = 3 + 2 = 5 units.",
            "Wait: 30 ÷ 5 = 6 exact cycles! 6 × 2 = 12 days.",
            "(Note: if 31 units, 6 cycles = 30 units in 12 days, Day 13 A finishes 1 unit in 1/3 day = 12⅓ days!)",
          ],
          finalAnswer: "12 days",
        },
        method2Shortcut: {
          label: "Way 2: Stop 1 Cycle Before Total When Not Exact",
          steps: [
            "For any non-exact total, multiply cycle output to highest value <= Total Work.",
            "Always assign leftover units strictly to whoever's turn comes next (A on odd days, B on even days).",
          ],
          finalAnswer: "12 days",
        },
        trapAlert: "Never take average speed (2.5/day) if the remainder isn't divisible by cycle sum!",
      },
    ],
  },

  "pipes-and-cisterns": {
    intuitionTitle: "Pipes & Cisterns Is Just Time & Work Where Leak/Outlet Pipes Have NEGATIVE Speed",
    deepWalkthrough:
      "If you know the Time & Work LCM method, you already know 95% of Pipes & Cisterns. Inlet pipes fill (+units/hr) while Outlet/Leak pipes empty (−units/hr). When both are open together, net flow = Sum of Inlets − Sum of Outlets.\n\nIf net flow turns negative on an already full tank, the problem is asking how long until the tank becomes EMPTY instead of FULL! Watch carefully for problems where the tank starts half-full or where a hidden bottom leak reduces net speed.",
    subtopics: [
      {
        title: "1. Inlet (+ve) vs Outlet (−ve) Net Fill Rate",
        explanation: "Assign + units/hr to filling pipes and − units/hr to draining pipes using LCM capacity.",
        keyRule: "Net Rate = Inlet Speed − Outlet Speed.",
      },
      {
        title: "2. Finding Hidden Leak Time",
        explanation: "If pipe fills in A hrs normally, and takes B hrs (> A) due to a leak, the leak slows rate down by difference.",
        keyRule: "Leak Empty Time = (A × B) / (B − A).",
      },
      {
        title: "3. Sequential Opening & Closing of Taps",
        explanation: "Pipe A opens at 8 AM, Pipe B at 9 AM, Outlet C at 10 AM — track exact water level at each clock milestone!",
        keyRule: "Track tank volume hour-by-hour until all taps reach steady state.",
      },
      {
        title: "4. Pipe Diameter vs Flow Rate",
        explanation: "Water poured per minute is proportional to cross-sectional area πr², NOT radius r!",
        keyRule: "Doubling pipe diameter multiplies flow speed by 4× (d²), not 2×!",
      },
    ],
    formulaCards: [
      {
        name: "Fill + Drain Combined Time",
        formula: "Time to Fill = (A × B) / (B − A)   [when B > A]",
        meaning: "A = fill time, B = drain time. Net flow is positive when drain takes longer.",
        whenToUse: "One inlet and one outlet open from start.",
        miniExample: "Fill in 6h, drain in 12h => (6×12)/(12−6) = 12 hours to fill.",
      },
      {
        name: "Diameter Flow Ratio",
        formula: "Flow Rate Ratio = (d1 / d2)²",
        meaning: "Circular pipe volume flow scales with square of diameter.",
        whenToUse: "Questions comparing 1cm, 2cm, and 3cm pipes.",
        miniExample: "Diameter doubles => 4× faster => takes 1/4th the time.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Hidden Bottom Leak Delay",
        howMncTwistsIt:
          "Sometimes gives fill rate in litres/hour instead of full tank empty time!",
        sampleQuestion:
          "A tap fills a tank in 6 hours. Due to a leak at the bottom, it takes 8 hours to fill. If the tank is full, how long will the leak take to empty it?",
        method1Traditional: {
          label: "Way 1: LCM Capacity = 24 Litres",
          steps: [
            "Assume Tank Capacity = LCM(6, 8) = 24 litres.",
            "Tap speed = +24/6 = +4 L/hr.",
            "Tap + Leak combined speed = +24/8 = +3 L/hr.",
            "Therefore Leak speed = 3 − 4 = −1 L/hr => Time to empty 24L = 24 / 1 = 24 hours.",
          ],
          finalAnswer: "24 hours",
        },
        method2Shortcut: {
          label: "Way 2: Direct Formula (A×B)/(B−A)",
          steps: [
            "(6 × 8) / (8 − 6) = 48 / 2 = 24 hours!",
          ],
          finalAnswer: "24 hours",
        },
        trapAlert: "If the leak empties at 4 L/min and empties in 24h, multiply 4×60×24 for total litres capacity!",
      },
      {
        typeTitle: "Type 2: Staggered Clock Times (8 AM, 9 AM, 10 AM)",
        howMncTwistsIt:
          "Tests careful accounting when pipes turn on at different clock hours.",
        sampleQuestion:
          "Pipes A and B can fill a tank in 15h and 20h, while C empties it in 10h. If A opens at 8 AM, B at 9 AM, and C at 10 AM, when is the tank empty/full?",
        method1Traditional: {
          label: "Way 1: Track Water Until 10 AM (LCM = 60L)",
          steps: [
            "Capacity = 60L. Rates: A = +4 L/h, B = +3 L/h, C = −6 L/h.",
            "8–9 AM (A alone): +4 L in tank.",
            "9–10 AM (A+B): +4+3 = +7 L -> Total at 10 AM = 11 L.",
            "After 10 AM (A+B+C): 4+3−6 = +1 L/h! Remaining 60 − 11 = 49 L filled in 49 hrs -> 59 hours from 10 AM? (Or wait: check rates carefully — if C was −8 L/h, net −1 L/h empties 11L in 11 hours -> 9 PM!).",
          ],
          finalAnswer: "49 hours after 10 AM (11 AM two days later)",
        },
        method2Shortcut: {
          label: "Way 2: Always Check Sign After Last Pipe Opens",
          steps: [
            "If final net rate > 0, calculate remaining (Capacity − Current Volume) / Net Rate.",
            "If final net rate < 0, the tank CANNOT fill further — calculate Current Volume / |Net Rate| to find when it EMPTIES!",
          ],
          finalAnswer: "Depends strictly on sign of net rate after last tap opens",
        },
        trapAlert: "Always verify whether net rate after all taps open is positive (fills) or negative (empties)!",
      },
    ],
  },

  "time-speed-distance-trains": {
    intuitionTitle: "Distance = Speed × Time — And Watch Unit Conversion (5/18) + Relative Direction!",
    deepWalkthrough:
      "Every TSD, Trains, and Boats question comes from one equation: D = S × T. Two core concepts dominate MNC exams: (1) Relative Speed (when two bodies move in opposite directions, their gap closes at S1 + S2; in the same direction, at |S1 − S2|), and (2) Proportionality (if Distance is constant, Speed is inversely proportional to Time!).\n\nFor Trains: crossing a pole/man covers ONLY train's own length L; crossing a bridge/platform of length P covers L + P. For Boats: downstream aids speed (B + W), upstream opposes speed (B − W).",
    subtopics: [
      {
        title: "1. Unit Conversion (km/h <-> m/s)",
        explanation: "Never mix km/h speeds with seconds or meter lengths.",
        keyRule: "km/h -> m/s: × 5/18  |  m/s -> km/h: × 18/5.",
      },
      {
        title: "2. Average Speed (Equal Distance vs Equal Time)",
        explanation: "Average speed is ALWAYS Total Distance / Total Time, NOT (v1+v2)/2!",
        keyRule: "Equal distances: 2xy/(x+y). Equal times: (x+y)/2.",
      },
      {
        title: "3. Late vs Early Office Arrival (Constant Distance Ratio)",
        explanation: "Walking at 3/4th speed makes you take 4/3rd time (+1/3 extra time = minutes late).",
        keyRule: "D = [S1 × S2 / |S1 − S2|] × ΔT (time difference in hours!).",
      },
      {
        title: "4. Trains Crossing Poles, Platforms & Moving Trains",
        explanation: "Total distance covered is always the sum of non-point lengths.",
        keyRule: "Crossing pole: D = L. Platform: D = L + P. Train 2: D = L1 + L2 with Relative Speed.",
      },
      {
        title: "5. Boats & Streams (Downstream vs Upstream)",
        explanation: "Downstream D = B + W, Upstream U = B − W.",
        keyRule: "Still-water boat speed B = (D + U)/2  |  Stream speed W = (D − U)/2.",
      },
    ],
    formulaCards: [
      {
        name: "Average Speed for Equal Distances",
        formula: "Avg Speed = (2 × v1 × v2) / (v1 + v2)",
        meaning: "Harmonic mean when going and returning the exact same distance.",
        whenToUse: "Going at 40 km/h and returning the same route at 60 km/h.",
        miniExample: "(2 × 40 × 60) / 100 = 48 km/h (NOT 50 km/h!).",
      },
      {
        name: "Early / Late Arrival Distance",
        formula: "Distance = [(S1 × S2) / |S1 − S2|] × (Δt in hours)",
        meaning: "If 10 min late at S1 and 5 min early at S2, Δt = (10 + 5)/60 = 1/4 hr.",
        whenToUse: "School/office late vs early speed comparison problems.",
        miniExample: "4 km/h (10m late) vs 6 km/h (5m early): (24/2) × (15/60) = 3 km.",
      },
      {
        name: "Boats Speed Inverse Solver",
        formula: "Boat B = (D + U) / 2   |   Stream W = (D − U) / 2",
        meaning: "D = Downstream speed, U = Upstream speed.",
        whenToUse: "Given downstream and upstream speeds (or distance/time for each).",
        miniExample: "D=14, U=8 => Boat = 11 km/h, Stream = 3 km/h.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Early vs Late Speed Change Trap",
        howMncTwistsIt:
          "Students confuse subtracting vs adding the two time gaps (late+late -> subtract, late+early -> add!).",
        sampleQuestion:
          "Walking at 5 km/h, a student reaches college 15 minutes late. Walking at 6 km/h, he reaches 5 minutes early. Find distance to college.",
        method1Traditional: {
          label: "Way 1: Time Equation D/5 − D/6 = Gap",
          steps: [
            "Time difference between 15m late and 5m early = 15 + 5 = 20 minutes = 1/3 hour.",
            "D/5 − D/6 = 1/3 => (6D − 5D)/30 = 1/3.",
            "D/30 = 1/3 => D = 10 km.",
          ],
          finalAnswer: "10 km",
        },
        method2Shortcut: {
          label: "Way 2: Product/Diff × Δt",
          steps: [
            "[(5 × 6) / (6 − 5)] × (20 / 60) = 30 × (1/3) = 10 km!",
          ],
          finalAnswer: "10 km",
        },
        trapAlert: "Opposite sides (late & early) -> ADD minutes. Same side (both late or both early) -> SUBTRACT!",
      },
      {
        typeTitle: "Type 2: Train Passing a Man Walking in Opposite/Same Direction",
        howMncTwistsIt:
          "Students mistakenly include platform length or forget the man's speed isn't zero.",
        sampleQuestion:
          "A 150m train running at 68 km/h passes a jogger running in the SAME direction at 8 km/h. How long does it take?",
        method1Traditional: {
          label: "Way 1: Relative Speed First, Then Convert",
          steps: [
            "Same direction => Relative Speed = 68 − 8 = 60 km/h.",
            "Convert to m/s: 60 × (5/18) = 50/3 m/s.",
            "Distance = Train length only = 150 m.",
            "Time = 150 / (50/3) = 9 seconds.",
          ],
          finalAnswer: "9 seconds",
        },
        method2Shortcut: {
          label: "Way 2: 60 km/h = 50/3 m/s Directly",
          steps: [
            "Difference = 60 km/h. Distance = 150m -> 150 / (60 × 5/18) = (150 × 18) / 300 = 9s.",
          ],
          finalAnswer: "9 seconds",
        },
        trapAlert: "Always convert AFTER taking relative speed sum/difference so numbers stay round!",
      },
    ],
  },

  "averages-and-ages": {
    intuitionTitle: "Average Is Just 'Equal Distribution' — Use Deviations Around an Assumed Center!",
    deepWalkthrough:
      "Average = Sum / Count. That means if a group of 10 students averages 60 marks, pretend EVERY single student holds 60 marks. When an 11th student joins and the average rises to 62 (+2 per person), the newcomer MUST have brought 62 for themselves PLUS +2 extra for each of the previous 10 students = 62 + 20 = 82!\n\nFor Problems on Ages: Remember the GOLDEN RULE — the age difference between any two people NEVER changes over time (5 years ago, today, or 20 years from now, your elder sibling is always older by the exact same years!).",
    subtopics: [
      {
        title: "1. Deviation Method for Joining / Leaving / Replacing Members",
        explanation: "Track how many units above or below the old average each newcomer adds to every member.",
        keyRule: "Replacement Value = Left Person + (N × Change in Avg).",
      },
      {
        title: "2. Weighted Average of Two Groups",
        explanation: "Average of Class A (n1, avg1) and Class B (n2, avg2) pulls closer to the bigger class.",
        keyRule: "Weighted Avg = (n1·A1 + n2·A2) / (n1 + n2).",
      },
      {
        title: "3. Arithmetic Progression (Consecutive Odd/Even/Natural Numbers)",
        explanation: "For any evenly spaced list, Average is ALWAYS the exact middle term (or average of first & last).",
        keyRule: "Avg = (First + Last) / 2.",
      },
      {
        title: "4. Ages Past-Present-Future Difference Scaling",
        explanation: "Equalize the unit gap between two time snapshots ('5 years ago ratio' vs '5 years hence ratio').",
        keyRule: "Age difference between two people stays invariant across all decades.",
      },
    ],
    formulaCards: [
      {
        name: "Replacement Weight/Age Formula",
        formula: "New Member = Replaced Member ± (Total Count × Change in Average)",
        meaning: "Use + if average increased, − if average dropped.",
        whenToUse: "One person leaves a group of N and a new person takes their seat.",
        miniExample: "8 men avg rises 1.5kg when 65kg man replaced => New = 65 + 8×1.5 = 77 kg.",
      },
      {
        name: "Cricket Batting / Bowling Average",
        formula: "Runs Needed = New Avg × (n + 1) − Old Avg × n",
        meaning: "Or simply: New Avg + (n × Avg Increase).",
        whenToUse: "Innings score needed in match 11 to raise average by 3 runs.",
        miniExample: "Avg 40 in 10 matches, 11th makes avg 43 => 43 + 10×3 = 73 runs.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Misread Value / Replacement Correction",
        howMncTwistsIt:
          "Two numbers misread at once or new member joins instead of replacing.",
        sampleQuestion:
          "The average weight of 10 students increases by 2 kg when a student weighing 50 kg is replaced by a new student. Find the new student's weight.",
        method1Traditional: {
          label: "Way 1: Total Sum Difference",
          steps: [
            "Total increase across 10 students = 10 × 2 = +20 kg.",
            "Since the count stayed 10, New − Old = +20.",
            "New weight = 50 + 20 = 70 kg.",
          ],
          finalAnswer: "70 kg",
        },
        method2Shortcut: {
          label: "Way 2: Instant Deviation Check",
          steps: [
            "New student covers 50 kg + adds 2 kg to all 10 seats = 50 + 20 = 70 kg!",
          ],
          finalAnswer: "70 kg",
        },
        trapAlert: "Notice the word 'replaced' vs 'joined'! If a newcomer JOINS (count becomes 11), add New Avg + 10×change.",
      },
      {
        typeTitle: "Type 2: Ages Ratio Across Past & Future",
        howMncTwistsIt:
          "Uses '6 years ago' AND '4 years hence' in the same question so total time gap is 10 years, not 2!",
        sampleQuestion:
          "Six years ago, A:B age ratio was 6:5. Four years from now, it will be 11:10. Find B's present age.",
        method1Traditional: {
          label: "Way 1: Algebraic Ratio Setup",
          steps: [
            "Let ages 6 years ago be 6x and 5x.",
            "After 6+4 = 10 years: (6x + 10) / (5x + 10) = 11 / 10.",
            "60x + 100 = 55x + 110 => 5x = 10 => x = 2.",
            "B's age 6 yrs ago = 5(2) = 10 => Present age = 10 + 6 = 16 years.",
          ],
          finalAnswer: "16 years",
        },
        method2Shortcut: {
          label: "Way 2: Constant Gap Shortcut",
          steps: [
            "Gap of 6:5 is 1; gap of 11:10 is 1 (already aligned!).",
            "Both terms grew by +5 units (6->11, 5->10) over 6 + 4 = 10 years.",
            "5 units = 10 yrs => 1 unit = 2 yrs. B 6 yrs ago = 5×2 = 10 -> Present = 16!",
          ],
          finalAnswer: "16 years",
        },
        trapAlert: "Never forget to add '6' back to convert '6 years ago' to PRESENT age!",
      },
    ],
  },

  "permutations-and-combinations": {
    intuitionTitle: "Ask ONE Question First: Does Changing the Order Create a Different Outcome?",
    deepWalkthrough:
      "Permutations (nPr) vs Combinations (nCr) trip students up only when they guess formulas blindly. Here is the clean mental test: If picking Alice then Bob is DIFFERENT from Bob then Alice (PIN codes, podium ranks 1st/2nd/3rd, word anagrams), ORDER MATTERS -> Permutation. If Alice + Bob is the SAME team as Bob + Alice (handshake, committee, card hand), ORDER DOES NOT MATTER -> Combination.\n\nFundamental Principle: 'AND' (both steps required) => MULTIPLY choices. 'OR' (mutually exclusive cases) => ADD choices.",
    subtopics: [
      {
        title: "1. AND (Multiply) vs OR (Add) Counting Principle",
        explanation: "Break multi-condition problems into independent slots, starting with the MOST restricted slot first.",
        keyRule: "Fill constrained digit/letter slots first (e.g., unit digit even, leading digit non-zero).",
      },
      {
        title: "2. Word Arrangements & Identical Letter Division",
        explanation: "When letters repeat (like MISSISSIPPI or ARRANGE), divide n! by factorial of each repeated count.",
        keyRule: "Arrangements = n! / (p! × q! × r!).",
      },
      {
        title: "3. Vowels Always Together (Bundle/Tie) vs Never Together (Gap Method)",
        explanation: "Tie 'Always Together' items into 1 super-block (then permute inside the block). For 'Never Together', seat others first and drop into gaps!",
        keyRule: "Never-Together = Use Gaps (NOT Total minus Together when >=3 items are forbidden to touch!).",
      },
      {
        title: "4. Circular Seating Arrangements",
        explanation: "A circle has no fixed start seat until someone sits down.",
        keyRule: "N distinct people around a table = (n − 1)!. Necklace (clockwise=anticlockwise) = (n − 1)!/2.",
      },
      {
        title: "5. Committee Selection ('At Least' / Handshakes / Diagonals)",
        explanation: "Use complementary counting for 'at least 1' (Total − None) and case-split for 'at least k'.",
        keyRule: "Handshakes = nC2. Polygon Diagonals = nC2 − n = n(n−3)/2.",
      },
    ],
    formulaCards: [
      {
        name: "Permutation vs Combination",
        formula: "nPr = n! / (n − r)!   |   nCr = n! / [r! (n − r)!]",
        meaning: "nPr arranges r items out of n; nCr selects r items without order.",
        whenToUse: "nPr for codes/ranks/words; nCr for teams/committees/balls.",
        miniExample: "5C2 = (5×4)/(2×1) = 10 teams; 5P2 = 5×4 = 20 rank pairs.",
      },
      {
        name: "Symmetry & Complement Shortcut",
        formula: "nCr = nC(n − r)   |   At least 1 = Total Ways − Zero Ways",
        meaning: "Picking 8 out of 10 is numerically identical to leaving 2 out of 10.",
        whenToUse: "Large r values or 'at least 1 woman on committee'.",
        miniExample: "10C8 = 10C2 = (10×9)/2 = 45.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Vowels Never Together (3+ Vowels Trap!)",
        howMncTwistsIt:
          "For 2 vowels, Total − Together works. For 3 vowels (like 'EQUATION' or 'OPTICAL'), Total − All-3-Together STILL leaves 2 vowels touching!",
        sampleQuestion:
          "In how many ways can the letters of 'OPTICAL' be arranged so that NO two vowels come together?",
        method1Traditional: {
          label: "Way 1: Gap Insertion Method (Always Exact!)",
          steps: [
            "Letters in OPTICAL (7 distinct): Consonants = P, T, C, L (4). Vowels = O, I, A (3).",
            "First arrange the 4 consonants: 4! = 24 ways.",
            "This creates 5 gaps: _ P _ T _ C _ L _.",
            "Choose and arrange 3 vowels into 5 gaps: 5P3 = 5 × 4 × 3 = 60 ways.",
            "Total = 24 × 60 = 1,440 ways.",
          ],
          finalAnswer: "1,440 ways",
        },
        method2Shortcut: {
          label: "Way 2: Bundle Rule ONLY When Question Says 'All Together'",
          steps: [
            "If question asked 'vowels always together': tie (OIA) as 1 block -> 5 blocks = 5! × 3! = 720.",
            "Notice 7! − 720 = 4,320 != 1,440 because two vowels can still sit next to each other! So ALWAYS use Gap Method for 'no two together'.",
          ],
          finalAnswer: "1,440 ways",
        },
        trapAlert: "Total − (All Together) ONLY prevents ALL 3 from grouping, NOT pairs from touching! Always use Gaps.",
      },
      {
        typeTitle: "Type 2: Even Digits Formed With Repetition Prohibited & '0' Present",
        howMncTwistsIt:
          "Including digit '0' creates a clash between 'even last digit' and 'non-zero first digit'!",
        sampleQuestion:
          "How many 3-digit even numbers can be formed using digits {0, 1, 2, 3, 4} without repetition?",
        method1Traditional: {
          label: "Way 1: Split Case: Ends with '0' vs Ends with {2, 4}",
          steps: [
            "Case A (Units digit = 0): 1 choice for last. First digit = 4 choices ({1,2,3,4}). Middle = 3 choices => 4×3×1 = 12.",
            "Case B (Units digit ∈ {2,4}): 2 choices for last. First digit CANNOT be 0 or used last digit => 3 choices! Middle can include 0 => 3 choices => 3×3×2 = 18.",
            "Total = 12 + 18 = 30.",
          ],
          finalAnswer: "30 numbers",
        },
        method2Shortcut: {
          label: "Way 2: Total Valid 3-Digit − Odd Numbers",
          steps: [
            "Total 3-digit without repeat: 4 × 4 × 3 = 48.",
            "Odd (last ∈ {1,3}): First ≠ 0,≠last -> 3 × 3 × 2 = 18.",
            "Even = 48 − 18 = 30!",
          ],
          finalAnswer: "30 numbers",
        },
        trapAlert: "Never multiply 4 × 3 × 3 blindly when 0 is both allowed at end and banned at start — split cases!",
      },
    ],
  },

  "probability": {
    intuitionTitle: "Probability = (Favorable Outcomes) / (Total Equally Likely Outcomes) — Use '1 − Opposite' for 'At Least One'",
    deepWalkthrough:
      "Every probability sits cleanly between 0 and 1. The single biggest speedup in placement tests (Accenture, Infosys, Goldman Sachs, Amazon) is noticing when counting the OPPOSITE event takes 5 seconds while counting forward takes 3 messy cases.\n\nAlways distinguish Dependent draws ('without replacement' — denominator drops each pick!) from Independent events (coin tosses, two students solving a puzzle independently). When both A and B can solve a problem independently, 'problem gets solved' simply means 1 − (BOTH fail)!",
    subtopics: [
      {
        title: "1. Coins & Dice Sample Spaces",
        explanation: "1 die = 6, 2 dice = 36 outcomes. Sum frequency forms a clean triangle from sum 2 (1 way) peaking at sum 7 (6 ways).",
        keyRule: "2 Dice Sum Ways: Sum 2,12->1; 3,11->2; 4,10->3; 5,9->4; 6,8->5; 7->6.",
      },
      {
        title: "2. Playing Cards Deck Anatomy (52 Cards)",
        explanation: "4 Suits (13 each): 26 Red (Hearts, Diamonds) + 26 Black (Spades, Clubs); 12 Face Cards (J, Q, K of 4 suits).",
        keyRule: "Ace is NOT a face card! Face cards = 12 (J, Q, K).",
      },
      {
        title: "3. Colored Balls Drawn Simultaneously vs Sequentially",
        explanation: "Use nCr when picking multiple balls together (simultaneously or without replacement).",
        keyRule: "P(At least 1 red) = 1 − P(Zero red).",
      },
      {
        title: "4. Independent Problem Solving & Union Probability",
        explanation: "When A, B attempt a problem independently, P(A ∪ B) = 1 − P(A')P(B').",
        keyRule: "Never add P(A) + P(B) without subtracting P(A ∩ B)!",
      },
    ],
    formulaCards: [
      {
        name: "Complementary 'At Least 1' Law",
        formula: "P(At least one) = 1 − P(None)",
        meaning: "Turns multi-case '1 or 2 or 3 successes' into 1 single multiplication.",
        whenToUse: "'At least one head in 4 tosses', 'at least one solves the problem', 'at least one defective'.",
        miniExample: "4 coins, P(≥1 Head) = 1 − (1/2)^4 = 15/16.",
      },
      {
        name: "Addition Rule (General)",
        formula: "P(A or B) = P(A) + P(B) − P(A and B)",
        meaning: "Subtracts overlap so elements in both sets aren't double-counted.",
        whenToUse: "Picking a card that is Red OR a King (2 Red Kings overlap!).",
        miniExample: "26/52 + 4/52 − 2/52 = 28/52 = 7/13.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Independent Solvers ('A solves with 1/2, B with 1/3 -> Problem Solved?')",
        howMncTwistsIt:
          "Students mistakenly add 1/2 + 1/3 = 5/6 (which exceeds 1 when 3 solvers exist!).",
        sampleQuestion:
          "Probability A solves a bug is 1/2, B solves it is 1/3, and C solves it is 1/4. If all three try independently, what is the probability the bug gets solved?",
        method1Traditional: {
          label: "Way 1: Complement (All Three Fail)",
          steps: [
            "P(A fails) = 1 − 1/2 = 1/2.",
            "P(B fails) = 1 − 1/3 = 2/3.",
            "P(C fails) = 1 − 1/4 = 3/4.",
            "P(All fail) = (1/2) × (2/3) × (3/4) = 1/4.",
            "P(Solved by at least one) = 1 − 1/4 = 3/4.",
          ],
          finalAnswer: "3/4 (75%)",
        },
        method2Shortcut: {
          label: "Way 2: Direct Cancellation Check",
          steps: [
            "Notice 2s and 3s telescope in (1/2)(2/3)(3/4) = 1/4 -> 1 − 1/4 = 3/4 in 5 seconds!",
          ],
          finalAnswer: "3/4",
        },
        trapAlert: "Never add independent probabilities directly: 1/2 + 1/3 + 1/4 = 13/12 (>100% impossible!).",
      },
      {
        typeTitle: "Type 2: Two Dice Sum Triangle",
        howMncTwistsIt:
          "Asks 'sum is a prime' or 'sum at least 9' instead of one exact number.",
        sampleQuestion:
          "Two fair dice are rolled simultaneously. What is the probability of getting a sum greater than 9?",
        method1Traditional: {
          label: "Way 1: Enumerate Pairs",
          steps: [
            "Total pairs = 6 × 6 = 36.",
            "Sum > 9 means Sum = 10, 11, or 12.",
            "Sum 10: (4,6),(5,5),(6,4) [3]; Sum 11: (5,6),(6,5) [2]; Sum 12: (6,6) [1].",
            "Favorable = 3 + 2 + 1 = 6 => 6 / 36 = 1/6.",
          ],
          finalAnswer: "1/6",
        },
        method2Shortcut: {
          label: "Way 2: Sum Symmetry Triangle (13 − S Rule)",
          steps: [
            "For any sum S >= 7 on 2 dice, count = 13 − S.",
            "Sum 10 -> 3; Sum 11 -> 2; Sum 12 -> 1. Total = 6 / 36 = 1/6.",
          ],
          finalAnswer: "1/6",
        },
        trapAlert: "'Greater than 9' EXCLUDES 9 itself! Always check '>' vs 'at least'.",
      },
    ],
  },

  "number-system-hcf-lcm": {
    intuitionTitle: "Numbers Have Fingerprints: Unit Cycles, Divisibility Rules, and Remainder Theorems",
    deepWalkthrough:
      "Number System is the foundation of online coding assessments and TCS NQT / Cognizant quantitative sections. Instead of expanding huge powers like 7^2026 or multiplying giant remainders, reduce EVERY base modulo the divisor or track repeating unit-digit cycles (every digit's powers repeat within 4 steps!).\n\nAlso keep HCF vs LCM crystal clear: HCF divides ALL given numbers (maximum tile size / equal group count), while LCM is divisible BY all given numbers (bells ringing together / runners meeting at start line).",
    subtopics: [
      {
        title: "1. Divisibility Rules (2, 3, 4, 5, 8, 9, 11, 72, 88)",
        explanation: "Composite divisors split into coprime parts: divisible by 72 => test both 8 (last 3 digits) and 9 (digit sum).",
        keyRule: "11 rule: |(Sum of odd-place digits) − (Sum of even-place digits)| is 0 or multiple of 11.",
      },
      {
        title: "2. Unit Digit Cyclicity (Period ≤ 4)",
        explanation: "Last digits of powers repeat every 4 exponents: divide exponent by 4 (use remainder 4 if remainder is 0!).",
        keyRule: "0,1,5,6 always stay themselves. 4,9 alternate (odd/even). 2,3,7,8 cycle every 4.",
      },
      {
        title: "3. HCF × LCM = Product & Bells/Remainder Patterns",
        explanation: "For two numbers A, B: A×B = HCF×LCM. Common remainder k => LCM(divisors) + k.",
        keyRule: "Same difference d between divisor & remainder => LCM(divisors) − d.",
      },
      {
        title: "4. Trailing Zeroes & Highest Power in n!",
        explanation: "Zeroes at the end of n! come from pairs of (2 × 5), bottlenecked by factor 5.",
        keyRule: "Trailing zeroes in n! = ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ...",
      },
    ],
    formulaCards: [
      {
        name: "Two-Number HCF & LCM Link",
        formula: "A × B = HCF(A, B) × LCM(A, B)",
        meaning: "True ONLY for TWO numbers (not 3!). Let numbers be Hx and Hy with gcd(x,y)=1.",
        whenToUse: "Given HCF, LCM, and one number (or counting valid pairs).",
        miniExample: "HCF=12, LCM=72, A=24 => B = (12×72)/24 = 36.",
      },
      {
        name: "Unit Digit Exponent Cycle",
        formula: "Unit Digit(a^n) = Unit Digit(base_last_digit ^ r)  where r = n mod 4 (use 4 if 0)",
        meaning: "Wait—only replace remainder 0 with 4 (not 0!).",
        whenToUse: "Finding last digit of large powers like 237^453.",
        miniExample: "7^453 -> 53 mod 4 = 1 -> 7^1 = 7.",
      },
    ],
    questionTypesAndWays: [
      {
        typeTitle: "Type 1: Bells / Traffic Lights / Runners LCM + Remainder Variations",
        howMncTwistsIt:
          "Asks 'how many times in 1 hour' -> students forget to ADD +1 for the initial toll at t = 0!",
        sampleQuestion:
          "Four bells toll at intervals of 4, 6, 8, and 12 seconds. If they toll together at 10:00 AM, how many times will they toll together in the next 4 minutes (inclusive)?",
        method1Traditional: {
          label: "Way 1: LCM Interval + Boundary Check",
          steps: [
            "LCM(4, 6, 8, 12) = 24 seconds (they ring together every 24s).",
            "Total duration = 4 minutes = 240 seconds.",
            "Intervals inside 240s = 240 / 24 = 10 tolls after t=0.",
            "Including the starting toll at 10:00 AM: 10 + 1 = 11 times.",
          ],
          finalAnswer: "11 times",
        },
        method2Shortcut: {
          label: "Way 2: Formula ⌊Total Time / LCM⌋ + 1",
          steps: [
            "240 / 24 + 1 = 11!",
          ],
          finalAnswer: "11 times",
        },
        trapAlert: "Always check if the question includes the initial toll at t=0 ('how many times together in X mins' usually adds +1!).",
      },
      {
        typeTitle: "Type 2: 6-Digit Number Divisible by 72 or 88 (Find Missing Digits)",
        howMncTwistsIt:
          "Frequently tested in TCS NQT & SSC/Product OAs: find 5x − 3y for divisible 72.",
        sampleQuestion:
          "If the 6-digit number 4x573y is divisible by 72, find the value of (x + y).",
        method1Traditional: {
          label: "Way 1: Split 72 = 8 × 9 (Coprime Rule)",
          steps: [
            "For divisibility by 8, last 3 digits '73y' must be divisible by 8.",
            "720 + 16 = 736 => y = 6 (only valid digit 0–9!).",
            "For divisibility by 9, sum of digits = 4 + x + 5 + 7 + 3 + 6 = 25 + x.",
            "Next multiple of 9 after 25 is 27 => x = 2. Therefore x + y = 2 + 6 = 8.",
          ],
          finalAnswer: "8",
        },
        method2Shortcut: {
          label: "Way 2: Always Solve '8' First, Then '9'",
          steps: [
            "8 fixes last digit y immediately (736 ÷ 8 = 92), leaving only 1 unknown x for digit sum mod 9.",
          ],
          finalAnswer: "8",
        },
        trapAlert: "Always decompose into COPRIME factors (8×9=72, 8×11=88) — never 6×12 (not coprime!).",
      },
    ],
  },
};
