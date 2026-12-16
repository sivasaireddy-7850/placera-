import { PrismaClient } from "@prisma/client";
import { APTITUDE_DEEP_GUIDES } from "./seed-aptitude-deep";

interface SolvedExample {
  company: string;
  yearEra: string;
  problem: string;
  steps: string[];
  answer: string;
}

interface QuestionInput {
  companyTag: string;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
}

interface TopicInput {
  order: number;
  slug: string;
  title: string;
  category: string;
  mncTags: string;
  summary: string;
  formulas: string;
  explanation: string;
  solvedExamples: SolvedExample[];
  passingPercentage: number;
  questions: QuestionInput[];
}

export const APTITUDE_TOPICS: TopicInput[] = [
  {
    order: 1,
    slug: "percentages-successive-change",
    title: "Percentages & Successive Change",
    category: "Quantitative Aptitude",
    mncTags: "TCS NQT, Infosys, Wipro, Accenture",
    summary:
      "Master fraction-to-percentage shortcuts, successive price/salary hikes, and base-change traps tested heavily in campus placement tests over the last 20 years.",
    formulas:
      "1) x% = x/100  |  Common fractions: 1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/12 = 8.33%\n" +
      "2) Successive % change of a% and b%: Net % = a + b + (ab / 100)\n" +
      "3) If A is x% more than B, then B is [x / (100 + x)] × 100 % less than A\n" +
      "4) Price rises by r% => reduce consumption by [r / (100 + r)] × 100 % to keep expenditure constant",
    explanation:
      "Top MNCs (especially TCS NQT and Infosys) rarely ask plain 'find 20% of 500'. Instead, they test base switching (comparing A->B vs B->A), successive discounts or salary revisions, and exam passing-mark equations. Converting percentages into simple fractions lets you solve most questions mentally in under 25 seconds without messy decimals.",
    solvedExamples: [
      {
        company: "TCS NQT",
        yearEra: "15-Year Classic Pattern",
        problem:
          "If the price of petrol increases by 25%, by what percent must a commuter reduce consumption so that monthly petrol expenditure stays the same?",
        steps: [
          "Formula: Reduction % = [r / (100 + r)] × 100",
          "Substitute r = 25: (25 / 125) × 100",
          "25 / 125 = 1 / 5 = 20%",
        ],
        answer: "20%",
      },
      {
        company: "Infosys",
        yearEra: "10-Year Pattern",
        problem:
          "An employee gets a 20% salary increment followed by a 10% deduction due to tax restructuring. Find the net percentage change.",
        steps: [
          "Use successive change formula: a + b + (ab / 100)",
          "Here a = +20, b = -10",
          "Net = 20 - 10 + (20 × -10)/100 = 10 - 2 = +8%",
        ],
        answer: "8% increase",
      },
      {
        company: "Wipro NLTH",
        yearEra: "10-Year Pattern",
        problem:
          "A student needs 40% to pass. He scores 175 marks and fails by 25 marks. What are the maximum marks?",
        steps: [
          "Passing marks = 175 + 25 = 200",
          "40% of Max Marks = 200",
          "Max Marks = (200 × 100) / 40 = 500",
        ],
        answer: "500 marks",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "TCS NQT",
        question: "If A's salary is 25% more than B's salary, by what percent is B's salary less than A's?",
        optionA: "20%",
        optionB: "25%",
        optionC: "18.5%",
        optionD: "15%",
        correctAnswer: "A",
        explanation: "Using [x/(100+x)] × 100 = (25/125) × 100 = 20%.",
        difficulty: "EASY",
      },
      {
        companyTag: "Infosys",
        question: "Two successive price increases of 10% and 20% are equivalent to a single increase of:",
        optionA: "30%",
        optionB: "32%",
        optionC: "28%",
        optionD: "33%",
        correctAnswer: "B",
        explanation: "Net % = 10 + 20 + (10×20)/100 = 30 + 2 = 32%.",
        difficulty: "EASY",
      },
      {
        companyTag: "Wipro",
        question: "In an election between two candidates, one got 55% of valid votes and won by 2,400 votes (no invalid votes). Total votes polled were:",
        optionA: "20,000",
        optionB: "22,000",
        optionC: "24,000",
        optionD: "26,000",
        correctAnswer: "C",
        explanation: "Winner got 55%, loser got 45%. Difference = 10% = 2,400 => 100% = 24,000.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Accenture",
        question: "A number is first increased by 20% and then decreased by 20%. The net change in the number is:",
        optionA: "0% change",
        optionB: "4% increase",
        optionC: "4% decrease",
        optionD: "2% decrease",
        correctAnswer: "C",
        explanation: "Equal +x% and -x% gives -(x²/100)% = -(400/100)% = 4% decrease.",
        difficulty: "EASY",
      },
      {
        companyTag: "Cognizant",
        question: "A town's population increases by 10% each year. If its current population is 10,000, what will it be after 2 years?",
        optionA: "12,000",
        optionB: "12,100",
        optionC: "11,500",
        optionD: "12,200",
        correctAnswer: "B",
        explanation: "10,000 × 1.1 × 1.1 = 12,100.",
        difficulty: "EASY",
      },
    ],
  },
  {
    order: 2,
    slug: "profit-loss-discount",
    title: "Profit, Loss & Dishonest Weight",
    category: "Quantitative Aptitude",
    mncTags: "TCS NQT, Accenture, Cognizant, Capgemini",
    summary:
      "Solve Cost Price / Selling Price reversals, Marked Price discount chains, and false-weight profit problems with 100% accuracy.",
    formulas:
      "1) Profit% = [(SP - CP) / CP] × 100   |   Loss% = [(CP - SP) / CP] × 100\n" +
      "2) SP = CP × (100 + P%) / 100 = MP × (100 - D%) / 100\n" +
      "3) CP / MP = (100 - D%) / (100 + P%)\n" +
      "4) Dishonest dealer selling at CP using false weight: Profit% = [(True Wt - False Wt) / False Wt] × 100",
    explanation:
      "Over 20 years of MNC drives, two patterns dominate Profit & Loss: (a) 'Cost price of 12 articles equals selling price of 10 articles', and (b) computing MP markup after giving a discount and still earning profit. Remembering CP/MP = (100 - D%)/(100 + P%) converts multi-step Marked Price word problems into one-line arithmetic.",
    solvedExamples: [
      {
        company: "Accenture",
        yearEra: "15-Year Classic Pattern",
        problem: "The cost price of 15 pens equals the selling price of 12 pens. Find the profit percentage.",
        steps: [
          "15 × CP = 12 × SP  =>  SP / CP = 15 / 12 = 5 / 4",
          "Assume CP = 4, SP = 5 => Profit = 1",
          "Profit% = (1 / 4) × 100 = 25%",
        ],
        answer: "25% profit",
      },
      {
        company: "TCS NQT",
        yearEra: "10-Year Pattern",
        problem: "A shopkeeper marks goods such that after giving a 20% discount, he still makes a 20% profit. What % above CP did he mark?",
        steps: [
          "CP / MP = (100 - D) / (100 + P) = (100 - 20) / (100 + 20) = 80 / 120 = 2 / 3",
          "If CP = 2, MP = 3 => Markup = 1",
          "Markup% = (1 / 2) × 100 = 50%",
        ],
        answer: "50% above CP",
      },
      {
        company: "Cognizant",
        yearEra: "10-Year Pattern",
        problem: "A dealer sells rice at cost price but uses an 800g weight instead of 1kg. Find his gain percentage.",
        steps: [
          "Gain% = [(1000 - 800) / 800] × 100",
          "= (200 / 800) × 100 = 25%",
        ],
        answer: "25%",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "TCS NQT",
        question: "If the cost price of 20 items equals the selling price of 16 items, the profit percentage is:",
        optionA: "20%",
        optionB: "25%",
        optionC: "16%",
        optionD: "30%",
        correctAnswer: "B",
        explanation: "SP/CP = 20/16 = 5/4 => Profit = 1/4 = 25%.",
        difficulty: "EASY",
      },
      {
        companyTag: "Accenture",
        question: "By selling an article for ₹720, a trader incurs a 10% loss. At what price should he sell to gain 20%?",
        optionA: "₹900",
        optionB: "₹940",
        optionC: "₹960",
        optionD: "₹980",
        correctAnswer: "C",
        explanation: "90% of CP = 720 => CP = 800. Target SP = 120% of 800 = ₹960.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Cognizant",
        question: "Two successive discounts of 20% and 10% are equivalent to a single discount of:",
        optionA: "30%",
        optionB: "28%",
        optionC: "27%",
        optionD: "29%",
        correctAnswer: "B",
        explanation: "Net discount = 20 + 10 - (20×10)/100 = 28%.",
        difficulty: "EASY",
      },
      {
        companyTag: "Wipro",
        question: "Two bikes are sold at ₹99,000 each: one at 10% profit and the other at 10% loss. Overall profit/loss is:",
        optionA: "No profit, no loss",
        optionB: "1% profit",
        optionC: "1% loss",
        optionD: "2% loss",
        correctAnswer: "C",
        explanation: "When two items have identical SP with +x% and -x%, there is always a loss of (x²/100)% = 1%.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Capgemini",
        question: "A merchant offers a 10% discount on a Marked Price of ₹500 and still earns 12.5% profit. The Cost Price is:",
        optionA: "₹400",
        optionB: "₹420",
        optionC: "₹380",
        optionD: "₹450",
        correctAnswer: "A",
        explanation: "SP = 500 × 0.9 = ₹450. Since 1.125 × CP = 450, CP = 450 / 1.125 = ₹400.",
        difficulty: "MEDIUM",
      },
    ],
  },
  {
    order: 3,
    slug: "ratio-proportion-partnerships",
    title: "Ratio, Proportion & Partnerships",
    category: "Quantitative Aptitude",
    mncTags: "Infosys, Wipro, Capgemini, TCS",
    summary:
      "Combine multi-variable ratios (A:B, B:C), solve coin/mixture distribution questions, and split business profits proportional to capital × time.",
    formulas:
      "1) Combining A:B = x:y and B:C = p:q => A:B:C = xp : yp : yq\n" +
      "2) Partnership profit ratio = (Investment₁ × Time₁) : (Investment₂ × Time₂)\n" +
      "3) Mean proportional of a and b = √(ab)  |  Third proportional to a, b = b² / a",
    explanation:
      "Ratios form the backbone of Mixture & Alligation, Ages, Partnerships, and Data Interpretation. MNC tests check whether you scale the common linking term cleanly instead of writing long fractional equations.",
    solvedExamples: [
      {
        company: "Infosys",
        yearEra: "15-Year Classic Pattern",
        problem: "If A : B = 2 : 3 and B : C = 4 : 5, find A : B : C.",
        steps: [
          "Make B identical (LCM of 3 and 4 = 12)",
          "Multiply A:B by 4 => 8 : 12",
          "Multiply B:C by 3 => 12 : 15",
          "Combined A : B : C = 8 : 12 : 15",
        ],
        answer: "8 : 12 : 15",
      },
      {
        company: "Wipro",
        yearEra: "10-Year Pattern",
        problem:
          "A starts a business with ₹40,000. After 4 months, B joins with ₹60,000. In what ratio do they split profit at year end?",
        steps: [
          "A's capital runs 12 months: 40,000 × 12 = 480,000",
          "B's capital runs 8 months: 60,000 × 8 = 480,000",
          "Ratio = 480,000 : 480,000 = 1 : 1",
        ],
        answer: "1 : 1",
      },
      {
        company: "Capgemini",
        yearEra: "10-Year Pattern",
        problem: "Find the mean proportional between 9 and 16.",
        steps: ["Mean proportional = √(a × b) = √(9 × 16) = √144 = 12"],
        answer: "12",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "Infosys",
        question: "If A:B = 3:4 and B:C = 6:7, what is A:C?",
        optionA: "9 : 14",
        optionB: "3 : 7",
        optionC: "6 : 14",
        optionD: "9 : 16",
        correctAnswer: "A",
        explanation: "A/C = (A/B) × (B/C) = (3/4) × (6/7) = 18/28 = 9/14.",
        difficulty: "EASY",
      },
      {
        companyTag: "Wipro",
        question: "₹3,600 is divided among A, B, and C in the ratio 2 : 3 : 4. Find C's share.",
        optionA: "₹1,200",
        optionB: "₹1,600",
        optionC: "₹800",
        optionD: "₹1,800",
        correctAnswer: "B",
        explanation: "Total parts = 2 + 3 + 4 = 9. C's share = (4/9) × 3,600 = ₹1,600.",
        difficulty: "EASY",
      },
      {
        companyTag: "Capgemini",
        question: "A and B invest ₹20,000 and ₹30,000 for 12 months and 6 months respectively. Out of ₹14,000 profit, A gets:",
        optionA: "₹6,000",
        optionB: "₹8,000",
        optionC: "₹9,000",
        optionD: "₹7,500",
        correctAnswer: "B",
        explanation: "Ratio = (20,000×12) : (30,000×6) = 24 : 18 = 4 : 3. A's share = (4/7) × 14,000 = ₹8,000.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "TCS",
        question: "In a bag, ₹1, ₹2, and ₹5 coins are in the ratio 3 : 2 : 1 totaling ₹120. How many ₹5 coins are there?",
        optionA: "10",
        optionB: "12",
        optionC: "8",
        optionD: "15",
        correctAnswer: "A",
        explanation: "Value = 3k(1) + 2k(2) + 1k(5) = 12k = 120 => k = 10. ₹5 coins = 1k = 10.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Accenture",
        question: "Two numbers are in the ratio 3 : 5. If 9 is subtracted from each, the ratio becomes 12 : 23. The smaller number is:",
        optionA: "27",
        optionB: "33",
        optionC: "49",
        optionD: "55",
        correctAnswer: "B",
        explanation: "(3x - 9)/(5x - 9) = 12/23 => 69x - 207 = 60x - 108 => 9x = 99 => x = 11 => 3x = 33.",
        difficulty: "MEDIUM",
      },
    ],
  },
  {
    order: 4,
    slug: "time-and-work",
    title: "Time & Work (LCM Efficiency Method)",
    category: "Quantitative Aptitude",
    mncTags: "TCS NQT, Amazon OA, Infosys, Wipro",
    summary:
      "Replace slow 1/x fractions with the LCM Total Work Units method to solve alternating-day, leaving mid-way, and Men-Days-Hours problems fast.",
    formulas:
      "1) Total Work = LCM of individual days  |  Efficiency (units/day) = Total Work / Days\n" +
      "2) Chain Rule: (M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂\n" +
      "3) Wages are split in the ratio of actual work done (or efficiency if all work same days)",
    explanation:
      "Time & Work appears in nearly every campus placement test from TCS NQT to Amazon Online Assessments. Taking the LCM of days as Total Work turns messy fractions into clean integer additions (e.g., A = 3 units/day, B = 2 units/day).",
    solvedExamples: [
      {
        company: "TCS NQT",
        yearEra: "20-Year Classic Pattern",
        problem: "A can complete a task in 12 days and B in 18 days. Working together, how long will they take?",
        steps: [
          "Take Total Work = LCM(12, 18) = 36 units",
          "A's rate = 36/12 = 3 units/day; B's rate = 36/18 = 2 units/day",
          "Combined rate = 5 units/day => Time = 36 / 5 = 7.2 days",
        ],
        answer: "7.2 days (7 1/5 days)",
      },
      {
        company: "Amazon OA",
        yearEra: "10-Year Pattern",
        problem: "A takes 10 days, B takes 15 days. They work on alternate days starting with A. When is the work finished?",
        steps: [
          "Total Work = LCM(10, 15) = 30 units",
          "A = 3 units/day, B = 2 units/day",
          "In 2 days (A + B), 5 units are finished",
          "For 30 units: 30 / 5 = 6 cycles of 2 days = 12 days",
        ],
        answer: "12 days",
      },
      {
        company: "Infosys",
        yearEra: "15-Year Pattern",
        problem: "12 men finish a wall in 15 days working 8 hours/day. How many men finish it in 10 days working 6 hours/day?",
        steps: [
          "M₁D₁H₁ = M₂D₂H₂ => 12 × 15 × 8 = M₂ × 10 × 6",
          "M₂ = 1440 / 60 = 24 men",
        ],
        answer: "24 men",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "TCS NQT",
        question: "A finishes a job in 10 days and B in 15 days. Working together, they complete it in:",
        optionA: "5 days",
        optionB: "6 days",
        optionC: "7.5 days",
        optionD: "8 days",
        correctAnswer: "B",
        explanation: "Work = LCM(10,15) = 30. Rates: A=3, B=2 => 30/(3+2) = 6 days.",
        difficulty: "EASY",
      },
      {
        companyTag: "Infosys",
        question: "A and B together take 12 days, B and C take 15 days, C and A take 20 days. All three together take:",
        optionA: "10 days",
        optionB: "12 days",
        optionC: "8 days",
        optionD: "9 days",
        correctAnswer: "A",
        explanation: "Work = 60. 2(A+B+C) = 5+4+3 = 12 => A+B+C = 6 units/day => 60/6 = 10 days.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Wipro",
        question: "A is twice as efficient as B. Together they finish a job in 18 days. A alone finishes it in:",
        optionA: "24 days",
        optionB: "27 days",
        optionC: "36 days",
        optionD: "30 days",
        correctAnswer: "B",
        explanation: "Rates A:B = 2:1 => combined = 3 units/day. Total work = 18×3 = 54. A alone = 54/2 = 27 days.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Amazon OA",
        question: "A does a work in 20 days and B in 30 days. They work together for 5 days, then A leaves. B finishes remaining work in:",
        optionA: "15 days",
        optionB: "17.5 days",
        optionC: "20 days",
        optionD: "12.5 days",
        correctAnswer: "B",
        explanation: "Work=60. Rates: A=3, B=2. In 5 days they do 5×5=25 units. Remaining=35. B alone=35/2 = 17.5 days.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Accenture",
        question: "15 workers build a road in 12 days. How many extra workers are needed to finish it in 9 days?",
        optionA: "4",
        optionB: "5",
        optionC: "6",
        optionD: "20",
        correctAnswer: "B",
        explanation: "Total needed = (15×12)/9 = 20 workers. Extra workers = 20 - 15 = 5.",
        difficulty: "EASY",
      },
    ],
  },
  {
    order: 5,
    slug: "pipes-and-cisterns",
    title: "Pipes & Cisterns (Inlet vs Outlet)",
    category: "Quantitative Aptitude",
    mncTags: "Wipro, Cognizant, Accenture, TCS",
    summary:
      "Apply signed efficiency (+ for inlet pipes, - for outlet/leak pipes) using the LCM tank-capacity model.",
    formulas:
      "1) Net Rate = (Sum of Inlet rates) - (Sum of Outlet/Leak rates)\n" +
      "2) If a pipe fills in x hrs and a leak empties full tank in y hrs, net time = (xy)/(y - x)\n" +
      "3) Capacity of tank = (Empty rate per hour) × (Time taken by leak alone to empty)",
    explanation:
      "Pipes & Cisterns is simply Time & Work with negative efficiency for draining pipes or tank leaks. Watch carefully for questions where an outlet pipe is opened only after half the tank fills, or where pipe rates are stated in liters/minute to ask for tank volume.",
    solvedExamples: [
      {
        company: "Wipro",
        yearEra: "15-Year Pattern",
        problem: "Pipe A fills a tank in 12 hrs, Pipe B fills in 15 hrs, and Pipe C empties it in 20 hrs. If all open together, when is the tank full?",
        steps: [
          "Tank capacity = LCM(12, 15, 20) = 60 liters",
          "A = +5 L/hr, B = +4 L/hr, C = -3 L/hr",
          "Net rate = 5 + 4 - 3 = +6 L/hr => Time = 60 / 6 = 10 hours",
        ],
        answer: "10 hours",
      },
      {
        company: "Cognizant",
        yearEra: "10-Year Pattern",
        problem: "A pipe normally fills a tank in 6 hours, but due to a bottom leak it takes 8 hours. How long does the leak take to empty a full tank?",
        steps: [
          "Capacity = LCM(6, 8) = 24 units",
          "Pipe alone = +4/hr; Pipe + Leak = +3/hr",
          "Leak rate = 3 - 4 = -1 unit/hr => Leak time = 24 / 1 = 24 hours",
        ],
        answer: "24 hours",
      },
      {
        company: "Accenture",
        yearEra: "10-Year Pattern",
        problem: "Pipe A fills in 20 min, B in 30 min. Both open for 6 min, then A closes. How much more time does B take?",
        steps: [
          "Capacity = 60 units. A = 3/min, B = 2/min",
          "In 6 min, A+B fill 6 × (3+2) = 30 units",
          "Remaining = 30 units. B takes 30 / 2 = 15 minutes",
        ],
        answer: "15 minutes",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "TCS",
        question: "Two pipes fill a cistern in 20 min and 30 min. Opened together, they fill the cistern in:",
        optionA: "10 min",
        optionB: "12 min",
        optionC: "15 min",
        optionD: "25 min",
        correctAnswer: "B",
        explanation: "Capacity = 60. Rates = 3 + 2 = 5/min => 60/5 = 12 min.",
        difficulty: "EASY",
      },
      {
        companyTag: "Wipro",
        question: "Pipe A fills in 10 hrs and leak B empties in 15 hrs. Opened together, the tank fills in:",
        optionA: "25 hrs",
        optionB: "30 hrs",
        optionC: "20 hrs",
        optionD: "12 hrs",
        correctAnswer: "B",
        explanation: "Capacity = 30. Net = +3 - 2 = +1/hr => 30 hours.",
        difficulty: "EASY",
      },
      {
        companyTag: "Cognizant",
        question: "A pump fills a tank in 2 hrs. Due to a leak, it takes 2 hours 20 minutes. The leak alone empties a full tank in:",
        optionA: "10 hrs",
        optionB: "12 hrs",
        optionC: "14 hrs",
        optionD: "16 hrs",
        correctAnswer: "C",
        explanation: "2h 20m = 7/3 hrs. Leak rate = 1/2 - 3/7 = 1/14 => 14 hours.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Accenture",
        question: "Two pipes fill in 12 and 16 min. A waste pipe drains 4 L/min. All three fill the tank in 24 min. Capacity is:",
        optionA: "38.4 L",
        optionB: "48 L",
        optionC: "36 L",
        optionD: "42 L",
        correctAnswer: "A",
        explanation: "Net rate: 1/12 + 1/16 - 1/C = 1/24 => 7/48 - 2/48 = 5/48 => C = 48/5 = 9.6 min to empty. Volume = 9.6 × 4 = 38.4 L.",
        difficulty: "HARD",
      },
      {
        companyTag: "Infosys",
        question: "Pipe P fills 3 times as fast as Q. Together they fill a tank in 36 min. Slower pipe Q alone takes:",
        optionA: "108 min",
        optionB: "144 min",
        optionC: "72 min",
        optionD: "120 min",
        correctAnswer: "B",
        explanation: "Rates P:Q = 3:1 => combined = 4 units/min. Volume = 36×4 = 144. Q alone = 144/1 = 144 min.",
        difficulty: "MEDIUM",
      },
    ],
  },
  {
    order: 6,
    slug: "time-speed-distance-trains",
    title: "Time, Speed, Distance, Trains & Boats",
    category: "Quantitative Aptitude",
    mncTags: "TCS NQT, Infosys, HCL, Cognizant",
    summary:
      "Master km/hr <-> m/s conversion, relative speed in trains, downstream/upstream boat equations, and harmonic-mean average speed.",
    formulas:
      "1) Speed = Distance / Time  |  km/hr × (5/18) = m/s  |  m/s × (18/5) = km/hr\n" +
      "2) Equal distance speeds u & v => Average Speed = 2uv / (u + v)\n" +
      "3) Relative Speed: Opposite direction = v₁ + v₂  |  Same direction = |v₁ - v₂|\n" +
      "4) Boat: Downstream D = b + s, Upstream U = b - s => b = (D+U)/2, s = (D-U)/2",
    explanation:
      "Almost every MNC quantitative test has at least two problems from Trains/Relative Speed or Average Speed. The #1 trap students fall into is taking the arithmetic mean (u+v)/2 for average speed over equal distances instead of 2uv/(u+v), or forgetting to add BOTH train lengths when crossing.",
    solvedExamples: [
      {
        company: "TCS NQT",
        yearEra: "15-Year Classic Pattern",
        problem: "A 180m train runs at 54 km/hr. How long will it take to cross a 220m platform?",
        steps: [
          "Speed in m/s = 54 × (5/18) = 15 m/s",
          "Total distance = 180 + 220 = 400 m",
          "Time = 400 / 15 = 26.67 seconds",
        ],
        answer: "26.67 seconds (80/3 s)",
      },
      {
        company: "Infosys",
        yearEra: "10-Year Pattern",
        problem: "A car travels from A to B at 40 km/hr and returns at 60 km/hr. Find the average speed.",
        steps: ["Avg Speed = 2uv/(u+v) = (2 × 40 × 60)/(40 + 60) = 4800/100 = 48 km/hr"],
        answer: "48 km/hr",
      },
      {
        company: "Cognizant",
        yearEra: "10-Year Pattern",
        problem: "A boat goes 24 km downstream in 3 hrs and returns upstream in 4 hrs. Find stream speed.",
        steps: [
          "Downstream D = 24/3 = 8 km/hr; Upstream U = 24/4 = 6 km/hr",
          "Stream s = (D - U)/2 = (8 - 6)/2 = 1 km/hr",
        ],
        answer: "1 km/hr",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "TCS NQT",
        question: "Convert 72 km/hr into m/s:",
        optionA: "18 m/s",
        optionB: "20 m/s",
        optionC: "22 m/s",
        optionD: "25 m/s",
        correctAnswer: "B",
        explanation: "72 × (5/18) = 4 × 5 = 20 m/s.",
        difficulty: "EASY",
      },
      {
        companyTag: "Infosys",
        question: "A 150m train crosses a telegraph pole in 10 seconds. Its speed in km/hr is:",
        optionA: "48 km/hr",
        optionB: "50 km/hr",
        optionC: "54 km/hr",
        optionD: "60 km/hr",
        correctAnswer: "C",
        explanation: "Speed = 150/10 = 15 m/s = 15 × (18/5) = 54 km/hr.",
        difficulty: "EASY",
      },
      {
        companyTag: "HCL",
        question: "Two trains 120m and 130m long run in opposite directions at 42 km/hr and 48 km/hr. Time to cross each other:",
        optionA: "10 sec",
        optionB: "12 sec",
        optionC: "8 sec",
        optionD: "15 sec",
        correctAnswer: "A",
        explanation: "Relative speed = 42 + 48 = 90 km/hr = 25 m/s. Total dist = 250m. Time = 250/25 = 10 sec.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Wipro",
        question: "Walking at 3/4 of his usual speed, a man is 20 minutes late. His usual time is:",
        optionA: "45 min",
        optionB: "60 min",
        optionC: "75 min",
        optionD: "80 min",
        correctAnswer: "B",
        explanation: "Speed becomes 3/4 => Time becomes 4/3. Extra time = 1/3 of usual = 20 min => Usual = 60 min.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Cognizant",
        question: "A swimmer's speed in still water is 9 km/hr and river current is 3 km/hr. Time to go 24 km upstream:",
        optionA: "2 hrs",
        optionB: "3 hrs",
        optionC: "4 hrs",
        optionD: "5 hrs",
        correctAnswer: "C",
        explanation: "Upstream speed = 9 - 3 = 6 km/hr. Time = 24 / 6 = 4 hours.",
        difficulty: "EASY",
      },
    ],
  },
  {
    order: 7,
    slug: "averages-and-ages",
    title: "Averages, Deviations & Problems on Ages",
    category: "Quantitative Aptitude",
    mncTags: "TCS NQT, Accenture, Tech Mahindra, Infosys",
    summary:
      "Handle group replacement/new-member weight shifts mentally and translate 't years ago / hence' age ratios into fast difference-constant solutions.",
    formulas:
      "1) Sum = Average × Count\n" +
      "2) New member joins and avg rises by Δ: New Value = Old Avg + (New Count × Δ)\n" +
      "3) Age difference between two people NEVER changes across years — equalize ratio differences!",
    explanation:
      "Average and Age problems reward shortcut thinking over brute-force multiplication. When a person is replaced in a team of 10 and the average increases by 1.5 kg, the incoming person simply brings 10 × 1.5 = +15 kg more than the outgoing person. For Ages, matching the ratio difference saves 30–40 seconds.",
    solvedExamples: [
      {
        company: "Accenture",
        yearEra: "15-Year Classic Pattern",
        problem: "The average weight of 8 boys increases by 2.5 kg when a boy weighing 56 kg is replaced by a new boy. Find the new boy's weight.",
        steps: [
          "Total increase across 8 boys = 8 × 2.5 = +20 kg",
          "New boy's weight = 56 + 20 = 76 kg",
        ],
        answer: "76 kg",
      },
      {
        company: "TCS NQT",
        yearEra: "10-Year Pattern",
        problem: "Present ages of A and B are in ratio 4 : 5. After 6 years, the ratio becomes 5 : 6. Find A's present age.",
        steps: [
          "Difference is already equal (5-4=1, 6-5=1)",
          "Both A and B rose by 1 ratio unit in 6 years => 1 unit = 6 years",
          "A's present age = 4 × 6 = 24 years",
        ],
        answer: "24 years",
      },
      {
        company: "Tech Mahindra",
        yearEra: "10-Year Pattern",
        problem: "The average of 5 consecutive odd numbers is 27. Find the largest number.",
        steps: [
          "Middle (3rd) odd number = Average = 27",
          "Numbers: 23, 25, 27, 29, 31 => Largest = 31",
        ],
        answer: "31",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "TCS NQT",
        question: "The average of first 5 multiples of 7 is:",
        optionA: "14",
        optionB: "21",
        optionC: "28",
        optionD: "24",
        correctAnswer: "B",
        explanation: "Multiples: 7, 14, 21, 28, 35. Since equally spaced, average = middle term = 21.",
        difficulty: "EASY",
      },
      {
        companyTag: "Accenture",
        question: "A batsman scores 95 in his 15th innings and increases his average by 3 runs. His average after 15 innings is:",
        optionA: "50",
        optionB: "53",
        optionC: "56",
        optionD: "49",
        correctAnswer: "B",
        explanation: "Old avg = x. 14x + 95 = 15(x + 3) => x = 50. New average after 15th = 50 + 3 = 53.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Infosys",
        question: "Father is 3 times as old as his son. After 10 years, father will be twice as old as his son. Present age of son:",
        optionA: "10 years",
        optionB: "12 years",
        optionC: "15 years",
        optionD: "20 years",
        correctAnswer: "A",
        explanation: "F = 3S. After 10 yrs: 3S + 10 = 2(S + 10) => S = 10 years.",
        difficulty: "EASY",
      },
      {
        companyTag: "Tech Mahindra",
        question: "Average age of 4 sisters 5 years ago was 18 years. Including a newborn baby now, what is the average age of all 5?",
        optionA: "18.4 years",
        optionB: "19.2 years",
        optionC: "17.6 years",
        optionD: "20 years",
        correctAnswer: "A",
        explanation: "Sum of 4 sisters now = 4 × (18 + 5) = 92. Adding 0-year baby: 92 / 5 = 18.4 years.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Wipro",
        question: "Ratio of present ages of P and Q is 3 : 7. After 4 years, Q's age will be 39. P's present age is:",
        optionA: "12 years",
        optionB: "15 years",
        optionC: "18 years",
        optionD: "21 years",
        correctAnswer: "B",
        explanation: "Q now = 39 - 4 = 35. Since 7k = 35 => k = 5 => P = 3×5 = 15 years.",
        difficulty: "EASY",
      },
    ],
  },
  {
    order: 8,
    slug: "permutations-and-combinations",
    title: "Permutations & Combinations",
    category: "Quantitative Aptitude",
    mncTags: "Amazon OA, TCS Digital, Infosys SP, Cognizant",
    summary:
      "Distinguish arrangement (nPr) vs selection (nCr), handle repeated letters in word rearrangements, vowels-together blocks, and committee constraints.",
    formulas:
      "1) nPr = n! / (n - r)!   |   nCr = n! / [r! (n - r)!]\n" +
      "2) Words with repeated letters: n! / (p! q! ...)\n" +
      "3) Circular arrangement of n distinct items = (n - 1)!   |   Necklace = (n - 1)!/2\n" +
      "4) Total handshakes among n people = nC2 = n(n - 1)/2",
    explanation:
      "Product companies (Amazon OA) and Digital hiring tiers (TCS Digital, Infosys Specialist) regularly feature P&C questions. Always decide first: does order matter (arrange)? If yes, use permutations; if you only pick a group/team, use combinations. For 'never together', compute Total - Together!",
    solvedExamples: [
      {
        company: "TCS Digital",
        yearEra: "15-Year Pattern",
        problem: "In how many ways can the letters of 'LEADER' be arranged so that the vowels always come together?",
        steps: [
          "Letters: L, D, R + block(E, A, E). Treat vowels as 1 unit => 4 units: L, D, R, (EAE)",
          "Arrange 4 units = 4! = 24",
          "Arrange vowels (E, A, E) internally = 3! / 2! = 3",
          "Total = 24 × 3 = 72",
        ],
        answer: "72 ways",
      },
      {
        company: "Amazon OA",
        yearEra: "10-Year Pattern",
        problem: "A committee of 5 must be formed from 6 men and 4 women with at least 2 women. How many ways?",
        steps: [
          "(2W,3M): 4C2 × 6C3 = 6 × 20 = 120",
          "(3W,2M): 4C3 × 6C2 = 4 × 15 = 60",
          "(4W,1M): 4C4 × 6C1 = 1 × 6 = 6",
          "Total = 120 + 60 + 6 = 186",
        ],
        answer: "186 ways",
      },
      {
        company: "Cognizant",
        yearEra: "10-Year Pattern",
        problem: "How many 3-digit even numbers can be formed from digits 1, 2, 3, 4, 5 without repetition?",
        steps: [
          "Units place must be even (2 or 4) => 2 choices",
          "Hundreds place => 4 remaining digits",
          "Tens place => 3 remaining digits",
          "Total = 4 × 3 × 2 = 24",
        ],
        answer: "24",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "TCS NQT",
        question: "How many distinct words (with or without meaning) can be formed using all letters of 'APPLE'?",
        optionA: "120",
        optionB: "60",
        optionC: "48",
        optionD: "24",
        correctAnswer: "B",
        explanation: "5 letters with P repeated twice => 5! / 2! = 120 / 2 = 60.",
        difficulty: "EASY",
      },
      {
        companyTag: "Infosys",
        question: "In a party of 10 people, each person shakes hands with every other person once. Total handshakes:",
        optionA: "90",
        optionB: "45",
        optionC: "50",
        optionD: "55",
        correctAnswer: "B",
        explanation: "10C2 = (10 × 9) / 2 = 45.",
        difficulty: "EASY",
      },
      {
        companyTag: "Amazon OA",
        question: "How many ways can 5 boys and 3 girls sit in a row if no two girls sit together?",
        optionA: "14,400",
        optionB: "7,200",
        optionC: "2,880",
        optionD: "3,600",
        correctAnswer: "A",
        explanation: "Arrange 5 boys = 5! = 120. That creates 6 gaps (_B_B_B_B_B_). Place 3 girls = 6P3 = 120. Total = 120 × 120 = 14,400.",
        difficulty: "HARD",
      },
      {
        companyTag: "Cognizant",
        question: "How many triangles can be formed by joining 8 points on a circle?",
        optionA: "48",
        optionB: "56",
        optionC: "64",
        optionD: "336",
        correctAnswer: "B",
        explanation: "No 3 points on a circle are collinear, so triangles = 8C3 = (8×7×6)/6 = 56.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Wipro",
        question: "A 4-digit PIN is formed using digits 0–9 with repetition allowed, starting with a non-zero digit. How many PINs?",
        optionA: "9,000",
        optionB: "10,000",
        optionC: "4,536",
        optionD: "8,100",
        correctAnswer: "A",
        explanation: "First digit: 9 choices (1–9); next three: 10 choices each => 9 × 10 × 10 × 10 = 9,000.",
        difficulty: "EASY",
      },
    ],
  },
  {
    order: 9,
    slug: "probability",
    title: "Probability & Conditional Events",
    category: "Quantitative Aptitude",
    mncTags: "Amazon OA, TCS NQT, Cognizant, Deloitte",
    summary:
      "Calculate probabilities cleanly for coins, two dice sums, card draws, independent events, and 'at least one' complement tricks.",
    formulas:
      "1) P(E) = Favorable Outcomes / Total Outcomes\n" +
      "2) Complement Rule: P(at least one) = 1 - P(none)\n" +
      "3) Two dice thrown => Total = 36  |  Deck = 52 cards (4 suits × 13 ranks)\n" +
      "4) Bayes / Conditional: P(A|B) = P(A ∩ B) / P(B)",
    explanation:
      "Whenever a probability question contains 'at least one' (e.g., at least one head in 4 tosses, or problem solved by at least one of A, B, C), almost never list all winning cases! Use 1 - P(none) to solve it in two lines without missing cases.",
    solvedExamples: [
      {
        company: "TCS NQT",
        yearEra: "15-Year Classic Pattern",
        problem: "A bag has 4 red and 6 blue balls. Two balls are drawn randomly without replacement. Find the probability both are red.",
        steps: [
          "Total ways to pick 2 balls = 10C2 = 45",
          "Ways to pick 2 red balls = 4C2 = 6",
          "Probability = 6 / 45 = 2 / 15",
        ],
        answer: "2 / 15",
      },
      {
        company: "Amazon OA",
        yearEra: "10-Year Pattern",
        problem: "Probabilities that A and B independently solve a bug are 1/3 and 1/4. What is the probability the bug gets solved?",
        steps: [
          "P(A fails) = 1 - 1/3 = 2/3; P(B fails) = 1 - 1/4 = 3/4",
          "P(neither solves) = (2/3) × (3/4) = 1/2",
          "P(solved) = 1 - 1/2 = 1/2",
        ],
        answer: "1 / 2",
      },
      {
        company: "Cognizant",
        yearEra: "10-Year Pattern",
        problem: "Two fair dice are rolled. What is the probability of getting a sum of 9?",
        steps: [
          "Pairs summing to 9: (3,6), (4,5), (5,4), (6,3) => 4 outcomes",
          "Total outcomes = 36 => Probability = 4/36 = 1/9",
        ],
        answer: "1 / 9",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "TCS NQT",
        question: "Two dice are tossed once. Probability that the sum is a prime number less than 6:",
        optionA: "7/36",
        optionB: "5/18",
        optionC: "1/4",
        optionD: "1/3",
        correctAnswer: "A",
        explanation: "Primes < 6 are 2, 3, and 5. Favorable pairs: (1,1) for 2; (1,2),(2,1) for 3; (1,4),(4,1),(2,3),(3,2) for 5. Total = 7 out of 36 => 7/36.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Cognizant",
        question: "Three unbiased coins are tossed. What is the probability of getting at least 2 heads?",
        optionA: "1/4",
        optionB: "3/8",
        optionC: "1/2",
        optionD: "5/8",
        correctAnswer: "C",
        explanation: "Total=8. Exactly 2H (HHT,HTH,THH)=3, 3H (HHH)=1 => 4/8 = 1/2.",
        difficulty: "EASY",
      },
      {
        companyTag: "Amazon OA",
        question: "A card is drawn from a standard 52-card deck. Probability that it is either a King or a Heart:",
        optionA: "17/52",
        optionB: "4/13",
        optionC: "1/4",
        optionD: "5/13",
        correctAnswer: "B",
        explanation: "P(K) + P(H) - P(K∩H) = 4/52 + 13/52 - 1/52 = 16/52 = 4/13.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Deloitte",
        question: "What is the probability that a randomly chosen leap year has 53 Sundays?",
        optionA: "1/7",
        optionB: "2/7",
        optionC: "53/366",
        optionD: "3/7",
        correctAnswer: "B",
        explanation: "366 days = 52 full weeks + 2 extra days. 2 out of 7 pairs {(Sat,Sun),(Sun,Mon)} contain Sunday => 2/7.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Infosys",
        question: "A box contains 5 green and 3 yellow marbles. One marble is drawn at random. Probability it is yellow:",
        optionA: "5/8",
        optionB: "3/5",
        optionC: "3/8",
        optionD: "1/3",
        correctAnswer: "C",
        explanation: "3 yellow out of 8 total marbles => 3/8.",
        difficulty: "EASY",
      },
    ],
  },
  {
    order: 10,
    slug: "number-system-hcf-lcm",
    title: "Number System, HCF/LCM & Remainders",
    category: "Quantitative Aptitude",
    mncTags: "TCS NQT, Infosys, Wipro, Accenture",
    summary:
      "Master cyclicity for unit digits, divisibility rules (7, 11, 13), HCF × LCM identities, and remainder theorem shortcuts.",
    formulas:
      "1) For any two integers a, b: HCF(a, b) × LCM(a, b) = a × b\n" +
      "2) LCM of fractions = LCM(numerators) / HCF(denominators)\n" +
      "3) Unit digit cycles: 2, 3, 7, 8 repeat every 4 powers  |  4, 9 repeat every 2 powers\n" +
      "4) Divisibility by 11: |(sum of odd-pos digits) - (sum of even-pos digits)| is 0 or multiple of 11",
    explanation:
      "TCS NQT and Infosys consistently open their Quantitative sections with 1–2 Number System puzzles: 'find the unit digit of 7^2025', 'bell rings together every x, y, z minutes', or 'find missing digit X so number is divisible by 9 or 11'. Knowing unit-digit power cycles gives instant answers.",
    solvedExamples: [
      {
        company: "TCS NQT",
        yearEra: "15-Year Pattern",
        problem: "Find the unit digit of 3^65 × 6^59 × 7^71.",
        steps: [
          "Cycle of 3 is 4: 65 mod 4 = 1 => 3^1 = 3",
          "Any power of 6 ends in 6",
          "Cycle of 7 is 4: 71 mod 4 = 3 => 7^3 = 343 (ends in 3)",
          "Product unit digit: 3 × 6 × 3 = 54 => ends in 4",
        ],
        answer: "4",
      },
      {
        company: "Wipro",
        yearEra: "15-Year Classic Pattern",
        problem: "Four traffic lights turn green every 12, 18, 24, and 36 seconds. If all turn green at 8:00 AM, when next together?",
        steps: [
          "LCM(12, 18, 24, 36) = 72 seconds = 1 min 12 sec",
          "Next together at 8:01:12 AM",
        ],
        answer: "8:01:12 AM",
      },
      {
        company: "Infosys",
        yearEra: "10-Year Pattern",
        problem: "If 481X673 is divisible by 9, find the smallest digit X.",
        steps: [
          "Sum of digits = 4 + 8 + 1 + X + 6 + 7 + 3 = 29 + X",
          "Next multiple of 9 after 29 is 36 => X = 36 - 29 = 7",
        ],
        answer: "7",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "TCS NQT",
        question: "The unit digit of (234)^94 + (234)^95 is:",
        optionA: "0",
        optionB: "4",
        optionC: "6",
        optionD: "2",
        correctAnswer: "A",
        explanation: "4^even ends in 6, 4^odd ends in 4. 6 + 4 = 10 => unit digit 0.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Infosys",
        question: "The HCF and LCM of two numbers are 12 and 240. If one number is 48, the other number is:",
        optionA: "54",
        optionB: "60",
        optionC: "72",
        optionD: "80",
        correctAnswer: "B",
        explanation: "Other = (12 × 240) / 48 = 60.",
        difficulty: "EASY",
      },
      {
        companyTag: "Wipro",
        question: "What is the remainder when (17^200) is divided by 18?",
        optionA: "1",
        optionB: "17",
        optionC: "0",
        optionD: "2",
        correctAnswer: "A",
        explanation: "17 ≡ -1 (mod 18). (-1)^200 = +1.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Accenture",
        question: "Find the smallest 4-digit number divisible by 12, 15, and 20:",
        optionA: "1020",
        optionB: "1040",
        optionC: "1080",
        optionD: "1000",
        correctAnswer: "A",
        explanation: "LCM(12,15,20)=60. Smallest 4-digit multiple of 60: 17 × 60 = 1020.",
        difficulty: "EASY",
      },
      {
        companyTag: "TCS NQT",
        question: "How many trailing zeros are there in 100! (100 factorial)?",
        optionA: "20",
        optionB: "24",
        optionC: "25",
        optionD: "22",
        correctAnswer: "B",
        explanation: "floor(100/5) + floor(100/25) = 20 + 4 = 24 trailing zeros.",
        difficulty: "MEDIUM",
      },
    ],
  },
  {
    order: 11,
    slug: "coding-decoding-number-series",
    title: "Coding-Decoding & Number Series",
    category: "Logical Reasoning",
    mncTags: "Accenture, Cognizant, Wipro, Capgemini",
    summary:
      "Spot second-order differences, alternating series, square/cube ± n rules, and EJOTY alphabet shifts in seconds.",
    formulas:
      "1) EJOTY anchors: E=5, J=10, O=15, T=20, Y=25\n" +
      "2) Opposite letter pairs sum to 27 (A<->Z = 1+26=27, B<->Y = 2+25=27)\n" +
      "3) Number series check order: Difference -> Double Difference -> Multiply±Add -> Alternating -> Cubes/Squares",
    explanation:
      "Accenture and Cognizant logical sections rely heavily on recognizing series patterns quickly without stalling. If a sequence grows slowly, take successive differences; if it jumps sharply (like 3, 7, 23, 95...), test multiplication + addition (×2+1, ×3+2, ×4+3).",
    solvedExamples: [
      {
        company: "Accenture",
        yearEra: "15-Year Pattern",
        problem: "Find the next term in the series: 2, 6, 12, 20, 30, ?",
        steps: [
          "Differences: +4, +6, +8, +10",
          "Next difference = +12 => 30 + 12 = 42 (also n(n+1) pattern: 6×7=42)",
        ],
        answer: "42",
      },
      {
        company: "Cognizant",
        yearEra: "10-Year Pattern",
        problem: "If 'MADRAS' is coded as 'NBESBT', how is 'BOMBAY' coded?",
        steps: [
          "Each letter moves +1 forward: M->N, A->B, D->E, R->S, A->B, S->T",
          "Apply +1 to BOMBAY: B->C, O->P, M->N, B->C, A->B, Y->Z",
        ],
        answer: "CPNCBZ",
      },
      {
        company: "Wipro",
        yearEra: "10-Year Pattern",
        problem: "Find the missing number: 3, 10, 29, 66, 127, ?",
        steps: [
          "Pattern is n³ + 2: 1³+2=3, 2³+2=10, 3³+2=29, 4³+2=66, 5³+2=127",
          "Next = 6³ + 2 = 216 + 2 = 218",
        ],
        answer: "218",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "Accenture",
        question: "Find the next number: 5, 11, 23, 47, 95, ?",
        optionA: "189",
        optionB: "190",
        optionC: "191",
        optionD: "195",
        correctAnswer: "C",
        explanation: "Rule is (prev × 2) + 1: 95 × 2 + 1 = 191.",
        difficulty: "EASY",
      },
      {
        companyTag: "Cognizant",
        question: "If 'CAT' is coded as 24 and 'DOG' as 26, what is 'TIGER'?",
        optionA: "57",
        optionB: "59",
        optionC: "61",
        optionD: "55",
        correctAnswer: "B",
        explanation: "Sum of letter positions: C(3)+A(1)+T(20)=24; D(4)+O(15)+G(7)=26; T(20)+I(9)+G(7)+E(5)+R(18) = 59.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Wipro",
        question: "Find the odd number out: 8, 27, 64, 100, 125, 216",
        optionA: "27",
        optionB: "64",
        optionC: "100",
        optionD: "125",
        correctAnswer: "C",
        explanation: "All except 100 are perfect cubes (2³, 3³, 4³, 5³, 6³); 100 is 10².",
        difficulty: "EASY",
      },
      {
        companyTag: "Capgemini",
        question: "Complete the letter series: AZ, CX, FU, ?",
        optionA: "JQ",
        optionB: "IR",
        optionC: "KP",
        optionD: "JP",
        correctAnswer: "A",
        explanation: "First letters +2, +3, +4 (A->C->F->J). Second letters are reverse pairs summing to 27 (Z, X, U, Q => J+Q=10+17=27).",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "TCS",
        question: "Find the missing term: 1, 1, 2, 6, 24, 120, ?",
        optionA: "600",
        optionB: "720",
        optionC: "840",
        optionD: "540",
        correctAnswer: "B",
        explanation: "Multiply by 1, 2, 3, 4, 5, 6 (factorials 0!, 1!, 2!, 3!, 4!, 5!, 6!). 120 × 6 = 720.",
        difficulty: "EASY",
      },
    ],
  },
  {
    order: 12,
    slug: "blood-relations-direction-sense",
    title: "Blood Relations & Direction Sense",
    category: "Logical Reasoning",
    mncTags: "Infosys, Accenture, Capgemini, Tech Mahindra",
    summary:
      "Draw clean generation family trees and apply 90° right/left turn rotation & Pythagoras theorem for shortest distance puzzles.",
    formulas:
      "1) Use symbols: [+] Male, [-] Female, (=) Spouse, (|) Parent-Child, (—) Sibling\n" +
      "2) Net turn shortcut: cancel each Left with a Right; remaining turns decide final heading\n" +
      "3) Shortest distance = √(ΔEast-West² + ΔNorth-South²)",
    explanation:
      "Never solve 'pointing to a photograph' or multi-turn walking paths purely in your head—sketch a 5-second tree or coordinate delta. Combining North/South moves and East/West moves cancels opposite steps cleanly before applying Pythagoras.",
    solvedExamples: [
      {
        company: "Infosys",
        yearEra: "15-Year Pattern",
        problem:
          "A man walks 6 km East, turns right and walks 8 km. How far and in which direction is he from start?",
        steps: [
          "6 km East, right turn faces South => 8 km South",
          "Distance = √(6² + 8²) = √(36 + 64) = 10 km",
          "Direction = South-East",
        ],
        answer: "10 km South-East",
      },
      {
        company: "Accenture",
        yearEra: "10-Year Pattern",
        problem: "Pointing to a boy, Meena said: 'He is the son of my grandfather's only son.' How is the boy related to Meena?",
        steps: [
          "Meena's grandfather's only son = Meena's father",
          "Son of Meena's father = Meena's brother",
        ],
        answer: "Brother",
      },
      {
        company: "Capgemini",
        yearEra: "10-Year Pattern",
        problem: "At sunrise, Ravi and Sita face each other. Ravi's shadow falls exactly to his left. Which way does Sita face?",
        steps: [
          "At sunrise, Sun is in East => all shadows point West",
          "West is to Ravi's left => Ravi faces North",
          "Since Sita faces Ravi, Sita faces South",
        ],
        answer: "South",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "Infosys",
        question: "Rahul walks 5 km North, turns right and walks 12 km. Shortest distance from starting point:",
        optionA: "13 km",
        optionB: "17 km",
        optionC: "15 km",
        optionD: "7 km",
        correctAnswer: "A",
        explanation: "√(5² + 12²) = √(25 + 144) = √169 = 13 km.",
        difficulty: "EASY",
      },
      {
        companyTag: "Accenture",
        question: "A is the brother of B. B is the daughter of C. D is the father of C. How is A related to D?",
        optionA: "Son",
        optionB: "Grandson",
        optionC: "Nephew",
        optionD: "Brother",
        correctAnswer: "B",
        explanation: "A is male sibling of B, so both A & B are C's children. D is C's father => A is D's grandson.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Wipro",
        question: "Facing East, Arun turns 100° clockwise and then 145° anticlockwise. Which direction is he facing now?",
        optionA: "North",
        optionB: "North-East",
        optionC: "South-East",
        optionD: "North-West",
        correctAnswer: "B",
        explanation: "Net rotation = 145° - 100° = 45° anticlockwise from East => North-East.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Capgemini",
        question: "If 'P + Q' means P is father of Q, 'P × Q' means P is sister of Q, what does 'A + B × C' mean?",
        optionA: "A is uncle of C",
        optionB: "A is father of C",
        optionC: "A is brother of C",
        optionD: "A is grandfather of C",
        correctAnswer: "B",
        explanation: "A is father of B, and B is sister of C => B and C are siblings => A is father of C.",
        difficulty: "EASY",
      },
      {
        companyTag: "Tech Mahindra",
        question: "A clock shows 4:30. If the minute hand points East, in which direction does the hour hand point?",
        optionA: "North-East",
        optionB: "South-East",
        optionC: "North",
        optionD: "South-West",
        correctAnswer: "A",
        explanation: "Normally at 4:30, minute hand points South (6) and hour hand points South-East (4.5). If 6->East (rotated 90° anticlockwise), then SE rotates 90° anticlockwise -> North-East.",
        difficulty: "HARD",
      },
    ],
  },
  {
    order: 13,
    slug: "syllogisms-venn-logic",
    title: "Syllogisms & Venn Logic",
    category: "Logical Reasoning",
    mncTags: "Cognizant, Infosys, TCS, Wipro",
    summary:
      "Evaluate 'All', 'Some', 'No', and 'Either-Or' complementary conclusions rigorously using minimal Venn diagrams.",
    formulas:
      "1) 'All A are B' does NOT imply 'All B are A' (only 'Some B are A')\n" +
      "2) 'No A is B' guarantees 'No B is A' and 'Some A are not B'\n" +
      "3) Either-Or triggers ONLY when both conclusions individually aren't certain, contain identical terms, and form a complementary pair (Some + No, or All + Some not)",
    explanation:
      "Cognizant and Infosys love testing Syllogisms with two statements and two conclusions because everyday English assumptions cause wrong answers. Remember: a conclusion 'follows' ONLY if it is true in EVERY possible valid Venn diagram of the statements—if even one valid overlap breaks it, it does not follow.",
    solvedExamples: [
      {
        company: "Cognizant",
        yearEra: "15-Year Pattern",
        problem:
          "Statements: Some cups are plates. All plates are spoons. Conclusions: (I) Some cups are spoons. (II) All spoons are plates.",
        steps: [
          "Overlap Cups & Plates; put Plates inside Spoons",
          "Clearly the shared part of Cups & Plates lies inside Spoons => (I) follows",
          "Spoons circle can be larger than Plates => (II) does NOT necessarily follow",
        ],
        answer: "Only Conclusion I follows",
      },
      {
        company: "Infosys",
        yearEra: "10-Year Pattern",
        problem:
          "Statements: Some pens are books. No book is paper. Conclusions: (I) Some pens are paper. (II) No pen is paper.",
        steps: [
          "Individually neither (I) nor (II) is guaranteed",
          "Same terms ('pen', 'paper') with 'Some + No' complementary pair => Either I or II",
        ],
        answer: "Either I or II follows",
      },
      {
        company: "TCS NQT",
        yearEra: "10-Year Pattern",
        problem:
          "Statements: All dogs are pets. No pet is wild. Conclusion: No dog is wild.",
        steps: [
          "Dogs lie completely inside Pets, and Pets never touch Wild",
          "Therefore Dogs can never touch Wild",
        ],
        answer: "Conclusion follows",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "Cognizant",
        question: "Statements: All apples are fruits. All fruits are sweet. Conclusions: (I) All apples are sweet. (II) Some sweet items are apples.",
        optionA: "Only I follows",
        optionB: "Only II follows",
        optionC: "Both I and II follow",
        optionD: "Neither follows",
        correctAnswer: "C",
        explanation: "Apples ⊂ Fruits ⊂ Sweet => all apples are sweet AND some sweet items are apples.",
        difficulty: "EASY",
      },
      {
        companyTag: "Infosys",
        question: "Statements: Some cars are bikes. All bikes are trucks. Conclusions: (I) Some trucks are cars. (II) All cars are trucks.",
        optionA: "Only I follows",
        optionB: "Only II follows",
        optionC: "Both follow",
        optionD: "Neither follows",
        correctAnswer: "A",
        explanation: "The cars that are bikes are inside trucks => (I) follows. Other cars need not be trucks => (II) fails.",
        difficulty: "EASY",
      },
      {
        companyTag: "TCS NQT",
        question: "Statements: No metal is plastic. Some wires are metals. Conclusion (I): Some wires are not plastic.",
        optionA: "Conclusion I follows",
        optionB: "Conclusion I does not follow",
        optionC: "Only possibly true",
        optionD: "Cannot be determined",
        correctAnswer: "A",
        explanation: "The portion of wires that are metals cannot be plastic => Some wires are definitely not plastic.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Wipro",
        question: "Statements: All actors are singers. Some singers are dancers. Conclusions: (I) Some actors are dancers. (II) No actor is dancer.",
        optionA: "Only I follows",
        optionB: "Only II follows",
        optionC: "Either I or II follows",
        optionD: "Neither follows",
        correctAnswer: "C",
        explanation: "Actors may or may not touch Dancers; complementary pair (Some + No) with same subjects => Either I or II.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Accenture",
        question: "In a class of 60 students, 35 like Python, 30 like Java, and 10 like both. How many like neither?",
        optionA: "5",
        optionB: "10",
        optionC: "15",
        optionD: "0",
        correctAnswer: "A",
        explanation: "Python ∪ Java = 35 + 30 - 10 = 55. Neither = 60 - 55 = 5.",
        difficulty: "EASY",
      },
    ],
  },
  {
    order: 14,
    slug: "seating-arrangement-puzzles",
    title: "Seating Arrangement & Analytical Puzzles",
    category: "Logical Reasoning",
    mncTags: "Infosys, Amazon OA, Accenture, Deloitte",
    summary:
      "Lock fixed anchors first for linear rows, facing-center circles, and floor/schedule constraint puzzles under time pressure.",
    formulas:
      "1) Circular facing center: Right = Anticlockwise, Left = Clockwise\n" +
      "2) Circular facing outside: Right = Clockwise, Left = Anticlockwise\n" +
      "3) Always anchor negative clues AFTER linking positive adjacent/opposite clues; keep at most 2 parallel cases",
    explanation:
      "Infosys and Amazon Behavioral/Analytical rounds routinely present a 4–6 clue paragraph followed by 2–3 sub-questions. Start with exact position clues ('D is 2nd to the right of A', 'opposite to') instead of vague clues ('not adjacent to') so your diagram locks on the first pass.",
    solvedExamples: [
      {
        company: "Infosys",
        yearEra: "15-Year Pattern",
        problem:
          "Six friends P, Q, R, S, T, U sit in a circle facing center. P is opposite S. Q is immediate right of P. T is immediate left of S. Who is between Q and S?",
        steps: [
          "Place S at 12 o'clock and P opposite at 6 o'clock",
          "Immediate right of P (facing center from 6, moving anticlockwise) = Q at 4 o'clock",
          "Immediate left of S (facing center from 12, moving clockwise) = T at 2 o'clock",
          "Looking along 12(S) -> 2(T) -> 4(Q) -> 6(P), T sits directly between Q and S",
        ],
        answer: "T",
      },
      {
        company: "Accenture",
        yearEra: "10-Year Pattern",
        problem: "Five books A, B, C, D, E lie in a row. C is to the immediate left of D and right of A. B is at the left end. E is not next to B. Order?",
        steps: [
          "Left end = B",
          "Block: A - C - D",
          "E is not next to B => E must go to the right end",
          "Order from left to right: B, A, C, D, E",
        ],
        answer: "B, A, C, D, E",
      },
      {
        company: "Amazon OA",
        yearEra: "10-Year Pattern",
        problem: "In a row of boys facing North, A is 10th from left and B is 9th from right. Swapping places makes A 15th from left. Total boys?",
        steps: [
          "After swap, A occupies B's original spot (9th from right AND 15th from left)",
          "Total = Left + Right - 1 = 15 + 9 - 1 = 23",
        ],
        answer: "23 boys",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "Infosys",
        question: "Six people sit around a circle facing center. A is opposite B. C sits immediately right of A. Who sits immediately right of B?",
        optionA: "C",
        optionB: "Either A or B",
        optionC: "The person opposite to C",
        optionD: "Same side as A",
        correctAnswer: "C",
        explanation: "Place A at 6 o'clock (C immediately right = 4 o'clock) and B opposite at 12 o'clock (immediate right = 10 o'clock). Since 4 o'clock and 10 o'clock face each other, that person sits directly opposite to C.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Accenture",
        question: "In a queue, Priya is 14th from the front and 17th from the back. How many people are in the queue?",
        optionA: "30",
        optionB: "31",
        optionC: "29",
        optionD: "32",
        correctAnswer: "A",
        explanation: "Total = 14 + 17 - 1 = 30.",
        difficulty: "EASY",
      },
      {
        companyTag: "Amazon OA",
        question: "Five friends A, B, C, D, E sit facing North. E is at the extreme right. B sits between A and C. D is immediate left of E. Who sits at the extreme left?",
        optionA: "A",
        optionB: "C",
        optionC: "Either A or C",
        optionD: "B",
        correctAnswer: "C",
        explanation: "D is next to E on right: (_, _, _, D, E). B is between A & C -> (A/C, B, C/A, D, E). So either A or C is extreme left.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Deloitte",
        question: "Four buildings P, Q, R, S have different heights. P is taller than Q but shorter than R. S is taller than R. Second tallest is:",
        optionA: "P",
        optionB: "Q",
        optionC: "R",
        optionD: "S",
        correctAnswer: "C",
        explanation: "Order descending: S > R > P > Q. Second tallest is R.",
        difficulty: "EASY",
      },
      {
        companyTag: "Wipro",
        question: "Eight colleagues sit around a circular table facing center. Moving 3 seats clockwise from seat #2 reaches seat:",
        optionA: "#5",
        optionB: "#6",
        optionC: "#7",
        optionD: "#4",
        correctAnswer: "A",
        explanation: "2 + 3 = seat #5.",
        difficulty: "EASY",
      },
    ],
  },
  {
    order: 15,
    slug: "data-interpretation-tables-charts",
    title: "Data Interpretation (Growth, Ratios & Pie Shares)",
    category: "Data Interpretation",
    mncTags: "TCS NQT, Cognizant, Deloitte, Accenture",
    summary:
      "Approximate percentages cleanly, compute CAGR/YoY growth, and convert Pie Chart degrees (out of 360°) to percentages (out of 100%).",
    formulas:
      "1) % Growth = [(New - Old) / Old] × 100\n" +
      "2) Pie Chart angle to % = (Angle / 360) × 100   |   10% = 36°, 25% = 90°\n" +
      "3) Approximation trick: compare 1% and 10% chunks before full division",
    explanation:
      "Data Interpretation sets in TCS, Deloitte, and Cognizant look calculation-heavy, yet options are usually spaced far enough apart that 10% and 1% estimation solves them in half the time. Never convert every pie sector into absolute values unless explicitly asked for a concrete difference.",
    solvedExamples: [
      {
        company: "TCS NQT",
        yearEra: "15-Year Pattern",
        problem: "A company's revenue grew from ₹240 Cr in 2023 to ₹300 Cr in 2024. Find the percentage growth.",
        steps: [
          "Increase = 300 - 240 = ₹60 Cr",
          "Growth% = (60 / 240) × 100 = (1/4) × 100 = 25%",
        ],
        answer: "25%",
      },
      {
        company: "Deloitte",
        yearEra: "10-Year Pattern",
        problem: "In a pie chart of a ₹72,000 budget, IT infrastructure takes 108°. What is the IT budget in rupees?",
        steps: [
          "Fraction = 108 / 360 = 3 / 10 (30%)",
          "IT budget = 0.30 × 72,000 = ₹21,600",
        ],
        answer: "₹21,600",
      },
      {
        company: "Cognizant",
        yearEra: "10-Year Pattern",
        problem: "Exports across Q1–Q4 were 120, 150, 180, and 150 units. Which quarter's share is 25%?",
        steps: [
          "Total = 120 + 150 + 180 + 150 = 600",
          "25% of 600 = 150 units => Both Q2 and Q4 are 25%",
        ],
        answer: "Q2 and Q4",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "TCS NQT",
        question: "In a pie chart, a category occupies 72°. What percentage of the total does it represent?",
        optionA: "18%",
        optionB: "20%",
        optionC: "22%",
        optionD: "24%",
        correctAnswer: "B",
        explanation: "(72 / 360) × 100 = (1/5) × 100 = 20%.",
        difficulty: "EASY",
      },
      {
        companyTag: "Deloitte",
        question: "Sales rose from 400 units to 520 units in Q2. Percentage growth is:",
        optionA: "25%",
        optionB: "28%",
        optionC: "30%",
        optionD: "32%",
        correctAnswer: "C",
        explanation: "(120 / 400) × 100 = 30%.",
        difficulty: "EASY",
      },
      {
        companyTag: "Cognizant",
        question: "If Company A spends 35% on R&D and 25% on Marketing out of ₹80 Lakh, how much more is spent on R&D than Marketing?",
        optionA: "₹6 Lakh",
        optionB: "₹8 Lakh",
        optionC: "₹10 Lakh",
        optionD: "₹12 Lakh",
        correctAnswer: "B",
        explanation: "Difference = (35% - 25%) of 80 = 10% of 80 = ₹8 Lakh.",
        difficulty: "EASY",
      },
      {
        companyTag: "Accenture",
        question: "Production in 2021 was 500 tons. It grew 20% in 2022 and dropped 10% in 2023. Production in 2023 is:",
        optionA: "550 tons",
        optionB: "540 tons",
        optionC: "560 tons",
        optionD: "525 tons",
        correctAnswer: "B",
        explanation: "500 × 1.20 = 600; 600 × 0.90 = 540 tons.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Infosys",
        question: "Out of 1,200 placements, 30% are SDE, 25% Data, 20% QA, rest Cloud. How many Cloud placements?",
        optionA: "240",
        optionB: "300",
        optionC: "360",
        optionD: "250",
        correctAnswer: "B",
        explanation: "Cloud% = 100 - (30+25+20) = 25%. 25% of 1,200 = 300.",
        difficulty: "EASY",
      },
    ],
  },
  {
    order: 16,
    slug: "verbal-grammar-reading-comprehension",
    title: "Verbal Ability: Spot the Error, Sentence Completion & RC",
    category: "Verbal Ability",
    mncTags: "Wipro, Accenture, TCS NQT, Cognizant",
    summary:
      "Eliminate subject-verb agreement traps, parallel structure errors, tense mismatches, and para-jumble disconnects in MNC verbal rounds.",
    formulas:
      "1) 'Each / Every / Neither / Either + of + plural noun' takes a SINGULAR verb\n" +
      "2) 'A number of' = Plural verb  |  'The number of' = Singular verb\n" +
      "3) Neither A nor B / Either A or B => verb agrees with the NEARER subject B\n" +
      "4) Conditional Type 3: If + had + V3, ... would have + V3",
    explanation:
      "Verbal Ability accounts for 25–35% of marks in TCS NQT, Wipro, and Accenture drives—and often clears tight cutoffs when Quant is tough. Mastering 6 high-frequency grammar rules (subject-verb proximity, conditionals, modifiers, parallelism, prepositions) yields fast, predictable accuracy.",
    solvedExamples: [
      {
        company: "TCS NQT",
        yearEra: "15-Year Pattern",
        problem: "Correct the sentence: 'Neither the manager nor the developers was informed about the outage.'",
        steps: [
          "Rule: With 'Neither A nor B', verb agrees with the nearer subject B ('developers' = plural)",
          "Replace 'was' with 'were'",
        ],
        answer: "Neither the manager nor the developers were informed about the outage.",
      },
      {
        company: "Wipro",
        yearEra: "10-Year Pattern",
        problem: "Fill in the blank: 'Scarcely had the deployment finished ___ the monitoring alert fired.'",
        steps: ["Correlative conjunction pair: 'Hardly/Scarcely ... when' (NOT 'than'; 'than' pairs with 'No sooner')"],
        answer: "when",
      },
      {
        company: "Accenture",
        yearEra: "10-Year Pattern",
        problem: "Spot the error: 'Each of the 30 career tracks have an assessment and a capstone project.'",
        steps: ["Subject is singular 'Each', so verb must be singular 'has' instead of 'have'."],
        answer: "Change 'have' to 'has'",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "TCS NQT",
        question: "Choose the grammatically correct sentence:",
        optionA: "One of my friends live in Hyderabad.",
        optionB: "One of my friends lives in Hyderabad.",
        optionC: "One of my friend lives in Hyderabad.",
        optionD: "One of my friends are living in Hyderabad.",
        correctAnswer: "B",
        explanation: "'One of + plural noun' takes a singular verb ('lives').",
        difficulty: "EASY",
      },
      {
        companyTag: "Wipro",
        question: "No sooner did the server restart ___ traffic resumed smoothly.",
        optionA: "when",
        optionB: "then",
        optionC: "than",
        optionD: "before",
        correctAnswer: "C",
        explanation: "'No sooner ... than' is the fixed correlative conjunction pair.",
        difficulty: "EASY",
      },
      {
        companyTag: "Accenture",
        question: "The number of engineering graduates applying for cloud roles ___ increasing every year.",
        optionA: "are",
        optionB: "were",
        optionC: "is",
        optionD: "have been",
        correctAnswer: "C",
        explanation: "'The number of ...' takes a singular verb ('is'); 'A number of ...' takes plural.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Cognizant",
        question: "If she ___ harder for the mock test, she would have cleared the cutoff easily.",
        optionA: "prepared",
        optionB: "had prepared",
        optionC: "was preparing",
        optionD: "would prepare",
        correctAnswer: "B",
        explanation: "Type-3 third conditional requires 'If + past perfect (had prepared)' before 'would have + V3'.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Infosys",
        question: "Choose the sentence with proper parallel structure:",
        optionA: "The role requires writing clean code, testing APIs, and to deploy containers.",
        optionB: "The role requires writing clean code, testing APIs, and deploying containers.",
        optionC: "The role requires to write clean code, testing APIs, and deploy containers.",
        optionD: "The role requires write clean code, test APIs, and deploying containers.",
        correctAnswer: "B",
        explanation: "All items in the list match the '-ing' gerund form: writing, testing, deploying.",
        difficulty: "EASY",
      },
    ],
  },
  {
    order: 17,
    slug: "simple-compound-interest",
    title: "Simple & Compound Interest (Installments & CI-SI Diff)",
    category: "Quantitative Aptitude",
    mncTags: "TCS NQT, Infosys, Wipro, Deloitte",
    summary:
      "Calculate 2-year and 3-year CI-SI differences in one step, effective annual rates for half-yearly compounding, and principal doubling rules.",
    formulas:
      "1) SI = (P × R × T) / 100   |   CI Amount = P × (1 + R/100)^T\n" +
      "2) 2-Year CI - SI = P × (R/100)^2\n" +
      "3) 3-Year CI - SI = P × (R/100)^2 × (3 + R/100)\n" +
      "4) Half-yearly compounding: Rate = R/2, Time = 2T",
    explanation:
      "Campus recruiters rarely give straight CI formulas—instead they ask for the difference between Compound and Simple Interest over 2 or 3 years, or how many years it takes money to double/triple at Compound Interest (exponential growth multiplier).",
    solvedExamples: [
      {
        company: "TCS NQT",
        yearEra: "15-Year Pattern",
        problem: "The difference between CI and SI on ₹10,000 for 2 years at 10% p.a. is:",
        steps: [
          "Formula: Diff = P × (R/100)^2",
          "Diff = 10,000 × (10/100)^2 = 10,000 × 0.01 = ₹100",
        ],
        answer: "₹100",
      },
      {
        company: "Deloitte",
        yearEra: "10-Year Pattern",
        problem: "A sum doubles in 4 years at Compound Interest. In how many years will it become 8 times?",
        steps: [
          "Money doubles (×2) every 4 years",
          "8 = 2^3 => 3 cycles of 4 years = 12 years",
        ],
        answer: "12 years",
      },
      {
        company: "Wipro",
        yearEra: "10-Year Pattern",
        problem: "At what rate of Simple Interest does ₹2,500 become ₹3,250 in 3 years?",
        steps: [
          "SI = 3250 - 2500 = ₹750",
          "R = (750 × 100) / (2500 × 3) = 75000 / 7500 = 10%",
        ],
        answer: "10% p.a.",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "TCS NQT",
        question: "Find the difference between CI and SI on ₹5,000 at 8% p.a. for 2 years:",
        optionA: "₹28",
        optionB: "₹32",
        optionC: "₹36",
        optionD: "₹40",
        correctAnswer: "B",
        explanation: "Diff = P × (R/100)^2 = 5000 × (8/100)^2 = 5000 × 64 / 10000 = ₹32.",
        difficulty: "EASY",
      },
      {
        companyTag: "Infosys",
        question: "A sum triples itself in 5 years at Compound Interest. In how many years will it become 27 times?",
        optionA: "10 years",
        optionB: "15 years",
        optionC: "20 years",
        optionD: "45 years",
        correctAnswer: "B",
        explanation: "27 = 3^3 => 3 cycles × 5 years = 15 years.",
        difficulty: "EASY",
      },
      {
        companyTag: "Wipro",
        question: "A sum of money at Simple Interest amounts to ₹815 in 3 years and ₹854 in 4 years. The principal sum is:",
        optionA: "₹650",
        optionB: "₹698",
        optionC: "₹700",
        optionD: "₹720",
        correctAnswer: "B",
        explanation: "1 year SI = 854 - 815 = ₹39. 3 years SI = 117. Principal = 815 - 117 = ₹698.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Deloitte",
        question: "What is the effective annual rate equivalent to 10% p.a. compounded half-yearly?",
        optionA: "10%",
        optionB: "10.25%",
        optionC: "10.5%",
        optionD: "11%",
        correctAnswer: "B",
        explanation: "Two 5% half-years: 5 + 5 + (5×5)/100 = 10.25%.",
        difficulty: "EASY",
      },
      {
        companyTag: "Accenture",
        question: "On a certain sum, SI for 2 years at 5% is ₹200. What is CI for the same sum, rate, and period?",
        optionA: "₹205",
        optionB: "₹210",
        optionC: "₹204",
        optionD: "₹208",
        correctAnswer: "A",
        explanation: "SI per year = ₹100. Year 2 CI adds 5% of Year 1 interest = ₹5 => Total CI = 200 + 5 = ₹205.",
        difficulty: "MEDIUM",
      },
    ],
  },
  {
    order: 18,
    slug: "mixtures-and-alligation",
    title: "Mixtures, Alligation & Replacement",
    category: "Quantitative Aptitude",
    mncTags: "Amazon OA, Accenture, Cognizant, Goldman Sachs",
    summary:
      "Solve weighted-average blends using cross-difference alligation ratios and repeated vessel dilution/replacement formulas.",
    formulas:
      "1) Alligation Rule: (Qty of Cheaper / Qty of Dearer) = (Dearer Price - Mean) / (Mean - Cheaper Price)\n" +
      "2) Repeated replacement from container of volume V removing x liters n times:\n" +
      "   Final concentration = Initial × (1 - x/V)^n",
    explanation:
      "Mixtures & Alligation simplifies weighted-average questions across prices, milk-water concentrations, average marks, and split-rate interest loans. Drawing the 3-point cross takes 5 seconds and eliminates algebra mistakes.",
    solvedExamples: [
      {
        company: "Goldman Sachs",
        yearEra: "10-Year Pattern",
        problem: "In what ratio must ₹40/kg rice be mixed with ₹60/kg rice so the mixture costs ₹48/kg?",
        steps: [
          "Cheaper=40, Dearer=60, Mean=48",
          "Ratio = (60 - 48) : (48 - 40) = 12 : 8 = 3 : 2",
        ],
        answer: "3 : 2",
      },
      {
        company: "Amazon OA",
        yearEra: "10-Year Pattern",
        problem: "A 40L milk can has 4L milk removed and replaced with water twice. How much pure milk remains?",
        steps: [
          "Remaining milk = 40 × (1 - 4/40)^2 = 40 × (9/10)^2",
          "= 40 × 0.81 = 32.4 liters",
        ],
        answer: "32.4 liters",
      },
      {
        company: "Cognizant",
        yearEra: "10-Year Pattern",
        problem: "A 60L mixture has milk and water in ratio 2:1. How much water must be added to make the ratio 1:2?",
        steps: [
          "Milk = 40L, Water = 20L",
          "To make Milk:Water = 1:2 with 40L milk, new water needed = 80L",
          "Extra water to add = 80 - 20 = 60L",
        ],
        answer: "60 liters",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "Accenture",
        question: "In what ratio must tea at ₹60/kg be mixed with tea at ₹90/kg to get a blend worth ₹72/kg?",
        optionA: "2 : 3",
        optionB: "3 : 2",
        optionC: "4 : 3",
        optionD: "1 : 2",
        correctAnswer: "B",
        explanation: "(90 - 72) : (72 - 60) = 18 : 12 = 3 : 2.",
        difficulty: "EASY",
      },
      {
        companyTag: "Amazon OA",
        question: "A 50L vessel full of alcohol has 5L drawn out and replaced with water, done twice. Alcohol left is:",
        optionA: "40 L",
        optionB: "40.5 L",
        optionC: "41 L",
        optionD: "42.5 L",
        correctAnswer: "B",
        explanation: "50 × (1 - 5/50)^2 = 50 × 0.81 = 40.5 L.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Cognizant",
        question: "A 45L mixture has milk:water = 4:1. Adding how much water makes milk:water = 3:2?",
        optionA: "12 L",
        optionB: "15 L",
        optionC: "18 L",
        optionD: "9 L",
        correctAnswer: "B",
        explanation: "Milk = 36L, Water = 9L. For 3:2, if 3 parts = 36 => 2 parts = 24L. Extra water = 24 - 9 = 15L.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Goldman Sachs",
        question: "Two alloys A and B contain zinc and copper in ratios 2:3 and 4:1. Equal weights melted together give ratio:",
        optionA: "6 : 4",
        optionB: "3 : 2",
        optionC: "5 : 3",
        optionD: "7 : 3",
        correctAnswer: "B",
        explanation: "Both have 5 total parts. Add parts directly: Zinc = 2+4 = 6, Copper = 3+1 = 4 => 6:4 = 3:2.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "TCS NQT",
        question: "How many liters of water must be mixed with 24L of ₹50/L milk to sell the mixture at CP and gain 25%?",
        optionA: "4 L",
        optionB: "5 L",
        optionC: "6 L",
        optionD: "8 L",
        correctAnswer: "C",
        explanation: "Water is free, so gaining 25% on volume means water = 25% of 24 = 6 L.",
        difficulty: "EASY",
      },
    ],
  },
  {
    order: 19,
    slug: "clocks-and-calendars",
    title: "Clocks & Calendars (Odd Days & Angles)",
    category: "Logical Reasoning",
    mncTags: "Infosys, Wipro, Capgemini, HCL",
    summary:
      "Compute exact hour-minute hand angles with |30H - 5.5M| and determine weekdays across centuries using odd-day modular arithmetic.",
    formulas:
      "1) Angle between clock hands at H:M = |30H - 5.5M| (reflex if > 180°, take 360° - θ)\n" +
      "2) Hands coincide every 65 (5/11) min (11 times in 12 hrs, 22 times in 24 hrs)\n" +
      "3) Calendar Odd Days: 100 yrs = 5, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0\n" +
      "4) Ordinary year = +1 odd day  |  Leap year = +2 odd days",
    explanation:
      "Clock and Calendar questions appear reliably in Infosys, Wipro, and HCL reasoning rounds. Instead of memorizing long month tables, count odd days from Jan 1 or use century anchor days (0=Sun, 1=Mon, ..., 6=Sat) and verify leap years (divisible by 400 for centuries!).",
    solvedExamples: [
      {
        company: "Infosys",
        yearEra: "15-Year Pattern",
        problem: "Find the smaller angle between the hour and minute hands at 3:40.",
        steps: [
          "θ = |30(3) - 5.5(40)| = |90 - 220| = 130°",
        ],
        answer: "130°",
      },
      {
        company: "Wipro",
        yearEra: "10-Year Pattern",
        problem: "Today is Monday. What day of the week will it be after 61 days?",
        steps: [
          "61 mod 7 = 5 odd days",
          "Monday + 5 days = Saturday",
        ],
        answer: "Saturday",
      },
      {
        company: "HCL",
        yearEra: "10-Year Pattern",
        problem: "How many times do the hands of a clock form a right angle (90°) in 24 hours?",
        steps: [
          "In 12 hours, 90° occurs 22 times (losing 2 around 3 and 9)",
          "In 24 hours: 22 × 2 = 44 times",
        ],
        answer: "44 times",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "Infosys",
        question: "What is the angle between the hands of a clock at 4:20?",
        optionA: "0°",
        optionB: "10°",
        optionC: "15°",
        optionD: "20°",
        correctAnswer: "B",
        explanation: "|30(4) - 5.5(20)| = |120 - 110| = 10°.",
        difficulty: "EASY",
      },
      {
        companyTag: "Wipro",
        question: "Which of the following is NOT a leap year?",
        optionA: "1600",
        optionB: "1900",
        optionC: "2000",
        optionD: "2024",
        correctAnswer: "B",
        explanation: "Century years must be divisible by 400. 1900 / 400 is not an integer, so 1900 is not a leap year.",
        difficulty: "EASY",
      },
      {
        companyTag: "Capgemini",
        question: "If 1st Jan 2023 was a Sunday, what day was 1st Jan 2024?",
        optionA: "Sunday",
        optionB: "Monday",
        optionC: "Tuesday",
        optionD: "Saturday",
        correctAnswer: "B",
        explanation: "2023 is an ordinary year (365 days = +1 odd day). Sunday + 1 = Monday.",
        difficulty: "EASY",
      },
      {
        companyTag: "HCL",
        question: "How many times in 12 hours do the minute and hour hands overlap completely?",
        optionA: "10",
        optionB: "11",
        optionC: "12",
        optionD: "22",
        correctAnswer: "B",
        explanation: "They coincide 11 times in 12 hours (between 11 and 1 they coincide only once at 12).",
        difficulty: "EASY",
      },
      {
        companyTag: "TCS NQT",
        question: "A clock gains 5 minutes per hour and is set right at 8:00 AM. What time will it show at 2:00 PM same day?",
        optionA: "2:20 PM",
        optionB: "2:25 PM",
        optionC: "2:30 PM",
        optionD: "2:35 PM",
        correctAnswer: "C",
        explanation: "8:00 AM to 2:00 PM = 6 real hours. Gain = 6 × 5 = 30 minutes => shows 2:30 PM.",
        difficulty: "EASY",
      },
    ],
  },
  {
    order: 20,
    slug: "mensuration-area-volume",
    title: "Mensuration: Area, Perimeter & 3D Volumes",
    category: "Quantitative Aptitude",
    mncTags: "TCS NQT, Oracle, IBM, Accenture",
    summary:
      "Solve rectangle/circle scaling shortcuts, melted/recast 3D sphere-cylinder volume conservation, and cube painting puzzles.",
    formulas:
      "1) Cylinder Vol = πr²h   |   Cone Vol = (1/3)πr²h   |   Sphere Vol = (4/3)πr³\n" +
      "2) If radius/side scales by x%, Area changes by 2x + x²/100 %\n" +
      "3) Diagonal of cube = a√3   |   Cuboid diagonal = √(l² + b² + h²)",
    explanation:
      "TCS NQT, Oracle, and IBM aptitude rounds frequently combine Mensuration with Percentage Change (e.g. 'radius increases by 10%, find % area rise') or Recasting ('a metallic sphere is melted into N smaller spheres—conservation of volume makes π cancel out cleanly').",
    solvedExamples: [
      {
        company: "TCS NQT",
        yearEra: "15-Year Pattern",
        problem: "If each side of a square is increased by 20%, find the percentage increase in its area.",
        steps: [
          "Successive rule: a + b + ab/100 with a = b = 20",
          "20 + 20 + (20×20)/100 = 40 + 4 = 44%",
        ],
        answer: "44%",
      },
      {
        company: "Oracle",
        yearEra: "10-Year Pattern",
        problem: "How many spherical balls of radius 1 cm can be cast by melting a sphere of radius 3 cm?",
        steps: [
          "N = Volume(R=3) / Volume(r=1) = (R / r)^3 = (3 / 1)^3 = 27",
        ],
        answer: "27 balls",
      },
      {
        company: "IBM",
        yearEra: "10-Year Pattern",
        problem: "Find the longest rod that can fit inside a room 12m × 4m × 3m.",
        steps: [
          "Longest diagonal = √(12² + 4² + 3²) = √(144 + 16 + 9) = √169 = 13 m",
        ],
        answer: "13 meters",
      },
    ],
    passingPercentage: 60,
    questions: [
      {
        companyTag: "TCS NQT",
        question: "If the radius of a circle is increased by 10%, its area increases by:",
        optionA: "10%",
        optionB: "20%",
        optionC: "21%",
        optionD: "25%",
        correctAnswer: "C",
        explanation: "10 + 10 + (10×10)/100 = 21%.",
        difficulty: "EASY",
      },
      {
        companyTag: "Oracle",
        question: "A cone and a cylinder have the same radius and height. The ratio of their volumes (Cone : Cylinder) is:",
        optionA: "1 : 2",
        optionB: "1 : 3",
        optionC: "2 : 3",
        optionD: "3 : 1",
        correctAnswer: "B",
        explanation: "Cone = (1/3)πr²h and Cylinder = πr²h => 1 : 3.",
        difficulty: "EASY",
      },
      {
        companyTag: "IBM",
        question: "The perimeter of a rectangle is 60 cm and its length is twice its breadth. Find its area:",
        optionA: "150 sq cm",
        optionB: "200 sq cm",
        optionC: "250 sq cm",
        optionD: "180 sq cm",
        correctAnswer: "B",
        explanation: "2(2b + b) = 60 => b = 10 cm, l = 20 cm. Area = 20 × 10 = 200 sq cm.",
        difficulty: "EASY",
      },
      {
        companyTag: "Accenture",
        question: "A cube of side 4 cm is painted red on all faces and cut into 1 cm cubes. How many cubes have NO face painted?",
        optionA: "4",
        optionB: "8",
        optionC: "12",
        optionD: "16",
        correctAnswer: "B",
        explanation: "Unpainted inner cubes = (n - 2)^3 = (4 - 2)^3 = 2^3 = 8.",
        difficulty: "MEDIUM",
      },
      {
        companyTag: "Deloitte",
        question: "A circular wheel of radius 35 cm makes 100 revolutions. Total distance covered (π = 22/7):",
        optionA: "110 m",
        optionB: "220 m",
        optionC: "330 m",
        optionD: "440 m",
        correctAnswer: "B",
        explanation: "Circumference = 2 × (22/7) × 35 = 220 cm = 2.2 m. 100 rev = 220 m.",
        difficulty: "MEDIUM",
      },
    ],
  },
];

