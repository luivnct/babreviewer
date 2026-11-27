/* =========================================================
   BABREVIEWER — Source-Grounded Question Bank (62 Questions)
   Every question traces directly to Group 1 (Slides 1-18)
   or Group 2 (Pages 1-31).
   ========================================================= */

window.BAB = window.BAB || {};

BAB.QuestionBank = [
  // ==================== MODULE 1: BASIC CIRCUIT ANALYSIS (30) ====================
  {
    id: "q_m1_01",
    moduleId: "module1",
    topicId: "m1_s3",
    topicLabel: "Circuit Fundamentals",
    sourceRef: "Module 1 · Slide 3",
    question: "Which condition allows electric current to flow through a simple electrical circuit?",
    options: [
      "A closed path from the source, through the load, and back to the source",
      "An open path with a disconnected return wire",
      "A circuit containing only a load without a power source",
      "A broken switch placed between the source and load"
    ],
    correctIndex: 0,
    explanation: "Slide 3 states that a closed path allows current to flow, while an open path stops the current."
  },
  {
    id: "q_m1_02",
    moduleId: "module1",
    topicId: "m1_s3",
    topicLabel: "Circuit Fundamentals",
    sourceRef: "Module 1 · Slide 3",
    question: "What are the three basic parts a simple circuit usually contains?",
    options: [
      "Power source, connecting wires, and a load",
      "Transformer, rectifier, and filter capacitor",
      "Soldering iron, flux, and copper pad",
      "Transistor, LDR, and desoldering pump"
    ],
    correctIndex: 0,
    explanation: "Slide 3 notes that a simple circuit usually contains a power source, connecting wires, and a load such as a resistor or lamp."
  },
  {
    id: "q_m1_03",
    moduleId: "module1",
    topicId: "m1_s4",
    topicLabel: "Electrical Quantities",
    sourceRef: "Module 1 · Slide 4",
    question: "Which electrical quantity is defined as the electrical potential difference that pushes charge through a circuit?",
    options: ["Voltage (V)", "Current (I)", "Resistance (R)", "Power (P)"],
    correctIndex: 0,
    explanation: "Slide 4 defines Voltage (V) as the electrical potential difference that pushes charge through a circuit, measured in volts (V)."
  },
  {
    id: "q_m1_04",
    moduleId: "module1",
    topicId: "m1_s4",
    topicLabel: "Electrical Quantities",
    sourceRef: "Module 1 · Slide 4",
    question: "What is the unit of electric current (I)?",
    options: ["Ampere or amp (A)", "Volt (V)", "Ohm (Ω)", "Watt (W)"],
    correctIndex: 0,
    explanation: "Slide 4 states that Current (I) is the rate at which electric charge flows, measured in ampere or amp (A)."
  },
  {
    id: "q_m1_05",
    moduleId: "module1",
    topicId: "m1_s4",
    topicLabel: "Electrical Quantities",
    sourceRef: "Module 1 · Slide 4",
    question: "Which quantity represents the opposition to the flow of electric current, measured in ohms (Ω)?",
    options: ["Resistance (R)", "Voltage (V)", "Power (P)", "Current (I)"],
    correctIndex: 0,
    explanation: "Slide 4 defines Resistance (R) as the opposition to the flow of electric current, with unit ohm (Ω)."
  },
  {
    id: "q_m1_06",
    moduleId: "module1",
    topicId: "m1_s4",
    topicLabel: "Electrical Quantities",
    sourceRef: "Module 1 · Slide 4",
    question: "Power (P) is the rate at which electrical energy is transferred or used. What is its unit?",
    options: ["Watt (W)", "Volt (V)", "Ampere (A)", "Ohm (Ω)"],
    correctIndex: 0,
    explanation: "Slide 4 defines Power (P) as the rate at which electrical energy is transferred or used, measured in watt (W)."
  },
  {
    id: "q_m1_07",
    moduleId: "module1",
    topicId: "m1_s5",
    topicLabel: "Ohm's Law",
    sourceRef: "Module 1 · Slide 5",
    question: "According to Ohm's Law, what happens to current when resistance stays constant and voltage increases?",
    options: [
      "Current increases",
      "Current decreases",
      "Current stays exactly the same",
      "Current drops to zero immediately"
    ],
    correctIndex: 0,
    explanation: "Slide 5 explains: when resistance stays constant, increasing voltage increases current."
  },
  {
    id: "q_m1_08",
    moduleId: "module1",
    topicId: "m1_s5",
    topicLabel: "Ohm's Law",
    sourceRef: "Module 1 · Slide 5",
    question: "When voltage stays constant, what happens to current if resistance increases?",
    options: [
      "Current decreases",
      "Current increases",
      "Voltage doubles",
      "Power becomes infinite"
    ],
    correctIndex: 0,
    explanation: "Slide 5 explains: when voltage stays constant, increasing resistance decreases current."
  },
  {
    id: "q_m1_09",
    moduleId: "module1",
    topicId: "m1_s6",
    topicLabel: "Ohm's Law",
    sourceRef: "Module 1 · Slide 6",
    question: "Which Ohm's Law formula is used to find current (I) when voltage (V) and resistance (R) are given?",
    options: ["I = V ÷ R", "I = V × R", "I = R ÷ V", "I = V + R"],
    correctIndex: 0,
    explanation: "Slide 6 lists the three forms: V = I × R, I = V ÷ R, and R = V ÷ I."
  },
  {
    id: "q_m1_10",
    moduleId: "module1",
    topicId: "m1_s6",
    topicLabel: "Ohm's Law",
    sourceRef: "Module 1 · Slide 6",
    question: "A 6 Ω resistor has a current of 2 A. What is the voltage across it?",
    options: ["12 V", "3 V", "8 V", "4 V"],
    correctIndex: 0,
    explanation: "Using V = I × R (Slide 6 example): V = 2 A × 6 Ω = 12 V."
  },
  {
    id: "q_m1_11",
    moduleId: "module1",
    topicId: "m1_s6",
    topicLabel: "Ohm's Law",
    sourceRef: "Module 1 · Slide 6",
    question: "If a circuit has a 24 V source and a total resistance of 8 Ω, what is the current?",
    options: ["3 A", "16 A", "32 A", "192 A"],
    correctIndex: 0,
    explanation: "Using I = V ÷ R: I = 24 V ÷ 8 Ω = 3 A."
  },
  {
    id: "q_m1_12",
    moduleId: "module1",
    topicId: "m1_s6",
    topicLabel: "Ohm's Law",
    sourceRef: "Module 1 · Slide 6",
    question: "A component has 15 V across it and draws 3 A of current. What is its resistance?",
    options: ["5 Ω", "45 Ω", "12 Ω", "18 Ω"],
    correctIndex: 0,
    explanation: "Using R = V ÷ I: R = 15 V ÷ 3 A = 5 Ω."
  },
  {
    id: "q_m1_13",
    moduleId: "module1",
    topicId: "m1_s7",
    topicLabel: "Watt's Law",
    sourceRef: "Module 1 · Slide 7",
    question: "What is the main formula for Watt's Law?",
    options: ["P = V × I", "P = V ÷ I", "P = I ÷ R", "P = V + I"],
    correctIndex: 0,
    explanation: "Slide 7 states the main Watt's Law formula is P = V × I."
  },
  {
    id: "q_m1_14",
    moduleId: "module1",
    topicId: "m1_s7",
    topicLabel: "Watt's Law",
    sourceRef: "Module 1 · Slide 7",
    question: "Which of the following is another valid Watt's Law formula shown in Slide 7?",
    options: ["P = I² × R", "P = I × R", "P = V × R", "P = R ÷ I²"],
    correctIndex: 0,
    explanation: "Slide 7 lists P = V × I, P = I² × R, P = V² ÷ R, and I = P ÷ V."
  },
  {
    id: "q_m1_15",
    moduleId: "module1",
    topicId: "m1_s8",
    topicLabel: "Watt's Law",
    sourceRef: "Module 1 · Slide 8",
    question: "A device uses 12 V and draws 2 A. How much electrical power does it use?",
    options: ["24 W", "6 W", "14 W", "10 W"],
    correctIndex: 0,
    explanation: "Using P = V × I (Slide 8 example): P = 12 V × 2 A = 24 W."
  },
  {
    id: "q_m1_16",
    moduleId: "module1",
    topicId: "m1_s8",
    topicLabel: "Watt's Law",
    sourceRef: "Module 1 · Slide 7 & 8",
    question: "A 60 W lamp operates at 12 V. How much current does it draw?",
    options: ["5 A", "720 A", "48 A", "0.2 A"],
    correctIndex: 0,
    explanation: "Using I = P ÷ V (Slide 7): I = 60 W ÷ 12 V = 5 A."
  },
  {
    id: "q_m1_17",
    moduleId: "module1",
    topicId: "m1_s9",
    topicLabel: "Series Circuits",
    sourceRef: "Module 1 · Slide 9",
    question: "In a series circuit, what happens if one component opens or fails?",
    options: [
      "The entire current path is interrupted",
      "The remaining components double their current",
      "Only that single branch stops while others keep running",
      "Total resistance drops to zero"
    ],
    correctIndex: 0,
    explanation: "Slide 9 states that a series circuit has only one path, so if one component opens or fails, the whole path is interrupted."
  },
  {
    id: "q_m1_18",
    moduleId: "module1",
    topicId: "m1_s9",
    topicLabel: "Series Circuits",
    sourceRef: "Module 1 · Slide 9",
    question: "How does current behave in a series circuit?",
    options: [
      "The same current flows through every component",
      "Current divides equally among all branches",
      "Current is zero in the last resistor",
      "Current increases after each resistor"
    ],
    correctIndex: 0,
    explanation: "Slide 9 explains that in a series circuit, the same current flows through every component."
  },
  {
    id: "q_m1_19",
    moduleId: "module1",
    topicId: "m1_s10",
    topicLabel: "Series Circuits",
    sourceRef: "Module 1 · Slide 10",
    question: "Two resistors, 4 Ω and 6 Ω, are connected in series to a 20 V source. What is the total resistance Rt?",
    options: ["10 Ω", "2.4 Ω", "24 Ω", "2 Ω"],
    correctIndex: 0,
    explanation: "From Slide 10: Rt = R1 + R2 = 4 Ω + 6 Ω = 10 Ω."
  },
  {
    id: "q_m1_20",
    moduleId: "module1",
    topicId: "m1_s10",
    topicLabel: "Series Circuits",
    sourceRef: "Module 1 · Slide 10",
    question: "In the Slide 10 series circuit (4 Ω and 6 Ω in series with a 20 V source), what is the total current and voltage drop across the 6 Ω resistor?",
    options: [
      "I = 2 A, V2 = 12 V",
      "I = 2 A, V2 = 8 V",
      "I = 5 A, V2 = 20 V",
      "I = 10 A, V2 = 6 V"
    ],
    correctIndex: 0,
    explanation: "Rt = 10 Ω, so I = 20 V ÷ 10 Ω = 2 A. Then V2 = 2 A × 6 Ω = 12 V (and V1 = 2 A × 4 Ω = 8 V; 8 V + 12 V = 20 V)."
  },
  {
    id: "q_m1_21",
    moduleId: "module1",
    topicId: "m1_s11",
    topicLabel: "Parallel Circuits",
    sourceRef: "Module 1 · Slide 11",
    question: "In a parallel circuit, how does voltage behave across each branch?",
    options: [
      "The voltage across every branch is the same",
      "The voltage is divided proportionally among branches",
      "Only the first branch receives full source voltage",
      "Voltage is zero across all branches"
    ],
    correctIndex: 0,
    explanation: "Slide 11 states that each branch is connected across the same two points, so the voltage across every branch is the same."
  },
  {
    id: "q_m1_22",
    moduleId: "module1",
    topicId: "m1_s11",
    topicLabel: "Parallel Circuits",
    sourceRef: "Module 1 · Slide 11",
    question: "If one branch in a parallel circuit opens, what happens to the other branches?",
    options: [
      "Current can still flow through the other branches",
      "All branches immediately lose power",
      "The power source reverses polarity",
      "The remaining branches become a series circuit with zero current"
    ],
    correctIndex: 0,
    explanation: "Slide 11 states that if one branch opens, current can still flow through the other branches."
  },
  {
    id: "q_m1_23",
    moduleId: "module1",
    topicId: "m1_s12",
    topicLabel: "Parallel Circuits",
    sourceRef: "Module 1 · Slide 12",
    question: "6 Ω and 3 Ω resistors are connected in parallel to a 12 V source. What is the total resistance Rt?",
    options: ["2 Ω", "9 Ω", "4.5 Ω", "0.5 Ω"],
    correctIndex: 0,
    explanation: "From Slide 12: 1/Rt = 1/6 + 1/3 = 3/6, therefore Rt = 6/3 = 2 Ω."
  },
  {
    id: "q_m1_24",
    moduleId: "module1",
    topicId: "m1_s12",
    topicLabel: "Parallel Circuits",
    sourceRef: "Module 1 · Slide 12",
    question: "In the Slide 12 parallel circuit (6 Ω and 3 Ω in parallel across 12 V), what are the branch currents I1, I2, and total current It?",
    options: [
      "I1 = 2 A, I2 = 4 A, It = 6 A",
      "I1 = 4 A, I2 = 2 A, It = 2 A",
      "I1 = 1.33 A, I2 = 1.33 A, It = 2.66 A",
      "I1 = 6 A, I2 = 3 A, It = 9 A"
    ],
    correctIndex: 0,
    explanation: "I1 = 12 ÷ 6 = 2 A; I2 = 12 ÷ 3 = 4 A; It = I1 + I2 = 2 + 4 = 6 A (also verified by 12 ÷ 2 Ω = 6 A)."
  },
  {
    id: "q_m1_25",
    moduleId: "module1",
    topicId: "m1_s13",
    topicLabel: "Combination Circuits",
    sourceRef: "Module 1 · Slide 13",
    question: "What is the recommended first step when analyzing a combination circuit?",
    options: [
      "Simplify the section of the circuit that is easiest to combine",
      "Add every resistor in the circuit directly as if all were in series",
      "Divide the source voltage by the largest resistor first",
      "Ignore the parallel branches until the end"
    ],
    correctIndex: 0,
    explanation: "Slide 13 advises starting by simplifying the part of the circuit that is easiest to combine, then finding Rt and using Ohm's Law."
  },
  {
    id: "q_m1_26",
    moduleId: "module1",
    topicId: "m1_s14",
    topicLabel: "Combination Circuits",
    sourceRef: "Module 1 · Slide 14",
    question: "In Slide 14 (R1 = 2 Ω in series with parallel R2 = 6 Ω and R3 = 3 Ω, 12 V source), what is the total resistance Rt?",
    options: ["4 Ω", "11 Ω", "2 Ω", "6 Ω"],
    correctIndex: 0,
    explanation: "Step 1: R23 = (6 × 3) ÷ (6 + 3) = 2 Ω. Step 2: Rt = R1 + R23 = 2 + 2 = 4 Ω."
  },
  {
    id: "q_m1_27",
    moduleId: "module1",
    topicId: "m1_s14",
    topicLabel: "Combination Circuits",
    sourceRef: "Module 1 · Slide 14",
    question: "In the same Slide 14 combination circuit (Rt = 4 Ω, 12 V source, R1 = 2 Ω), what are It and the voltage across R1 (V1)?",
    options: [
      "It = 3 A and V1 = 6 V",
      "It = 4 A and V1 = 8 V",
      "It = 6 A and V1 = 12 V",
      "It = 2 A and V1 = 4 V"
    ],
    correctIndex: 0,
    explanation: "Step 3: It = 12 ÷ 4 = 3 A. Step 4: V1 = It × R1 = 3 × 2 = 6 V."
  },
  {
    id: "q_m1_28",
    moduleId: "module1",
    topicId: "m1_s14",
    topicLabel: "Combination Circuits",
    sourceRef: "Module 1 · Slide 14",
    question: "Continuing Slide 14 (V23 = 6 V across R2 = 6 Ω and R3 = 3 Ω), what are the branch currents I2 and I3?",
    options: [
      "I2 = 1 A and I3 = 2 A",
      "I2 = 2 A and I3 = 1 A",
      "I2 = 3 A and I3 = 3 A",
      "I2 = 0.5 A and I3 = 1 A"
    ],
    correctIndex: 0,
    explanation: "Step 5: V23 = 12 − 6 = 6 V. Therefore I2 = 6 ÷ 6 = 1 A and I3 = 6 ÷ 3 = 2 A."
  },
  {
    id: "q_m1_29",
    moduleId: "module1",
    topicId: "m1_s15",
    topicLabel: "Series vs. Parallel",
    sourceRef: "Module 1 · Slide 15",
    question: "For ordinary positive resistors in parallel, how does total resistance compare to the smallest branch resistance?",
    options: [
      "Total resistance is less than the smallest branch resistance",
      "Total resistance equals the sum of all branch resistances",
      "Total resistance is greater than the largest branch resistance",
      "Total resistance equals the average of all branch resistances"
    ],
    correctIndex: 0,
    explanation: "Slide 15's comparison table states that in a parallel circuit, total resistance is less than the smallest branch resistance (for ordinary positive resistors)."
  },
  {
    id: "q_m1_30",
    moduleId: "module1",
    topicId: "m1_s16",
    topicLabel: "Problem-Solving Method",
    sourceRef: "Module 1 · Slide 16",
    question: "Which five-part solution sequence is recommended in Slide 16?",
    options: [
      "GIVEN → REQUIRED → FORMULA → SOLUTION → FINAL ANSWER",
      "FORMULA → GUESS → TEST → CHECK → RESET",
      "SOURCE → LOAD → WIRE → SWITCH → POWER",
      "SOLDER → FLUX → HEAT → COOL → INSPECT"
    ],
    correctIndex: 0,
    explanation: "Slide 16 gives the tip: Write GIVEN → REQUIRED → FORMULA → SOLUTION → FINAL ANSWER."
  },

  // ==================== MODULE 2: SOLDERING & CIRCUIT ASSEMBLY (32) ====================
  {
    id: "q_m2_01",
    moduleId: "module2",
    topicId: "m2_p2",
    topicLabel: "Soldering Basics",
    sourceRef: "Module 2 · Page 2",
    question: "What is soldering in electronic circuit assembly?",
    options: [
      "The process of joining electronic components using melted solder to create an electrical connection and hold them in place",
      "The process of cutting PCB copper traces with a knife",
      "The process of measuring AC voltage with a multimeter",
      "The process of coating a circuit board with paint"
    ],
    correctIndex: 0,
    explanation: "Page 2 defines soldering as joining electronic components using melted solder, creating an electrical connection and helping hold components in place."
  },
  {
    id: "q_m2_02",
    moduleId: "module2",
    topicId: "m2_p3",
    topicLabel: "Soldering Iron Steps",
    sourceRef: "Module 2 · Page 3",
    question: "In the 8-step guide 'How to Use a Soldering Iron', what comes immediately after applying solder (Step 5)?",
    options: [
      "Remove the solder and iron (Step 6)",
      "Position the LED (Step 2)",
      "Heat the soldering iron (Step 3)",
      "Prepare the materials (Step 1)"
    ],
    correctIndex: 0,
    explanation: "Page 3 lists Steps 5–8 as: 5. Apply solder → 6. Remove the solder and iron → 7. Let it cool → 8. Inspect the joint."
  },
  {
    id: "q_m2_03",
    moduleId: "module2",
    topicId: "m2_p4",
    topicLabel: "Soldering Safety",
    sourceRef: "Module 2 · Page 4",
    question: "What are the final two steps (Steps 7 and 8) in Maintaining Safety after using a soldering iron?",
    options: [
      "Turn it off after use and allow it to cool",
      "Dip the hot tip in flux and store it in a pocket",
      "Leave it powered on and wipe with bare fingers",
      "Submerge the iron in water immediately"
    ],
    correctIndex: 0,
    explanation: "Page 4 lists Step 7: Turn it off after use, and Step 8: Allow it to cool."
  },
  {
    id: "q_m2_04",
    moduleId: "module2",
    topicId: "m2_p5",
    topicLabel: "Solder & Flux",
    sourceRef: "Module 2 · Page 5",
    question: "What is the primary purpose of flux in soldering?",
    options: [
      "A chemical cleaning agent that removes metal oxides and helps ensure a strong metallurgical bond",
      "A metal alloy that replaces copper pads on a PCB",
      "An adhesive glue used instead of solder wire",
      "A cooling liquid sprayed onto hot transistors"
    ],
    correctIndex: 0,
    explanation: "Page 5 defines flux as a chemical cleaning agent used before and during soldering to remove metal oxides and ensure a strong metallurgical bond."
  },
  {
    id: "q_m2_05",
    moduleId: "module2",
    topicId: "m2_p5",
    topicLabel: "Solder & Flux",
    sourceRef: "Module 2 · Page 5",
    question: "How does Page 5 define solder?",
    options: [
      "A metal alloy that melts to form an electrical and mechanical connection",
      "A plastic coating that insulates copper wires",
      "A chemical solvent used to wash PCBs",
      "A tool that regulates iron tip temperature"
    ],
    correctIndex: 0,
    explanation: "Page 5 defines solder as a metal alloy that melts to form an electrical and mechanical connection."
  },
  {
    id: "q_m2_06",
    moduleId: "module2",
    topicId: "m2_p6",
    topicLabel: "Solder & Flux",
    sourceRef: "Module 2 · Page 6",
    question: "According to Page 6, what is the correct 4-step sequence for using flux?",
    options: [
      "Prepare the flux → Apply flux → Heat the connection → Apply solder",
      "Apply solder → Heat the connection → Prepare flux → Let it cool",
      "Heat the connection → Remove solder → Apply flux → Turn off iron",
      "Wash hands → Apply solder → Apply flux → Store flux"
    ],
    correctIndex: 0,
    explanation: "Page 6 lists How to Use Flux as: 1. Prepare the flux, 2. Apply flux, 3. Heat the connection, 4. Apply solder."
  },
  {
    id: "q_m2_07",
    moduleId: "module2",
    topicId: "m2_p7",
    topicLabel: "Soldering Safety",
    sourceRef: "Module 2 · Page 7",
    question: "Which safety rule belongs specifically to Flux Safety on Page 7?",
    options: [
      "Use electronics-grade flux, use only the needed amount, and close after use",
      "Check the solder wire and bend leads",
      "Increase temperature to maximum before applying flux",
      "Use plumbing acid flux for faster PCB joints"
    ],
    correctIndex: 0,
    explanation: "Page 7 (B. Flux Safety) specifies: check the label, use electronics-grade flux, avoid skin and eye contact, avoid inhaling fumes, use only the needed amount, and close after use."
  },
  {
    id: "q_m2_08",
    moduleId: "module2",
    topicId: "m2_p7",
    topicLabel: "Soldering Safety",
    sourceRef: "Module 2 · Page 7",
    question: "Which of the following is listed under Solder Safety on Page 7?",
    options: [
      "Use safety glasses, avoid inhaling fumes, and wash your hands",
      "Keep solder wire in direct contact with skin",
      "Leave solder spools open near food",
      "Skip eye protection when soldering small parts"
    ],
    correctIndex: 0,
    explanation: "Page 7 (A. Solder Safety) lists: check the solder wire, avoid direct contact, use safety glasses, avoid inhaling fumes, wash your hands, and store properly."
  },
  {
    id: "q_m2_09",
    moduleId: "module2",
    topicId: "m2_p8",
    topicLabel: "Temperature Control",
    sourceRef: "Module 2 · Page 8",
    question: "Why is temperature control important in a soldering iron?",
    options: [
      "It prevents component damage, reduces tip oxidation, and ensures consistent heat delivery across thermal loads",
      "It eliminates the need for solder wire",
      "It turns AC into pulsating DC",
      "It prevents ESD without needing a wrist strap"
    ],
    correctIndex: 0,
    explanation: "Page 8 states that temperature control prevents component damage, reduces tip oxidation, and ensures consistent heat delivery across various thermal loads."
  },
  {
    id: "q_m2_10",
    moduleId: "module2",
    topicId: "m2_p9",
    topicLabel: "Temperature Control",
    sourceRef: "Module 2 · Page 9",
    question: "After adjusting the temperature setting on a soldering iron, what should you do next (Step 3)?",
    options: [
      "Allow it to stabilize",
      "Immediately touch the tip to a capacitor",
      "Turn the power off",
      "Apply excessive heat"
    ],
    correctIndex: 0,
    explanation: "Page 9 lists: 1. Check the temperature setting, 2. Adjust the temperature, 3. Allow it to stabilize, 4. Monitor the heat, 5. Avoid excessive heat."
  },
  {
    id: "q_m2_11",
    moduleId: "module2",
    topicId: "m2_p10",
    topicLabel: "ESD & Workspace Safety",
    sourceRef: "Module 2 · Page 10",
    question: "What does ESD stand for, and why is protection required?",
    options: [
      "Electrostatic Discharge, which can damage sensitive electronic components",
      "Electronic Soldering Device, which melts solder",
      "Electrical Supply Distribution, which powers lamps",
      "External Solder Defect, which causes cold joints"
    ],
    correctIndex: 0,
    explanation: "Page 10 states: ESD means Electrostatic Discharge, which can damage sensitive electronic components."
  },
  {
    id: "q_m2_12",
    moduleId: "module2",
    topicId: "m2_p10",
    topicLabel: "ESD & Workspace Safety",
    sourceRef: "Module 2 · Page 10",
    question: "Which safety action must be taken before assembling or repairing a circuit?",
    options: [
      "Disconnect power",
      "Increase the supply voltage",
      "Remove the iron from its stand",
      "Turn off ventilation"
    ],
    correctIndex: 0,
    explanation: "Page 10 instructs: Disconnect power before assembling or repairing a circuit."
  },
  {
    id: "q_m2_13",
    moduleId: "module2",
    topicId: "m2_p11",
    topicLabel: "Preparation",
    sourceRef: "Module 2 · Page 11",
    question: "Which of the following is part of Preparation for Soldering (Page 11)?",
    options: [
      "Check the PCB for damage and dirt, read the circuit diagram, and place components in the correct orientation",
      "Solder components first and read the schematic afterward",
      "Ignore component polarity until testing",
      "Apply solder to an uncleaned, damaged pad"
    ],
    correctIndex: 0,
    explanation: "Page 11 lists preparing tools, identifying components/values, checking PCB for damage/dirt, reading the circuit diagram, and placing components in the correct orientation."
  },
  {
    id: "q_m2_14",
    moduleId: "module2",
    topicId: "m2_p12",
    topicLabel: "Basic Soldering Techniques",
    sourceRef: "Module 2 · Page 12",
    question: "In Basic Soldering Techniques (Page 12), what two parts must be heated together before applying solder?",
    options: [
      "The component lead and the copper pad",
      "The plastic body of the LED and the solder spool",
      "The iron handle and the PCB edge",
      "The power cord and the stand"
    ],
    correctIndex: 0,
    explanation: "Page 12 Step 2: Heat the component lead and copper pad together."
  },
  {
    id: "q_m2_15",
    moduleId: "module2",
    topicId: "m2_p12",
    topicLabel: "Basic Soldering Techniques",
    sourceRef: "Module 2 · Page 12",
    question: "After applying solder to a heated joint, in what order should you remove the solder wire and iron?",
    options: [
      "Remove the solder wire first, then the iron, and allow the joint to cool without moving it",
      "Remove the iron first, then pull the solder wire out after it hardens",
      "Blow hard on the joint while shaking the component",
      "Leave the iron on the pad until the solder cools"
    ],
    correctIndex: 0,
    explanation: "Page 12 Steps 4 & 5: Remove the solder wire, then the iron, and allow the joint to cool without moving it."
  },
  {
    id: "q_m2_16",
    moduleId: "module2",
    topicId: "m2_p13",
    topicLabel: "Types of Soldering",
    sourceRef: "Module 2 · Page 13",
    question: "How does Surface-mount soldering differ from Through-hole soldering?",
    options: [
      "Surface-mount components attach to pads on the PCB surface, while through-hole leads pass through holes in the PCB",
      "Surface-mount requires drilling holes for every lead",
      "Through-hole components are glued without solder",
      "Surface-mount uses only desoldering pumps"
    ],
    correctIndex: 0,
    explanation: "Page 13 explains that through-hole leads pass through PCB holes, whereas surface-mount components attach to pads on the PCB surface."
  },
  {
    id: "q_m2_17",
    moduleId: "module2",
    topicId: "m2_p14",
    topicLabel: "Solder Joint Quality",
    sourceRef: "Module 2 · Page 14",
    question: "Which list contains ONLY common solder joint defects identified on Page 14?",
    options: [
      "Cold joints, insufficient solder, excessive solder, and solder bridges",
      "Proper coverage, clean pad, secure lead, and bright fillet",
      "Regulated DC, filtered output, and forward bias",
      "Closed path, open path, and series drop"
    ],
    correctIndex: 0,
    explanation: "Page 14 lists common defects as: cold joints, insufficient solder, excessive solder, and solder bridges."
  },
  {
    id: "q_m2_18",
    moduleId: "module2",
    topicId: "m2_p15",
    topicLabel: "Desoldering Techniques",
    sourceRef: "Module 2 · Page 15",
    question: "Which desoldering tool absorbs molten solder through a copper braid?",
    options: [
      "Desoldering wick",
      "Desoldering pump",
      "Fume extractor",
      "Multimeter"
    ],
    correctIndex: 0,
    explanation: "Page 15 defines desoldering wick as absorbing molten solder through copper braid (while a pump uses suction)."
  },
  {
    id: "q_m2_19",
    moduleId: "module2",
    topicId: "m2_p15",
    topicLabel: "Desoldering Techniques",
    sourceRef: "Module 2 · Page 15",
    question: "How does a desoldering pump remove molten solder?",
    options: [
      "Using suction",
      "Using copper braid absorption",
      "Using cold water spray",
      "Using a magnetic field"
    ],
    correctIndex: 0,
    explanation: "Page 15 states: Desoldering pump removes molten solder using suction."
  },
  {
    id: "q_m2_20",
    moduleId: "module2",
    topicId: "m2_p16",
    topicLabel: "Component Replacement",
    sourceRef: "Module 2 · Page 16",
    question: "In Component Removal and Replacement (Page 16), what must you do right after identifying the faulty component?",
    options: [
      "Disconnect the circuit from its power source",
      "Solder the new component on top of the old one",
      "Turn up the power supply voltage",
      "Cut all PCB traces"
    ],
    correctIndex: 0,
    explanation: "Page 16 Steps 1–2: Identify the faulty or damaged component, then disconnect the circuit from its power source."
  },
  {
    id: "q_m2_21",
    moduleId: "module2",
    topicId: "m2_p17",
    topicLabel: "Night Switch Project",
    sourceRef: "Module 2 · Page 17",
    question: "What does a Night Switch circuit do?",
    options: [
      "Automatically turns a light on when surroundings become dark and turns it off when there is sufficient light",
      "Converts AC electricity into regulated DC electricity",
      "Measures circuit resistance in ohms",
      "Removes solder from faulty PCB joints"
    ],
    correctIndex: 0,
    explanation: "Page 17 defines a Night Switch as an automatic lighting circuit that turns a light on in darkness and off when sufficient light is present."
  },
  {
    id: "q_m2_22",
    moduleId: "module2",
    topicId: "m2_p18",
    topicLabel: "Night Switch Project",
    sourceRef: "Module 2 · Page 18",
    question: "In the Night Switch working principle, which component detects light intensity by changing its resistance?",
    options: ["LDR", "Capacitor", "Transformer", "Voltage regulator"],
    correctIndex: 0,
    explanation: "Page 18 states: The LDR detects light intensity by changing its resistance."
  },
  {
    id: "q_m2_23",
    moduleId: "module2",
    topicId: "m2_p18",
    topicLabel: "Night Switch Project",
    sourceRef: "Module 2 · Page 18 & 19",
    question: "What is the role of the transistor in the Night Switch circuit?",
    options: [
      "Acts as an electronic switch to control the lamp or LED",
      "Detects light intensity directly",
      "Stores electrical charge",
      "Steps down AC mains voltage"
    ],
    correctIndex: 0,
    explanation: "Pages 18–19 state that the transistor acts as an electronic switch to control the lamp or LED."
  },
  {
    id: "q_m2_24",
    moduleId: "module2",
    topicId: "m2_p19",
    topicLabel: "Night Switch Project",
    sourceRef: "Module 2 · Page 19",
    question: "In the Night Switch components table (Page 19), what function is assigned to the Capacitor?",
    options: [
      "Stores electrical charge",
      "Detects light",
      "Produces light",
      "Holds components"
    ],
    correctIndex: 0,
    explanation: "Page 19 lists: Capacitor — Stores electrical charge (and PBC — Holds components)."
  },
  {
    id: "q_m2_25",
    moduleId: "module2",
    topicId: "m2_p21",
    topicLabel: "Night Switch Project",
    sourceRef: "Module 2 · Page 21",
    question: "How should the Night Switch be tested safely, and what are common problems if it fails?",
    options: [
      "Test with an approved low-voltage supply under instructor supervision; check for incorrect polarity, loose connections, poor solder joints, and faulty components",
      "Plug directly into unmonitored high-voltage mains; check only the LED color",
      "Test without any power supply; check only the resistor color",
      "Submerge the LDR in water; replace the PCB immediately"
    ],
    correctIndex: 0,
    explanation: "Page 21 specifies testing with an approved low-voltage supply under instructor supervision, and lists incorrect polarity, loose connections, poor solder joints, and faulty components."
  },
  {
    id: "q_m2_26",
    moduleId: "module2",
    topicId: "m2_p22",
    topicLabel: "DC Power Supply Project",
    sourceRef: "Module 2 · Page 22",
    question: "What is a Low-Voltage DC Power Supply?",
    options: [
      "An electronic circuit that provides direct current (DC) at a controlled voltage to devices needing DC electricity",
      "A circuit that automatically turns on a lamp at night",
      "A tool used to melt solder on copper pads",
      "A battery charger that only outputs high-voltage AC"
    ],
    correctIndex: 0,
    explanation: "Page 22 defines it as an electronic circuit that provides direct current (DC) at a controlled voltage."
  },
  {
    id: "q_m2_27",
    moduleId: "module2",
    topicId: "m2_p23",
    topicLabel: "DC Power Supply Project",
    sourceRef: "Module 2 · Page 23",
    question: "In the DC Power Supply working principle (Page 23), what is the correct stage order when using an AC input?",
    options: [
      "AC Input → Rectifier (pulsating DC) → Filter Capacitor (smoother voltage) → Voltage Regulator (stable DC output)",
      "AC Input → Voltage Regulator → Filter Capacitor → Rectifier",
      "DC Output → Transformer → Rectifier → Filter Capacitor",
      "Filter Capacitor → AC Input → Diode → Transformer"
    ],
    correctIndex: 0,
    explanation: "Page 23 explains: rectifier converts AC into pulsating DC, filter capacitor smooths the voltage, and voltage regulator maintains a more stable DC output."
  },
  {
    id: "q_m2_28",
    moduleId: "module2",
    topicId: "m2_p24",
    topicLabel: "DC Power Supply Project",
    sourceRef: "Module 2 · Page 24",
    question: "In the DC Power Supply components list (Page 24), what is the function of the Diode?",
    options: [
      "Allows current to flow in one direction",
      "Changes AC voltage, if required",
      "Smooths the DC voltage",
      "Holds the components"
    ],
    correctIndex: 0,
    explanation: "Page 24 states: Diode — Allows current to flow in one direction."
  },
  {
    id: "q_m2_29",
    moduleId: "module2",
    topicId: "m2_p26",
    topicLabel: "DC Power Supply Project",
    sourceRef: "Module 2 · Page 26",
    question: "Which instrument is used to measure the DC output voltage when testing the DC Power Supply?",
    options: [
      "A multimeter",
      "A desoldering wick",
      "An LDR",
      "A fume extractor"
    ],
    correctIndex: 0,
    explanation: "Page 26 states: A multimeter is used to measure the DC voltage."
  },
  {
    id: "q_m2_30",
    moduleId: "module2",
    topicId: "m2_p27",
    topicLabel: "Documentation & Evaluation",
    sourceRef: "Module 2 · Page 27",
    question: "Which items are included in Project Documentation according to Page 27?",
    options: [
      "Circuit diagram, components used, assembly process, testing results, and pictures of the finished project",
      "Only the price of the solder wire",
      "Only a video of the soldering iron heating up",
      "Only the student's username"
    ],
    correctIndex: 0,
    explanation: "Page 27 lists all five: circuit diagram, components used, assembly process, testing results, and pictures of the finished project."
  },
  {
    id: "q_m2_31",
    moduleId: "module2",
    topicId: "m2_p28",
    topicLabel: "Documentation & Evaluation",
    sourceRef: "Module 2 · Page 28",
    question: "On what four criteria are both the Night Switch and DC Power Supply projects evaluated?",
    options: [
      "Functionality, soldering quality, correct connections, and safety",
      "Speed, wire color, brand of iron, and weight",
      "Board size, font style, battery brand, and cost",
      "Number of resistors, solder brand, and room temperature"
    ],
    correctIndex: 0,
    explanation: "Page 28 states both projects are evaluated based on functionality, soldering quality, correct connections, and safety."
  },
  {
    id: "q_m2_32",
    moduleId: "module2",
    topicId: "m2_p29",
    topicLabel: "Project Comparison",
    sourceRef: "Module 2 · Page 29",
    question: "What is the key difference between the Night Switch and the DC Power Supply (Page 29)?",
    options: [
      "Night Switch automatically controls a light depending on brightness; DC Power Supply provides controlled DC electricity to electronic circuits",
      "Night Switch outputs AC electricity; DC Power Supply detects darkness",
      "Night Switch requires no PCB; DC Power Supply requires no solder",
      "There is no difference between them"
    ],
    correctIndex: 0,
    explanation: "Page 29 contrasts them: Night Switch automatically controls a light depending on brightness, whereas DC Power Supply provides controlled DC electricity to electronic circuits."
  }
];
