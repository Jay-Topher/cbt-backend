// path: src/data/questions.ts
export type MCQ = {
  prompt: string;
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
};

export const biologyQuestions: MCQ[] = [];

// NOTE: the source file had no answer key. All answers were worked out by hand; please verify.
export const chemistryQuestions: MCQ[] = [
  {
    prompt: "Chemistry is best described as the study of:",
    options: [
      "The structure and functions of living organisms",
      "The composition, properties and changes of matter",
      "The movement and behaviour of celestial bodies",
      "The physical features of the earth",
    ],
    answerIndex: 1,
  },
  {
    prompt: "The production of drugs, fertilizers and cosmetics involves the application of:",
    options: ["Biology", "Chemistry", "Geography", "Mathematics"],
    answerIndex: 1,
  },
  {
    prompt:
      "A student observes that a piece of iron changes colour after being exposed to moist air for several days. This observation demonstrates:",
    options: [
      "A physical separation",
      "A chemical change",
      "A change of state",
      "A temporary change",
    ],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following pairs of elements and symbols is correctly matched?",
    options: ["Sodium – S", "Potassium – P", "Iron – Fe", "Silver – Si"],
    answerIndex: 2,
  },
  {
    prompt: "The symbols Na, K and Fe represent:",
    options: [
      "Nitrogen, Krypton and Fluorine",
      "Sodium, Potassium and Iron",
      "Sodium, Calcium and Iron",
      "Nitrogen, Potassium and Iodine",
    ],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following elements has a symbol derived from its Latin name?",
    options: ["Oxygen", "Carbon", "Sodium", "Hydrogen"],
    answerIndex: 2,
  },
  {
    prompt: "The correct symbols for calcium, chlorine and copper respectively are:",
    options: ["Ca, Cl, Cu", "C, Ch, Co", "Ca, Cr, Cu", "Cl, Ca, C"],
    answerIndex: 0,
  },
  {
    prompt: "Which of the following elements is represented by the symbol Sn?",
    options: ["Sulphur", "Silicon", "Tin", "Sodium"],
    answerIndex: 2,
  },
  {
    prompt: "Which of the following represents the chemical symbol for mercury?",
    options: ["Mg", "Mn", "Hg", "H"],
    answerIndex: 2,
  },
  {
    prompt:
      "Which apparatus is most suitable for measuring an accurate volume of liquid during an experiment?",
    options: ["Beaker", "Measuring cylinder", "Evaporating dish", "Test tube"],
    answerIndex: 1,
  },
  {
    prompt:
      "A laboratory worker needs to transfer a fixed volume of liquid accurately from one container to another. Which apparatus should be used?",
    options: ["Pipette", "Funnel", "Watch glass", "Spatula"],
    answerIndex: 0,
  },
  {
    prompt:
      "Which apparatus is most appropriate for delivering measured volumes of liquid during titration?",
    options: ["Conical flask", "Burette", "Measuring cylinder", "Beaker"],
    answerIndex: 1,
  },
  {
    prompt: "Why should chemicals never be tasted in the laboratory?",
    options: [
      "They may react with laboratory equipment",
      "They may be toxic or corrosive",
      "They may lose their chemical properties",
      "They may become insoluble",
    ],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following practices best reduces the risk of laboratory accidents?",
    options: [
      "Carrying out experiments without supervision",
      "Returning unused chemicals to their original containers",
      "Reading and following experimental instructions",
      "Smelling chemicals directly to identify them",
    ],
    answerIndex: 2,
  },
  {
    prompt: "How many hydrogen atoms are present in one molecule of H₂SO₄?",
    options: ["1", "2", "4", "7"],
    answerIndex: 1,
  },
  {
    prompt: "How many oxygen atoms are present in three molecules of CO₂?",
    options: ["2", "3", "5", "6"],
    answerIndex: 3,
  },
  {
    prompt: "Which of the following formulae represents calcium oxide?",
    options: ["CaO", "Ca₂O", "CaO₂", "Ca₂O₃"],
    answerIndex: 0,
  },
  {
    prompt: "Which of the following compounds contains three different elements?",
    options: ["NaCl", "H₂O", "H₂SO₄", "CO₂"],
    answerIndex: 2,
  },
  {
    prompt: "The formula NH₃ represents a compound containing:",
    options: [
      "One nitrogen atom and three hydrogen atoms",
      "Three nitrogen atoms and one hydrogen atom",
      "Two nitrogen atoms and three hydrogen atoms",
      "One nitrogen atom and two hydrogen atoms",
    ],
    answerIndex: 0,
  },
  {
    prompt:
      "In a chemical equation, the substances written on the left-hand side are called:",
    options: ["Products", "Reactants", "Catalysts", "Residues"],
    answerIndex: 1,
  },
  {
    prompt: "What is the coefficient of oxygen in the balanced equation below?\n2Mg + O₂ → 2MgO",
    options: ["1", "2", "3", "4"],
    answerIndex: 0,
  },
  {
    prompt: "Which of the following equations is correctly balanced?",
    options: [
      "H₂ + O₂ → H₂O",
      "2H₂ + O₂ → 2H₂O",
      "H₂ + 2O₂ → H₂O",
      "2H₂ + 2O₂ → H₂O",
    ],
    answerIndex: 1,
  },
  {
    prompt:
      "Which type of chemical reaction occurs when two or more substances combine to form one product?",
    options: ["Decomposition", "Displacement", "Combination", "Neutralization"],
    answerIndex: 2,
  },
  {
    prompt: "Acids produce which ions when dissolved in water?",
    options: ["Hydroxide ions", "Hydrogen ions", "Chloride ions", "Sodium ions"],
    answerIndex: 1,
  },
  {
    prompt: "A solution that turns blue litmus paper red is most likely:",
    options: ["Alkaline", "Neutral", "Acidic", "Saline"],
    answerIndex: 2,
  },
  {
    prompt: "A salt is generally produced when:",
    options: [
      "An acid reacts with a base",
      "Two metals are mixed",
      "Water reacts with oxygen",
      "A metal is heated without oxygen",
    ],
    answerIndex: 0,
  },
  {
    prompt: "Which of the following is a basic salt?",
    options: ["Mg(OH)Cl", "NaCl", "KNO₃", "H₂SO₄"],
    answerIndex: 0,
  },
  {
    prompt: "A chemical symbol written with two letters must have:",
    options: [
      "Both letters written in capital letters",
      "The first letter in capital and the second in small letter",
      "Both letters written in small letters",
      "The second letter written before the first",
    ],
    answerIndex: 1,
  },
  {
    prompt:
      "In the equation below, what is the sum of the coefficients after balancing?\nFe + O₂ → Fe₂O₃",
    options: ["7", "8", "9", "10"],
    answerIndex: 2,
  },
  {
    prompt: "Which of the following is an acidic salt?",
    options: ["NaCl", "NaHSO₄", "NaOH", "CaO"],
    answerIndex: 1,
  },
  {
    prompt: "What is the chemical formula for water?",
    options: ["CO₂", "H₂O", "NaCl", "O₂"],
    answerIndex: 1,
  },
  {
    prompt: "What is the chemical formula for oxygen gas?",
    options: ["O", "O₂", "O₃", "CO₂"],
    answerIndex: 1,
  },
  {
    prompt: "The substances that take part in a chemical reaction are called:",
    options: ["Products", "Reactants", "Mixtures", "Solutions"],
    answerIndex: 1,
  },
  {
    prompt: "The substances formed after a chemical reaction are called:",
    options: ["Reactants", "Elements", "Products", "Solvents"],
    answerIndex: 2,
  },
  {
    prompt:
      "Balancing a chemical equation means making the number of atoms ______ on both sides.",
    options: ["Different", "Equal", "Smaller", "Greater"],
    answerIndex: 1,
  },
  {
    prompt: "What are the products of an acid-base neutralization reaction?",
    options: [
      "Salt and water",
      "Oxygen and hydrogen",
      "Oil and water",
      "Carbon and oxygen",
    ],
    answerIndex: 0,
  },
  {
    prompt: "Which of the following is an example of an acid salt?",
    options: ["NaHSO₄", "NaCl", "NaOH", "CaO"],
    answerIndex: 0,
  },
  {
    prompt: "A burette is commonly used in:",
    options: ["Titration", "Cooking", "Filtration", "Heating"],
    answerIndex: 0,
  },
  {
    prompt: "A chemical formula represents:",
    options: [
      "The name of a laboratory",
      "The composition of a substance",
      "The colour of a substance",
      "The weight of an element",
    ],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following is an example of an acid?",
    options: [
      "Sodium hydroxide",
      "Hydrochloric acid",
      "Calcium oxide",
      "Sodium chloride",
    ],
    answerIndex: 1,
  },
];