export async function seedAptitude(prisma: PrismaClient) {
  let topicCount = 0;
  let questionCount = 0;

  for (const t of APTITUDE_TOPICS) {
    const topic = await prisma.aptitudeTopic.upsert({
      where: { slug: t.slug },
      update: {
        order: t.order,
        title: t.title,
        category: t.category,
        mncTags: t.mncTags,
        summary: t.summary,
        formulas: t.formulas,
        explanation: t.explanation,
        solvedExamples: JSON.stringify(t.solvedExamples),
        deepGuideJson: JSON.stringify(APTITUDE_DEEP_GUIDES[t.slug] || null),
        passingPercentage: t.passingPercentage,
      },
      create: {
        order: t.order,
        slug: t.slug,
        title: t.title,
        category: t.category,
        mncTags: t.mncTags,
        summary: t.summary,
        formulas: t.formulas,
        explanation: t.explanation,
        solvedExamples: JSON.stringify(t.solvedExamples),
        deepGuideJson: JSON.stringify(APTITUDE_DEEP_GUIDES[t.slug] || null),
        passingPercentage: t.passingPercentage,
      },
    });
    topicCount++;

    await prisma.aptitudeQuestion.deleteMany({ where: { topicId: topic.id } });
    for (const q of t.questions) {
      await prisma.aptitudeQuestion.create({
        data: {
          topicId: topic.id,
          companyTag: q.companyTag,
          question: q.question,
          optionA: q.optionA,
          optionB: q.optionB,
          optionC: q.optionC,
          optionD: q.optionD,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          difficulty: q.difficulty,
        },
      });
      questionCount++;
    }
  }

  console.log(`  🧠 MNC Aptitude seeded: ${topicCount} topics, ${questionCount} MCQs`);
}
