/* =========================================================
   BABREVIEWER — Module 1: Basic Circuit Analysis (Slides 1-18)
   Source: Basic_Circuit_Analysis_Group 1_20261110_161648_0000.pptx
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Module1Content = {
  id: "module1",
  title: "Module 1: Basic Circuit Analysis",
  shortTitle: "Basic Circuit Analysis",
  sourceFile: "Basic_Circuit_Analysis_Group 1_20261110_161648_0000.pptx",
  totalUnits: 18,
  unitLabel: "Slide",
  description:
    "Covers fundamental electrical quantities, Ohm's Law, Watt's Law, series circuits, parallel circuits, and combination circuit calculations across all 18 source slides.",
  topics: [
    {
      id: "m1_s1",
      moduleId: "module1",
      sourceRef: "Slide 1",
      title: "Introduction to Basic Circuit Analysis",
      definition:
        "Basic Circuit Analysis is the foundational study of how voltage, current, resistance, and power behave inside electrical circuits.",
      explanation:
        "This module introduces five core areas of circuit analysis: <span class=\"kw\">Fundamental Electrical Quantities</span>, <span class=\"kw\">Ohm's Law Relationships and Calculation</span>, <span class=\"kw\">Watt's Law and Calculation</span>, <span class=\"kw\">Series Circuits and Parallel Circuits Analysis Calculation</span>, and <span class=\"kw\">Combination Circuit Analysis and Calculations</span>.",
      keywords: ["Basic Circuit Analysis", "Electrical Quantities", "Ohm's Law", "Watt's Law", "Series & Parallel", "Combination Circuits"],
      keyFacts: [
        "Module covers 5 main topic pillars from Group 1 presentation.",
        "Builds from basic definitions to step-by-step circuit calculations."
      ],
      callouts: [
        {
          type: "important",
          label: "IMPORTANT",
          text: "Mastering the four fundamental quantities and Ohm's Law first makes series, parallel, and combination circuit calculations much easier."
        }
      ],
      recap: "Basic Circuit Analysis connects electrical quantities and laws to solve real circuit values."
    },
    {
      id: "m1_s2",
      moduleId: "module1",
      sourceRef: "Slide 2",
      title: "Learning Objectives",
      definition:
        "The specific competencies students should achieve after completing the Basic Circuit Analysis module.",
      explanation:
        "By the end of this module, learners should be able to identify quantities and units, apply <span class=\"kw\">Ohm's Law</span> and <span class=\"kw\">Watt's Law</span>, distinguish <span class=\"kw\">series</span> from <span class=\"kw\">parallel</span> circuits, and analyze simple <span class=\"kw\">combination circuits</span>.",
      keywords: ["Learning Objectives", "Units", "Ohm's Law", "Watt's Law", "Circuit Differentiation"],
      keyFacts: [
        "Identify the fundamental electrical quantities and their units.",
        "Explain and use Ohm's Law to solve for voltage, current, and resistance.",
        "Explain and use Watt's Law to calculate electrical power.",
        "Differentiate series circuits from parallel circuits.",
        "Analyze simple combination circuits using the correct formulas."
      ],
      callouts: [
        {
          type: "remember",
          label: "REMEMBER",
          text: "Every quiz and exam item in Module 1 maps directly back to these five learning objectives."
        }
      ],
      recap: "Five clear goals: quantities, Ohm's Law, Watt's Law, series vs. parallel, and combination circuits."
    },
    {
      id: "m1_s3",
      moduleId: "module1",
      sourceRef: "Slide 3",
      title: "What Is Basic Circuit Analysis?",
      definition:
        "Basic circuit analysis is the study of how electrical quantities behave in a connected circuit, and circuit analysis is the process of finding values such as voltage, current, resistance, and power.",
      explanation:
        "An <span class=\"kw\">electrical circuit</span> is a complete path that allows electric current to flow from a <span class=\"kw\">power source</span>, through components (a <span class=\"kw\">load</span> such as a resistor or lamp via <span class=\"kw\">connecting wires</span>), and back to the source. A <span class=\"kw\">closed path</span> allows current to flow, whereas an <span class=\"kw\">open path</span> stops the current.",
      keywords: ["Electrical Circuit", "Circuit Analysis", "Power Source", "Connecting Wires", "Load", "Closed Path", "Open Path"],
      keyFacts: [
        "A simple circuit usually contains a power source, connecting wires, and a load (resistor or lamp).",
        "Closed path = complete loop; electric current flows.",
        "Open path = broken loop; electric current stops."
      ],
      callouts: [
        {
          type: "important",
          label: "IMPORTANT",
          text: "Without a complete closed path back to the power source, current cannot flow through the load."
        }
      ],
      recap: "Circuits need a source, wires, load, and a closed path for current to flow."
    },
    {
      id: "m1_s4",
      moduleId: "module1",
      sourceRef: "Slide 4",
      title: "Fundamental Electrical Quantities",
      definition:
        "The four core measurable quantities used in basic circuit analysis: Voltage (V), Current (I), Resistance (R), and Power (P).",
      explanation:
        "<span class=\"kw\">Voltage (V)</span> is the electrical potential difference that pushes charge through a circuit, measured in <span class=\"kw\">volt (V)</span>. <span class=\"kw\">Current (I)</span> is the rate at which electric charge flows, measured in <span class=\"kw\">ampere or amp (A)</span>. <span class=\"kw\">Resistance (R)</span> is the opposition to the flow of electric current, measured in <span class=\"kw\">ohm (Ω)</span>. <span class=\"kw\">Power (P)</span> is the rate at which electrical energy is transferred or used, measured in <span class=\"kw\">watt (W)</span>.",
      keywords: ["Voltage (V)", "Volt (V)", "Current (I)", "Ampere (A)", "Resistance (R)", "Ohm (Ω)", "Power (P)", "Watt (W)"],
      table: {
        headers: ["Quantity", "Symbol", "Definition", "Unit"],
        rows: [
          ["Voltage", "V", "Electrical potential difference that pushes charge through a circuit", "volt (V)"],
          ["Current", "I", "Rate at which electric charge flows", "ampere or amp (A)"],
          ["Resistance", "R", "Opposition to the flow of electric current", "ohm (Ω)"],
          ["Power", "P", "Rate at which electrical energy is transferred or used", "watt (W)"]
        ]
      },
      callouts: [
        {
          type: "remember",
          label: "REMEMBER",
          text: "Always include the proper unit symbol (V, A, Ω, or W) in every final answer."
        }
      ],
      recap: "V pushes charge (V), I is charge flow (A), R opposes flow (Ω), and P is energy rate (W)."
    },
    {
      id: "m1_s5",
      moduleId: "module1",
      sourceRef: "Slide 5",
      title: "Ohm's Law",
      definition:
        "Ohm's Law describes the relationship among voltage (V), current (I), and resistance (R): V = I × R.",
      explanation:
        "Voltage is equal to current multiplied by resistance. When <span class=\"kw\">resistance stays constant</span>, increasing voltage <span class=\"kw\">increases current</span>. When <span class=\"kw\">voltage stays constant</span>, increasing resistance <span class=\"kw\">decreases current</span>. The <span class=\"kw\">Ohm's Law triangle</span> (V at the top, I and R at the bottom) serves as a visual learning aid to rearrange the formula.",
      keywords: ["Ohm's Law", "V = I × R", "Direct Relationship", "Inverse Relationship", "Ohm's Law Triangle"],
      keyFacts: [
        "Main formula: V = I × R.",
        "Constant R + higher V → higher I.",
        "Constant V + higher R → lower I.",
        "Cover the unknown letter in the V-I-R triangle to see the formula."
      ],
      callouts: [
        {
          type: "formula",
          label: "FORMULA",
          formulas: ["V = I × R"]
        },
        {
          type: "important",
          label: "IMPORTANT",
          text: "Current is directly proportional to voltage (at constant R) and inversely proportional to resistance (at constant V)."
        }
      ],
      recap: "Ohm's Law links V, I, and R through V = I × R and the V-I-R triangle."
    },
    {
      id: "m1_s6",
      moduleId: "module1",
      sourceRef: "Slide 6",
      title: "Ohm's Law: Formulas and Calculation",
      definition:
        "The three rearranged forms of Ohm's Law used to solve for voltage, current, or resistance.",
      explanation:
        "Use the formula matching the unknown value: <span class=\"kw\">V = I × R</span> to find voltage, <span class=\"kw\">I = V ÷ R</span> to find current, and <span class=\"kw\">R = V ÷ I</span> to find resistance. Follow the structured <span class=\"kw\">GIVEN → REQUIRED → FORMULA → SOLUTION → FINAL ANSWER</span> method.",
      keywords: ["V = I × R", "I = V ÷ R", "R = V ÷ I", "GIVEN-REQUIRED-FORMULA-SOLUTION-FINAL ANSWER"],
      callouts: [
        {
          type: "formula",
          label: "FORMULA",
          formulas: ["V = I × R", "I = V ÷ R", "R = V ÷ I"]
        },
        {
          type: "example",
          label: "EXAMPLE (Source Slide 6)",
          text: "A 6 Ω resistor has a current of 2 A. What is the voltage?\n• Given: R = 6 Ω, I = 2 A\n• Required: Voltage (V)\n• Formula: V = I × R\n• Solution: V = 2 A × 6 Ω = 12 V\n• Final Answer: The voltage is 12 volts (12 V)."
        }
      ],
      recap: "Pick the right Ohm's Law formula and solve cleanly using Given → Required → Formula → Solution → Final Answer."
    },
    {
      id: "m1_s7",
      moduleId: "module1",
      sourceRef: "Slide 7",
      title: "Watt's Law",
      definition:
        "Watt's Law explains the relationship among electrical power (P), voltage (V), and current (I).",
      explanation:
        "<span class=\"kw\">Power</span> tells us how quickly electrical energy is used or transferred and is measured in <span class=\"kw\">watts (W)</span>. A higher power rating means more electrical energy is used per second. The main formula is <span class=\"kw\">P = V × I</span>, with additional forms using resistance or rearranged for current.",
      keywords: ["Watt's Law", "Power (P)", "Watts (W)", "P = V × I", "P = I² × R", "P = V² ÷ R", "I = P ÷ V"],
      keyFacts: [
        "Main formula: P = V × I.",
        "Using current and resistance: P = I² × R.",
        "Using voltage and resistance: P = V² ÷ R.",
        "Rearranged for current: I = P ÷ V."
      ],
      callouts: [
        {
          type: "formula",
          label: "FORMULA",
          formulas: ["P = V × I", "P = I² × R", "P = V² ÷ R", "I = P ÷ V"]
        }
      ],
      recap: "Watt's Law calculates electrical power in watts using P = V × I and its equivalent forms."
    },
    {
      id: "m1_s8",
      moduleId: "module1",
      sourceRef: "Slide 8",
      title: "Watt's Law: Calculation",
      definition:
        "Step-by-step calculation of electrical power from voltage and current using Watt's Law.",
      explanation:
        "When voltage and current are known, multiply them directly using <span class=\"kw\">P = V × I</span> to find power in <span class=\"kw\">watts (W)</span>.",
      keywords: ["Power Calculation", "12 V", "2 A", "24 W", "Watt's Law Example"],
      callouts: [
        {
          type: "example",
          label: "EXAMPLE (Source Slide 8)",
          text: "A device uses 12 V and draws 2 A. Find its power.\n• Given: V = 12 V, I = 2 A\n• Required: Power (P)\n• Formula: P = V × I\n• Solution: P = 12 × 2 = 24 W\n• Final Answer: The device uses 24 watts (24 W) of electrical power."
        },
        {
          type: "remember",
          label: "REMEMBER",
          text: "Common mistake: confusing Ohm's Law (V = I × R) with Watt's Law (P = V × I). Check whether resistance (Ω) or power (W) is involved."
        }
      ],
      recap: "Multiply V × I to get power in watts; 12 V × 2 A = 24 W."
    },
    {
      id: "m1_s9",
      moduleId: "module1",
      sourceRef: "Slide 9",
      title: "Series Circuits",
      definition:
        "A series circuit has only one path for electric current to flow.",
      explanation:
        "In a <span class=\"kw\">series circuit</span>, components are connected one after another in a <span class=\"kw\">single path</span>. The <span class=\"kw\">same current</span> flows through every component, while the <span class=\"kw\">source voltage is divided</span> among the resistors. Because there is only one path, if one component opens or fails, the entire path is interrupted.",
      keywords: ["Series Circuit", "One Path", "Same Current", "Divided Voltage", "Open Failure"],
      keyFacts: [
        "Only one path for current to flow.",
        "Components are connected one after another.",
        "Current is identical through every component (It = I1 = I2).",
        "Source voltage splits across resistors (Vt = V1 + V2 + …).",
        "One open or failed component stops current in the whole circuit."
      ],
      callouts: [
        {
          type: "important",
          label: "IMPORTANT",
          text: "In series, current is constant everywhere, and voltage divides across each resistor."
        }
      ],
      recap: "Series = single path, same current, divided voltage, and one break stops everything."
    },
    {
      id: "m1_s10",
      moduleId: "module1",
      sourceRef: "Slide 10",
      title: "Series Circuit: Formulas and Calculation",
      definition:
        "How to calculate total resistance, total current, and individual voltage drops in a series circuit.",
      explanation:
        "First add all resistances to get <span class=\"kw\">Rt</span>. Next, use Ohm's Law (<span class=\"kw\">I = V ÷ Rt</span>) to find the circuit current. Finally, multiply that same current by each resistor to find individual <span class=\"kw\">voltage drops</span>, and verify that their sum equals the source voltage.",
      keywords: ["Rt = R1 + R2", "Series Current", "Voltage Drop", "Verification"],
      callouts: [
        {
          type: "formula",
          label: "FORMULA",
          formulas: ["Rt = R1 + R2 + …", "I = V ÷ Rt", "V1 = I × R1,  V2 = I × R2"]
        },
        {
          type: "example",
          label: "EXAMPLE (Source Slide 10)",
          text: "Two resistors, 4 Ω and 6 Ω, are connected in series to a 20 V source.\n1. Total resistance: Rt = R1 + R2 = 4 + 6 = 10 Ω\n2. Total current: I = V ÷ Rt = 20 ÷ 10 = 2 A\n3. Voltage drops: V1 = 2 × 4 = 8 V;  V2 = 2 × 6 = 12 V\n4. Check: 8 V + 12 V = 20 V (equals the source voltage)."
        }
      ],
      recap: "In series, sum resistances first, find I, compute each V drop, and check that drops sum to source voltage."
    },
    {
      id: "m1_s11",
      moduleId: "module1",
      sourceRef: "Slide 11",
      title: "Parallel Circuits",
      definition:
        "A parallel circuit has two or more paths, called branches, for electric current to flow.",
      explanation:
        "In a <span class=\"kw\">parallel circuit</span>, each <span class=\"kw\">branch</span> is connected across the same two points. Therefore, the <span class=\"kw\">voltage across every branch is the same</span>, while the <span class=\"kw\">total current is the sum of the branch currents</span>. If one branch opens, current can still flow through the other branches.",
      keywords: ["Parallel Circuit", "Branches", "Same Voltage", "Sum of Currents", "Independent Branches"],
      keyFacts: [
        "Two or more current paths (branches).",
        "Every branch connects across the same two points.",
        "Voltage across every branch is equal (Vt = V1 = V2).",
        "Total current equals the sum of branch currents (It = I1 + I2 + …).",
        "Other branches continue working if one branch opens."
      ],
      callouts: [
        {
          type: "important",
          label: "IMPORTANT",
          text: "In parallel, voltage is the same across every branch, while current divides among the branches."
        }
      ],
      recap: "Parallel = multiple branches, same voltage across each branch, and currents add up."
    },
    {
      id: "m1_s12",
      moduleId: "module1",
      sourceRef: "Slide 12",
      title: "Parallel Circuit: Formulas and Calculation",
      definition:
        "How to calculate total resistance, branch currents, and total current in a parallel circuit.",
      explanation:
        "Use the reciprocal formula <span class=\"kw\">1/Rt = 1/R1 + 1/R2</span> to find total resistance, then divide the shared source voltage by each branch resistance to get <span class=\"kw\">I1</span> and <span class=\"kw\">I2</span>. Verify that <span class=\"kw\">It = I1 + I2</span> matches <span class=\"kw\">V ÷ Rt</span>.",
      keywords: ["1/Rt = 1/R1 + 1/R2", "Branch Currents", "Total Current", "Rt = 2 Ω"],
      callouts: [
        {
          type: "formula",
          label: "FORMULA",
          formulas: ["1/Rt = 1/R1 + 1/R2 + …", "I1 = V ÷ R1,  I2 = V ÷ R2", "It = I1 + I2"]
        },
        {
          type: "example",
          label: "EXAMPLE (Source Slide 12)",
          text: "6 Ω and 3 Ω resistors are connected in parallel to a 12 V source.\n1. Total resistance: 1/Rt = 1/6 + 1/3 = 3/6 → Rt = 2 Ω\n2. Branch currents: I1 = 12 ÷ 6 = 2 A;  I2 = 12 ÷ 3 = 4 A\n3. Total current: It = I1 + I2 = 2 + 4 = 6 A\n4. Check: It = V ÷ Rt = 12 ÷ 2 = 6 A."
        },
        {
          type: "remember",
          label: "REMEMBER",
          text: "Common mistake: forgetting to take the reciprocal at the end of 1/Rt = 3/6. Always flip 3/6 to 6/3 = 2 Ω!"
        }
      ],
      recap: "In parallel, remember to invert 1/Rt to get Rt, and verify It = I1 + I2 = V ÷ Rt."
    },
    {
      id: "m1_s13",
      moduleId: "module1",
      sourceRef: "Slide 13",
      title: "Combination Circuits",
      definition:
        "A combination circuit contains both series and parallel connections within the same circuit.",
      explanation:
        "In a <span class=\"kw\">combination circuit</span>, some components share one path while others sit on separate branches. Analyze the circuit <span class=\"kw\">step by step</span>: start by simplifying the easiest section first (such as a two-resistor parallel block), find total resistance <span class=\"kw\">Rt</span>, and then apply <span class=\"kw\">Ohm's Law</span> to find total current.",
      keywords: ["Combination Circuit", "Series + Parallel", "Simplify Section by Section", "Total Resistance"],
      keyFacts: [
        "Contains both series and parallel connections.",
        "Simplify the easiest parallel or series section first.",
        "After finding Rt, use Ohm's Law to find total current It."
      ],
      callouts: [
        {
          type: "steps",
          label: "STEP-BY-STEP STRATEGY",
          steps: [
            "Identify which resistors are purely in series or purely in parallel.",
            "Simplify the easiest section into an equivalent resistance.",
            "Combine with remaining resistances to find total resistance Rt.",
            "Use Ohm's Law (It = V ÷ Rt) to find total current, then work backward for branch voltages and currents."
          ]
        }
      ],
      recap: "Combination circuits are solved by reducing the easiest section first, then applying Ohm's Law."
    },
    {
      id: "m1_s14",
      moduleId: "module1",
      sourceRef: "Slide 14",
      title: "Combination Circuit: Step-by-Step Example",
      definition:
        "Complete worked 5-step solution for a resistor in series with a two-resistor parallel section.",
      explanation:
        "Follow the exact five-step method from Slide 14: combine the parallel pair <span class=\"kw\">R2–R3</span> into <span class=\"kw\">R23</span>, add <span class=\"kw\">R1</span> for <span class=\"kw\">Rt</span>, find <span class=\"kw\">It</span>, compute <span class=\"kw\">V1</span>, and subtract from the source to find <span class=\"kw\">V23</span> and the branch currents.",
      keywords: ["R23", "Combination Example", "Branch Voltage", "I2 = 1 A", "I3 = 2 A"],
      callouts: [
        {
          type: "example",
          label: "EXAMPLE (Source Slide 14)",
          text: "R1 = 2 Ω in series with R2 = 6 Ω and R3 = 3 Ω in parallel. Source = 12 V.\n• Step 1 (Parallel R23): R23 = (6 × 3) ÷ (6 + 3) = 18 ÷ 9 = 2 Ω\n• Step 2 (Total resistance): Rt = R1 + R23 = 2 + 2 = 4 Ω\n• Step 3 (Total current): It = V ÷ Rt = 12 ÷ 4 = 3 A\n• Step 4 (Voltage across R1): V1 = It × R1 = 3 × 2 = 6 V\n• Step 5 (Parallel-branch voltage & currents): V23 = 12 − 6 = 6 V; I2 = 6 ÷ 6 = 1 A; I3 = 6 ÷ 3 = 2 A (Check: 1 A + 2 A = 3 A = It)."
        }
      ],
      recap: "Reduce R2||R3 → add R1 → find It → find V1 → subtract for V23 → solve I2 and I3."
    },
    {
      id: "m1_s15",
      moduleId: "module1",
      sourceRef: "Slide 15",
      title: "Quick Comparison: Series vs. Parallel",
      definition:
        "Side-by-side comparison of current, voltage, and total resistance in series and parallel circuits.",
      explanation:
        "Both circuit types are useful and are often combined in real electrical and electronic systems. Understanding how <span class=\"kw\">current</span>, <span class=\"kw\">voltage</span>, and <span class=\"kw\">total resistance</span> behave is essential before analyzing larger circuits.",
      keywords: ["Series vs Parallel", "Current", "Voltage", "Total Resistance"],
      table: {
        headers: ["Feature", "Series Circuit", "Parallel Circuit"],
        rows: [
          ["Current", "Same through every component", "Divides among the branches"],
          ["Voltage", "Divided among components", "Same across each branch"],
          ["Total resistance", "Add all resistances", "Less than the smallest branch resistance (for ordinary positive resistors)"]
        ]
      },
      callouts: [
        {
          type: "important",
          label: "IMPORTANT",
          text: "Both series and parallel circuits are useful and are commonly combined in real-world electrical and electronic systems."
        }
      ],
      recap: "Series: same I, divided V, add R. Parallel: divided I, same V, Rt smaller than smallest R."
    },
    {
      id: "m1_s16",
      moduleId: "module1",
      sourceRef: "Slide 16",
      title: "Key Formulas to Remember",
      definition:
        "Complete reference sheet of Ohm's Law, Watt's Law, Series, and Parallel formulas plus the problem-solving workflow.",
      explanation:
        "Always use the correct unit and show your solution step by step using: <span class=\"kw\">GIVEN → REQUIRED → FORMULA → SOLUTION → FINAL ANSWER</span>.",
      keywords: ["Formula Sheet", "Ohm's Law", "Watt's Law", "Series", "Parallel", "Units"],
      callouts: [
        {
          type: "formula",
          label: "FORMULA REFERENCE",
          formulas: [
            "Ohm's Law:  V = I × R  |  I = V ÷ R  |  R = V ÷ I",
            "Watt's Law: P = V × I  |  P = I²R  |  P = V²/R",
            "Series:     Rt = R1 + R2 + …  |  It = I1 = I2  |  Vt = V1 + V2 + …",
            "Parallel:   1/Rt = 1/R1 + 1/R2 + …  |  Vt = V1 = V2  |  It = I1 + I2 + …"
          ]
        },
        {
          type: "remember",
          label: "REMEMBER",
          text: "Tip: Write GIVEN → REQUIRED → FORMULA → SOLUTION → FINAL ANSWER."
        }
      ],
      recap: "Keep all four formula groups and the 5-part solution format ready for quizzes and exams."
    },
    {
      id: "m1_s17",
      moduleId: "module1",
      sourceRef: "Slide 17",
      title: "Module 1 Conclusion",
      definition:
        "Summary of the core principles of Basic Circuit Analysis.",
      explanation:
        "Review all five key takeaways before testing yourself: how <span class=\"kw\">voltage</span>, <span class=\"kw\">current</span>, and <span class=\"kw\">resistance</span> interact, how <span class=\"kw\">Ohm's Law</span> and <span class=\"kw\">Watt's Law</span> calculate circuit values, and how <span class=\"kw\">series</span>, <span class=\"kw\">parallel</span>, and <span class=\"kw\">combination circuits</span> behave.",
      keywords: ["Conclusion", "Summary", "Key Takeaways"],
      keyFacts: [
        "Voltage pushes electric charge, current is the flow of charge, and resistance opposes that flow.",
        "Ohm's Law connects voltage, current, and resistance.",
        "Watt's Law helps calculate the power used by a device.",
        "Series circuits have one path; parallel circuits have multiple paths.",
        "Combination circuits can be solved by simplifying one section at a time."
      ],
      recap: "You now have the full toolkit for basic DC circuit analysis."
    },
    {
      id: "m1_s18",
      moduleId: "module1",
      sourceRef: "Slide 18",
      title: "Module 1 Completion — Thank You",
      definition:
        "Final completion screen for Module 1: Basic Circuit Analysis.",
      explanation:
        "Basic circuit analysis helps us understand and calculate how electricity behaves. Mark this final topic complete to finish Module 1 and earn your module completion bonus!",
      keywords: ["Module Complete", "Basic Circuit Analysis"],
      callouts: [
        {
          type: "important",
          label: "NEXT STEP",
          text: "Mark all 18 slides complete to earn the +50 XP Module Completion bonus, then test your skills in Practice Quiz or Formal Examination!"
        }
      ],
      recap: "Thank You for Listening! Ready for practice and examination."
    }
  ]
};