// The source numbered two different questions "37", so this array has 41 items (source order kept).
// CHECK: Q10 and Q22 have answers in the key that look doubtful (see inline comments).
export const economicsQuestions: MCQ[] = [
  {
    prompt: "______ simply means the desire to own goods or services.",
    options: ["Want", "Scarcity", "Demand", "Scale of preference"],
    answerIndex: 0,
  },
  {
    prompt: "One of the advantages of scale of preference is that:",
    options: [
      "it is an Economics term",
      "it promotes the principles of demand",
      "it facilitates supply",
      "it helps an individual to make rational choices",
    ],
    answerIndex: 3,
  },
  {
    prompt: "______ involves decision making as a result of numerous human wants.",
    options: ["Demand", "Supply", "Want", "Choice"],
    answerIndex: 3,
  },
  {
    prompt:
      "______ refers to the list of individual wants in order of their relative importance.",
    options: ["Scarcity", "Scale of preference", "Production", "List"],
    answerIndex: 1,
  },
  {
    prompt: "Scale of preference leads to efficient utilization of ______.",
    options: ["Limited available resources", "Work", "Supply", "Money"],
    answerIndex: 0,
  },
  {
    prompt: "Economics is considered a ______.",
    options: ["Social science", "Business science", "An art", "None of the above"],
    answerIndex: 0,
  },
  {
    prompt: "The study of a small unit of the economy is known as ______.",
    options: ["Mini Economics", "Micro Economics", "Modern Economy", "Small Economy"],
    answerIndex: 1,
  },
  {
    prompt: "The branches of Economics include:",
    options: ["Macro Economics", "Economic Development", "Demand", "None of the above"],
    answerIndex: 0,
  },
  {
    prompt: "Why do we study economics?",
    options: [
      "Production",
      "Allocation of scarce resources",
      "To study human wants",
      "All of the above",
    ],
    answerIndex: 3,
  },
  {
    prompt: "______ refers to the need that is left unsatisfied.",
    options: ["Opportunity cost", "Choice", "Unsatisfied need", "Unvalued need"],
    answerIndex: 0,
  },
  {
    prompt: "______, ______ and ______ constitute the basic economic problem of a nation.",
    options: [
      "What to produce, how to produce and for whom to produce",
      "Economics, want and need",
      "Scarcity, need and want",
      "No idea",
    ],
    answerIndex: 0,
  },
  {
    prompt: "Which of these is a type of economic system?",
    options: ["Capitalism", "Totalitarianism", "Democracy", "Demand"],
    answerIndex: 0,
  },
  {
    prompt: "Which economic system is Nigeria practicing?",
    options: ["Capitalism", "Mixed Economy", "Demand and supply", "All of the above"],
    answerIndex: 1,
  },
  {
    prompt: "______ control all or most means of production in a capitalist economic system.",
    options: ["Private individuals", "Government", "Paramount rulers", "None of the above"],
    answerIndex: 0,
  },
  {
    prompt:
      "An economic system whereby the government controls all or most means of production is called ______.",
    options: ["Socialism", "Mixed economy", "Supply", "No idea"],
    answerIndex: 0,
  },
  {
    prompt: "One of these is an advantage of capitalism:",
    options: [
      "It is self regulatory",
      "It is controlled by the government",
      "It is totalitarian in nature",
      "All of the above",
    ],
    answerIndex: 0,
  },
  {
    prompt: "______ type of economic system is not profit oriented.",
    options: ["Capitalism", "Socialism", "Mixed economy", "Economic system"],
    answerIndex: 1,
  },
  {
    prompt: "Which economic system encourages equitable distribution of resources and income?",
    options: ["Capitalism", "Democracy", "Socialism", "None of the above"],
    answerIndex: 2,
  },
  {
    prompt: "Which economic system suppresses individual initiative?",
    options: ["Socialism", "Capitalism", "Mixed economy", "Plutocracy"],
    answerIndex: 0,
  },
  {
    prompt:
      "An economic system in which all means of production are controlled by the private and the public sector is known as ______.",
    options: ["Socialism", "Oligarchy", "Mixed economy", "Capitalism"],
    answerIndex: 2,
  },
  {
    prompt:
      "In a mixed economic system, decisions of what to produce, where to produce and whom to produce for are taken by ______.",
    options: [
      "The private and public sector",
      "Forces of demand and supply",
      "The government",
      "Marketers",
    ],
    answerIndex: 0,
  },
  {
    // CHECK: the key says "Mixed Economy"; this question looks flawed (possibly a missing "not").
    prompt: "Which economic system encourages economic and political instability?",
    options: ["Mixed Economy", "Capitalism", "Democracy", "Socialism"],
    answerIndex: 0,
  },
  {
    prompt: "Which of these is a feature of capitalism?",
    options: [
      "There are many producers as well as many buyers",
      "It is owned by the government",
      "It is not profit oriented",
      "None of the above",
    ],
    answerIndex: 0,
  },
  {
    prompt: "The transformation of raw materials into finished goods is known as ______.",
    options: ["Production", "Demand", "Distribution", "Goods and services"],
    answerIndex: 0,
  },
  {
    prompt: "______ is the creation of utility.",
    options: ["Distribution", "Wealth", "Supply", "Production"],
    answerIndex: 3,
  },
  {
    prompt:
      "The combination of the capitalist economic system and the socialist economic system is called ______.",
    options: ["Capitalism", "Socialism", "Mixed economy", "All of the above"],
    answerIndex: 2,
  },
  {
    prompt:
      "______ deals with the study of the aggregate economic problem of the society at large.",
    options: ["Consumption", "Macroeconomics", "Microeconomics", "Scale of preference"],
    answerIndex: 1,
  },
  {
    prompt:
      "Which stage of production involves extraction of raw materials from the sea or soil?",
    options: ["The indirect stage", "Primary production", "Tertiary production", "None of the above"],
    answerIndex: 1,
  },
  {
    prompt:
      "______ production takes place when a family produces goods and services merely to satisfy its wants and not for sale.",
    options: ["Secondary production", "Direct production", "Indirect production", "None of the above"],
    answerIndex: 1,
  },
  {
    prompt: "______ is a free gift of nature.",
    options: ["Building", "Land", "Man", "Demand"],
    answerIndex: 1,
  },
  {
    prompt: "The reward for land is ______.",
    options: ["Building", "Rent", "Capital", "All of the above"],
    answerIndex: 1,
  },
  {
    prompt: "Which of these is considered an agent of production?",
    options: ["Land", "Labour", "Capital", "All of the above"],
    answerIndex: 3,
  },
  {
    prompt: "The supply of ______ is fixed by nature.",
    options: ["Labour", "Money", "Land", "Capital"],
    answerIndex: 2,
  },
  {
    prompt: "Which of these is an importance of capital?",
    options: ["It aids production", "It is fixed", "It fluctuates", "No idea"],
    answerIndex: 0,
  },
  {
    prompt: "Interest is the reward for ______.",
    options: ["Capital", "Labour", "Entrepreneur", "Land"],
    answerIndex: 0,
  },
  {
    prompt: "The reward for labour is ______.",
    options: ["Wage", "Rent", "Capital", "Money"],
    answerIndex: 0,
  },
  {
    prompt:
      "Goods and services that can satisfy consumers' immediate wants are called ______.",
    options: ["Consumer goods", "Immediate goods", "Secondary goods", "All of the above"],
    answerIndex: 0,
  },
  {
    prompt:
      "Goods and services meant for the production of further goods and services are known as ______.",
    options: ["Consumer goods", "Primary goods", "Barter", "Capital goods"],
    answerIndex: 3,
  },
  {
    prompt:
      "Which stage of production involves the distribution of goods produced to the final consumers?",
    options: [
      "Tertiary production",
      "Secondary production",
      "Primary production",
      "All of the above",
    ],
    answerIndex: 0,
  },
  {
    prompt:
      "In a socialist economic system, ______ owns and controls all or most means of production.",
    options: ["The people", "The government", "The production manager", "The owners"],
    answerIndex: 1,
  },
  {
    prompt:
      "______ refers to the limited available resources used in satisfying human wants.",
    options: ["Scarcity", "Capitalism", "Production", "Want"],
    answerIndex: 0,
  },
];

