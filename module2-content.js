/* =========================================================
   BABREVIEWER — Module 2: Soldering, Desoldering & Assembly (Pages 1-31)
   Source: GROUP2 _20261101_165801_0000.pdf
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Module2Content = {
  id: "module2",
  title: "Module 2: Soldering, Desoldering & Circuit Assembly",
  shortTitle: "Soldering & Circuit Assembly",
  sourceFile: "GROUP2 _20261101_165801_0000.pdf",
  totalUnits: 31,
  unitLabel: "Page",
  description:
    "Covers soldering fundamentals, safety, solder & flux, temperature control, ESD protection, joint quality, desoldering, and the Night Switch & Low-Voltage DC Power Supply final projects across all 31 source pages.",
  topics: [
    {
      id: "m2_p1",
      moduleId: "module2",
      sourceRef: "Page 1",
      title: "Introduction to Soldering, Desoldering & Electronic Circuit Assembly",
      definition:
        "Module 2 covers practical soldering, desoldering, safety, and electronic circuit assembly skills presented by Group 2.",
      explanation:
        "This presentation guides learners from basic <span class=\"kw\">soldering</span> and <span class=\"kw\">safety</span> practices through <span class=\"kw\">solder and flux</span>, <span class=\"kw\">temperature control</span>, <span class=\"kw\">ESD protection</span>, <span class=\"kw\">desoldering</span>, and two hands-on final projects: the <span class=\"kw\">Night Switch</span> and the <span class=\"kw\">Low-Voltage DC Power Supply</span>.",
      keywords: ["Soldering", "Desoldering", "Electronic Circuit Assembly", "Group 2"],
      keyFacts: [
        "31 pages covering tools, safety, techniques, quality inspection, and two PCB assembly projects."
      ],
      recap: "Module 2 bridges electronics theory with safe, reliable hands-on PCB assembly."
    },
    {
      id: "m2_p2",
      moduleId: "module2",
      sourceRef: "Page 2",
      title: "Introduction to Soldering",
      definition:
        "Soldering is the process of joining electronic components using melted solder.",
      explanation:
        "Soldering creates an <span class=\"kw\">electrical connection</span> and helps <span class=\"kw\">hold components in place</span>. It is commonly used in <span class=\"kw\">repairing</span> and <span class=\"kw\">assembling</span> electronic circuits.",
      keywords: ["Soldering", "Melted Solder", "Electrical Connection", "Mechanical Support"],
      keyFacts: [
        "Joins electronic components using melted solder.",
        "Creates an electrical connection and holds components in place.",
        "Used in both circuit repair and circuit assembly."
      ],
      recap: "Soldering provides both electrical continuity and physical support on a circuit."
    },
    {
      id: "m2_p3",
      moduleId: "module2",
      sourceRef: "Page 3",
      title: "How to Use a Soldering Iron",
      definition:
        "The 8-step procedure for soldering a component (such as an LED) onto a circuit board.",
      explanation:
        "Follow the exact eight steps from Page 3 in order so the <span class=\"kw\">copper pad</span> and component lead are heated properly before applying <span class=\"kw\">solder</span>.",
      keywords: ["Soldering Iron", "LED", "Copper Pad", "Circuit Board", "8 Steps"],
      callouts: [
        {
          type: "steps",
          label: "STEP-BY-STEP (Page 3)",
          steps: [
            "1. Prepare the materials.",
            "2. Position the LED.",
            "3. Heat the soldering iron.",
            "4. Heat the connection.",
            "5. Apply solder.",
            "6. Remove the solder and iron.",
            "7. Let it cool.",
            "8. Inspect the joint."
          ]
        }
      ],
      recap: "Always heat the connection before applying solder, then let it cool and inspect."
    },
    {
      id: "m2_p4",
      moduleId: "module2",
      sourceRef: "Page 4",
      title: "Maintaining Safety (General Soldering)",
      definition:
        "The 8-step safety routine for using a soldering iron safely from setup to cooldown.",
      explanation:
        "Safety begins before turning on the iron and ends only after turning it off and letting it cool on a <span class=\"kw\">proper stand</span>.",
      keywords: ["Safety", "Proper Stand", "Avoid Distractions", "Cool Down"],
      callouts: [
        {
          type: "safety",
          label: "SAFETY REMINDER (Page 4)",
          text: "1. Check the equipment.\n2. Prepare your workspace.\n3. Wear safety equipment (source spelling: \"equipmpent\").\n4. Use the proper stand.\n5. Hold it properly.\n6. Avoid distractions.\n7. Turn it off after use.\n8. Allow it to cool."
        },
        {
          type: "source-note",
          label: "SOURCE NOTE",
          text: "Page 4 of the source PDF spells \"equipmpent\" as a minor typographical error; preserved here for source fidelity."
        }
      ],
      recap: "Check equipment, wear PPE, use a stand, stay focused, and power off + cool down after use."
    },
    {
      id: "m2_p5",
      moduleId: "module2",
      sourceRef: "Page 5",
      title: "Solder and Flux",
      definition:
        "Solder is a metal alloy that melts to form an electrical and mechanical connection; Flux is a chemical cleaning agent used before and during soldering.",
      explanation:
        "<span class=\"kw\">Solder</span> melts to join parts electrically and mechanically. <span class=\"kw\">Flux</span> removes <span class=\"kw\">metal oxides</span> before and during soldering to ensure a strong <span class=\"kw\">metallurgical bond</span>.",
      keywords: ["Solder", "Metal Alloy", "Flux", "Metal Oxides", "Metallurgical Bond"],
      keyFacts: [
        "Solder: metal alloy that melts to form electrical and mechanical connections.",
        "Flux: chemical cleaning agent used before and during soldering.",
        "Flux removes metal oxides and helps ensure a strong metallurgical bond."
      ],
      recap: "Solder makes the joint; flux cleans oxides so the joint bonds strongly."
    },
    {
      id: "m2_p6",
      moduleId: "module2",
      sourceRef: "Page 6",
      title: "How to Use Solder and Flux",
      definition:
        "Separate 4-step procedures for applying solder and applying flux.",
      explanation:
        "Both materials have a clear sequence so the joint heats evenly and <span class=\"kw\">flux</span> can clean the metal surfaces before <span class=\"kw\">solder</span> flows.",
      keywords: ["How to Use Solder", "How to Use Flux", "Heat Connection"],
      callouts: [
        {
          type: "steps",
          label: "STEP-BY-STEP: HOW TO USE SOLDER (Page 6)",
          steps: [
            "1. Heat the connection.",
            "2. Apply solder.",
            "3. Remove the solder wire.",
            "4. Let it cool."
          ]
        },
        {
          type: "steps",
          label: "STEP-BY-STEP: HOW TO USE FLUX (Page 6)",
          steps: [
            "1. Prepare the flux.",
            "2. Apply flux.",
            "3. Heat the connection.",
            "4. Apply solder."
          ]
        }
      ],
      recap: "Flux goes on before heating; solder wire is applied to the heated joint and removed before cooling."
    },
    {
      id: "m2_p7",
      moduleId: "module2",
      sourceRef: "Page 7",
      title: "Maintaining Safety: Solder Safety & Flux Safety",
      definition:
        "Dedicated safety rules separated into Solder Safety (6 rules) and Flux Safety (6 rules).",
      explanation:
        "Handling <span class=\"kw\">solder wire</span> and <span class=\"kw\">electronics-grade flux</span> requires eye protection, fume avoidance, skin/eye care, and proper storage.",
      keywords: ["Solder Safety", "Flux Safety", "Safety Glasses", "Avoid Fumes", "Wash Hands"],
      callouts: [
        {
          type: "safety",
          label: "A. SOLDER SAFETY (Page 7)",
          text: "1. Check the solder wire.\n2. Avoid direct contact.\n3. Use safety glasses.\n4. Avoid inhaling fumes.\n5. Wash your hands.\n6. Store properly."
        },
        {
          type: "safety",
          label: "B. FLUX SAFETY (Page 7)",
          text: "1. Check the label.\n2. Use electronics-grade flux.\n3. Avoid skin and eye contact.\n4. Avoid inhaling fumes.\n5. Use only the needed amount.\n6. Close after use."
        }
      ],
      recap: "Wear glasses, avoid fumes and direct contact, use electronics-grade flux sparingly, wash hands, and store/close properly."
    },
    {
      id: "m2_p8",
      moduleId: "module2",
      sourceRef: "Page 8",
      title: "Soldering Iron and Temperature Control",
      definition:
        "Temperature control in a soldering iron is a mechanism that regulates the heat of the iron's tip to keep it at a consistent, safe working temperature.",
      explanation:
        "Proper <span class=\"kw\">temperature regulation</span> prevents <span class=\"kw\">component damage</span>, reduces <span class=\"kw\">tip oxidation</span>, and ensures consistent heat delivery across various <span class=\"kw\">thermal loads</span>.",
      keywords: ["Temperature Control", "Tip Oxidation", "Component Damage", "Thermal Loads"],
      keyFacts: [
        "Regulates tip heat to a consistent, safe working temperature.",
        "Prevents component damage.",
        "Reduces tip oxidation.",
        "Ensures consistent heat delivery across various thermal loads."
      ],
      recap: "Controlled tip temperature protects components, preserves the tip, and delivers steady heat."
    },
    {
      id: "m2_p9",
      moduleId: "module2",
      sourceRef: "Page 9",
      title: "How to Control the Temperature",
      definition:
        "The 5-step procedure for setting and monitoring soldering iron temperature.",
      explanation:
        "Always allow the iron to <span class=\"kw\">stabilize</span> after adjusting the setting and avoid <span class=\"kw\">excessive heat</span>.",
      keywords: ["Temperature Setting", "Stabilize", "Monitor Heat", "Avoid Excessive Heat"],
      callouts: [
        {
          type: "steps",
          label: "STEP-BY-STEP (Page 9)",
          steps: [
            "1. Check the temperature setting.",
            "2. Adjust the temperature.",
            "3. Allow it to stabilize.",
            "4. Monitor the heat.",
            "5. Avoid excessive heat."
          ]
        }
      ],
      recap: "Check, adjust, stabilize, monitor, and avoid excessive heat."
    },
    {
      id: "m2_p10",
      moduleId: "module2",
      sourceRef: "Page 10",
      title: "Soldering Safety and ESD Protection",
      definition:
        "Workspace safety practices and Electrostatic Discharge (ESD) protection for sensitive electronic components.",
      explanation:
        "<span class=\"kw\">ESD</span> means <span class=\"kw\">Electrostatic Discharge</span>, which can damage sensitive electronic components. Use an <span class=\"kw\">ESD wrist strap</span> or grounding equipment when required, work in a <span class=\"kw\">well-ventilated area</span> or use a <span class=\"kw\">fume extractor</span>, keep the hot iron in its stand, avoid touching the hot tip or molten solder, and <span class=\"kw\">disconnect power</span> before assembling or repairing a circuit.",
      keywords: ["ESD", "Electrostatic Discharge", "ESD Wrist Strap", "Fume Extractor", "Disconnect Power"],
      callouts: [
        {
          type: "safety",
          label: "SAFETY & ESD REMINDER (Page 10)",
          text: "• Keep the hot soldering iron in its stand when not in use.\n• Work in a well-ventilated area or use a fume extractor.\n• Avoid touching the hot tip and molten solder.\n• Use an ESD wrist strap or suitable grounding equipment when required.\n• Disconnect power before assembling or repairing a circuit.\n• ESD = Electrostatic Discharge, which can damage sensitive electronic components."
        }
      ],
      recap: "Protect yourself (stand, ventilation, no touching hot tip) and protect components (ESD strap, power off)."
    },
    {
      id: "m2_p11",
      moduleId: "module2",
      sourceRef: "Page 11",
      title: "Preparation for Soldering",
      definition:
        "Pre-soldering checklist to verify tools, components, PCB condition, and schematic placement.",
      explanation:
        "Before heating a joint, prepare your iron, solder, flux, and tools; identify components and their values; inspect the <span class=\"kw\">PCB</span> for damage and dirt; read the <span class=\"kw\">circuit diagram</span>; and place components in the <span class=\"kw\">correct orientation</span>.",
      keywords: ["Preparation", "PCB", "Circuit Diagram", "Component Orientation"],
      keyFacts: [
        "Prepare soldering iron, solder, flux, and necessary tools.",
        "Identify electronic components and their values.",
        "Check PCB for damage and dirt.",
        "Read circuit diagram and identify component positions.",
        "Place components in the correct orientation before soldering."
      ],
      recap: "Good preparation prevents wrong-value or reversed-polarity mistakes."
    },
    {
      id: "m2_p12",
      moduleId: "module2",
      sourceRef: "Page 12",
      title: "Basic Soldering Techniques",
      definition:
        "The 5-step technique for forming a reliable PCB solder joint without overheating the component.",
      explanation:
        "Heating both the <span class=\"kw\">component lead</span> and <span class=\"kw\">copper pad</span> together ensures solder wets both surfaces cleanly. Removing the solder wire first, then the iron, and letting the joint cool without moving it creates a reliable connection without <span class=\"kw\">overheating</span>.",
      keywords: ["Copper Pad", "Component Lead", "Cool Without Moving", "No Overheating"],
      callouts: [
        {
          type: "steps",
          label: "STEP-BY-STEP (Page 12)",
          steps: [
            "1. Insert the component into the correct PCB holes.",
            "2. Heat the component lead and copper pad together.",
            "3. Apply solder to the heated joint.",
            "4. Remove the solder wire, then the iron.",
            "5. Allow the joint to cool without moving it."
          ]
        },
        {
          type: "important",
          label: "IMPORTANT",
          text: "A good technique creates a reliable connection without overheating the component."
        }
      ],
      recap: "Heat lead + pad together → apply solder → remove solder then iron → cool undisturbed."
    },
    {
      id: "m2_p13",
      moduleId: "module2",
      sourceRef: "Page 13",
      title: "Types of Soldering Techniques",
      definition:
        "Overview of Through-hole soldering, Surface-mount soldering, and Hand soldering.",
      explanation:
        "The suitable soldering method depends on the <span class=\"kw\">component</span> and <span class=\"kw\">circuit design</span>.",
      keywords: ["Through-Hole Soldering", "Surface-Mount Soldering", "Hand Soldering"],
      keyFacts: [
        "Through-hole soldering: Component leads pass through holes in the PCB.",
        "Surface-mount soldering: Components are attached to pads on the PCB surface.",
        "Hand soldering: Components are soldered manually using a soldering iron.",
        "Suitable method depends on the component and circuit design."
      ],
      recap: "Through-hole uses PCB holes; surface-mount attaches to surface pads; hand soldering uses a manual iron."
    },
    {
      id: "m2_p14",
      moduleId: "module2",
      sourceRef: "Page 14",
      title: "Solder Joint Quality",
      definition:
        "Characteristics of a good solder joint versus common solder joint defects.",
      explanation:
        "A good joint securely connects the lead and pad with proper coverage, no <span class=\"kw\">solder bridges</span> or loose connections, and no overheating or damaged pads. Common defects include <span class=\"kw\">cold joints</span>, <span class=\"kw\">insufficient solder</span>, <span class=\"kw\">excessive solder</span>, and <span class=\"kw\">solder bridges</span>.",
      keywords: ["Good Solder Joint", "Cold Joint", "Insufficient Solder", "Excessive Solder", "Solder Bridges"],
      table: {
        headers: ["Good Solder Joint", "Common Defects"],
        rows: [
          ["Securely connects component lead and PCB pad", "Cold joints"],
          ["Proper solder coverage", "Insufficient solder"],
          ["Free from solder bridges and loose connections", "Excessive solder"],
          ["No signs of overheating or damaged pads", "Solder bridges"]
        ]
      },
      recap: "Inspect every joint for clean coverage and zero cold joints, excess/insufficient solder, or bridges."
    },
    {
      id: "m2_p15",
      moduleId: "module2",
      sourceRef: "Page 15",
      title: "Desoldering Techniques",
      definition:
        "Desoldering is the process of removing solder from an existing joint.",
      explanation:
        "<span class=\"kw\">Desoldering</span> is useful when repairing circuits or replacing faulty components. Three common tools/methods are the <span class=\"kw\">desoldering pump</span>, <span class=\"kw\">desoldering wick</span>, and <span class=\"kw\">desoldering station</span>.",
      keywords: ["Desoldering", "Desoldering Pump", "Desoldering Wick", "Desoldering Station"],
      keyFacts: [
        "Desoldering pump: Removes molten solder using suction.",
        "Desoldering wick: Absorbs molten solder through copper braid.",
        "Desoldering station: Uses specialized heated equipment to remove solder.",
        "Useful when repairing circuits or replacing faulty components."
      ],
      recap: "Choose pump (suction), wick (copper braid), or station (heated removal) to clear existing solder."
    },
    {
      id: "m2_p16",
      moduleId: "module2",
      sourceRef: "Page 16",
      title: "Component Removal and Replacement",
      definition:
        "The 6-step procedure for safely removing a faulty component and soldering a replacement.",
      explanation:
        "Always <span class=\"kw\">disconnect the circuit from its power source</span> before removing solder, and avoid damaging the <span class=\"kw\">PCB</span> pads.",
      keywords: ["Component Removal", "Replacement", "Disconnect Power", "Inspect Joints"],
      callouts: [
        {
          type: "steps",
          label: "STEP-BY-STEP (Page 16)",
          steps: [
            "1. Identify the faulty or damaged component.",
            "2. Disconnect the circuit from its power source.",
            "3. Remove the solder using an appropriate desoldering tool.",
            "4. Carefully remove the component without damaging the PCB.",
            "5. Install the correct replacement component.",
            "6. Solder the new component and inspect the joints."
          ]
        }
      ],
      recap: "Identify → disconnect power → desolder → remove gently → install replacement → solder & inspect."
    },
    {
      id: "m2_p17",
      moduleId: "module2",
      sourceRef: "Page 17",
      title: "Final Project 1: What Is a Night Switch?",
      definition:
        "A Night Switch is an automatic lighting circuit that turns a light on when the surroundings become dark and turns it off when there is sufficient light.",
      explanation:
        "This is the first of two <span class=\"kw\">PCB Soldering and Assembly Final Projects</span> in Group 2's presentation, demonstrating automatic light-sensing control.",
      keywords: ["Night Switch", "Automatic Lighting", "Darkness", "Final Project"],
      keyFacts: [
        "Turns a light ON when surroundings become dark.",
        "Turns the light OFF when sufficient light is present."
      ],
      recap: "A Night Switch automates lighting based on ambient brightness."
    },
    {
      id: "m2_p18",
      moduleId: "module2",
      sourceRef: "Page 18",
      title: "Night Switch: Working Principle",
      definition:
        "How the LDR, control circuit, and transistor work together to switch the lamp or LED.",
      explanation:
        "The <span class=\"kw\">LDR</span> (Light Dependent Resistor) detects light intensity by changing its <span class=\"kw\">resistance</span>. The control circuit responds to this change, and a <span class=\"kw\">transistor</span> acts as an <span class=\"kw\">electronic switch</span> to control the <span class=\"kw\">lamp or LED</span>.",
      keywords: ["LDR", "Light Intensity", "Transistor", "Electronic Switch", "Lamp or LED"],
      keyFacts: [
        "LDR detects light intensity by changing its resistance.",
        "Control circuit responds to the resistance change.",
        "Transistor acts as an electronic switch to control the lamp or LED."
      ],
      recap: "LDR senses light → resistance changes → transistor switches the LED/lamp on or off."
    },
    {
      id: "m2_p19",
      moduleId: "module2",
      sourceRef: "Page 19",
      title: "Night Switch: Components and Functions",
      definition:
        "The six components listed in the Night Switch project and their functions.",
      explanation:
        "Each part in the Night Switch has a dedicated role from light detection to holding the components together.",
      keywords: ["LDR", "Resistor", "Transistor", "LED/Lamp", "Capacitor", "PBC"],
      table: {
        headers: ["Component (Source Label)", "Function"],
        rows: [
          ["LDR", "Detects light"],
          ["Resistor", "Control Current"],
          ["Transistor", "Acts as a switch"],
          ["LED/Lamp", "Produces light"],
          ["Capacitor", "Stores electrical charge"],
          ["PBC", "Holds components"]
        ]
      },
      callouts: [
        {
          type: "source-note",
          label: "SOURCE NOTE (Page 19)",
          text: "The source slide writes \"PBC\" (\"Holds components\"). We preserve \"PBC\" exactly as written in the source, noting that it may be a typographical error for PCB (Printed Circuit Board)."
        }
      ],
      recap: "LDR detects light, Resistor controls current, Transistor switches, LED/Lamp lights, Capacitor stores charge, PBC holds components."
    },
    {
      id: "m2_p20",
      moduleId: "module2",
      sourceRef: "Page 20",
      title: "Night Switch: Project Planning and Assembly",
      definition:
        "Assembly workflow for building the Night Switch on a PCB.",
      explanation:
        "The project begins by studying the <span class=\"kw\">schematic diagram</span> and preparing the required components. Each component is identified and positioned correctly on the <span class=\"kw\">PCB</span>, then connections are <span class=\"kw\">soldered</span> and <span class=\"kw\">inspected</span>.",
      keywords: ["Schematic Diagram", "Component Positioning", "PCB", "Solder & Inspect"],
      callouts: [
        {
          type: "steps",
          label: "STEP-BY-STEP (Page 20)",
          steps: [
            "Study the schematic diagram.",
            "Prepare the required components.",
            "Identify each component.",
            "Position components correctly on the PCB.",
            "Solder the connections.",
            "Inspect the connections."
          ]
        }
      ],
      recap: "Study schematic → prepare & identify → position on PCB → solder → inspect."
    },
    {
      id: "m2_p21",
      moduleId: "module2",
      sourceRef: "Page 21",
      title: "Night Switch: Testing and Troubleshooting",
      definition:
        "Safe testing procedure and common faults for the Night Switch circuit.",
      explanation:
        "Test the circuit using an <span class=\"kw\">approved low-voltage supply</span> under <span class=\"kw\">instructor supervision</span>, observing its response to brightness and darkness. Common problems include <span class=\"kw\">incorrect polarity</span>, <span class=\"kw\">loose connections</span>, <span class=\"kw\">poor solder joints</span>, and <span class=\"kw\">faulty components</span>.",
      keywords: ["Low-Voltage Supply", "Instructor Supervision", "Incorrect Polarity", "Troubleshooting"],
      keyFacts: [
        "Use an approved low-voltage supply under instructor supervision.",
        "Observe response to both brightness and darkness.",
        "Common faults: incorrect polarity, loose connections, poor solder joints, faulty components."
      ],
      recap: "Test safely with low voltage under supervision; check polarity, joints, and parts if it fails."
    },
    {
      id: "m2_p22",
      moduleId: "module2",
      sourceRef: "Page 22",
      title: "Final Project 2: What Is a Low-Voltage DC Power Supply?",
      definition:
        "A Low-Voltage DC Power Supply is an electronic circuit that provides direct current (DC) at a controlled voltage.",
      explanation:
        "It supplies electrical power to electronic devices and circuits that need <span class=\"kw\">DC electricity</span> at a safe, controlled voltage.",
      keywords: ["Low-Voltage DC Power Supply", "Direct Current (DC)", "Controlled Voltage"],
      keyFacts: [
        "Provides direct current (DC) at a controlled voltage.",
        "Supplies electrical power to electronic devices and circuits needing DC electricity."
      ],
      recap: "A DC Power Supply delivers controlled DC power to electronic circuits."
    },
    {
      id: "m2_p23",
      moduleId: "module2",
      sourceRef: "Page 23",
      title: "DC Power Supply: Working Principle",
      definition:
        "The stage-by-stage conversion from AC input to a stable DC output.",
      explanation:
        "The power supply receives electrical energy from an input source. If it uses <span class=\"kw\">AC input</span>, a <span class=\"kw\">rectifier</span> converts AC into <span class=\"kw\">pulsating DC</span>, a <span class=\"kw\">filter capacitor</span> smooths the voltage, and a <span class=\"kw\">voltage regulator</span> maintains a more <span class=\"kw\">stable DC output</span>.",
      keywords: ["AC Input", "Transformer", "Rectifier", "Pulsating DC", "Filter Capacitor", "Voltage Regulator", "Stable DC Output"],
      callouts: [
        {
          type: "steps",
          label: "SIGNAL FLOW SEQUENCE (Page 23)",
          steps: [
            "Input AC Supply → Transformer (changes AC voltage if required)",
            "Rectifier → converts AC into pulsating DC",
            "Filter Capacitor → smooths the voltage",
            "Voltage Regulator → maintains a more stable DC output"
          ]
        }
      ],
      recap: "AC → (Transformer) → Rectifier (pulsating DC) → Filter Capacitor (smoother) → Voltage Regulator (stable DC)."
    },
    {
      id: "m2_p24",
      moduleId: "module2",
      sourceRef: "Page 24",
      title: "DC Power Supply: Components and Functions",
      definition:
        "The seven components of the Low-Voltage DC Power Supply and their functions.",
      explanation:
        "Each component contributes to stepping down, rectifying, smoothing, regulating, or delivering DC power.",
      keywords: ["Transformer", "Diode", "Capacitor", "Voltage Regulator", "Resistor", "PCB", "Output Terminals"],
      table: {
        headers: ["Component", "Function"],
        rows: [
          ["Transformer", "Changes AC voltage, if required"],
          ["Diode", "Allows current to flow in one direction"],
          ["Capacitor", "Smooths the DC voltage"],
          ["Voltage regulator", "Maintains stable voltage"],
          ["Resistor", "Controls current"],
          ["PCB", "Holds the components"],
          ["Output Terminals", "Provide DC electricity"]
        ]
      },
      callouts: [
        {
          type: "source-note",
          label: "SOURCE NOTE (Page 24)",
          text: "The source slide has a line-wrap splitting \"Voltage\" and \"Regulator Maintains stable voltage\" across bullets; preserved accurately as Voltage regulator → Maintains stable voltage."
        }
      ],
      recap: "Transformer, Diode, Capacitor, Voltage regulator, Resistor, PCB, and Output Terminals."
    },
    {
      id: "m2_p25",
      moduleId: "module2",
      sourceRef: "Page 25",
      title: "DC Power Supply: Project Planning and Assembly",
      definition:
        "Assembly workflow for the Low-Voltage DC Power Supply PCB.",
      explanation:
        "Begin by preparing the <span class=\"kw\">circuit diagram</span>, <span class=\"kw\">tools</span>, and <span class=\"kw\">components</span>. Check each component, place it according to the <span class=\"kw\">schematic</span>, solder onto the <span class=\"kw\">PCB</span>, and inspect all connections.",
      keywords: ["Circuit Diagram", "Schematic", "Solder onto PCB", "Inspect Connections"],
      callouts: [
        {
          type: "steps",
          label: "STEP-BY-STEP (Page 25)",
          steps: [
            "Prepare the circuit diagram, tools, and components.",
            "Check each component.",
            "Place components according to the schematic.",
            "Solder components onto the PCB.",
            "Inspect all connections."
          ]
        }
      ],
      recap: "Prepare → check components → place per schematic → solder → inspect."
    },
    {
      id: "m2_p26",
      moduleId: "module2",
      sourceRef: "Page 26",
      title: "DC Power Supply: Testing and Troubleshooting",
      definition:
        "Measuring DC output voltage with a multimeter and diagnosing common assembly faults.",
      explanation:
        "Test the DC Power Supply using a <span class=\"kw\">multimeter</span> to measure the <span class=\"kw\">DC voltage</span> and verify it produces the required output. If output is incorrect or absent, check for <span class=\"kw\">faulty components</span>, <span class=\"kw\">reversed polarity</span>, and <span class=\"kw\">poor solder connections</span>.",
      keywords: ["Multimeter", "DC Voltage", "Faulty Components", "Reversed Polarity", "Poor Solder Connections"],
      keyFacts: [
        "Use a multimeter to measure DC output voltage.",
        "Check if output matches the required voltage.",
        "Possible problems: faulty components, reversed polarity, poor solder connections."
      ],
      recap: "Measure output with a multimeter; troubleshoot faulty parts, reversed polarity, or poor solder joints."
    },
    {
      id: "m2_p27",
      moduleId: "module2",
      sourceRef: "Page 27",
      title: "Project Documentation",
      definition:
        "Project documentation is the process of recording all important information about the project.",
      explanation:
        "Complete <span class=\"kw\">project documentation</span> records five essential items so the build can be reviewed, verified, and reproduced.",
      keywords: ["Project Documentation", "Circuit Diagram", "Testing Results", "Finished Project Pictures"],
      keyFacts: [
        "Circuit diagram.",
        "Components used.",
        "Assembly process.",
        "Testing results.",
        "Pictures of the finished project."
      ],
      recap: "Document the schematic, parts list, assembly steps, test results, and finished photos."
    },
    {
      id: "m2_p28",
      moduleId: "module2",
      sourceRef: "Page 28",
      title: "Project Demonstration and Performance Evaluation",
      definition:
        "How completed Night Switch and DC Power Supply projects are demonstrated and evaluated.",
      explanation:
        "Project demonstration shows how the completed circuits work: the <span class=\"kw\">Night Switch</span> demonstrates automatic lighting, while the <span class=\"kw\">DC Power Supply</span> demonstrates providing regulated DC electricity. Both are evaluated on four criteria.",
      keywords: ["Demonstration", "Evaluation Criteria", "Functionality", "Soldering Quality", "Safety"],
      keyFacts: [
        "Functionality.",
        "Soldering quality.",
        "Correct connections.",
        "Safety."
      ],
      recap: "Projects are graded on functionality, soldering quality, correct connections, and safety."
    },
    {
      id: "m2_p29",
      moduleId: "module2",
      sourceRef: "Page 29",
      title: "Difference: Night Switch vs. DC Power Supply",
      definition:
        "Direct comparison of the purpose of the Night Switch and the DC Power Supply.",
      explanation:
        "While both projects use PCB soldering and assembly skills, their circuit purposes differ clearly.",
      keywords: ["Night Switch", "DC Power Supply", "Comparison"],
      table: {
        headers: ["Project", "Primary Purpose (Source Page 29)"],
        rows: [
          ["Night Switch", "Automatically controls a light depending on brightness."],
          ["DC Power Supply", "Provides controlled DC electricity to electronic circuits."]
        ]
      },
      recap: "Night Switch = brightness-based light control; DC Power Supply = controlled DC power."
    },
    {
      id: "m2_p30",
      moduleId: "module2",
      sourceRef: "Page 30",
      title: "Module 2 Conclusion",
      definition:
        "Summary of skills developed through the Night Switch and Low-Voltage DC Power Supply projects.",
      explanation:
        "Both projects help students understand how <span class=\"kw\">electronic components</span> work together, develop skills in <span class=\"kw\">circuit assembly</span>, <span class=\"kw\">soldering</span>, <span class=\"kw\">testing</span>, and <span class=\"kw\">troubleshooting</span>, and teach proper <span class=\"kw\">tool handling</span> and <span class=\"kw\">electrical safety</span>.",
      keywords: ["Conclusion", "Circuit Assembly", "Testing", "Troubleshooting", "Electrical Safety"],
      keyFacts: [
        "Shows how electronic components work together.",
        "Builds skills in circuit assembly, soldering, testing, and troubleshooting.",
        "Teaches proper tool handling and electrical safety."
      ],
      recap: "Module 2 combines hands-on assembly skills with essential safety habits."
    },
    {
      id: "m2_p31",
      moduleId: "module2",
      sourceRef: "Page 31",
      title: "Module 2 Completion — Thank You",
      definition:
        "Final completion screen for Module 2: Introduction to Soldering, Desoldering & Electronic Circuit Assembly.",
      explanation:
        "Congratulations on reviewing all 31 pages of Group 2's presentation! Mark this topic complete to finish Module 2 and earn your module completion bonus.",
      keywords: ["Module Complete", "Thank You", "Group 2"],
      callouts: [
        {
          type: "important",
          label: "NEXT STEP",
          text: "Mark all 31 pages complete to earn +50 XP, then challenge yourself in Practice Quiz or Formal Examination!"
        }
      ],
      recap: "Thank You! Ready to test your soldering and project knowledge."
    }
  ]
};