// Answers come from the key in the source file.
export const governmentQuestions: MCQ[] = [
  {
    prompt: "Government can be defined as the institution responsible for ______.",
    options: ["making profits", "making and enforcing laws", "selling goods", "producing food"],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following is a feature of a state?",
    options: ["Religion", "Language", "Sovereignty", "Political party"],
    answerIndex: 2,
  },
  {
    prompt:
      "The four essential elements of a state are population, territory, government and ______.",
    options: ["democracy", "sovereignty", "constitution", "election"],
    answerIndex: 1,
  },
  {
    prompt: "The main purpose of government is to ______.",
    options: [
      "promote the welfare of citizens",
      "favour political parties",
      "control private businesses",
      "prevent education",
    ],
    answerIndex: 0,
  },
  {
    prompt: "Which of the following is NOT a function of government?",
    options: [
      "Maintaining law and order",
      "Providing security",
      "Protecting citizens",
      "Encouraging lawlessness",
    ],
    answerIndex: 3,
  },
  {
    prompt: "The three arms of government are the executive, legislature and ______.",
    options: ["police", "judiciary", "political parties", "civil service"],
    answerIndex: 1,
  },
  {
    prompt: "The arm of government responsible for making laws is the ______.",
    options: ["executive", "judiciary", "legislature", "police"],
    answerIndex: 2,
  },
  {
    prompt: "The judiciary is responsible for ______.",
    options: ["interpreting laws", "conducting elections", "making laws", "collecting taxes"],
    answerIndex: 0,
  },
  {
    prompt: "The executive arm of government is responsible for ______.",
    options: [
      "interpreting laws",
      "implementing laws",
      "making constitutions",
      "conducting court cases",
    ],
    answerIndex: 1,
  },
  {
    prompt: "A constitution is a body of ______.",
    options: [
      "traditional beliefs",
      "fundamental laws and principles",
      "religious practices",
      "political speeches",
    ],
    answerIndex: 1,
  },
  {
    prompt: "A political party is an organised group of people with similar ______.",
    options: ["occupations", "political interests and ideas", "religions", "family backgrounds"],
    answerIndex: 1,
  },
  {
    prompt: "The major aim of a political party is to ______.",
    options: [
      "overthrow every government",
      "gain political power through elections",
      "stop political activities",
      "control religious institutions",
    ],
    answerIndex: 1,
  },
  {
    prompt: "A political party that controls the government is called the ______.",
    options: ["opposition party", "pressure group", "ruling party", "minority group"],
    answerIndex: 2,
  },
  {
    prompt: "A party that challenges the policies of the ruling party is known as the ______.",
    options: ["ruling party", "opposition party", "electoral commission", "cabinet"],
    answerIndex: 1,
  },
  {
    prompt:
      "A political system in which only one political party is legally allowed to operate is called ______.",
    options: ["multi-party system", "two-party system", "one-party system", "federal system"],
    answerIndex: 2,
  },
  {
    prompt:
      "A political system in which two major parties dominate political activities is called ______.",
    options: ["one-party system", "two-party system", "multi-party system", "parliamentary system"],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following is a function of political parties?",
    options: [
      "Educating voters politically",
      "Preventing elections",
      "Abolishing the constitution",
      "Encouraging dictatorship",
    ],
    answerIndex: 0,
  },
  {
    prompt:
      "The process through which a political party selects its candidates for an election is called ______.",
    options: ["impeachment", "nomination", "adjudication", "referendum"],
    answerIndex: 1,
  },
  {
    prompt: "A political party's official statement of policies and objectives is called its ______.",
    options: ["manifesto", "constitution", "decree", "judgment"],
    answerIndex: 0,
  },
  {
    prompt: "Which of the following is NOT a political party?",
    options: ["APC", "PDP", "Labour Party", "NAFDAC"],
    answerIndex: 3,
  },
  {
    prompt: "Democracy is best defined as government ______.",
    options: [
      "by military officers",
      "by the wealthy",
      "by the people",
      "by traditional rulers",
    ],
    answerIndex: 2,
  },
  {
    prompt: "The word democracy originated from which language?",
    options: ["Latin", "Greek", "French", "English"],
    answerIndex: 1,
  },
  {
    prompt: "The two Greek words from which democracy originated are ______.",
    options: ["demos and kratos", "demo and cracy", "demos and polis", "kratos and polis"],
    answerIndex: 0,
  },
  {
    prompt: "One major feature of democracy is ______.",
    options: [
      "absence of elections",
      "freedom of expression",
      "military rule",
      "hereditary leadership",
    ],
    answerIndex: 1,
  },
  {
    prompt: "In a democratic system, political power belongs to ______.",
    options: ["the army", "the people", "traditional rulers alone", "wealthy individuals"],
    answerIndex: 1,
  },
  {
    prompt:
      "The principle that everybody, including government officials, is subject to the law is called ______.",
    options: [
      "separation of powers",
      "rule of law",
      "dictatorship",
      "political supremacy",
    ],
    answerIndex: 1,
  },
  {
    prompt: "The right of citizens to vote and be voted for is known as ______.",
    options: ["franchise", "sovereignty", "citizenship", "nationalism"],
    answerIndex: 0,
  },
  {
    prompt:
      "A system of democracy in which citizens elect representatives to govern on their behalf is called ______.",
    options: [
      "direct democracy",
      "representative democracy",
      "military democracy",
      "traditional democracy",
    ],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following is an advantage of democracy?",
    options: [
      "Encourages political participation",
      "Promotes dictatorship",
      "Prevents freedom",
      "Encourages oppression",
    ],
    answerIndex: 0,
  },
  {
    prompt: "One major problem of democracy in Nigeria is ______.",
    options: [
      "political violence",
      "freedom of speech",
      "regular elections",
      "political participation",
    ],
    answerIndex: 0,
  },
  {
    prompt:
      "Pre-colonial administration refers to the system of government that existed in Nigeria ______.",
    options: [
      "after independence",
      "before British colonial rule",
      "during military rule",
      "after the civil war",
    ],
    answerIndex: 1,
  },
  {
    prompt: "The traditional political system of the Hausa-Fulani was mainly ______.",
    options: ["democratic", "republican", "monarchical", "acephalous"],
    answerIndex: 2,
  },
  {
    prompt:
      "The traditional ruler in the Hausa-Fulani political system was known as the ______.",
    options: ["Oba", "Emir", "Obi", "Attah"],
    answerIndex: 1,
  },
  {
    prompt: "The Sokoto Caliphate was established by ______.",
    options: ["Obafemi Awolowo", "Usman dan Fodio", "Jaja of Opobo", "Nnamdi Azikiwe"],
    answerIndex: 1,
  },
  {
    prompt: "The political system of the pre-colonial Yoruba was headed by the ______.",
    options: ["Emir", "Oba", "Obi", "Warrant Chief"],
    answerIndex: 1,
  },
  {
    prompt: "The Oyo Empire was headed by the ______.",
    options: ["Alaafin", "Sultan", "Eze", "Amanyanabo"],
    answerIndex: 0,
  },
  {
    prompt:
      "The council that assisted the Alaafin in the administration of the Oyo Empire was called the ______.",
    options: ["Oyo Mesi", "Ogboni", "Ekpe", "Ndi Ichie"],
    answerIndex: 0,
  },
  {
    prompt: "The pre-colonial Igbo political system was mainly ______.",
    options: ["centralised", "monarchical", "decentralised", "military"],
    answerIndex: 2,
  },
  {
    prompt:
      "In the traditional Igbo political system, the council of elders was known as ______.",
    options: ["Oyo Mesi", "Ndi Ichie", "Emirate Council", "Ogboni"],
    answerIndex: 1,
  },
  {
    prompt: "One major feature of the pre-colonial Igbo political system was ______.",
    options: [
      "absolute monarchy",
      "collective decision-making",
      "hereditary kingship in every community",
      "military dictatorship",
    ],
    answerIndex: 1,
  },
];

export const civicEducationQuestions: MCQ[] = [];

// Answers come from the key in the source file (explanations were dropped).
export const physicsQuestions: MCQ[] = [
  {
    prompt: "The primary goal of physics as an empirical science is to:",
    options: [
      "invent electronic gadgets for industrial production",
      "understand the fundamental laws that govern the universe and the relationship between matter and energy",
      "classify living organisms based on physiological behavior",
      "synthesize organic molecules from elemental substances",
    ],
    answerIndex: 1,
  },
  {
    prompt:
      "Which branch of physics is primarily concerned with the study of heat, work, temperature, and statistical mechanical systems?",
    options: ["Geophysics", "Thermodynamics", "Optics", "Acoustics"],
    answerIndex: 1,
  },
  {
    prompt:
      "The study of the propagation, behavior, and properties of light and electromagnetic radiation is classified under:",
    options: ["Mechanics", "Electromagnetism", "Optics", "Nuclear Physics"],
    answerIndex: 2,
  },
  {
    prompt:
      "A researcher analyzing the physical structure, seismic waves, and magnetic field of the Earth is working in the field of:",
    options: ["Astrophysics", "Biophysics", "Geophysics", "Quantum Mechanics"],
    answerIndex: 2,
  },
  {
    prompt:
      "Which of the following subfields of physics led directly to the development of semiconductor electronics and modern microprocessors?",
    options: [
      "Classical Mechanics",
      "Solid-State (Condensed Matter) Physics",
      "Hydrodynamics",
      "Wave Optics",
    ],
    answerIndex: 1,
  },
  {
    prompt:
      "The branch of physics that investigates the structure, properties, and interactions of atomic nuclei is called:",
    options: ["Atomic Physics", "Nuclear Physics", "Plasma Physics", "Particle Kinematics"],
    answerIndex: 1,
  },
  {
    prompt:
      "Which branch of physics bridges the gap between biological systems and physical principles (e.g., nerve impulse conduction, mechanics of joints)?",
    options: ["Medical Electronics", "Biophysics", "Biochemistry", "Kinematics"],
    answerIndex: 1,
  },
  {
    prompt:
      "In the scientific method, a tentative explanation formulated to account for observed phenomena before rigorous experimental testing is termed a:",
    options: ["Scientific Law", "Hypothesis", "Theory", "Paradigm"],
    answerIndex: 1,
  },
  {
    prompt: "Which sequence represents the correct order of the scientific method in physics?",
    options: [
      "Observation → Hypothesis → Experimentation → Analysis / Theory formulation",
      "Experimentation → Law → Observation → Hypothesis",
      "Theory formulation → Observation → Conclusion → Hypothesis",
      "Hypothesis → Law → Theory → Observation",
    ],
    answerIndex: 0,
  },
  {
    prompt:
      "Which of the following errors is caused by observing an instrument scale from an oblique angle rather than perpendicular to the line of sight?",
    options: [
      "Systematic zero error",
      "Environmental temperature error",
      "Parallax error",
      "Calibration error",
    ],
    answerIndex: 2,
  },
  {
    prompt: "The precision of a measuring instrument is determined by its:",
    options: [
      "overall length and weight",
      "least count (smallest reliable division)",
      "brand and manufacturer",
      "sensitivity to ambient humidity",
    ],
    answerIndex: 1,
  },
  {
    prompt:
      "Which of the following instruments provides the greatest precision when measuring the diameter of a thin copper wire of diameter approximately 0.45 mm?",
    options: [
      "A 30 cm plastic ruler",
      "A standard pair of dividers",
      "Vernier calipers",
      "Micrometer screw gauge",
    ],
    answerIndex: 3,
  },
  {
    prompt:
      "What is the zero error of a micrometer screw gauge if, when closed tightly without any object, the zero mark on the thimble lies 3 divisions below the datum line?",
    options: [
      "Positive zero error (+0.03 mm)",
      "Negative zero error (-0.03 mm)",
      "Random observational error",
      "No zero error",
    ],
    answerIndex: 0,
  },
  {
    prompt:
      "Which of the following precautions minimizes random errors in physics laboratory experiments?",
    options: [
      "Ignoring instrument zero errors",
      "Taking repeated readings and calculating the mean value",
      "Using only worn instruments",
      "Rounding off figures before intermediate calculations",
    ],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following lists contains ONLY fundamental SI physical quantities?",
    options: [
      "Mass, length, velocity, time",
      "Length, mass, electric current, temperature",
      "Force, electric current, volume, time",
      "Weight, length, luminous intensity, pressure",
    ],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following units is an SI fundamental (base) unit?",
    options: ["Newton (N)", "Coulomb (C)", "Kelvin (K)", "Joule (J)"],
    answerIndex: 2,
  },
  {
    prompt: "The SI unit of electric charge (Coulomb) expressed in fundamental base units is:",
    options: ["A·s", "A·s⁻¹", "kg·m·s⁻²", "V·s"],
    answerIndex: 0,
  },
  {
    prompt: "Which of the following quantities is a dimensionless physical quantity?",
    options: [
      "Specific heat capacity",
      "Relative density",
      "Acceleration due to gravity",
      "Electric field intensity",
    ],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following is NOT an SI base quantity?",
    options: [
      "Luminous intensity",
      "Amount of substance",
      "Electromotive force",
      "Electric current",
    ],
    answerIndex: 2,
  },
  {
    prompt:
      "The supplementary SI unit used for measuring solid angles in three-dimensional space is the:",
    options: ["Radian", "Steradian", "Degree", "Candela"],
    answerIndex: 1,
  },
  {
    prompt: "The dimension of Momentum is identical to the dimension of which physical quantity?",
    options: ["Work", "Impulse", "Power", "Acceleration"],
    answerIndex: 1,
  },
  {
    prompt: "What is the dimensional formula for Power?",
    options: ["[M L² T⁻²]", "[M L² T⁻³]", "[M L T⁻³]", "[M L⁻¹ T⁻²]"],
    answerIndex: 1,
  },
  {
    prompt:
      "The dimensional formula of dynamic viscosity (η) derived from Poiseuille's formula or Stokes' law (F = 6πηrv) is:",
    options: ["[M L⁻¹ T⁻¹]", "[M L T⁻¹]", "[M L² T⁻¹]", "[M L⁻² T⁻²]"],
    answerIndex: 0,
  },
  {
    prompt: "The dimensional representation of Planck's constant (h) is:",
    options: ["[M L² T⁻¹]", "[M L² T⁻²]", "[M L T⁻¹]", "[M L³ T⁻²]"],
    answerIndex: 0,
  },
  {
    prompt: "Which of the following physical quantities has the dimensional formula [M L⁻¹ T⁻²]?",
    options: [
      "Surface tension",
      "Modulus of elasticity (Stress)",
      "Moment of a force",
      "Gravitational potential",
    ],
    answerIndex: 1,
  },
  {
    prompt:
      "The period T of a simple pendulum is believed to depend on the pendulum length l and acceleration due to gravity g as T = k·l^x · g^y. What are the values of x and y?",
    options: ["x = 1, y = 1", "x = 1/2, y = -1/2", "x = -1/2, y = 1/2", "x = 2, y = -2"],
    answerIndex: 1,
  },
  {
    prompt: "Which physical quantity has the same unit as Energy per unit volume?",
    options: ["Momentum", "Pressure", "Power", "Angular acceleration"],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following sets contains ONLY scalar quantities?",
    options: [
      "Displacement, acceleration, velocity",
      "Temperature, mass, electrical resistance",
      "Force, impulse, torque",
      "Weight, momentum, magnetic flux",
    ],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following physical quantities is a vector?",
    options: [
      "Magnetic field intensity",
      "Electric potential",
      "Kinetic energy",
      "Specific latent heat",
    ],
    answerIndex: 0,
  },
  {
    prompt:
      "Two vectors of magnitudes 6 N and 8 N act at a right angle (90°) to each other. What is the magnitude of their resultant force?",
    options: ["2 N", "14 N", "10 N", "48 N"],
    answerIndex: 2,
  },
  {
    prompt: "Which of the following is a fundamental quantity?",
    options: ["Velocity", "Electric current", "Force", "Pressure"],
    answerIndex: 1,
  },
  {
    prompt:
      "Which of the following pairs contains one vector quantity and one scalar quantity?",
    options: [
      "Displacement and Velocity",
      "Work and Energy",
      "Momentum and Speed",
      "Force and Acceleration",
    ],
    answerIndex: 2,
  },
  {
    prompt: "The dimension [ML²T⁻²] represents which of the following physical quantities?",
    options: ["Power", "Momentum", "Work", "Surface tension"],
    answerIndex: 2,
  },
  {
    prompt: "Which of the following units is equivalent to the Joule (J)?",
    options: ["kg·m·s⁻¹", "kg·m²·s⁻²", "kg·m⁻¹·s⁻²", "kg·m²·s⁻³"],
    answerIndex: 1,
  },
  {
    prompt: "Which instrument is most suitable for measuring the internal diameter of a test tube?",
    options: ["Micrometer screw gauge", "Metre rule", "Vernier calipers", "Pair of dividers"],
    answerIndex: 2,
  },
  {
    prompt:
      "A vernier caliper has a main scale reading of 3.5 cm and the 4th vernier division coincides with a main scale mark. If the vernier scale has 10 divisions per 0.9 cm, what is the final reading?",
    options: ["3.504 cm", "3.54 cm", "3.90 cm", "3.50 cm"],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following groups consists ONLY of derived units?",
    options: [
      "Newton, Kelvin, Candela",
      "Ampere, Second, Metre",
      "Watt, Pascal, Joule",
      "Kilogram, Hertz, Mole",
    ],
    answerIndex: 2,
  },
  {
    prompt:
      "What is the reading of a micrometer screw gauge if the sleeve reads 4.5 mm and the 28th division on the thimble coincides with the datum line (pitch 0.5 mm, 50 divisions on thimble)?",
    options: ["4.78 mm", "4.528 mm", "5.28 mm", "4.28 mm"],
    answerIndex: 0,
  },
  {
    prompt:
      "The scientific guess made before an experiment is carried out is best described as:",
    options: ["Hypothesis", "Observation", "Ohm's law", "Theory"],
    answerIndex: 0,
  },
  {
    prompt: "Who deduced the gravitational law?",
    options: ["Michael Faraday", "Isaac Newton", "Einstein", "Dalton Charles"],
    answerIndex: 1,
  },
];

// Answers come from the key in the source file, except Q40 (see below).
// The source gave only three options (A-C) for most questions, so a fourth option,
// "None of the above" (NONE), was added to those to satisfy the MCQ type.
// CHECK items: Q12 and Q19 have keyed answers that are mathematically wrong,
// and Q33 repeats Q10.
const NONE = "None of the above";

export const mathQuestions: MCQ[] = [
  {
    prompt: "Simplify: √12 + √3",
    options: ["3√3", "4√3", "4√2", NONE],
    answerIndex: 0,
  },
  {
    prompt: "There are ____ methods used to solve a number-based system.",
    options: ["2", "3", "4", NONE],
    answerIndex: 1,
  },
  {
    prompt: "Another name for decimal is ____.",
    options: ["Binary", "Denary", "Octal", NONE],
    answerIndex: 1,
  },
  {
    prompt: "Convert 256₁₀ to base eight.",
    options: ["400₈", "500₈", "336₈", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Evaluate: log₁₀ 100",
    options: ["2", "−2", "−1/2", NONE],
    answerIndex: 0,
  },
  {
    prompt: "There are ____ laws of logarithms.",
    options: ["5", "6", "7", NONE],
    answerIndex: 1,
  },
  {
    prompt:
      "A number which cannot be expressed as a product or ratio of two integers is known as ____.",
    options: ["Rational number", "Irrational number", "Natural number", "None of the above"],
    answerIndex: 1,
  },
  {
    prompt: "Rationalize the denominator: 1/(2 + √3)",
    options: ["2 − √3", "2 + √3", "2 + √2", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Express 0.4375 (base 10) as a binary number.",
    options: ["0.0111₂", "0.1011₂", "0.0011₂", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Find x if logₓ 16 = 4.",
    options: ["2", "4", "6", NONE],
    answerIndex: 0,
  },
  {
    prompt: "A number which can be expressed as a ratio of two integers is known as ____.",
    options: ["Rational number", "Irrational number", "Prime number", "All of the above"],
    answerIndex: 0,
  },
  {
    // CHECK: log₁₀ 4 + log₁₀ 50 = log₁₀ 200 ≈ 2.301, so none of A-C is exact.
    // The key says A (2); the question may have been meant as log₁₀ 2 + log₁₀ 50 or log₁₀ 4 + log₁₀ 25.
    prompt: "Evaluate: log₁₀ 4 + log₁₀ 50.",
    options: ["2", "3", "4", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Simplify: √3/√5.",
    options: ["√15/5", "2√15/5", "3√5/5", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Evaluate: log 15 − log 5.",
    options: ["log 5", "log 3", "log 3³", NONE],
    answerIndex: 1,
  },
  {
    prompt: "Evaluate: √2/(√3 − 1).",
    options: ["(√6 − √2)/2", "(√2 − √6)/2", "2/(√6 − √2)", NONE],
    answerIndex: 2,
  },
  {
    prompt: "Which of these is not an example of a rational number?",
    options: ["2/5", "√7", "21/12", NONE],
    answerIndex: 1,
  },
  {
    prompt:
      "Before addition or subtraction operations can be applied in surds, the surds involved must be ____ to have the same base.",
    options: ["Simplified", "Terminated", "Cleared", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Expand: (a + 2)².",
    options: ["a² + 4a + 4", "a² − 4a − 4", "a² − 4a + 4", NONE],
    answerIndex: 0,
  },
  {
    prompt: "What is the range of the following set of numbers: 5, 6, 7, 8, 12, 18?",
    options: ["15", "13", "17", NONE],
    answerIndex: 1,
  },
  {
    prompt: "Find the mean of the following set of numbers: 3, 2, 0, 5, 7, 3, 11, 9.",
    options: ["3", "2", "5", NONE],
    answerIndex: 2,
  },
  {
    prompt: "From the measures of central tendency, which of these is odd?",
    options: ["Mean", "Mode", "Frequency", NONE],
    answerIndex: 2,
  },
  {
    prompt: "Simplify the equation: 3x + 2 = 8.",
    options: ["2", "3", "4", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Solve the equation: 13 + 4y = 6y + 8.",
    options: ["−2½", "2½", "4½", NONE],
    answerIndex: 1,
  },
  {
    prompt: "Simplify √200.",
    options: ["10√2", "5√5", "12√2", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Evaluate: log₁₀₀ √10.",
    options: ["1/5", "1/4", "log₁₀(1/100)", NONE],
    answerIndex: 1,
  },
  {
    prompt: "The occurrence of numbers in a group or set of numbers is known as ____.",
    options: ["Mean", "Mode", "Median", NONE],
    answerIndex: 1,
  },
  {
    prompt: "What is the conjugate of the surd 3 + √3?",
    options: ["3 − √3", "3 + √3", "√3 − 3", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Evaluate: √5 × √20.",
    options: ["10", "√100", "10√2", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Simplify: log 45 − log 9.",
    options: ["log 5", "3 log 5", "2 log₉ 5", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Solve: 2ˣ = 32.",
    options: ["5", "6", "7", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Convert 01011₂ to base 10.",
    options: ["11₁₀", "12₁₀", "14₁₀", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Simplify: log₁₀ 8 / log₁₀ 4.",
    options: ["3/2", "3/5", "2/3", NONE],
    answerIndex: 0,
  },
  {
    // CHECK: this repeats Q10.
    prompt: "If logₓ 16 = 4, what is x?",
    options: ["2", "4", "6", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Simplify: √75.",
    options: ["5√3", "3√5", "7√3", NONE],
    answerIndex: 0,
  },
  {
    prompt: "Evaluate: log₅ 125 + log₅ 25.",
    options: ["log₅ 3125", "3 log₅ 3125", "5", NONE],
    answerIndex: 2,
  },
  {
    prompt: "Simplify: 5(2x − 1).",
    options: ["−10x + 5", "−5 + 10x", "5(2x − 1)", NONE],
    answerIndex: 1,
  },
  {
    prompt: "Simplify: 5a − 2(3a + 3).",
    options: ["5a − 6", "5a − 6a − 6", "5a + 6", NONE],
    answerIndex: 1,
  },
  {
    prompt: "Simplify: 3x + 2y − 5x + 4y.",
    options: ["2x + 6y", "−2x + 6y", "−x + 6y", NONE],
    answerIndex: 1,
  },
  {
    prompt: "Factorize: x² + 5x + 6 = 0.",
    options: ["x = −1 or x = −6", "x = −2 or x = −3", "x = 2 or x = 3", NONE],
    answerIndex: 1,
  },
  {
    // CHANGED: the key said "B. 1", but the value 1 is option A (B is 2).
    // (√3 + √2)(√3 − √2) = 3 − 2 = 1, so the answer is A.
    prompt: "Rationalize: (√3 + √2)(√3 − √2).",
    options: ["1", "2", "3", NONE],
    answerIndex: 0,
  },
];

// NOTE: the source file had no answer key. All answers were worked out by hand; please verify.
export const englishQuestions: MCQ[] = [
  {
    prompt: "Which of the following is a noun?",
    options: ["Beautiful", "Quickly", "Teacher", "Run"],
    answerIndex: 2,
  },
  {
    prompt: "Identify the adjective in this sentence: The beautiful girl is singing.",
    options: ["The", "Beautiful", "Girl", "Singing"],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following is a pronoun?",
    options: ["Table", "They", "Beautiful", "Jump"],
    answerIndex: 1,
  },
  {
    prompt: "An adverb is a word that modifies ______.",
    options: [
      "Only nouns",
      "Only pronouns",
      "Verbs, adjectives and other adverbs",
      "Only conjunctions",
    ],
    answerIndex: 2,
  },
  {
    prompt: "Identify the verb in this sentence: The children are playing football.",
    options: ["Children", "Football", "Playing", "The"],
    answerIndex: 2,
  },
  {
    prompt: "Which of these is a preposition?",
    options: ["Under", "Beautiful", "Slowly", "Sing"],
    answerIndex: 0,
  },
  {
    prompt: "Which of the following is a conjunction?",
    options: ["Because", "House", "Quickly", "Happy"],
    answerIndex: 0,
  },
  {
    prompt: "Identify the interjection in this sentence: Wow! That is a beautiful dress.",
    options: ["That", "Beautiful", "Wow!", "Dress"],
    answerIndex: 2,
  },
  {
    prompt: 'In the sentence "She bought a new bag", the word "new" is a/an ______.',
    options: ["Noun", "Verb", "Adjective", "Adverb"],
    answerIndex: 2,
  },
  {
    prompt: "Which of the following is a proper noun?",
    options: ["City", "School", "Nigeria", "Country"],
    answerIndex: 2,
  },
  {
    prompt: "A sentence is a group of words that expresses ______.",
    options: ["A sound", "A complete thought", "A question only", "A command only"],
    answerIndex: 1,
  },
  {
    prompt: "Which of the following is a simple sentence?",
    options: [
      "I came, and he left.",
      "Although she was tired, she continued working.",
      "The boy is reading.",
      "I know that she is coming.",
    ],
    answerIndex: 2,
  },
  {
    prompt: "A compound sentence consists of ______.",
    options: [
      "One independent clause",
      "Two or more independent clauses",
      "One dependent clause only",
      "A phrase and a word",
    ],
    answerIndex: 1,
  },
  {
    prompt: "Which of these is a complex sentence?",
    options: [
      "John and Peter are friends.",
      "She came, but I left.",
      "I stayed at home because it was raining.",
      "The baby is sleeping.",
    ],
    answerIndex: 2,
  },
  {
    prompt: "Which of the following is an interrogative sentence?",
    options: [
      "Close the door.",
      "What is your name?",
      "She is my sister.",
      "What a beautiful day!",
    ],
    answerIndex: 1,
  },
  {
    prompt: "Identify the sentence with a compound structure.",
    options: [
      "She sings beautifully.",
      "I wanted to go, but it was raining.",
      "Because he was sick, he stayed home.",
      "The little boy is crying.",
    ],
    answerIndex: 1,
  },
  {
    prompt: "A clause that cannot stand alone as a complete sentence is called a ______.",
    options: [
      "Main clause",
      "Independent clause",
      "Dependent clause",
      "Simple sentence",
    ],
    answerIndex: 2,
  },
  {
    prompt: "Concord refers to the agreement between ______.",
    options: [
      "Nouns and adjectives",
      "Subjects and verbs",
      "Pronouns and prepositions",
      "Adverbs and conjunctions",
    ],
    answerIndex: 1,
  },
  {
    prompt: "The boy ______ to school every day.",
    options: ["Go", "Goes", "Going", "Gone"],
    answerIndex: 1,
  },
  {
    prompt: "The girls ______ dancing in the hall.",
    options: ["Is", "Was", "Are", "Has"],
    answerIndex: 2,
  },
  {
    prompt: "Neither John nor Peter ______ present yesterday.",
    options: ["Were", "Are", "Was", "Have"],
    answerIndex: 2,
  },
  {
    prompt: "Everybody ______ to be successful.",
    options: ["Want", "Wants", "Wanting", "Have wanted"],
    answerIndex: 1,
  },
  {
    prompt: "The teacher, together with the students, ______ in the classroom.",
    options: ["Are", "Were", "Is", "Have"],
    answerIndex: 2,
  },
  {
    prompt: "Mathematics ______ my favourite subject.",
    options: ["Are", "Were", "Is", "Have"],
    answerIndex: 2,
  },
  {
    prompt: "The news ______ very interesting.",
    options: ["Are", "Is", "Were", "Have"],
    answerIndex: 1,
  },
  {
    prompt: "Either the students or the teacher ______ responsible for the mistake.",
    options: ["Are", "Were", "Is", "Have"],
    answerIndex: 2,
  },
  {
    prompt: "A number of students ______ absent today.",
    options: ["Is", "Was", "Are", "Has"],
    answerIndex: 2,
  },
  {
    prompt: "Tense refers to the time at which an action ______.",
    options: ["Is performed", "Is described", "Is named", "Is questioned"],
    answerIndex: 0,
  },
  {
    prompt: "Which of the following is in the simple present tense?",
    options: [
      "She is cooking.",
      "She cooked.",
      "She cooks every day.",
      "She has cooked.",
    ],
    answerIndex: 2,
  },
  {
    prompt: "I ______ to the market yesterday.",
    options: ["Go", "Goes", "Went", "Going"],
    answerIndex: 2,
  },
  {
    prompt: "They ______ football now.",
    options: ["Play", "Played", "Are playing", "Have played"],
    answerIndex: 2,
  },
  {
    prompt: "She ______ her homework before her mother arrived.",
    options: ["Has finished", "Had finished", "Finishes", "Is finishing"],
    answerIndex: 1,
  },
  {
    prompt: "We ______ in Lagos since 2020.",
    options: ["Live", "Lived", "Have lived", "Are living"],
    answerIndex: 2,
  },
  {
    prompt: "By this time tomorrow, I ______ my examination.",
    options: ["Write", "Wrote", "Will have written", "Am writing"],
    answerIndex: 2,
  },
  {
    prompt: "The sun ______ in the east.",
    options: ["Rise", "Rises", "Rising", "Rose"],
    answerIndex: 1,
  },
  {
    prompt: "I ______ my friend next week.",
    options: ["Visited", "Visit", "Will visit", "Have visited"],
    answerIndex: 2,
  },
  {
    prompt: "When we arrived, the meeting ______.",
    options: [
      "Already starts",
      "Has already started",
      "Had already started",
      "Will already start",
    ],
    answerIndex: 2,
  },
  {
    prompt: "Sequence of tenses refers to the correct use of tenses in ______.",
    options: [
      "A single word",
      "Related clauses in a sentence",
      "Only questions",
      "Only commands",
    ],
    answerIndex: 1,
  },
  {
    prompt: "She said that she ______ tired.",
    options: ["Is", "Was", "Are", "Be"],
    answerIndex: 1,
  },
  {
    prompt: "He told me that he ______ the work the previous day.",
    options: ["Completes", "Has completed", "Had completed", "Will complete"],
    answerIndex: 2,
  },
  {
    prompt: "Mary said that she ______ coming the following day.",
    options: ["Is", "Was", "Will", "Has"],
    answerIndex: 1,
  },
  {
    prompt: "If I had known, I ______ helped you.",
    options: ["Will have", "Would have", "Shall", "Can"],
    answerIndex: 1,
  },
  {
    prompt: "John said that he ______ to school every day.",
    options: ["Goes", "Went", "Going", "Go"],
    answerIndex: 1,
  },
  {
    prompt: "The principal announced that the examination ______ the following Monday.",
    options: ["Will begin", "Would begin", "Begins yesterday", "Has begun"],
    answerIndex: 1,
  },
  {
    prompt: "If he studies hard, he ______ the examination.",
    options: ["Passed", "Would pass", "Will pass", "Had passed"],
    answerIndex: 2,
  },
];

// Optional: export grouped by subject code used in backend
export const questionBank = {
  BIO: biologyQuestions,
  CHE: chemistryQuestions,
  ECO: economicsQuestions,
  GOV: governmentQuestions,
  CIV: civicEducationQuestions,
  PHY: physicsQuestions,
  MTH: mathQuestions,
  ENG: englishQuestions,
};
export default questionBank;
