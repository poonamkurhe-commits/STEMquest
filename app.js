// STEMQuest Core Application Logic

// --- Global Application State ---
let state = {
    currentUser: null,
    activeSubject: null,
    quizCurrentIndex: 0,
    quizQuestions: [],
    quizCorrectAnswers: 0,
    quizTimerInterval: null,
    quizSecondsRemaining: 20,
    quizTimePerQuestion: 20,
    activeQuizLevel: 1,
    consecutiveIncorrect: 0,
    consecutiveCorrect: 0,
    recentlyAsked: [], // Array of question IDs to prevent repeating
    currentQuestion: null, // Active question object
    shuffledRight: [], // Shuffled right options for matching questions
    mockUsers: [
        { name: "Ramesh Sharma", class: "8", xp: 480, stars: 35, streak: 3, avatar: "👦", badges: ["Math Master", "STEM Explorer", "First Steps", "Streak Beginner"] },
        { name: "Sunita Patel", class: "7", xp: 420, stars: 25, streak: 1, avatar: "👧", badges: ["Science Star", "First Steps"] },
        { name: "Amit Verma", class: "9", xp: 320, stars: 15, streak: 2, avatar: "👦", badges: ["Tech Genius", "First Steps"] },
        { name: "Priya Das", class: "6", xp: 210, stars: 8, streak: 1, avatar: "👧", badges: ["First Steps"] },
        { name: "Vikram Singh", class: "10", xp: 140, stars: 5, streak: 0, avatar: "🤖", badges: ["First Steps"] }
    ]
};

// --- Question Bank Database ---
// Loaded dynamically from combined JSON files by build script
const QUESTION_BANK = {
  "science": [
    {
      "id": "sci_1",
      "type": "mcq",
      "level": 1,
      "q": "Which planet is closest to the Sun?",
      "a": [
        "Venus",
        "Earth",
        "Mercury",
        "Mars"
      ],
      "c": 2,
      "hint": "It is the smallest planet in our solar system.",
      "explanation": "Mercury is the closest planet to the Sun, orbiting it in just 88 Earth days.",
      "fact": "Despite being closest to the Sun, Mercury is not the hottest planet; Venus is!"
    },
    {
      "id": "sci_2",
      "type": "tf",
      "level": 1,
      "q": "Sound travels faster in air than in water.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Water particles are packed closer together than air particles.",
      "explanation": "Sound travels about 4.3 times faster in water than in air because water is denser.",
      "fact": "Whales can communicate with each other over thousands of miles under water!"
    },
    {
      "id": "sci_3",
      "type": "fib",
      "level": 1,
      "q": "The gas that makes up about 78% of Earth's atmosphere is ___.",
      "c": "nitrogen",
      "hint": "It is not oxygen, which is only about 21%.",
      "explanation": "Nitrogen is the most abundant gas in our atmosphere.",
      "fact": "Nitrogen is essential for all living things to build proteins!"
    },
    {
      "id": "sci_4",
      "type": "match",
      "level": 1,
      "q": "Match the science instruments with what they measure:",
      "left": [
        "Thermometer",
        "Barometer",
        "Rain Gauge"
      ],
      "right": [
        "Air pressure",
        "Rainfall amount",
        "Temperature"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Thermo refers to heat, baro refers to weight or pressure.",
      "explanation": "Thermometers measure temperature, barometers measure atmospheric pressure, and rain gauges measure precipitation.",
      "fact": "The first water-based barometer was invented in 1643 by Torricelli!"
    },
    {
      "id": "sci_5",
      "type": "puzzle",
      "level": 1,
      "q": "Unscramble the letters to find the name of the process when liquid turns to gas: O T A I P N O A V R E",
      "a": [
        "Condensation",
        "Evaporation",
        "Precipitation",
        "Freezing"
      ],
      "c": 1,
      "hint": "It happens to water puddles on a hot day.",
      "explanation": "Evaporation turns liquid water into water vapor.",
      "fact": "The Sun evaporates about 1 trillion tons of water every single day!"
    },
    {
      "id": "sci_6",
      "type": "scenario",
      "level": 1,
      "q": "You are building a solar oven to melt marshmallows. To absorb the maximum amount of solar heat, what color should you paint the inside?",
      "a": [
        "White",
        "Silver",
        "Black",
        "Yellow"
      ],
      "c": 2,
      "hint": "Think about which color absorbs all light.",
      "explanation": "Black absorbs all wavelengths of light and converts them into thermal energy.",
      "fact": "Wearing black clothes in summer makes you feel hotter for this exact reason!"
    },
    {
      "id": "sci_7",
      "type": "mcq",
      "level": 1,
      "q": "What is the boiling point of pure water at sea level?",
      "a": [
        "0°C",
        "50°C",
        "100°C",
        "200°C"
      ],
      "c": 2,
      "hint": "It is the temperature at which water turns to steam.",
      "explanation": "Water boils at 100°C under standard atmospheric pressure.",
      "fact": "On top of Mount Everest, water boils at just 71°C due to lower pressure!"
    },
    {
      "id": "sci_8",
      "type": "tf",
      "level": 1,
      "q": "The Moon has its own light.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "It acts like a mirror in the night sky.",
      "explanation": "The Moon does not produce light; it only reflects sunlight.",
      "fact": "Moonlight is actually sunlight that takes 1.3 seconds to reflect to Earth!"
    },
    {
      "id": "sci_9",
      "type": "fib",
      "level": 1,
      "q": "The force that pulls objects toward the center of the Earth is ___.",
      "c": "gravity",
      "hint": "It's why apples fall from trees.",
      "explanation": "Gravity is the attractive force exerted by Earth's mass on all objects.",
      "fact": "Your weight would be different on other planets, but your mass stays the same!"
    },
    {
      "id": "sci_10",
      "type": "match",
      "level": 1,
      "q": "Match these plants/animals with their habitats:",
      "left": [
        "Cactus",
        "Polar Bear",
        "Fish"
      ],
      "right": [
        "Arctic Ocean",
        "Desert",
        "Water bodies"
      ],
      "c": [
        1,
        0,
        2
      ],
      "hint": "Polar bears live in freezing ice; cacti need very little water.",
      "explanation": "Cacti live in deserts, polar bears in the Arctic, and fish in water.",
      "fact": "Some cacti can live for up to 200 years without regular rainfall!"
    },
    {
      "id": "sci_11",
      "type": "puzzle",
      "level": 1,
      "q": "Complete the sequence of planets starting from the Sun: Mercury, Venus, Earth, ___.",
      "a": [
        "Jupiter",
        "Mars",
        "Saturn",
        "Neptune"
      ],
      "c": 1,
      "hint": "It is known as the Red Planet.",
      "explanation": "Mars is the fourth planet from the Sun, following Earth.",
      "fact": "Mars has two tiny moons called Phobos and Deimos!"
    },
    {
      "id": "sci_12",
      "type": "scenario",
      "level": 1,
      "q": "You find a muddy puddle. Which method would separate the large dirt particles from the water most effectively using simple household items?",
      "a": [
        "Boiling",
        "Filtering through a cloth",
        "Shaking it",
        "Freezing"
      ],
      "c": 1,
      "hint": "You want to trap solid particles while letting liquid pass.",
      "explanation": "Filtering through a porous cloth traps solid dirt particles while allowing water to pass through.",
      "fact": "Many municipal water plants use sand and gravel filters to clean drinking water!"
    },
    {
      "id": "sci_13",
      "type": "mcq",
      "level": 1,
      "q": "Which gas do humans inhale to survive?",
      "a": [
        "Carbon Dioxide",
        "Oxygen",
        "Nitrogen",
        "Helium"
      ],
      "c": 1,
      "hint": "It is produced by green plants during photosynthesis.",
      "explanation": "Oxygen is crucial for cellular respiration in humans and animals.",
      "fact": "About 20% of Earth's oxygen is produced by the Amazon Rainforest!"
    },
    {
      "id": "sci_14",
      "type": "tf",
      "level": 1,
      "q": "Plants absorb carbon dioxide and release oxygen during the day.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "This process is called photosynthesis.",
      "explanation": "Photosynthesis uses carbon dioxide and sunlight to create energy, releasing oxygen as a byproduct.",
      "fact": "At night, most plants reverse this process and absorb oxygen!"
    },
    {
      "id": "sci_15",
      "type": "fib",
      "level": 1,
      "q": "The process of a liquid turning into a solid is called ___.",
      "c": "freezing",
      "hint": "Think of what happens to water inside a freezer.",
      "explanation": "Freezing is the phase transition from liquid to solid as temperature drops.",
      "fact": "Water expands when it freezes, unlike most other liquids which contract!"
    },
    {
      "id": "sci_16",
      "type": "match",
      "level": 1,
      "q": "Match these food groups with their main nutrient:",
      "left": [
        "Rice",
        "Egg",
        "Butter"
      ],
      "right": [
        "Protein",
        "Fats",
        "Carbohydrates"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Egg whites are mostly protein, rice gives quick energy.",
      "explanation": "Rice is rich in carbohydrates, eggs in protein, and butter in fats.",
      "fact": "Proteins are called the building blocks of life because they repair body tissue!"
    },
    {
      "id": "sci_17",
      "type": "puzzle",
      "level": 1,
      "q": "Solve the riddle: I have no shape of my own, I take the shape of my container, and you can pour me. What state of matter am I?",
      "a": [
        "Solid",
        "Liquid",
        "Gas",
        "Plasma"
      ],
      "c": 1,
      "hint": "Think of water or milk.",
      "explanation": "Liquids have a definite volume but no definite shape.",
      "fact": "Mercury is the only metal that is a liquid at room temperature!"
    },
    {
      "id": "sci_18",
      "type": "scenario",
      "level": 1,
      "q": "You are caught in an open field during a sudden thunderstorm with lightning. What is the safest action to take?",
      "a": [
        "Stand under a tall tree",
        "Lie flat on the wet ground",
        "Seek shelter inside a car or building",
        "Hold a metal umbrella"
      ],
      "c": 2,
      "hint": "Avoid tall objects and metals; rubber tires and enclosed metal shells help.",
      "explanation": "An enclosed metal structure like a car acts as a Faraday cage, directing lightning around you.",
      "fact": "A single lightning bolt can heat the air around it to 30,000°C—hotter than the sun's surface!"
    },
    {
      "id": "sci_19",
      "type": "mcq",
      "level": 1,
      "q": "How many bones are there in an adult human skeleton?",
      "a": [
        "106",
        "206",
        "306",
        "406"
      ],
      "c": 1,
      "hint": "Babies have more, but they fuse as they grow.",
      "explanation": "An adult human skeleton consists of 206 bones.",
      "fact": "More than half of your bones are located in your hands, wrists, feet, and ankles!"
    },
    {
      "id": "sci_20",
      "type": "tf",
      "level": 1,
      "q": "Light travels in straight lines.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Think of a flashlight beam or shadows.",
      "explanation": "Light propagates in straight lines unless it passes through a different medium.",
      "fact": "Light travels at 300,000 kilometers per second, the universal speed limit!"
    },
    {
      "id": "sci_21",
      "type": "fib",
      "level": 1,
      "q": "The instrument used to measure body temperature is a ___.",
      "c": "thermometer",
      "hint": "Thermo means heat.",
      "explanation": "A thermometer measures thermal energy levels of a body.",
      "fact": "Modern thermometers use digital sensors instead of toxic mercury!"
    },
    {
      "id": "sci_22",
      "type": "match",
      "level": 1,
      "q": "Match the organ with its main function:",
      "left": [
        "Heart",
        "Lungs",
        "Brain"
      ],
      "right": [
        "Breathing",
        "Thinking",
        "Pumping blood"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Lungs exchange gases; brain controls thoughts.",
      "explanation": "The heart pumps blood, lungs handle breathing, and the brain controls thinking.",
      "fact": "The human brain generates about 20 watts of electrical power when active!"
    },
    {
      "id": "sci_23",
      "type": "puzzle",
      "level": 1,
      "q": "Unscramble this word for a force that opposes motion: N O C I T R I F",
      "a": [
        "Friction",
        "Gravity",
        "Tension",
        "Magnetism"
      ],
      "c": 0,
      "hint": "Rub your hands together to feel it generate heat.",
      "explanation": "Friction is the force resisting the relative motion of solid surfaces.",
      "fact": "Without friction, you wouldn't be able to walk; you'd slip constantly!"
    },
    {
      "id": "sci_24",
      "type": "scenario",
      "level": 1,
      "q": "Your bicycle chain is squeaking and hard to pedal. What substance should you apply to reduce friction?",
      "a": [
        "Water",
        "Sand",
        "Oil/Lubricant",
        "Glue"
      ],
      "c": 2,
      "hint": "You need something slippery to coat the metal joints.",
      "explanation": "Oil acts as a lubricant, creating a slippery barrier between moving metal parts.",
      "fact": "Lubricants are used in spacecraft to prevent metals from welding together in vacuum!"
    },
    {
      "id": "sci_25",
      "type": "mcq",
      "level": 1,
      "q": "Which of these is a mammal?",
      "a": [
        "Goldfish",
        "Crocodile",
        "Whale",
        "Eagle"
      ],
      "c": 2,
      "hint": "It breathes air, has hair/blubber, and gives birth to live young.",
      "explanation": "Whales are warm-blooded mammals that nurse their young with milk.",
      "fact": "The blue whale is the largest animal ever known to have lived on Earth!"
    },
    {
      "id": "sci_26",
      "type": "mcq",
      "level": 2,
      "q": "What is the chemical formula of pure water?",
      "a": [
        "CO2",
        "H2O",
        "O2",
        "NaCl"
      ],
      "c": 1,
      "hint": "It consists of two hydrogen atoms and one oxygen atom.",
      "explanation": "H2O represents Water (Hydrogen oxide).",
      "fact": "Water is known as the 'universal solvent' because it dissolves more substances than any other liquid!"
    },
    {
      "id": "sci_27",
      "type": "tf",
      "level": 2,
      "q": "Fungi make their own food through photosynthesis.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Fungi lack chlorophyll and absorb nutrients from decaying matter.",
      "explanation": "Fungi are decomposers (heterotrophs) and cannot perform photosynthesis.",
      "fact": "Some fungi can glow in the dark, a phenomenon called bioluminescence!"
    },
    {
      "id": "sci_28",
      "type": "fib",
      "level": 2,
      "q": "The chemical process of iron reacting with oxygen and moisture to form a reddish-brown coating is called ___.",
      "c": "rusting",
      "hint": "It damages outdoor metal gates.",
      "explanation": "Rusting is an oxidation reaction that degrades iron metals.",
      "fact": "Galvanizing (coating iron with zinc) protects it from rusting!"
    },
    {
      "id": "sci_29",
      "type": "match",
      "level": 2,
      "q": "Match these components of blood with their primary role:",
      "left": [
        "Red Blood Cells",
        "White Blood Cells",
        "Platelets"
      ],
      "right": [
        "Blood clotting",
        "Carrying oxygen",
        "Fighting infections"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "White cells defend your health; red cells have hemoglobin.",
      "explanation": "Red blood cells carry oxygen, white blood cells fight infections, and platelets clot blood.",
      "fact": "Red blood cells have no nucleus, allowing them to carry more oxygen!"
    },
    {
      "id": "sci_30",
      "type": "puzzle",
      "level": 2,
      "q": "Unscramble this word for gas turning to liquid: O N O C I T A S E N D N",
      "a": [
        "Evaporation",
        "Condensation",
        "Sublimation",
        "Solidification"
      ],
      "c": 1,
      "hint": "It forms droplets on a cold soda can.",
      "explanation": "Condensation is the process of water vapor turning back into liquid water.",
      "fact": "Clouds are formed when water vapor condenses around tiny dust particles!"
    },
    {
      "id": "sci_31",
      "type": "scenario",
      "level": 2,
      "q": "A farmer wants to prevent soil erosion on a steep hill. Which of the following methods is the most sustainable?",
      "a": [
        "Paving the hill with concrete",
        "Planting grass and trees",
        "Watering the hill daily",
        "Building wind fences"
      ],
      "c": 1,
      "hint": "Plant roots anchor the soil in place.",
      "explanation": "Vegetation roots bind the soil, absorbing rainwater and preventing wind/water erosion.",
      "fact": "A single mature tree can hold up to 30,000 gallons of water in the soil!"
    },
    {
      "id": "sci_32",
      "type": "mcq",
      "level": 2,
      "q": "Which cell organelle is known as the powerhouse of the cell?",
      "a": [
        "Nucleus",
        "Ribosome",
        "Mitochondria",
        "Lysosome"
      ],
      "c": 2,
      "hint": "It generates ATP (cellular energy).",
      "explanation": "Mitochondria convert nutrients into chemical energy (ATP) for the cell.",
      "fact": "Mitochondria have their own unique DNA, separate from the cell nucleus!"
    },
    {
      "id": "sci_33",
      "type": "tf",
      "level": 2,
      "q": "Sound can travel through a vacuum.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Sound requires physical particles to vibrate.",
      "explanation": "Sound is a mechanical wave and cannot travel through empty space (vacuum).",
      "fact": "Outer space is completely silent because there is no air for sound to travel!"
    },
    {
      "id": "sci_34",
      "type": "fib",
      "level": 2,
      "q": "The loss of water vapor from the leaves of plants is called ___.",
      "c": "transpiration",
      "hint": "It is like plants 'sweating'.",
      "explanation": "Transpiration pulls water up from the roots to the leaves.",
      "fact": "An acre of corn can transpire about 4,000 gallons of water daily!"
    },
    {
      "id": "sci_35",
      "type": "match",
      "level": 2,
      "q": "Match the physical quantities with their formulas:",
      "left": [
        "Speed",
        "Density",
        "Force"
      ],
      "right": [
        "Mass × Acceleration",
        "Distance / Time",
        "Mass / Volume"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Newton's second law defines force; speed is distance covered.",
      "explanation": "Speed = Distance/Time, Density = Mass/Volume, Force = Mass × Acceleration.",
      "fact": "The density of Saturn is less than water; it would float in a giant bathtub!"
    },
    {
      "id": "sci_36",
      "type": "puzzle",
      "level": 2,
      "q": "What state of matter is superheated gas made of ions and free electrons?",
      "a": [
        "Solid",
        "Liquid",
        "Plasma",
        "Bose-Einstein Condensate"
      ],
      "c": 2,
      "hint": "It makes up the stars and lightning bolts.",
      "explanation": "Plasma is the fourth state of matter, created by heating gas until it ionizes.",
      "fact": "Over 99% of the visible universe is in the plasma state!"
    },
    {
      "id": "sci_37",
      "type": "scenario",
      "level": 2,
      "q": "You leave a glass of cold water outside on a hot, humid day. You notice water droplets forming on the outside. Where did this water come from?",
      "a": [
        "It leaked through the glass",
        "Water vapor in the air cooled and condensed",
        "The glass melted",
        "It spilled over the top"
      ],
      "c": 1,
      "hint": "Hot air contains invisible gaseous water.",
      "explanation": "Water vapor in the warm air cools down upon hitting the cold glass surface, condensing into droplets.",
      "fact": "This is the same principle that creates morning dew on grass!"
    },
    {
      "id": "sci_38",
      "type": "mcq",
      "level": 2,
      "q": "Which layer of the atmosphere protects us from harmful ultraviolet (UV) radiation?",
      "a": [
        "Troposphere",
        "Mesosphere",
        "Ozone Layer",
        "Thermosphere"
      ],
      "c": 2,
      "hint": "It is located in the lower stratosphere.",
      "explanation": "The ozone layer (O3 molecules) absorbs harmful UV radiation from the sun.",
      "fact": "The ozone layer is slowly recovering thanks to global bans on CFC chemicals!"
    },
    {
      "id": "sci_39",
      "type": "tf",
      "level": 2,
      "q": "An acid turns blue litmus paper red.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Think of lemon juice or vinegar.",
      "explanation": "Acidic substances have a low pH and turn blue litmus paper red.",
      "fact": "Your stomach acid (hydrochloric acid) is strong enough to dissolve metal!"
    },
    {
      "id": "sci_40",
      "type": "fib",
      "level": 2,
      "q": "The SI unit of electric current is the ___.",
      "c": "ampere",
      "hint": "Often abbreviated as Amp.",
      "explanation": "The ampere measures the flow rate of electric charge.",
      "fact": "Static electric shocks are high voltage but very low amperage, which is why they don't kill!"
    },
    {
      "id": "sci_41",
      "type": "match",
      "level": 2,
      "q": "Match these chemical elements with their symbols:",
      "left": [
        "Sodium",
        "Iron",
        "Gold"
      ],
      "right": [
        "Au",
        "Na",
        "Fe"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Sodium comes from Natrium, Gold from Aurum, Iron from Ferrum.",
      "explanation": "Sodium is Na, Iron is Fe, and Gold is Au.",
      "fact": "Au comes from the Latin word Aurum, which means 'shining dawn'!"
    },
    {
      "id": "sci_42",
      "type": "puzzle",
      "level": 2,
      "q": "Identify the odd one out from these substances:",
      "a": [
        "Iron",
        "Copper",
        "Wood",
        "Aluminum"
      ],
      "c": 2,
      "hint": "Three are electrical conductors, one is an insulator.",
      "explanation": "Wood is an insulator, while the others are metals that conduct electricity.",
      "fact": "Copper is widely used in electrical wiring because of its high conductivity and ductility!"
    },
    {
      "id": "sci_43",
      "type": "scenario",
      "level": 2,
      "q": "You are trying to move a heavy box across a room. Is it easier to slide the box or roll it on rollers, and why?",
      "a": [
        "Slide it, because there is less contact",
        "Roll it, because rolling friction is less than sliding friction",
        "It is the same effort",
        "Slide it, because rollers slip"
      ],
      "c": 1,
      "hint": "Think of wheels versus sleds.",
      "explanation": "Rolling friction is significantly lower than sliding (kinetic) friction.",
      "fact": "The invention of the wheel revolutionized transport by exploiting rolling friction!"
    },
    {
      "id": "sci_44",
      "type": "mcq",
      "level": 2,
      "q": "What green pigment in plants absorbs light energy for photosynthesis?",
      "a": [
        "Hemoglobin",
        "Chlorophyll",
        "Carotene",
        "Melanin"
      ],
      "c": 1,
      "hint": "It absorbs blue and red light, reflecting green.",
      "explanation": "Chlorophyll absorbs solar energy to convert carbon dioxide and water into glucose.",
      "fact": "Autumn leaves change color when plants stop producing chlorophyll, revealing other pigments!"
    },
    {
      "id": "sci_45",
      "type": "tf",
      "level": 2,
      "q": "Venus is the hottest planet in our solar system because it is closest to the Sun.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Mercury is closer, but Venus has a thick atmosphere.",
      "explanation": "Venus is the hottest planet due to a runaway greenhouse effect caused by its thick CO2 atmosphere.",
      "fact": "Venus' surface temperature is hot enough to melt lead (about 460°C)!"
    },
    {
      "id": "sci_46",
      "type": "fib",
      "level": 2,
      "q": "An instrument used to measure wind speed is called an ___.",
      "c": "anemometer",
      "hint": "Derived from the Greek word for wind.",
      "explanation": "Anemometers use rotating cups to measure wind speed and pressure.",
      "fact": "Wind speed measurements are crucial for predicting paths of tropical cyclones!"
    },
    {
      "id": "sci_47",
      "type": "match",
      "level": 2,
      "q": "Match these acids with the sources they are naturally found in:",
      "left": [
        "Citric Acid",
        "Lactic Acid",
        "Acetic Acid"
      ],
      "right": [
        "Vinegar",
        "Citrus Fruits",
        "Yogurt"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Lemon is citric; sour milk is lactic.",
      "explanation": "Citric acid is in lemons/oranges, lactic acid is in yogurt, and acetic acid is in vinegar.",
      "fact": "Lactic acid builds up in human muscles during intense exercise, causing soreness!"
    },
    {
      "id": "sci_48",
      "type": "puzzle",
      "level": 2,
      "q": "Solve the sequence based on the periodic table atomic numbers: Hydrogen (1), Helium (2), Lithium (3), ___ (4).",
      "a": [
        "Boron",
        "Carbon",
        "Beryllium",
        "Nitrogen"
      ],
      "c": 2,
      "hint": "Its chemical symbol is Be.",
      "explanation": "Beryllium has the atomic number 4.",
      "fact": "Beryllium is lightweight and stiff, making it ideal for mirrors on the James Webb Space Telescope!"
    },
    {
      "id": "sci_49",
      "type": "scenario",
      "level": 2,
      "q": "Why does a hot air balloon rise into the sky when the air inside is heated?",
      "a": [
        "Hot air is heavier and pushes it up",
        "Heating the air makes it less dense than the surrounding cold air",
        "The fire pulls the balloon up",
        "Wind carries it upwards"
      ],
      "c": 1,
      "hint": "Warm air expands, taking up more space with less mass.",
      "explanation": "Warm air expands and becomes less dense than cold air, creating an upward buoyant force.",
      "fact": "The first hot air balloon carried a sheep, a duck, and a rooster in 1783!"
    },
    {
      "id": "sci_50",
      "type": "tf",
      "level": 2,
      "q": "All metals are solid at room temperature.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Think of mercury in old thermometers.",
      "explanation": "Mercury is a liquid metal at room temperature.",
      "fact": "Gallium is a solid metal that will melt in your hand because its melting point is just 29.76°C!"
    },
    {
      "id": "sci_51",
      "type": "mcq",
      "level": 3,
      "q": "What is the term for speed in a specific direction?",
      "a": [
        "Acceleration",
        "Momentum",
        "Velocity",
        "Inertia"
      ],
      "c": 2,
      "hint": "It is a vector quantity, unlike speed which is scalar.",
      "explanation": "Velocity measures both speed and direction of travel.",
      "fact": "A car driving in a circle at constant speed is still changing velocity because its direction changes!"
    },
    {
      "id": "sci_52",
      "type": "tf",
      "level": 3,
      "q": "Inertia is the property of an object to resist changes in its state of motion, and it depends on mass.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "A heavy rock is harder to push than a pebble.",
      "explanation": "Inertia is directly proportional to the mass of an object (Newton's 1st Law).",
      "fact": "Seatbelts save lives by holding you back when the car stops suddenly, overcoming your inertia!"
    },
    {
      "id": "sci_53",
      "type": "fib",
      "level": 3,
      "q": "The chemical formula of ozone gas is ___.",
      "c": "o3",
      "hint": "It contains three oxygen atoms.",
      "explanation": "Ozone is an allotrope of oxygen composed of three atoms.",
      "fact": "Ground-level ozone is actually toxic and acts as a pollutant, unlike stratospheric ozone!"
    },
    {
      "id": "sci_54",
      "type": "match",
      "level": 3,
      "q": "Match these phase changes with their descriptions:",
      "left": [
        "Sublimation",
        "Deposition",
        "Condensation"
      ],
      "right": [
        "Gas directly to solid",
        "Solid directly to gas",
        "Gas to liquid"
      ],
      "c": [
        1,
        0,
        2
      ],
      "hint": "Dry ice is solid carbon dioxide turning straight to gas.",
      "explanation": "Sublimation is solid to gas, deposition is gas to solid, and condensation is gas to liquid.",
      "fact": "Frost forming on your window in winter is an example of deposition!"
    },
    {
      "id": "sci_55",
      "type": "puzzle",
      "level": 3,
      "q": "Complete the periodic table sequence: H (1), He (2), Li (3), Be (4), B (5), ___ (6).",
      "a": [
        "Nitrogen",
        "Carbon",
        "Oxygen",
        "Fluorine"
      ],
      "c": 1,
      "hint": "It is the basis of organic chemistry.",
      "explanation": "Carbon has the atomic number 6.",
      "fact": "Carbon can form diamond (hardest natural mineral) and graphite (very soft)!"
    },
    {
      "id": "sci_56",
      "type": "scenario",
      "level": 3,
      "q": "When laying down steel railway tracks, engineers leave small gaps between the metal rails. Why?",
      "a": [
        "To save steel materials",
        "To allow the trains to make clicking sounds",
        "To accommodate thermal expansion during hot summer days",
        "To let water drain away"
      ],
      "c": 2,
      "hint": "Metals expand when heated.",
      "explanation": "Without gaps, thermal expansion in summer would cause rails to buckle and derail trains.",
      "fact": "The Eiffel Tower grows up to 15 cm taller in the summer due to thermal expansion!"
    },
    {
      "id": "sci_57",
      "type": "mcq",
      "level": 3,
      "q": "What is the pH level of pure water at room temperature?",
      "a": [
        "0",
        "5",
        "7",
        "14"
      ],
      "c": 2,
      "hint": "It is perfectly neutral.",
      "explanation": "Pure water is neutral with a pH value of 7.",
      "fact": "Rainwater is slightly acidic (pH ~5.6) because it dissolves CO2 from the atmosphere!"
    },
    {
      "id": "sci_58",
      "type": "tf",
      "level": 3,
      "q": "Sound travels faster in hot air than in cold air.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Air molecules move faster at higher temperatures.",
      "explanation": "Higher temperatures increase molecular motion, allowing sound energy to transfer faster.",
      "fact": "At 0°C, sound travels at 331 m/s, but at 20°C it travels at 343 m/s!"
    },
    {
      "id": "sci_59",
      "type": "fib",
      "level": 3,
      "q": "The acceleration due to gravity on the surface of Earth is approximately ___ m/s².",
      "c": "9.8",
      "hint": "It is close to 10.",
      "explanation": "Gravity accelerates falling objects at 9.8 meters per second squared near sea level.",
      "fact": "Gravity is slightly weaker at the equator due to Earth's rotation and shape!"
    },
    {
      "id": "sci_60",
      "type": "match",
      "level": 3,
      "q": "Match these subatomic particles with their electrical charges:",
      "left": [
        "Proton",
        "Electron",
        "Neutron"
      ],
      "right": [
        "Neutral (Zero)",
        "Positive",
        "Negative"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Electrons orbit the nucleus and are negative.",
      "explanation": "Protons are positive, electrons are negative, and neutrons are neutral.",
      "fact": "Protons and neutrons are made of even smaller particles called quarks!"
    },
    {
      "id": "sci_61",
      "type": "puzzle",
      "level": 3,
      "q": "Arrange the electromagnetic waves from shortest wavelength to longest wavelength: Ultraviolet, Gamma rays, Radio waves.",
      "a": [
        "Radio waves, Ultraviolet, Gamma rays",
        "Gamma rays, Ultraviolet, Radio waves",
        "Ultraviolet, Gamma rays, Radio waves",
        "Gamma rays, Radio waves, Ultraviolet"
      ],
      "c": 1,
      "hint": "Shorter wavelengths carry higher energy.",
      "explanation": "Gamma rays are shortest (highest energy), followed by UV, and radio waves are longest (lowest energy).",
      "fact": "Gamma rays can pass through solid concrete, while radio waves bounce off the upper atmosphere!"
    },
    {
      "id": "sci_62",
      "type": "scenario",
      "level": 3,
      "q": "An oil tanker spills oil into the ocean. The oil floats on top of the salt water. Why?",
      "a": [
        "Oil is heavier than water",
        "Oil is less dense than salt water",
        "Oil reacts chemically with salt",
        "Fish push the oil upwards"
      ],
      "c": 1,
      "hint": "Compare the masses per unit volume.",
      "explanation": "Oil is hydrophobic and has a lower density than water, causing it to float.",
      "fact": "This density difference makes oil spills extremely dangerous for seabirds and marine life!"
    },
    {
      "id": "sci_63",
      "type": "tf",
      "level": 3,
      "q": "According to the Law of Reflection, the angle of incidence is always equal to the angle of reflection.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Think of a light ray hitting a flat mirror.",
      "explanation": "The incident ray and reflected ray make equal angles with the surface normal.",
      "fact": "This law applies to sound waves too, which is how echoes are formed!"
    },
    {
      "id": "sci_64",
      "type": "fib",
      "level": 3,
      "q": "The energy stored in a compressed spring or a stretched rubber band is called ___ potential energy.",
      "c": "elastic",
      "hint": "It relates to elasticity.",
      "explanation": "Deformation stores elastic potential energy, which is released when the shape restores.",
      "fact": "Catapults rely on elastic energy to launch projectiles!"
    },
    {
      "id": "sci_65",
      "type": "match",
      "level": 3,
      "q": "Match these plant structures with their physiological roles:",
      "left": [
        "Xylem",
        "Phloem",
        "Stomata"
      ],
      "right": [
        "Gas exchange",
        "Transporting water",
        "Transporting glucose"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Xylem goes up from roots; phloem carries food from leaves.",
      "explanation": "Xylem transports water, Phloem transports sugars, and Stomata handle gas exchange.",
      "fact": "Giant sequoia trees pump water over 300 feet high using only xylem tubes!"
    },
    {
      "id": "sci_66",
      "type": "puzzle",
      "level": 3,
      "q": "Identify the odd carbon allotrope from these choices:",
      "a": [
        "Diamond",
        "Graphite",
        "Carbon Dioxide",
        "Graphene"
      ],
      "c": 2,
      "hint": "Three are pure elemental carbon structures; one is a compound.",
      "explanation": "Carbon dioxide (CO2) is a compound, whereas others are allotropes of pure carbon.",
      "fact": "Graphene is a single layer of carbon atoms and is 200 times stronger than steel!"
    },
    {
      "id": "sci_67",
      "type": "scenario",
      "level": 3,
      "q": "A thermos flask keeps hot soup hot for hours. How does it prevent heat transfer by convection and conduction?",
      "a": [
        "It has thick layers of metal",
        "It has a vacuum between double walls",
        "It uses chemical reactions",
        "It absorbs cold air"
      ],
      "c": 1,
      "hint": "Both conduction and convection require particles to transfer thermal energy.",
      "explanation": "A vacuum lacks particles, stopping conduction and convection completely.",
      "fact": "The thermos flask was invented by Sir James Dewar in 1892 for cryogenic experiments!"
    },
    {
      "id": "sci_68",
      "type": "mcq",
      "level": 3,
      "q": "What is the atomic number of Carbon on the Periodic Table?",
      "a": [
        "4",
        "6",
        "8",
        "12"
      ],
      "c": 1,
      "hint": "It has 6 protons in its nucleus.",
      "explanation": "Carbon's atomic number is 6, indicating 6 protons.",
      "fact": "All known organic life on Earth is carbon-based!"
    },
    {
      "id": "sci_69",
      "type": "tf",
      "level": 3,
      "q": "Pure iron is very soft and easily stretched.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Pure iron is rarely used; carbon is added to make steel.",
      "explanation": "Pure iron is highly malleable and soft. Steel is made by adding carbon to make it hard.",
      "fact": "90% of all metal refined today is iron/steel!"
    },
    {
      "id": "sci_70",
      "type": "fib",
      "level": 3,
      "q": "The force of gravity between two objects depends on their masses and the ___ between them.",
      "c": "distance",
      "hint": "Think of Newton's inverse-square law.",
      "explanation": "Gravity decreases with the square of the distance between the objects.",
      "fact": "The tides on Earth are caused by the gravitational pull of the Moon and the Sun!"
    },
    {
      "id": "sci_71",
      "type": "match",
      "level": 3,
      "q": "Match these cells with their functions:",
      "left": [
        "Neuron",
        "Red Blood Cell",
        "Sperm Cell"
      ],
      "right": [
        "Reproduction",
        "Signal transmission",
        "Oxygen transport"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Neurons transmit electrical pulses; RBCs have hemoglobin.",
      "explanation": "Neurons send signals, Red Blood Cells transport oxygen, and sperm cells handle reproduction.",
      "fact": "Neurons can transmit signals at speeds of up to 250 miles per hour!"
    },
    {
      "id": "sci_72",
      "type": "puzzle",
      "level": 3,
      "q": "Complete the analogy: Acid is to Litmus Red as Base is to Litmus ___.",
      "a": [
        "Green",
        "Blue",
        "Yellow",
        "Orange"
      ],
      "c": 1,
      "hint": "B in Base matches B in the color.",
      "explanation": "Bases turn red litmus paper blue.",
      "fact": "Soaps and bleach are common bases (alkalies)!"
    },
    {
      "id": "sci_73",
      "type": "scenario",
      "level": 3,
      "q": "If green plants are removed from an sealed greenhouse with constant sunlight, what will happen to the carbon dioxide levels in the greenhouse?",
      "a": [
        "They will decrease",
        "They will increase",
        "They will remain constant",
        "Oxygen levels will increase"
      ],
      "c": 1,
      "hint": "Plants absorb carbon dioxide for photosynthesis.",
      "explanation": "Without plants, photosynthesis stops. Organic decay or respiration will increase CO2 levels.",
      "fact": "Photosynthesis absorbs billions of tons of atmospheric carbon dioxide annually!"
    },
    {
      "id": "sci_74",
      "type": "tf",
      "level": 3,
      "q": "Inert gases (noble gases) are highly reactive and easily form compounds.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "They have full outer electron shells.",
      "explanation": "Noble gases have complete valence electron shells, making them extremely stable and unreactive.",
      "fact": "Helium is so unreactive that it forms no stable neutral compounds at standard conditions!"
    },
    {
      "id": "sci_75",
      "type": "fib",
      "level": 3,
      "q": "The molecule that carries genetic instructions in all living things is ___.",
      "c": "dna",
      "hint": "Short for Deoxyribonucleic acid.",
      "explanation": "DNA contains the genetic code for development and functioning.",
      "fact": "If you uncoiled all the DNA in your body, it would stretch to the sun and back 4 times!"
    },
    {
      "id": "sci_76",
      "type": "mcq",
      "level": 4,
      "q": "What is the escape velocity of Earth?",
      "a": [
        "5.5 km/s",
        "8.2 km/s",
        "11.2 km/s",
        "15.0 km/s"
      ],
      "c": 2,
      "hint": "It is the speed a rocket needs to break free from Earth's gravity.",
      "explanation": "To escape Earth's gravity without further propulsion, an object must reach 11.2 km/s (approx 25,000 mph).",
      "fact": "The escape velocity of a black hole exceeds the speed of light!"
    },
    {
      "id": "sci_77",
      "type": "tf",
      "level": 4,
      "q": "The speed of sound is greater than the speed of light.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "You see lightning before you hear the thunder.",
      "explanation": "Light travels at 300,000,000 m/s, whereas sound in air is only about 343 m/s.",
      "fact": "Light is about a million times faster than sound!"
    },
    {
      "id": "sci_78",
      "type": "fib",
      "level": 4,
      "q": "Einstein's mass-energy equivalence equation is E = ___.",
      "c": "mc2",
      "hint": "Energy equals mass times speed of light squared.",
      "explanation": "E = mc² describes how matter can convert into energy (nuclear reactions).",
      "fact": "Just 1 gram of matter contains enough energy to power a whole city for a day!"
    },
    {
      "id": "sci_79",
      "type": "match",
      "level": 4,
      "q": "Match these laws of physics with their descriptions:",
      "left": [
        "Ohm's Law",
        "Faraday's Law",
        "Kepler's First Law"
      ],
      "right": [
        "Electromagnetic induction",
        "Elliptical planetary orbits",
        "Voltage equals Current × Resistance"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Ohm concerns circuits; Kepler concerns planets.",
      "explanation": "Ohm's: V = IR, Faraday's: Induction, Kepler's: Planets move in ellipses.",
      "fact": "Kepler's laws were published in the early 1600s based on Tycho Brahe's observations!"
    },
    {
      "id": "sci_80",
      "type": "puzzle",
      "level": 4,
      "q": "Complete the sequence of noble gases by atomic size: Helium, Neon, Argon, ___.",
      "a": [
        "Krypton",
        "Radon",
        "Xenon",
        "Chlorine"
      ],
      "c": 0,
      "hint": "It shares its name with Superman's home planet.",
      "explanation": "Krypton (Kr) is the next noble gas in the group, following Argon.",
      "fact": "Krypton is used in high-speed photography flashes and airport runway lights!"
    },
    {
      "id": "sci_81",
      "type": "scenario",
      "level": 4,
      "q": "Engineers are designing a rocket to travel to Mars. Why do they use liquid hydrogen and liquid oxygen as propellants instead of gas?",
      "a": [
        "Liquids are less combustible",
        "Liquids take up far less volume, allowing more fuel to be stored",
        "Gases are too cold",
        "Liquids are lighter than gases"
      ],
      "c": 1,
      "hint": "Gas molecules are very spread out.",
      "explanation": "Liquids are dense, allowing compact storage of highly concentrated reactants.",
      "fact": "Liquid hydrogen must be stored at a freezing -253°C to remain liquid!"
    },
    {
      "id": "sci_82",
      "type": "mcq",
      "level": 4,
      "q": "What is absolute zero temperature in degrees Celsius?",
      "a": [
        "0°C",
        "-100°C",
        "-273.15°C",
        "-373.15°C"
      ],
      "c": 2,
      "hint": "It is the temperature at which all molecular motion stops.",
      "explanation": "Absolute zero is 0 Kelvin, which corresponds to -273.15°C.",
      "fact": "Scientists have cooled atoms to within a billionth of a degree of absolute zero, but it is theoretically impossible to reach exactly!"
    },
    {
      "id": "sci_83",
      "type": "tf",
      "level": 4,
      "q": "Nuclear fusion (joining atomic nuclei) is the power source of the Sun.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "It fuses hydrogen into helium.",
      "explanation": "Sun's core pressure and heat fuse hydrogen nuclei to produce massive energy.",
      "fact": "Fusion reactions release four times more energy than nuclear fission (splitting atoms)!"
    },
    {
      "id": "sci_84",
      "type": "fib",
      "level": 4,
      "q": "The SI unit of magnetic flux is the ___.",
      "c": "weber",
      "hint": "Named after German physicist Wilhelm Eduard Weber.",
      "explanation": "A weber is the magnetic flux that, linking a circuit of one turn, produces in it an electromotive force of one volt.",
      "fact": "One Tesla is equal to one Weber per square meter!"
    },
    {
      "id": "sci_85",
      "type": "match",
      "level": 4,
      "q": "Match these stages of cell mitosis with their chromosomal behaviors:",
      "left": [
        "Prophase",
        "Metaphase",
        "Anaphase"
      ],
      "right": [
        "Chromosomes align in center",
        "Chromosomes separate to poles",
        "Chromatin condenses into chromosomes"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Meta means middle; Ana means apart.",
      "explanation": "Prophase: condenses, Metaphase: aligns in middle, Anaphase: pulls apart.",
      "fact": "Human skin cells divide about once every 24 hours to replace damaged cells!"
    },
    {
      "id": "sci_86",
      "type": "puzzle",
      "level": 4,
      "q": "Which subatomic particle is composed of two Up quarks and one Down quark?",
      "a": [
        "Neutron",
        "Proton",
        "Electron",
        "Neutrino"
      ],
      "c": 1,
      "hint": "Its net charge is +1. (+2/3 + 2/3 - 1/3).",
      "explanation": "A proton consists of two up quarks (+2/3 each) and one down quark (-1/3), totaling +1 charge.",
      "fact": "Neutrons consist of one up quark and two down quarks, giving them a net charge of zero!"
    },
    {
      "id": "sci_87",
      "type": "scenario",
      "level": 4,
      "q": "Why does water boil at a lower temperature at high altitudes (e.g. on a mountain) than at sea level?",
      "a": [
        "The gravity is weaker",
        "The atmospheric pressure is lower",
        "The air is colder",
        "The water contains more oxygen"
      ],
      "c": 1,
      "hint": "Boiling occurs when vapor pressure equals atmospheric pressure.",
      "explanation": "Lower atmospheric pressure means less heat energy is needed to allow molecules to escape as gas.",
      "fact": "Because water boils cooler on mountains, cooking noodles or potatoes takes much longer!"
    },
    {
      "id": "sci_88",
      "type": "mcq",
      "level": 4,
      "q": "What is the primary role of a catalyst in a chemical reaction?",
      "a": [
        "It increases yield",
        "It raises temperature",
        "It lowers activation energy",
        "It is consumed by the reaction"
      ],
      "c": 2,
      "hint": "It provides an alternative reaction pathway.",
      "explanation": "Catalysts speed up reactions by lowering the activation energy barrier without being consumed.",
      "fact": "Enzymes are biological catalysts that speed up reactions in your body by up to a million times!"
    },
    {
      "id": "sci_89",
      "type": "tf",
      "level": 4,
      "q": "Light behaves simultaneously as both a continuous wave and a packet of particles.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "This is known as wave-particle duality.",
      "explanation": "Quantum mechanics states light exhibits wave properties (interference) and particle properties (photoelectric effect).",
      "fact": "Albert Einstein won his Nobel Prize for explaining the photoelectric effect (light acting as particles)!"
    },
    {
      "id": "sci_90",
      "type": "fib",
      "level": 4,
      "q": "The hormone secreted by the pancreas that regulates blood glucose levels is ___.",
      "c": "insulin",
      "hint": "Deficiency of this hormone leads to diabetes.",
      "explanation": "Insulin allows cells to absorb glucose from the bloodstream for energy.",
      "fact": "Banting and Best discovered insulin in 1921, saving millions of lives!"
    },
    {
      "id": "sci_91",
      "type": "match",
      "level": 4,
      "q": "Match these quantum numbers with what they define about an electron shell:",
      "left": [
        "Principal (n)",
        "Angular (l)",
        "Magnetic (m)"
      ],
      "right": [
        "Orbital spatial orientation",
        "Energy level / Size",
        "Subshell shape"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "n determines shell number; l determines s, p, d, f subshells.",
      "explanation": "Principal: size/energy, Angular: shape, Magnetic: orientation in space.",
      "fact": "No two electrons in the same atom can have the exact same four quantum numbers (Pauli Exclusion Principle)!"
    },
    {
      "id": "sci_92",
      "type": "puzzle",
      "level": 4,
      "q": "Find the odd one out of these thermodynamic processes:",
      "a": [
        "Isothermal",
        "Isobaric",
        "Isochoric",
        "Isotopic"
      ],
      "c": 3,
      "hint": "Three describe constant state variables (temp, pressure, vol); one relates to atomic nuclei.",
      "explanation": "Isotopic relates to isotopes, whereas the others are thermodynamic paths (constant temperature, pressure, volume).",
      "fact": "In an isobaric process, the pressure of the system remains completely constant!"
    },
    {
      "id": "sci_93",
      "type": "scenario",
      "level": 4,
      "q": "You are designing a bridge out of concrete. Concrete is extremely strong under compression (squeezing) but weak under tension (stretching). What should you add to the concrete to make it withstand tension?",
      "a": [
        "Sand",
        "Steel reinforcing bars (rebar)",
        "Air bubbles",
        "Plastic coatings"
      ],
      "c": 1,
      "hint": "Steel has high tensile strength.",
      "explanation": "Reinforced concrete combines concrete (compressive strength) with steel bars (tensile strength).",
      "fact": "The Romans used volcanic ash in concrete, which allowed their structures to survive underwater for 2,000 years!"
    },
    {
      "id": "sci_94",
      "type": "tf",
      "level": 4,
      "q": "Standard atmospheric pressure at sea level is approximately 101.3 kilopascals (kPa).",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Equivalent to 1 atmosphere or 760 mmHg.",
      "explanation": "Sea-level air column exerts a pressure of 101.3 kPa (14.7 psi).",
      "fact": "You are carrying about 10 tons of air pressure on your body, but you don't feel it because your body fluids push back!"
    },
    {
      "id": "sci_95",
      "type": "fib",
      "level": 4,
      "q": "The chemical element with atomic number 92 that is widely used as fuel in nuclear power reactors is ___.",
      "c": "uranium",
      "hint": "Named after the planet Uranus.",
      "explanation": "Uranium isotopes undergo nuclear fission, releasing massive thermal energy.",
      "fact": "One uranium pellet (about the size of a gummy bear) produces the same energy as a ton of coal!"
    },
    {
      "id": "sci_96",
      "type": "match",
      "level": 4,
      "q": "Match these geological boundaries with their characteristic actions:",
      "left": [
        "Divergent",
        "Convergent",
        "Transform"
      ],
      "right": [
        "Plates slide past each other",
        "Plates pull apart",
        "Plates collide"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Diverge means separate; converge means meet.",
      "explanation": "Divergent: pull apart, Convergent: collide, Transform: slide past.",
      "fact": "The San Andreas Fault is a transform boundary, causing frequent earthquakes in California!"
    },
    {
      "id": "sci_97",
      "type": "puzzle",
      "level": 4,
      "q": "Unscramble this word for a type of chemical bond involving sharing of electrons: T N L C A E O V",
      "a": [
        "Ionic",
        "Covalent",
        "Metallic",
        "Hydrogen"
      ],
      "c": 1,
      "hint": "Co- means joint or sharing.",
      "explanation": "Covalent bonds form when atoms share electron pairs.",
      "fact": "Water (H2O) and carbon dioxide (CO2) are held together by covalent bonds!"
    },
    {
      "id": "sci_98",
      "type": "scenario",
      "level": 4,
      "q": "A researcher wants to isolate clean water from a salty solution. Which lab process should they use to boil off and collect the pure water vapor, leaving salt behind?",
      "a": [
        "Filtration",
        "Decantation",
        "Distillation",
        "Centrifugation"
      ],
      "c": 2,
      "hint": "It involves boiling followed by cooling/condensation.",
      "explanation": "Distillation boils water into vapor, channels it through a condenser, and collects pure liquid elsewhere.",
      "fact": "Distillation is used to produce high-purity water for medical and laboratory use!"
    },
    {
      "id": "sci_99",
      "type": "tf",
      "level": 4,
      "q": "Heat and work are equivalent descriptions of energy transfer, as stated by the First Law of Thermodynamics.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Conservation of energy applies to thermal and mechanical work.",
      "explanation": "The change in internal energy equals heat added minus work done.",
      "fact": "This law implies that perpetual motion machines of the first kind are impossible!"
    },
    {
      "id": "sci_100",
      "type": "fib",
      "level": 4,
      "q": "The rate of change of velocity over time is known as ___.",
      "c": "acceleration",
      "hint": "When a car speeds up, it is undergoing this.",
      "explanation": "Acceleration is the derivative of velocity with respect to time.",
      "fact": "A rollercoaster accelerates you not only when changing speed, but also when taking sharp turns!"
    }
  ],
  "math": [
    {
      "id": "math_1",
      "type": "mcq",
      "level": 1,
      "q": "What is the value of 15 multiplied by 8?",
      "a": [
        "110",
        "120",
        "130",
        "140"
      ],
      "c": 1,
      "hint": "Think of 10 × 8 + 5 × 8.",
      "explanation": "15 × 8 = 120.",
      "fact": "120 is a highly composite number, meaning it has many divisors!"
    },
    {
      "id": "math_2",
      "type": "tf",
      "level": 1,
      "q": "A square has four equal sides and four right angles.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Recall the basic definition of a square.",
      "explanation": "A square is a regular quadrilateral with equal sides and 90° angles.",
      "fact": "Squares have rotational symmetry of order 4!"
    },
    {
      "id": "math_3",
      "type": "fib",
      "level": 1,
      "q": "Solve for x: x + 7 = 19. x = ___",
      "c": "12",
      "hint": "Subtract 7 from both sides of the equation.",
      "explanation": "x = 19 - 7 = 12.",
      "fact": "Algebra comes from the Arabic word 'al-jabr', meaning reunion of broken parts!"
    },
    {
      "id": "math_4",
      "type": "match",
      "level": 1,
      "q": "Match these polygons with their number of sides:",
      "left": [
        "Triangle",
        "Pentagon",
        "Octagon"
      ],
      "right": [
        "5 sides",
        "8 sides",
        "3 sides"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Tri- means three; Octa- means eight.",
      "explanation": "Triangle has 3 sides, Pentagon has 5 sides, and Octagon has 8 sides.",
      "fact": "Bees build honeycombs using hexagons (6 sides) because it uses the least wax to cover the area!"
    },
    {
      "id": "math_5",
      "type": "puzzle",
      "level": 1,
      "q": "Find the missing number in this sequence: 2, 4, 6, 8, ___.",
      "a": [
        "9",
        "10",
        "11",
        "12"
      ],
      "c": 1,
      "hint": "Add 2 to the previous number.",
      "explanation": "This is a sequence of consecutive even numbers. The next term is 8 + 2 = 10.",
      "fact": "This is an arithmetic progression with a common difference of 2!"
    },
    {
      "id": "math_6",
      "type": "scenario",
      "level": 1,
      "q": "You have 24 chocolates and want to share them equally among 6 friends. How many chocolates does each friend receive?",
      "a": [
        "3",
        "4",
        "5",
        "6"
      ],
      "c": 1,
      "hint": "Perform simple division: 24 divided by 6.",
      "explanation": "24 / 6 = 4.",
      "fact": "Dividing is sharing a quantity into equal groups!"
    },
    {
      "id": "math_7",
      "type": "mcq",
      "level": 1,
      "q": "What is the square root of 81?",
      "a": [
        "7",
        "8",
        "9",
        "10"
      ],
      "c": 2,
      "hint": "What number multiplied by itself equals 81?",
      "explanation": "9 × 9 = 81, so the square root is 9.",
      "fact": "81 is also 3 to the power of 4!"
    },
    {
      "id": "math_8",
      "type": "tf",
      "level": 1,
      "q": "The perimeter of a rectangle is calculated as Length × Width.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Perimeter is the distance around; Length × Width is the Area.",
      "explanation": "Perimeter is 2 × (Length + Width). Area is Length × Width.",
      "fact": "The word perimeter comes from the Greek words 'peri' (around) and 'metron' (measure)!"
    },
    {
      "id": "math_9",
      "type": "fib",
      "level": 1,
      "q": "The smallest prime number is ___.",
      "c": "2",
      "hint": "It is the only even prime number.",
      "explanation": "2 has exactly two factors (1 and 2), making it prime.",
      "fact": "All other prime numbers are odd!"
    },
    {
      "id": "math_10",
      "type": "match",
      "level": 1,
      "q": "Match these fractions with their equivalent decimals:",
      "left": [
        "1/2",
        "1/4",
        "1/5"
      ],
      "right": [
        "0.2",
        "0.5",
        "0.25"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "1/2 is half, 1/4 is a quarter.",
      "explanation": "1/2 = 0.5, 1/4 = 0.25, 1/5 = 0.2.",
      "fact": "Fractions were used by ancient Egyptians over 4,000 years ago!"
    },
    {
      "id": "math_11",
      "type": "puzzle",
      "level": 1,
      "q": "Complete the logic puzzle: If 1 = 5, 2 = 10, 3 = 15, 4 = 20, then 5 = ___.",
      "a": [
        "25",
        "1",
        "30",
        "5"
      ],
      "c": 1,
      "hint": "Look closely at the very first statement: 1 = 5.",
      "explanation": "If 1 = 5, then 5 = 1 by the symmetric property of equality.",
      "fact": "In math, equality is symmetric: if a = b, then b = a!"
    },
    {
      "id": "math_12",
      "type": "scenario",
      "level": 1,
      "q": "A book costs ₹45. If you buy the book with a ₹100 note, how much change should you get back?",
      "a": [
        "₹45",
        "₹55",
        "₹65",
        "₹50"
      ],
      "c": 1,
      "hint": "Subtract 45 from 100.",
      "explanation": "100 - 45 = 55.",
      "fact": "Subtracting is finding the difference between two values!"
    },
    {
      "id": "math_13",
      "type": "mcq",
      "level": 1,
      "q": "What is the value of 9 cubed (9³)?",
      "a": [
        "81",
        "243",
        "729",
        "512"
      ],
      "c": 2,
      "hint": "Multiply 9 × 9 × 9.",
      "explanation": "9³ = 9 × 9 × 9 = 81 × 9 = 729.",
      "fact": "729 is a Harshad number, meaning it is divisible by the sum of its digits (7+2+9=18)!"
    },
    {
      "id": "math_14",
      "type": "tf",
      "level": 1,
      "q": "An obtuse angle is greater than 90 degrees.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Right angles are 90 degrees; acute are smaller.",
      "explanation": "Obtuse angles range between 90° and 180°.",
      "fact": "An angle of exactly 180° is called a straight angle!"
    },
    {
      "id": "math_15",
      "type": "fib",
      "level": 1,
      "q": "How many sides does a regular heptagon have? ___",
      "c": "7",
      "hint": "Hepta- is the Greek prefix for seven.",
      "explanation": "A heptagon is a polygon with 7 sides.",
      "fact": "Heptagons are rarely used in daily architecture because they cannot tile flat surfaces cleanly!"
    },
    {
      "id": "math_16",
      "type": "match",
      "level": 1,
      "q": "Match the math operations with their symbols:",
      "left": [
        "Division",
        "Multiplication",
        "Subtraction"
      ],
      "right": [
        "-",
        "÷",
        "×"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "÷ represents sharing or dividing.",
      "explanation": "Division is ÷, Multiplication is ×, Subtraction is -.",
      "fact": "The division sign ÷ is called an obelus!"
    },
    {
      "id": "math_17",
      "type": "puzzle",
      "level": 1,
      "q": "Solve the logic sequence: 1, 3, 5, 7, ___.",
      "a": [
        "8",
        "9",
        "10",
        "11"
      ],
      "c": 1,
      "hint": "These are consecutive odd numbers.",
      "explanation": "The sequence adds 2 to each term. The next term is 7 + 2 = 9.",
      "fact": "The sum of the first n odd numbers is always equal to n squared!"
    },
    {
      "id": "math_18",
      "type": "scenario",
      "level": 1,
      "q": "A bakery divides a pizza into 8 slices. If you eat 3 slices, what fraction of the pizza is left?",
      "a": [
        "3/8",
        "5/8",
        "1/2",
        "4/8"
      ],
      "c": 1,
      "hint": "Subtract 3 from 8 to find the remaining slices.",
      "explanation": "Total slices = 8. Eaten = 3. Remaining = 8 - 3 = 5. Fraction = 5/8.",
      "fact": "Fractions represent parts of a whole!"
    },
    {
      "id": "math_19",
      "type": "mcq",
      "level": 1,
      "q": "What is the product of 0 and 150?",
      "a": [
        "0",
        "150",
        "1",
        "1500"
      ],
      "c": 0,
      "hint": "Anything multiplied by zero equals...",
      "explanation": "The multiplication property of zero states that a × 0 = 0.",
      "fact": "Zero was first treated as a number by Indian mathematician Brahmagupta in the 7th century!"
    },
    {
      "id": "math_20",
      "type": "tf",
      "level": 1,
      "q": "All triangles have angles that add up to 180 degrees.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "This applies to any triangle on a flat plane.",
      "explanation": "The sum of interior angles of any triangle is always 180°.",
      "fact": "On curved surfaces, like a sphere, triangle angles can add up to more than 180°!"
    },
    {
      "id": "math_21",
      "type": "fib",
      "level": 1,
      "q": "What is 100 divided by 4? ___",
      "c": "25",
      "hint": "Think of quarters in a dollar.",
      "explanation": "100 / 4 = 25.",
      "fact": "25 is a perfect square (5 × 5)!"
    },
    {
      "id": "math_22",
      "type": "match",
      "level": 1,
      "q": "Match these number categories with their definitions:",
      "left": [
        "Even Numbers",
        "Odd Numbers",
        "Prime Numbers"
      ],
      "right": [
        "Only divisible by 1 and itself",
        "Divisible by 2",
        "Not divisible by 2"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Even numbers end in 0, 2, 4, 6, 8.",
      "explanation": "Even: divisible by 2, Odd: not divisible by 2, Prime: only divisible by 1 and itself.",
      "fact": "The prime number 2 is the only even prime!"
    },
    {
      "id": "math_23",
      "type": "puzzle",
      "level": 1,
      "q": "If a = 5 and b = 3, what is (a × b) - (a + b)?",
      "a": [
        "7",
        "8",
        "15",
        "10"
      ],
      "c": 0,
      "hint": "Multiply first, then add, then subtract.",
      "explanation": "a × b = 15. a + b = 8. 15 - 8 = 7.",
      "fact": "Following Order of Operations (PEMDAS) is vital in algebra!"
    },
    {
      "id": "math_24",
      "type": "scenario",
      "level": 1,
      "q": "A teacher wants to seat 30 students in rows of 6. How many rows will be formed?",
      "a": [
        "4",
        "5",
        "6",
        "8"
      ],
      "c": 1,
      "hint": "Divide 30 by 6.",
      "explanation": "30 / 6 = 5 rows.",
      "fact": "Division is the inverse operation of multiplication!"
    },
    {
      "id": "math_25",
      "type": "tf",
      "level": 1,
      "q": "Every multiple of 5 ends in either 0 or 5.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "List the multiples: 5, 10, 15, 20...",
      "explanation": "Multiples of 5 always end in 5 (for odd multiples) or 0 (for even multiples).",
      "fact": "This is one of the easiest divisibility tests in arithmetic!"
    },
    {
      "id": "math_26",
      "type": "mcq",
      "level": 2,
      "q": "Solve for x: 2x - 3 = 11.",
      "a": [
        "4",
        "7",
        "8",
        "14"
      ],
      "c": 1,
      "hint": "Add 3 to both sides, then divide by 2.",
      "explanation": "2x = 11 + 3 => 2x = 14 => x = 7.",
      "fact": "Linear equations represent straight lines on a graph!"
    },
    {
      "id": "math_27",
      "type": "tf",
      "level": 2,
      "q": "The sum of angles on a straight line is 180 degrees.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "A straight angle is half of a full circle.",
      "explanation": "A full circle has 360°, so a straight line has 180°.",
      "fact": "Angles that add up to 180° are called supplementary angles!"
    },
    {
      "id": "math_28",
      "type": "fib",
      "level": 2,
      "q": "What is the value of 2 raised to the power of 5 (2⁵)? ___",
      "c": "32",
      "hint": "Multiply 2 × 2 × 2 × 2 × 2.",
      "explanation": "2⁵ = 32.",
      "fact": "Computer systems are based on binary, which uses powers of 2!"
    },
    {
      "id": "math_29",
      "type": "match",
      "level": 2,
      "q": "Match the algebraic terms in '3x + 5' with their names:",
      "left": [
        "3",
        "x",
        "5"
      ],
      "right": [
        "Constant",
        "Coefficient",
        "Variable"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "The coefficient multiplies the variable; the constant is alone.",
      "explanation": "3 is the coefficient, x is the variable, and 5 is the constant.",
      "fact": "Algebraic terms are separated by addition or subtraction operators!"
    },
    {
      "id": "math_30",
      "type": "puzzle",
      "level": 2,
      "q": "Solve the sequence: 1, 4, 9, 16, ___.",
      "a": [
        "20",
        "25",
        "30",
        "36"
      ],
      "c": 1,
      "hint": "Think of square numbers: 1², 2², 3²...",
      "explanation": "These are perfect squares: 1, 4, 9, 16, 25 (5²).",
      "fact": "The difference between consecutive square numbers increases by 2 each time (3, 5, 7, 9...)!"
    },
    {
      "id": "math_31",
      "type": "scenario",
      "level": 2,
      "q": "On a map, 1 cm represents 5 km. If the distance between two towns on the map is 6 cm, what is the actual distance?",
      "a": [
        "11 km",
        "30 km",
        "25 km",
        "12 km"
      ],
      "c": 1,
      "hint": "Multiply map distance by scale: 6 × 5.",
      "explanation": "6 cm × 5 km/cm = 30 km.",
      "fact": "Map scale is a ratio that helps represent large areas on paper!"
    },
    {
      "id": "math_32",
      "type": "mcq",
      "level": 2,
      "q": "Find the average (mean) of these numbers: 10, 20, 30.",
      "a": [
        "15",
        "20",
        "25",
        "30"
      ],
      "c": 1,
      "hint": "Add the numbers and divide by 3.",
      "explanation": "Sum = 60. Count = 3. Mean = 60 / 3 = 20.",
      "fact": "For an odd number of consecutive integers, the mean is equal to the median!"
    },
    {
      "id": "math_33",
      "type": "tf",
      "level": 2,
      "q": "A prime number has exactly two distinct positive factors: 1 and itself.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Composite numbers have more than two factors.",
      "explanation": "By definition, a prime number cannot be divided by other integers.",
      "fact": "The number 1 is neither prime nor composite because it has only one factor!"
    },
    {
      "id": "math_34",
      "type": "fib",
      "level": 2,
      "q": "What is the greatest common divisor (GCD) of 12 and 18? ___",
      "c": "6",
      "hint": "List the divisors of both: 12 (1,2,3,4,6,12) and 18 (1,2,3,6,9,18).",
      "explanation": "The largest factor common to both is 6.",
      "fact": "GCD is useful for simplifying fractions to their lowest terms!"
    },
    {
      "id": "math_35",
      "type": "match",
      "level": 2,
      "q": "Match the geometric shapes with their volume formulas:",
      "left": [
        "Cube",
        "Cylinder",
        "Sphere"
      ],
      "right": [
        "(4/3) × π × r³",
        "Side³",
        "π × r² × h"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Cylinder has circular base area times height.",
      "explanation": "Cube = s³, Cylinder = πr²h, Sphere = (4/3)πr³.",
      "fact": "A sphere has the smallest surface area for a given volume!"
    },
    {
      "id": "math_36",
      "type": "puzzle",
      "level": 2,
      "q": "Find the next number: 10, 7, 4, 1, ___.",
      "a": [
        "0",
        "-1",
        "-2",
        "-3"
      ],
      "c": 2,
      "hint": "Subtract 3 from each number.",
      "explanation": "This is an arithmetic progression with common difference -3. Next term = 1 - 3 = -2.",
      "fact": "Negative numbers were historically rejected by many European mathematicians until the 17th century!"
    },
    {
      "id": "math_37",
      "type": "scenario",
      "level": 2,
      "q": "You deposit ₹1000 in a bank that gives 5% simple interest per year. How much interest will you earn in 2 years?",
      "a": [
        "₹50",
        "₹100",
        "₹150",
        "₹200"
      ],
      "c": 1,
      "hint": "Interest = Principal × Rate × Time / 100.",
      "explanation": "Interest = 1000 × 0.05 × 2 = ₹100.",
      "fact": "Simple interest is calculated only on the principal amount, unlike compound interest!"
    },
    {
      "id": "math_38",
      "type": "mcq",
      "level": 2,
      "q": "What is the volume of a cuboid with length 5 cm, width 3 cm, and height 2 cm?",
      "a": [
        "10 cm³",
        "15 cm³",
        "30 cm³",
        "25 cm³"
      ],
      "c": 2,
      "hint": "Volume = Length × Width × Height.",
      "explanation": "Volume = 5 × 3 × 2 = 30 cm³.",
      "fact": "Volume is measured in cubic units because it spans three dimensions!"
    },
    {
      "id": "math_39",
      "type": "tf",
      "level": 2,
      "q": "Pi (π) is a rational number.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Can Pi be written as an exact fraction?",
      "explanation": "Pi is irrational; its decimal expansion is infinite and non-repeating.",
      "fact": "The fraction 22/7 is only an approximation of Pi!"
    },
    {
      "id": "math_40",
      "type": "fib",
      "level": 2,
      "q": "The reciprocal of 4 is ___ (write as decimal).",
      "c": "0.25",
      "hint": "Reciprocal of x is 1/x.",
      "explanation": "1/4 = 0.25.",
      "fact": "Multiplying a number by its reciprocal always results in 1!"
    },
    {
      "id": "math_41",
      "type": "match",
      "level": 2,
      "q": "Match these number properties with their equations:",
      "left": [
        "Commutative (a+b=)",
        "Associative (a+(b+c)=)",
        "Distributive (a(b+c)=)"
      ],
      "right": [
        "(a+b)+c",
        "b+a",
        "ab+ac"
      ],
      "c": [
        1,
        0,
        2
      ],
      "hint": "Commutative is order; associative is grouping.",
      "explanation": "Commutative: a+b = b+a, Associative: a+(b+c) = (a+b)+c, Distributive: a(b+c) = ab+ac.",
      "fact": "These laws apply to multiplication as well as addition!"
    },
    {
      "id": "math_42",
      "type": "puzzle",
      "level": 2,
      "q": "If 3x + 7 = 22, what is the value of x²?",
      "a": [
        "9",
        "25",
        "16",
        "4"
      ],
      "c": 1,
      "hint": "First solve for x, then square it.",
      "explanation": "3x = 15 => x = 5. Therefore x² = 25.",
      "fact": "Squaring a negative number also yields a positive result!"
    },
    {
      "id": "math_43",
      "type": "scenario",
      "level": 2,
      "q": "A fence is to be built around a square garden of side 12 meters. If fencing costs ₹10 per meter, what is the total cost?",
      "a": [
        "₹120",
        "₹240",
        "₹480",
        "₹360"
      ],
      "c": 2,
      "hint": "Find the perimeter first (4 × side), then multiply by cost.",
      "explanation": "Perimeter = 4 × 12 = 48 meters. Cost = 48 × ₹10 = ₹480.",
      "fact": "Perimeter scales linearly with side length, whereas area scales quadratically!"
    },
    {
      "id": "math_44",
      "type": "mcq",
      "level": 2,
      "q": "What is the probability of rolling an even number on a standard six-sided die?",
      "a": [
        "1/3",
        "1/2",
        "2/3",
        "1/6"
      ],
      "c": 1,
      "hint": "Even numbers on a die are 2, 4, and 6.",
      "explanation": "There are 3 even numbers out of 6 total options, so probability = 3/6 = 1/2.",
      "fact": "Probability is always a value between 0 (impossible) and 1 (certain)!"
    },
    {
      "id": "math_45",
      "type": "tf",
      "level": 2,
      "q": "Two parallel lines will intersect if they are extended infinitely.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Parallel lines maintain a constant distance apart.",
      "explanation": "By definition, parallel lines in Euclidean geometry never meet.",
      "fact": "In non-Euclidean geometry, parallel lines can intersect (e.g. lines of longitude on a globe)!"
    },
    {
      "id": "math_46",
      "type": "fib",
      "level": 2,
      "q": "Solve for y: 3y + 4 = 19. y = ___",
      "c": "5",
      "hint": "Subtract 4, then divide by 3.",
      "explanation": "3y = 15 => y = 5.",
      "fact": "y is a placeholder representing an unknown value!"
    },
    {
      "id": "math_47",
      "type": "match",
      "level": 2,
      "q": "Match these ratios with their simplified equivalents:",
      "left": [
        "4:6",
        "10:25",
        "12:4"
      ],
      "right": [
        "2:5",
        "3:1",
        "2:3"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Divide both parts of the ratio by their greatest common divisor.",
      "explanation": "4:6 simplifies to 2:3, 10:25 simplifies to 2:5, and 12:4 simplifies to 3:1.",
      "fact": "Ratios compare quantities of the same unit relative to each other!"
    },
    {
      "id": "math_48",
      "type": "puzzle",
      "level": 2,
      "q": "Solve: (6 + 2) × 3 - 5.",
      "a": [
        "13",
        "19",
        "21",
        "9"
      ],
      "c": 1,
      "hint": "Parentheses first, then multiply, then subtract.",
      "explanation": "8 × 3 - 5 = 24 - 5 = 19.",
      "fact": "This follows BODMAS/PEMDAS order of operations!"
    },
    {
      "id": "math_49",
      "type": "scenario",
      "level": 2,
      "q": "An item costs ₹200. The shopkeeper offers a 15% discount. How much do you pay?",
      "a": [
        "₹170",
        "₹185",
        "₹150",
        "₹160"
      ],
      "c": 0,
      "hint": "Calculate 15% of 200, then subtract it.",
      "explanation": "Discount = 200 × 0.15 = ₹30. Final price = 200 - 30 = ₹170.",
      "fact": "Percentages mean 'per one hundred'!"
    },
    {
      "id": "math_50",
      "type": "tf",
      "level": 2,
      "q": "The sum of external angles of any polygon is always 360 degrees.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Think of turning all the way around a polygon.",
      "explanation": "Regardless of the number of sides, the exterior angles of a convex polygon sum to 360°.",
      "fact": "This is useful for drawing shapes in computer turtle graphics!"
    },
    {
      "id": "math_51",
      "type": "mcq",
      "level": 3,
      "q": "What is the slope of the line y = 3x - 5?",
      "a": [
        "-5",
        "3",
        "3/5",
        "-3"
      ],
      "c": 1,
      "hint": "Compare with the slope-intercept form: y = mx + c.",
      "explanation": "In y = mx + c, m represents the slope. Here, m = 3.",
      "fact": "The slope tells you how many units the line rises for every 1 unit it runs horizontally!"
    },
    {
      "id": "math_52",
      "type": "tf",
      "level": 3,
      "q": "The value of sin(90°) is equal to 1.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Think of the unit circle y-coordinate at 90 degrees.",
      "explanation": "sin(90°) = 1, representing the maximum height on the unit circle.",
      "fact": "The graph of sine oscillates between -1 and 1!"
    },
    {
      "id": "math_53",
      "type": "fib",
      "level": 3,
      "q": "Solve for x: log10(100) = x. x = ___",
      "c": "2",
      "hint": "10 to what power equals 100?",
      "explanation": "10² = 100, so the logarithm base 10 of 100 is 2.",
      "fact": "Logarithms convert multiplication into addition, simplifying complex calculations historically!"
    },
    {
      "id": "math_54",
      "type": "match",
      "level": 3,
      "q": "Match these coordinates with their graph quadrants:",
      "left": [
        "(3, -2)",
        "(-3, 2)",
        "(-3, -2)"
      ],
      "right": [
        "Quadrant II",
        "Quadrant III",
        "Quadrant IV"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "QI is (+,+), QII is (-,+), QIII is (-,-), QIV is (+,-).",
      "explanation": "(3,-2) is in QIV, (-3,2) is in QII, and (-3,-2) is in QIII.",
      "fact": "René Descartes invented the Cartesian coordinate system while lying in bed watching a fly on the ceiling!"
    },
    {
      "id": "math_55",
      "type": "puzzle",
      "level": 3,
      "q": "Find the next term in the Fibonacci sequence: 1, 1, 2, 3, 5, 8, ___.",
      "a": [
        "11",
        "12",
        "13",
        "15"
      ],
      "c": 2,
      "hint": "Add the last two numbers together.",
      "explanation": "5 + 8 = 13.",
      "fact": "Fibonacci numbers appear frequently in nature, like sunflower seeds and pinecones!"
    },
    {
      "id": "math_56",
      "type": "scenario",
      "level": 3,
      "q": "You want to find the height of a flagpole. You stand 10 meters away. The angle of elevation to the top is 45°. How tall is the flagpole?",
      "a": [
        "5 meters",
        "10 meters",
        "14.1 meters",
        "20 meters"
      ],
      "c": 1,
      "hint": "Use trigonometry: tan(45°) = height / distance. Note: tan(45°) = 1.",
      "explanation": "tan(45°) = height/10 => 1 = height/10 => height = 10 meters.",
      "fact": "An angle of 45° forms an isosceles right-angled triangle, meaning the two legs are equal!"
    },
    {
      "id": "math_57",
      "type": "tf",
      "level": 3,
      "q": "In a right-angled triangle, the hypotenuse is always the longest side.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "It is opposite the largest angle (90°).",
      "explanation": "The side opposite the largest angle in any triangle is the longest side.",
      "fact": "The Pythagorean theorem relates the hypotenuse to the other two sides: a² + b² = c²!"
    },
    {
      "id": "math_58",
      "type": "mcq",
      "level": 3,
      "q": "What is the value of 0 factorial (0!)?",
      "a": [
        "0",
        "1",
        "Undefined",
        "10"
      ],
      "c": 1,
      "hint": "Think of the number of ways to arrange zero items.",
      "explanation": "By mathematical convention, 0! = 1.",
      "fact": "This convention ensures that combinations and permutations formulas work correctly!"
    },
    {
      "id": "math_59",
      "type": "fib",
      "level": 3,
      "q": "Find the sum of the first 10 positive integers (1 + 2 + ... + 10): ___",
      "c": "55",
      "hint": "Use the formula: n × (n + 1) / 2.",
      "explanation": "10 × 11 / 2 = 110 / 2 = 55.",
      "fact": "Carl Friedrich Gauss discovered this method as a young child in primary school!"
    },
    {
      "id": "math_60",
      "type": "match",
      "level": 3,
      "q": "Match these statistical terms with their definitions:",
      "left": [
        "Mean",
        "Median",
        "Mode"
      ],
      "right": [
        "Middle value when sorted",
        "Most frequent value",
        "Sum divided by count"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Mode sounds like 'Most'; Mean is average.",
      "explanation": "Mean is average, Median is middle value, and Mode is most frequent value.",
      "fact": "A dataset can have more than one mode (bimodal) or no mode at all!"
    },
    {
      "id": "math_61",
      "type": "puzzle",
      "level": 3,
      "q": "Which of these is the odd prime number out?",
      "a": [
        "2",
        "3",
        "5",
        "7"
      ],
      "c": 0,
      "hint": "Three are odd primes; one is an even prime.",
      "explanation": "2 is the only even prime number; the others are odd.",
      "fact": "All primes greater than 2 must be odd because even numbers are divisible by 2!"
    },
    {
      "id": "math_62",
      "type": "scenario",
      "level": 3,
      "q": "A town's population increases by 10% each year. If the current population is 1000, what will it be in 2 years?",
      "a": [
        "1200",
        "1210",
        "1100",
        "1300"
      ],
      "c": 1,
      "hint": "Calculate compound growth: 1000 × 1.1 × 1.1.",
      "explanation": "Year 1 = 1100. Year 2 = 1100 × 1.1 = 1210.",
      "fact": "This is exponential growth, the same model used to track bacterial spread!"
    },
    {
      "id": "math_63",
      "type": "tf",
      "level": 3,
      "q": "A quadratic equation always has two distinct real roots.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Think about the discriminant b² - 4ac.",
      "explanation": "A quadratic can have two real, one real (repeated), or two complex roots depending on the discriminant.",
      "fact": "When the discriminant is negative, the roots are complex conjugates!"
    },
    {
      "id": "math_64",
      "type": "fib",
      "level": 3,
      "q": "What is the probability of rolling a sum of 7 with two standard dice? ___ (write as simplified fraction, e.g. 1/6)",
      "c": "1/6",
      "hint": "List favorable outcomes: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). Total outcomes = 36.",
      "explanation": "6 favorable outcomes out of 36 total. 6/36 = 1/6.",
      "fact": "7 is the most likely sum to roll with two dice!"
    },
    {
      "id": "math_65",
      "type": "match",
      "level": 3,
      "q": "Match these circles formulas with their objectives:",
      "left": [
        "Area of Circle",
        "Circumference",
        "Area of Sector"
      ],
      "right": [
        "2 × π × r",
        "(θ/360) × π × r²",
        "π × r²"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Circumference is perimeter; area is surface.",
      "explanation": "Area = πr², Circumference = 2πr, Sector Area = (θ/360)πr².",
      "fact": "The ratio of a circle's circumference to its diameter is exactly Pi!"
    },
    {
      "id": "math_66",
      "type": "puzzle",
      "level": 3,
      "q": "If 2^x = 64, what is the value of 3^(x-2)?",
      "a": [
        "9",
        "27",
        "81",
        "3"
      ],
      "c": 2,
      "hint": "Solve for x first: 2 to what power is 64? (x=6).",
      "explanation": "2⁶ = 64, so x = 6. 3^(6-2) = 3⁴ = 81.",
      "fact": "Exponential growth rates surpass polynomial growth rates in the long run!"
    },
    {
      "id": "math_67",
      "type": "scenario",
      "level": 3,
      "q": "Two cars start from the same point and travel in opposite directions. Car A travels at 60 km/h, and Car B at 40 km/h. How long will it take for them to be 200 km apart?",
      "a": [
        "1 hour",
        "2 hours",
        "3 hours",
        "4 hours"
      ],
      "c": 1,
      "hint": "Their relative speed is the sum of their speeds: 60 + 40 = 100 km/h.",
      "explanation": "Time = Distance / Relative Speed = 200 / 100 = 2 hours.",
      "fact": "Relative motion is a key concept in physics and coordinate geometry!"
    },
    {
      "id": "math_68",
      "type": "tf",
      "level": 3,
      "q": "The derivative of any constant number is zero.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Does a constant line slope up or down?",
      "explanation": "A constant function does not change, so its rate of change (derivative) is 0.",
      "fact": "Geometrically, the graph of y = c is a flat horizontal line with slope 0!"
    },
    {
      "id": "math_69",
      "type": "mcq",
      "level": 3,
      "q": "What is the discriminant of the quadratic equation x² - 5x + 6 = 0?",
      "a": [
        "1",
        "5",
        "-1",
        "24"
      ],
      "c": 0,
      "hint": "Discriminant = b² - 4ac.",
      "explanation": "a=1, b=-5, c=6. (-5)² - 4(1)(6) = 25 - 24 = 1.",
      "fact": "Since the discriminant is positive, this equation has two distinct real roots (x=2 and x=3)!"
    },
    {
      "id": "math_70",
      "type": "fib",
      "level": 3,
      "q": "In how many unique ways can you arrange 3 distinct books on a shelf? ___",
      "c": "6",
      "hint": "Calculate 3 factorial (3!).",
      "explanation": "3! = 3 × 2 × 1 = 6 arrangements.",
      "fact": "Permutations determine the number of ordered arrangements!"
    },
    {
      "id": "math_71",
      "type": "match",
      "level": 3,
      "q": "Match these trigonometric ratios with their definitions:",
      "left": [
        "Sine (sin)",
        "Cosine (cos)",
        "Tangent (tan)"
      ],
      "right": [
        "Adjacent / Hypotenuse",
        "Opposite / Adjacent",
        "Opposite / Hypotenuse"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Remember SOH CAH TOA.",
      "explanation": "Sin = Opp/Hyp, Cos = Adj/Hyp, Tan = Opp/Adj.",
      "fact": "Trigonometry was originally developed to study astronomy and sailing navigation!"
    },
    {
      "id": "math_72",
      "type": "puzzle",
      "level": 3,
      "q": "Solve for positive x: x² - 9 = 0. x = ___",
      "a": [
        "3",
        "-3",
        "9",
        "4.5"
      ],
      "c": 0,
      "hint": "Take the square root of 9.",
      "explanation": "x² = 9 => x = 3 (since x must be positive).",
      "fact": "The equation actually has two solutions: 3 and -3!"
    },
    {
      "id": "math_73",
      "type": "scenario",
      "level": 3,
      "q": "A chemist wants to mix a 10% saline solution with a 30% saline solution to get 10 liters of a 20% solution. How much of the 10% solution is needed?",
      "a": [
        "3 liters",
        "5 liters",
        "7 liters",
        "4 liters"
      ],
      "c": 1,
      "hint": "Since 20% is exactly halfway between 10% and 30%, mix equal parts.",
      "explanation": "Equal parts of 10% and 30% yield 20%. So 5 liters of each are needed.",
      "fact": "Mixture problems can be modeled using systems of linear equations!"
    },
    {
      "id": "math_74",
      "type": "tf",
      "level": 3,
      "q": "The standard deviation is equal to the square root of the variance.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Variance is standard deviation squared.",
      "explanation": "Standard deviation measures data spread in the original units, which is √Variance.",
      "fact": "Variance was first defined by Ronald Fisher in 1918!"
    },
    {
      "id": "math_75",
      "type": "fib",
      "level": 3,
      "q": "Find the sum of the infinite geometric series: 1 + 1/2 + 1/4 + 1/8 + ... ___",
      "c": "2",
      "hint": "Use the formula: S = a / (1 - r) where a = 1, r = 0.5.",
      "explanation": "S = 1 / (1 - 0.5) = 1 / 0.5 = 2.",
      "fact": "This paradox was famously argued by Zeno, claiming motion is impossible!"
    },
    {
      "id": "math_76",
      "type": "mcq",
      "level": 4,
      "q": "What is the derivative of sin(x) with respect to x?",
      "a": [
        "-cos(x)",
        "cos(x)",
        "-sin(x)",
        "tan(x)"
      ],
      "c": 1,
      "hint": "Sine rate of change matches the cosine function value.",
      "explanation": "d/dx(sin(x)) = cos(x).",
      "fact": "Differentiating sine twice leads back to negative sine!"
    },
    {
      "id": "math_77",
      "type": "tf",
      "level": 4,
      "q": "Matrix multiplication is commutative (i.e. AB = BA for all square matrices A and B).",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Order matters when multiplying transformation grids.",
      "explanation": "In general, AB ≠ BA for matrices.",
      "fact": "This non-commutative nature is essential in quantum mechanics!"
    },
    {
      "id": "math_78",
      "type": "fib",
      "level": 4,
      "q": "Find the indefinite integral of 2x with respect to x: ∫2x dx = ___ + C",
      "c": "x^2",
      "hint": "Reverse power rule: increase power by 1 and divide.",
      "explanation": "∫2x dx = 2(x²/2) = x².",
      "fact": "Integration finds the area bounded by functions!"
    },
    {
      "id": "math_79",
      "type": "match",
      "level": 4,
      "q": "Match these calculus concepts with their graphical interpretations:",
      "left": [
        "Derivative",
        "Definite Integral",
        "Limit"
      ],
      "right": [
        "Area under a curve",
        "Function value convergence",
        "Slope of tangent line"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Derivative is slope; integral is accumulation.",
      "explanation": "Derivative: tangent slope, Integral: area under curve, Limit: convergence.",
      "fact": "Calculus was independently co-invented by Isaac Newton and Gottfried Wilhelm Leibniz!"
    },
    {
      "id": "math_80",
      "type": "puzzle",
      "level": 4,
      "q": "Solve for x: log2(x) = 5.",
      "a": [
        "10",
        "25",
        "32",
        "64"
      ],
      "c": 2,
      "hint": "Rewrite in exponential form: 2⁵ = x.",
      "explanation": "x = 2⁵ = 32.",
      "fact": "Logarithmic scales are used in measuring earthquake magnitudes (Richter scale)!"
    },
    {
      "id": "math_81",
      "type": "scenario",
      "level": 4,
      "q": "An engineer wants to build a box of maximum volume using a square sheet of metal of side 12 cm by cutting out equal squares of side x from the corners and folding. What is x?",
      "a": [
        "1 cm",
        "2 cm",
        "3 cm",
        "4 cm"
      ],
      "c": 1,
      "hint": "Volume V(x) = x(12-2x)². Take derivative dV/dx, set to 0.",
      "explanation": "V(x) = 4x³ - 48x² + 144x. dV/dx = 12x² - 96x + 144 = 0 => x² - 8x + 12 = 0 => (x-2)(x-6)=0. Since x < 6, x = 2.",
      "fact": "Optimization using derivatives is a core tool in industrial design!"
    },
    {
      "id": "math_82",
      "type": "mcq",
      "level": 4,
      "q": "What is the determinant of the 2×2 matrix: [[1, 2], [3, 4]]?",
      "a": [
        "-2",
        "2",
        "10",
        "-10"
      ],
      "c": 0,
      "hint": "det = ad - bc.",
      "explanation": "det = (1 × 4) - (2 × 3) = 4 - 6 = -2.",
      "fact": "If the determinant of a matrix is 0, the matrix has no inverse!"
    },
    {
      "id": "math_83",
      "type": "tf",
      "level": 4,
      "q": "Euler's identity states that e^(iπ) + 1 = 0.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "It links five fundamental mathematical constants.",
      "explanation": "e^(iπ) = cos(π) + i sin(π) = -1 + 0 = -1. So e^(iπ) + 1 = 0.",
      "fact": "It is widely considered the most beautiful theorem in mathematics!"
    },
    {
      "id": "math_84",
      "type": "fib",
      "level": 4,
      "q": "Find the limit: lim (x→0) [sin(x) / x] = ___",
      "c": "1",
      "hint": "Use L'Hopital's rule or trigonometric limits.",
      "explanation": "By limit theorems, the limit is 1.",
      "fact": "This limit is critical in proving that the derivative of sin(x) is cos(x)!"
    },
    {
      "id": "math_85",
      "type": "match",
      "level": 4,
      "q": "Match these set operations with their boolean counterparts:",
      "left": [
        "Union (A ∪ B)",
        "Intersection (A ∩ B)",
        "Complement (A')"
      ],
      "right": [
        "AND",
        "NOT",
        "OR"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Union combines elements (OR); intersection selects common (AND).",
      "explanation": "Union is OR, Intersection is AND, and Complement is NOT.",
      "fact": "Venn diagrams are used to visually represent these set operations!"
    },
    {
      "id": "math_86",
      "type": "puzzle",
      "level": 4,
      "q": "Find the smallest prime number greater than 100.",
      "a": [
        "101",
        "103",
        "107",
        "109"
      ],
      "c": 0,
      "hint": "Test 101 for divisibility by primes up to 10.",
      "explanation": "101 is not divisible by 2, 3, 5, or 7. It is prime.",
      "fact": "Primes become sparser as numbers grow, described by the Prime Number Theorem!"
    },
    {
      "id": "math_87",
      "type": "scenario",
      "level": 4,
      "q": "A surveyor needs to measure the width of a wide canyon. They measure a baseline of 100 meters. The angle to a target across the canyon is 60°. What is the canyon width?",
      "a": [
        "50 meters",
        "173.2 meters",
        "86.6 meters",
        "200 meters"
      ],
      "c": 1,
      "hint": "Use trig: tan(60°) = width / 100. Note: tan(60°) ≈ 1.732.",
      "explanation": "width = 100 × tan(60°) ≈ 100 × 1.732 = 173.2 meters.",
      "fact": "Triangulation is used by GPS satellites to locate your phone's coordinates!"
    },
    {
      "id": "math_88",
      "type": "tf",
      "level": 4,
      "q": "The sum of interior angles of a decagon (10-sided polygon) is 1440 degrees.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Formula: (n - 2) × 180.",
      "explanation": "Sum = (10 - 2) × 180 = 8 × 180 = 1440°.",
      "fact": "A regular decagon has interior angles of 144° each!"
    },
    {
      "id": "math_89",
      "type": "mcq",
      "level": 4,
      "q": "What is the sum of the coefficients of the binomial expansion (x + y)^n?",
      "a": [
        "n²",
        "2^n",
        "n!",
        "2n"
      ],
      "c": 1,
      "hint": "Substitute x = 1 and y = 1 into the expression.",
      "explanation": "Substituting x=1, y=1 gives (1 + 1)^n = 2^n.",
      "fact": "These coefficients make up the rows of Pascal's Triangle!"
    },
    {
      "id": "math_90",
      "type": "fib",
      "level": 4,
      "q": "How many diagonals does a regular hexagon have? ___",
      "c": "9",
      "hint": "Formula: n(n - 3) / 2 where n = 6.",
      "explanation": "6 × 3 / 2 = 9 diagonals.",
      "fact": "A triangle is the only polygon with zero diagonals!"
    },
    {
      "id": "math_91",
      "type": "match",
      "level": 4,
      "q": "Match these types of numbers with their mathematical sets:",
      "left": [
        "Integers (Z)",
        "Rational Numbers (Q)",
        "Real Numbers (R)"
      ],
      "right": [
        "All fractions and decimals",
        "All points on continuous line",
        "Positive/negative whole numbers and zero"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Integers have no fractional parts.",
      "explanation": "Integers are whole numbers, Rationals are fractions, Reals cover the entire number line.",
      "fact": "There are infinitely more real numbers than integers, a concept proved by Cantor!"
    },
    {
      "id": "math_92",
      "type": "puzzle",
      "level": 4,
      "q": "Solve the cubic sequence: 1, 8, 27, 64, ___.",
      "a": [
        "81",
        "100",
        "125",
        "150"
      ],
      "c": 2,
      "hint": "Think of cubes: 1³, 2³, 3³, 4³...",
      "explanation": "The next term is 5³ = 125.",
      "fact": "1729 is the Ramanujan-Hardy number, the smallest number expressible as the sum of two cubes in two different ways (1³+12³ and 9³+10³)!"
    },
    {
      "id": "math_93",
      "type": "scenario",
      "level": 4,
      "q": "A projectile is launched at angle θ with speed v. To maximize the horizontal range, at what angle should it be launched (ignoring air resistance)?",
      "a": [
        "30°",
        "45°",
        "60°",
        "90°"
      ],
      "c": 1,
      "hint": "Range formula involves sin(2θ). Maximize sin(2θ).",
      "explanation": "Range is max when sin(2θ) = 1 => 2θ = 90° => θ = 45°.",
      "fact": "In real sports, launch angles are slightly lower than 45° due to air drag!"
    },
    {
      "id": "math_94",
      "type": "tf",
      "level": 4,
      "q": "Every square matrix has an inverse.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "What if its determinant is zero?",
      "explanation": "Matrices with a determinant of zero (singular matrices) do not have inverses.",
      "fact": "Inverse matrices are the matrix equivalent of reciprocals!"
    },
    {
      "id": "math_95",
      "type": "fib",
      "level": 4,
      "q": "What is the derivative of e^x with respect to x? ___",
      "c": "e^x",
      "hint": "It is the only function that is its own derivative.",
      "explanation": "d/dx(e^x) = e^x.",
      "fact": "This property makes e the natural choice for calculus bases!"
    },
    {
      "id": "math_96",
      "type": "match",
      "level": 4,
      "q": "Match these relation properties with their definitions:",
      "left": [
        "Reflexive",
        "Symmetric",
        "Transitive"
      ],
      "right": [
        "If a=b, then b=a",
        "If a=b and b=c, then a=c",
        "a=a for all elements"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Reflexive is a self-mirror.",
      "explanation": "Reflexive: a=a, Symmetric: a=b => b=a, Transitive: a=b and b=c => a=c.",
      "fact": "A relation having all three properties is called an equivalence relation!"
    },
    {
      "id": "math_97",
      "type": "puzzle",
      "level": 4,
      "q": "What is the smallest positive integer (greater than 1) that is both a perfect square and a perfect cube?",
      "a": [
        "8",
        "16",
        "36",
        "64"
      ],
      "c": 3,
      "hint": "It is 2 raised to the power of 6.",
      "explanation": "64 = 8² = 4³.",
      "fact": "These numbers are powers of 6 (e.g. 1, 64, 729)!"
    },
    {
      "id": "math_98",
      "type": "scenario",
      "level": 4,
      "q": "A water tank leaks at a rate of r(t) = 3t² liters per minute. How much water leaks out between t = 0 and t = 3 minutes?",
      "a": [
        "9 liters",
        "18 liters",
        "27 liters",
        "36 liters"
      ],
      "c": 2,
      "hint": "Integrate the rate function from 0 to 3.",
      "explanation": "∫3t² dt = t³. Evaluated from 0 to 3: 3³ - 0³ = 27 liters.",
      "fact": "Integration accumulation relates rates of flow to total volumes!"
    },
    {
      "id": "math_99",
      "type": "tf",
      "level": 4,
      "q": "If a function f(x) is even, its integral from -a to a is equal to twice its integral from 0 to a.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Even functions are symmetrical about the y-axis.",
      "explanation": "Symmetry means the area on the left of y-axis equals the area on the right.",
      "fact": "For odd functions, this integral is always zero!"
    },
    {
      "id": "math_100",
      "type": "fib",
      "level": 4,
      "q": "What is the number of subsets in a set containing 5 elements? ___",
      "c": "32",
      "hint": "Use the formula: 2^n where n is element count.",
      "explanation": "2⁵ = 32 subsets.",
      "fact": "This includes the empty set and the set itself!"
    }
  ],
  "tech": [
    {
      "id": "tech_1",
      "type": "mcq",
      "level": 1,
      "q": "Which of the following is an input device for a computer?",
      "a": [
        "Monitor",
        "Printer",
        "Keyboard",
        "Speakers"
      ],
      "c": 2,
      "hint": "You use it to type letters and numbers.",
      "explanation": "A keyboard allows users to enter text and command inputs into the computer system.",
      "fact": "The standard QWERTY keyboard layout was designed in 1873 to prevent mechanical typewriter keys from jamming!"
    },
    {
      "id": "tech_2",
      "type": "tf",
      "level": 1,
      "q": "RAM (Random Access Memory) keeps its stored data even when the computer is turned off.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Think about why it is called volatile memory.",
      "explanation": "RAM is volatile memory, meaning it requires electrical power to maintain its data.",
      "fact": "RAM is thousands of times faster than standard hard drives or SSD storage!"
    },
    {
      "id": "tech_3",
      "type": "fib",
      "level": 1,
      "q": "CPU stands for Central ___ Unit in computer hardware.",
      "c": "processing",
      "hint": "It does the calculations and executes commands.",
      "explanation": "The CPU is the main processor that executes instructions of a computer program.",
      "fact": "The first single-chip CPU, the Intel 4004, was released in 1971!"
    },
    {
      "id": "tech_4",
      "type": "match",
      "level": 1,
      "q": "Match these computer components with their functions:",
      "left": [
        "RAM",
        "SSD / Hard Drive",
        "GPU"
      ],
      "right": [
        "Permanent file storage",
        "Rendering 3D graphics",
        "Temporary active memory"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "SSD retains files; GPU handles display details.",
      "explanation": "RAM holds temporary data, SSD stores permanent files, and GPU handles graphics processing.",
      "fact": "Modern GPUs have thousands of cores designed specifically for parallel mathematical calculations!"
    },
    {
      "id": "tech_5",
      "type": "puzzle",
      "level": 1,
      "q": "Unscramble this hardware component name: O O T R N I M",
      "a": [
        "Monitor",
        "Motherboard",
        "Mouse",
        "Modem"
      ],
      "c": 0,
      "hint": "It is the main display screen.",
      "explanation": "A monitor is an output device that displays video and graphics output.",
      "fact": "The first monitors used Cathode Ray Tubes (CRTs), similar to old heavy TVs!"
    },
    {
      "id": "tech_6",
      "type": "scenario",
      "level": 1,
      "q": "You buy a brand new printer, plug it into the power socket, and connect it to your computer, but it will not print. What software component are you likely missing?",
      "a": [
        "Web Browser",
        "Printer Driver",
        "Antivirus Software",
        "Word Processor"
      ],
      "c": 1,
      "hint": "A computer needs translator software to talk to specific hardware.",
      "explanation": "A device driver is software that tells the operating system how to communicate with a specific hardware device.",
      "fact": "Modern operating systems use Plug-and-Play drivers to automatically set up most devices!"
    },
    {
      "id": "tech_7",
      "type": "mcq",
      "level": 1,
      "q": "Which programming language is mainly used to structure the text and layout of a webpage?",
      "a": [
        "Python",
        "HTML",
        "C++",
        "Java"
      ],
      "c": 1,
      "hint": "Stands for HyperText Markup Language.",
      "explanation": "HTML defines the elements, headers, paragraphs, and structure of web documents.",
      "fact": "HTML was created by Tim Berners-Lee in 1989 at CERN research lab!"
    },
    {
      "id": "tech_8",
      "type": "tf",
      "level": 1,
      "q": "The keyboard shortcut to copy selected text is Ctrl + V.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Ctrl + V is for pasting; copy uses the letter C.",
      "explanation": "Ctrl + C is used to copy text, and Ctrl + V is used to paste it.",
      "fact": "The copy-paste commands were invented by computer scientist Larry Tesler in 1973!"
    },
    {
      "id": "tech_9",
      "type": "fib",
      "level": 1,
      "q": "The main page of a website is commonly referred to as the ___ page.",
      "c": "home",
      "hint": "Think of where you start.",
      "explanation": "The homepage is the default landing page of a web domain.",
      "fact": "The first web page went live in 1991 and is still online today for historical reference!"
    },
    {
      "id": "tech_10",
      "type": "match",
      "level": 1,
      "q": "Match the internet domain extensions with their matching entities:",
      "left": [
        ".org",
        ".edu",
        ".gov"
      ],
      "right": [
        "Government agency",
        "Non-profit organization",
        "Educational institution"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Edu is for education; Gov is for government.",
      "explanation": ".org is for organizations, .edu for schools/colleges, and .gov for government departments.",
      "fact": ".com stands for 'commercial' and was one of the original domains created in 1985!"
    },
    {
      "id": "tech_11",
      "type": "puzzle",
      "level": 1,
      "q": "Complete the data storage unit sequence from smallest to largest: Kilobyte, Megabyte, Gigabyte, ___.",
      "a": [
        "Byte",
        "Terabyte",
        "Bit",
        "Petabyte"
      ],
      "c": 1,
      "hint": "1 Terabyte is about 1,000 Gigabytes.",
      "explanation": "Following Gigabyte comes Terabyte (TB), representing 1,000,000,000,000 bytes.",
      "fact": "The first 5MB hard disk drive in 1956 weighed over a ton and was leased for $3,200 a month!"
    },
    {
      "id": "tech_12",
      "type": "scenario",
      "level": 1,
      "q": "You receive an email from an unknown address claiming you have won a free smartphone. It asks you to click a link and enter your address and bank details. What is this digital threat called?",
      "a": [
        "Spam Filtering",
        "Phishing Scam",
        "Software Update",
        "Data Backup"
      ],
      "c": 1,
      "hint": "The attacker is trying to 'fish' for your private information.",
      "explanation": "Phishing is a cyber attack that uses masqueraded email to trick recipients into revealing sensitive data.",
      "fact": "About 90% of all data breaches in corporations begin with a phishing email!"
    },
    {
      "id": "tech_13",
      "type": "mcq",
      "level": 1,
      "q": "What does USB stand for in computer connectivity?",
      "a": [
        "Universal Serial Bus",
        "United Software Board",
        "User System Backup",
        "Unique Serial Binding"
      ],
      "c": 0,
      "hint": "It is a global connector standard.",
      "explanation": "USB is the Universal Serial Bus standard for cables, connectors, and protocols.",
      "fact": "USB Type-C can transfer data, video signals, and up to 240 Watts of power through a single cable!"
    },
    {
      "id": "tech_14",
      "type": "tf",
      "level": 1,
      "q": "A computer virus is a physical germ that attaches to internal microchips.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "A virus is a program made of code.",
      "explanation": "A virus is malicious software (malware) written by programmers, not a biological organism.",
      "fact": "The first computer virus was created in 1971 and was named the 'Creeper'!"
    },
    {
      "id": "tech_15",
      "type": "fib",
      "level": 1,
      "q": "The core software that manages all computer hardware and other applications is the ___ system.",
      "c": "operating",
      "hint": "Examples include Windows, Android, and macOS.",
      "explanation": "An operating system (OS) handles resources, memory, files, and peripheral communication.",
      "fact": "Linux is a free open-source operating system that powers all of the world's top 500 supercomputers!"
    },
    {
      "id": "tech_16",
      "type": "match",
      "level": 1,
      "q": "Match the technology giants with their flagship operating systems:",
      "left": [
        "Google",
        "Apple",
        "Microsoft"
      ],
      "right": [
        "macOS",
        "Windows",
        "Android"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Android is on mobile phones; macOS is on Mac computers.",
      "explanation": "Google makes Android, Apple makes macOS/iOS, and Microsoft makes Windows.",
      "fact": "Android was originally created to be an operating system for digital cameras, not phones!"
    },
    {
      "id": "tech_17",
      "type": "puzzle",
      "level": 1,
      "q": "Unscramble the name of this essential web tool: S B E R O R W",
      "a": [
        "Browser",
        "Server",
        "Router",
        "Firewall"
      ],
      "c": 0,
      "hint": "You use it to view websites (like Chrome or Firefox).",
      "explanation": "A web browser is software used to access and view websites.",
      "fact": "The first popular graphical web browser was called Mosaic, released in 1993!"
    },
    {
      "id": "tech_18",
      "type": "scenario",
      "level": 1,
      "q": "You want to create a secure password for your new email account. Which of the following is the strongest choice?",
      "a": [
        "12345678",
        "yourname2010",
        "St3mQu3st!99",
        "password123"
      ],
      "c": 2,
      "hint": "Strong passwords combine upper/lower letters, numbers, and special characters.",
      "explanation": "Using letters, numbers, symbols, and varied cases makes brute-force attacks much harder.",
      "fact": "It would take a computer hundreds of years to crack a strong 12-character password!"
    },
    {
      "id": "tech_19",
      "type": "mcq",
      "level": 1,
      "q": "Which company created the Windows operating system?",
      "a": [
        "Apple",
        "Microsoft",
        "Google",
        "IBM"
      ],
      "c": 1,
      "hint": "Founded by Bill Gates and Paul Allen.",
      "explanation": "Microsoft released Windows 1.0 in 1985.",
      "fact": "Windows originally had the codename 'Interface Manager' before it was renamed!"
    },
    {
      "id": "tech_20",
      "type": "tf",
      "level": 1,
      "q": "An IP address is a unique sequence of numbers assigned to each device connected to a computer network.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Stands for Internet Protocol Address.",
      "explanation": "Devices use IP addresses to identify and communicate with each other on the internet.",
      "fact": "IPv4 uses 32-bit addresses, allowing about 4.3 billion unique IP addresses globally!"
    },
    {
      "id": "tech_21",
      "type": "fib",
      "level": 1,
      "q": "PDF stands for Portable ___ Format in digital documents.",
      "c": "document",
      "hint": "It is designed to present documents consistently across devices.",
      "explanation": "A PDF represents a document layout independent of application software and hardware.",
      "fact": "Adobe co-founder John Warnock initiated the PDF project in 1991!"
    },
    {
      "id": "tech_22",
      "type": "match",
      "level": 1,
      "q": "Match these cloud storage tools with their parent corporations:",
      "left": [
        "Google Drive",
        "OneDrive",
        "iCloud"
      ],
      "right": [
        "Microsoft",
        "Apple",
        "Google"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Drive belongs to the search giant; OneDrive is integrated in Windows.",
      "explanation": "Google Drive is from Google, OneDrive is from Microsoft, and iCloud is from Apple.",
      "fact": "Cloud storage files are physically stored on massive servers inside remote data centers!"
    },
    {
      "id": "tech_23",
      "type": "puzzle",
      "level": 1,
      "q": "Solve the storage unit math: How many bits are there in a single byte of data?",
      "a": [
        "4",
        "8",
        "16",
        "32"
      ],
      "c": 1,
      "hint": "It is the standard binary byte size.",
      "explanation": "One byte consists of exactly 8 bits.",
      "fact": "A group of 4 bits (half a byte) is called a 'nibble'!"
    },
    {
      "id": "tech_24",
      "type": "scenario",
      "level": 1,
      "q": "A rural school has slow internet. The teacher wants students to watch educational videos. How can they view them without buffering during class?",
      "a": [
        "Refresh the browser constantly",
        "Download the videos ahead of class time",
        "Turn off the monitor",
        "Use higher video resolution"
      ],
      "c": 1,
      "hint": "Fetch the data when the network is free, and store it locally.",
      "explanation": "Downloading saves the file to local storage, allowing smooth offline playback.",
      "fact": "Storing files locally bypasses latency (delay) caused by slow network links!"
    },
    {
      "id": "tech_25",
      "type": "tf",
      "level": 1,
      "q": "A bit is the smallest basic unit of digital computer information.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "It can only have a value of 0 or 1.",
      "explanation": "A bit represents a binary state (true/false, on/off).",
      "fact": "The word 'bit' is short for Binary Digit!"
    },
    {
      "id": "tech_26",
      "type": "mcq",
      "level": 2,
      "q": "In programming, what is a storage container that holds a value or data called?",
      "a": [
        "Loop",
        "Variable",
        "Function",
        "Array"
      ],
      "c": 1,
      "hint": "Its value can 'vary' or change during program execution.",
      "explanation": "Variables are named locations used to store data in memory.",
      "fact": "Variables can hold integers, decimals, text (strings), and custom objects!"
    },
    {
      "id": "tech_27",
      "type": "tf",
      "level": 2,
      "q": "An AND logic gate outputs a value of 1 only if all of its inputs are 1.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "If even one input is 0, the output is 0.",
      "explanation": "The AND gate represents logical conjunction.",
      "fact": "Computers process all calculations using combinations of basic logic gates!"
    },
    {
      "id": "tech_28",
      "type": "fib",
      "level": 2,
      "q": "The binary representation of the decimal number 5 is ___.",
      "c": "101",
      "hint": "Binary places are powers of 2: [4s, 2s, 1s]. 5 = 4 + 1.",
      "explanation": "5 in binary is 101 (one 4, zero 2s, one 1).",
      "fact": "Decimal uses base-10, while computers use binary (base-2)!"
    },
    {
      "id": "tech_29",
      "type": "match",
      "level": 2,
      "q": "Match these programming datatypes with their values:",
      "left": [
        "Integer",
        "String",
        "Boolean"
      ],
      "right": [
        "'Hello World'",
        "true",
        "42"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "String is text in quotes; boolean is true or false.",
      "explanation": "Integer is 42, String is 'Hello World', Boolean is true.",
      "fact": "Strongly-typed languages require you to declare a variable's data type before using it!"
    },
    {
      "id": "tech_30",
      "type": "puzzle",
      "level": 2,
      "q": "What is the output of an OR gate if its inputs are 1 and 0?",
      "a": [
        "0",
        "1",
        "2",
        "Error"
      ],
      "c": 1,
      "hint": "An OR gate outputs 1 if at least one input is 1.",
      "explanation": "OR gate returns 1 (true) if either input is 1.",
      "fact": "OR gates are used in electric alarm circuits where any triggered sensor rings the bell!"
    },
    {
      "id": "tech_31",
      "type": "scenario",
      "level": 2,
      "q": "A programmer runs a script, and the computer hangs because the script keeps printing 'Hello' without stopping. What bug has occurred?",
      "a": [
        "Syntax Error",
        "Infinite Loop",
        "Hardware Failure",
        "Data Loss"
      ],
      "c": 1,
      "hint": "The loop condition is always true.",
      "explanation": "An infinite loop occurs when a loop's exit condition is never met.",
      "fact": "A simple infinite loop can consume 100% of a CPU core's processing capacity!"
    },
    {
      "id": "tech_32",
      "type": "mcq",
      "level": 2,
      "q": "Which technology is used to style the visual presentation (colors, fonts, layout) of a webpage?",
      "a": [
        "HTML",
        "CSS",
        "Python",
        "SQL"
      ],
      "c": 1,
      "hint": "Stands for Cascading Style Sheets.",
      "explanation": "CSS controls layout, formatting, and presentation of web pages.",
      "fact": "CSS allows developers to change the look of an entire site by editing a single file!"
    },
    {
      "id": "tech_33",
      "type": "tf",
      "level": 2,
      "q": "A compiler translates high-level code (like C++) directly into machine-readable binary code.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "It converts code before the program runs.",
      "explanation": "Compilers compile source code into executable binary files (machine code).",
      "fact": "Grace Hopper wrote the first compiler in 1952, helping people write code using words instead of math!"
    },
    {
      "id": "tech_34",
      "type": "fib",
      "level": 2,
      "q": "The process of identifying and correcting errors in computer programs is called ___.",
      "c": "debugging",
      "hint": "Like removing bugs from a system.",
      "explanation": "Debugging involves tracing program states to find and fix errors.",
      "fact": "The term was popularized when a real moth was found stuck in a relay of the Harvard Mark II computer in 1947!"
    },
    {
      "id": "tech_35",
      "type": "match",
      "level": 2,
      "q": "Match the coding operators with their roles:",
      "left": [
        "+",
        "%",
        "=="
      ],
      "right": [
        "Modulo (find remainder)",
        "Check if values are equal",
        "Add numbers or join strings"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Modulo divides numbers and keeps what's left.",
      "explanation": "+ is addition/concatenation, % is modulo, and == is equality comparison.",
      "fact": "In JavaScript, '===' is used for strict equality (checks both value and data type)!"
    },
    {
      "id": "tech_36",
      "type": "puzzle",
      "level": 2,
      "q": "If x = 10 and y = 3, what is the value of the expression x % y in programming?",
      "a": [
        "3",
        "1",
        "0",
        "10"
      ],
      "c": 1,
      "hint": "Find the remainder when 10 is divided by 3.",
      "explanation": "10 / 3 = 3 with a remainder of 1. So 10 % 3 = 1.",
      "fact": "Modulo is heavily used to check if a number is even (x % 2 == 0)!"
    },
    {
      "id": "tech_37",
      "type": "scenario",
      "level": 2,
      "q": "You are designing a database table for a school library. To identify each student uniquely, which column would make the best Primary Key?",
      "a": [
        "First Name",
        "Class Grade",
        "Student ID Number",
        "Birth Date"
      ],
      "c": 2,
      "hint": "A primary key must never be shared between two students.",
      "explanation": "Names and birthdates can be duplicated, but Student ID numbers are unique.",
      "fact": "Relational databases use unique primary keys to link tables together!"
    },
    {
      "id": "tech_38",
      "type": "mcq",
      "level": 2,
      "q": "In Python, which function is used to print messages on the screen?",
      "a": [
        "out()",
        "write()",
        "print()",
        "console.log()"
      ],
      "c": 2,
      "hint": "It is named after the output action.",
      "explanation": "The print() function outputs text representation to the standard console.",
      "fact": "In Python 2, print was a statement, but in Python 3 it was changed to a function print()!"
    },
    {
      "id": "tech_39",
      "type": "tf",
      "level": 2,
      "q": "A firewall can protect your computer from hardware malfunctions.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Firewalls manage network traffic, not physical parts.",
      "explanation": "Firewalls filter network packets; they cannot fix physical hardware faults.",
      "fact": "Firewalls can be implemented in both software and hardware forms!"
    },
    {
      "id": "tech_40",
      "type": "fib",
      "level": 2,
      "q": "JavaScript files typically have the file extension ___.",
      "c": ".js",
      "hint": "It is a two-letter extension starting with j.",
      "explanation": "JavaScript source files end with .js.",
      "fact": "JavaScript was created in just 10 days in 1995 by Brendan Eich!"
    },
    {
      "id": "tech_41",
      "type": "match",
      "level": 2,
      "q": "Match these logic gates with their outputs for inputs (1, 0):",
      "left": [
        "AND",
        "OR",
        "XOR"
      ],
      "right": [
        "Outputs 0",
        "Outputs 1 (only if inputs differ)",
        "Outputs 1 (if any input is 1)"
      ],
      "c": [
        0,
        2,
        1
      ],
      "hint": "XOR stands for Exclusive OR (1 if inputs are different).",
      "explanation": "AND(1,0)=0, OR(1,0)=1, XOR(1,0)=1.",
      "fact": "A XOR gate is used to construct binary half-adders in computer calculators!"
    },
    {
      "id": "tech_42",
      "type": "puzzle",
      "level": 2,
      "q": "Convert binary number 110 to decimal.",
      "a": [
        "4",
        "5",
        "6",
        "8"
      ],
      "c": 2,
      "hint": "110 = 1 × 4 + 1 × 2 + 0 × 1.",
      "explanation": "110 in binary equals 4 + 2 = 6.",
      "fact": "The binary digits (bits) are read from right to left as increasing powers of 2!"
    },
    {
      "id": "tech_43",
      "type": "scenario",
      "level": 2,
      "q": "You want to write a code that guides a robot out of a maze. The robot should turn left whenever it hits a wall. What coding structure is best suited to handle this decision?",
      "a": [
        "Array Declaration",
        "If-Else Statement",
        "Arithmetic Addition",
        "String Concatenation"
      ],
      "c": 1,
      "hint": "A conditional statement controls branching decisions.",
      "explanation": "Conditional statements (if/else) evaluate conditions to select paths of execution.",
      "fact": "Conditional logic drives AI pathfinding algorithms in games!"
    },
    {
      "id": "tech_44",
      "type": "tf",
      "level": 2,
      "q": "An array index always starts at 1 in almost all programming languages.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Think of zero-based indexing.",
      "explanation": "In most languages (Java, C, C++, Python, JavaScript), array indices start at 0.",
      "fact": "Zero-based indexing is used because the index acts as an offset from the array's start address!"
    },
    {
      "id": "tech_45",
      "type": "mcq",
      "level": 2,
      "q": "Which loop structure is designed to repeat code as long as a specified condition remains true?",
      "a": [
        "for loop",
        "while loop",
        "switch statement",
        "try-catch block"
      ],
      "c": 1,
      "hint": "Think of: 'while' this is true, do that.",
      "explanation": "A while loop tests a boolean condition before executing its block.",
      "fact": "For loops are typically used when the number of iterations is known beforehand!"
    },
    {
      "id": "tech_46",
      "type": "fib",
      "level": 2,
      "q": "The database language used to communicate, insert, and extract data from tables is ___.",
      "c": "sql",
      "hint": "Stands for Structured Query Language.",
      "explanation": "SQL is the standard language for relational database systems.",
      "fact": "SQL was developed at IBM in the early 1970s!"
    },
    {
      "id": "tech_47",
      "type": "match",
      "level": 2,
      "q": "Match these variables with their most appropriate data type:",
      "left": [
        "Age (15)",
        "GPA (9.2)",
        "Name ('Amit')"
      ],
      "right": [
        "String",
        "Float / Double",
        "Integer"
      ],
      "c": [
        2,
        1,
        0
      ],
      "hint": "Float is for decimals; integer is for whole numbers.",
      "explanation": "Age is integer, GPA is float, Name is string.",
      "fact": "In Python, you do not need to explicitly state the data type; it is inferred dynamically!"
    },
    {
      "id": "tech_48",
      "type": "puzzle",
      "level": 2,
      "q": "If array `nums = [10, 20, 30, 40]`, what is the value of `nums[2]` in zero-based indexing?",
      "a": [
        "10",
        "20",
        "30",
        "40"
      ],
      "c": 2,
      "hint": "Indices are 0, 1, 2, 3.",
      "explanation": "nums[0] is 10, nums[1] is 20, nums[2] is 30.",
      "fact": "Accessing an element in an array by its index takes constant time O(1)!"
    },
    {
      "id": "tech_49",
      "type": "scenario",
      "level": 2,
      "q": "You want to build a simple school webpage. You have styled the text using HTML and CSS, but you want to add an interactive button that changes the color of the screen when clicked. Which language should you use?",
      "a": [
        "SQL",
        "C++",
        "JavaScript",
        "Python"
      ],
      "c": 2,
      "hint": "It is the scripting language of the web.",
      "explanation": "JavaScript adds dynamic behavior and interactivity to web interfaces.",
      "fact": "JavaScript is supported by all modern web browsers without plugins!"
    },
    {
      "id": "tech_50",
      "type": "tf",
      "level": 2,
      "q": "CSS comments are written using the `//` symbol.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "CSS uses block comment symbols: `/* comment */`.",
      "explanation": "CSS comments start with `/*` and end with `*/`.",
      "fact": "In HTML, comments are written as `<!-- comment -->`!"
    },
    {
      "id": "tech_51",
      "type": "mcq",
      "level": 3,
      "q": "Which data structure operates on a 'Last-In, First-Out' (LIFO) model?",
      "a": [
        "Queue",
        "Stack",
        "Linked List",
        "Binary Tree"
      ],
      "c": 1,
      "hint": "Think of a stack of dinner plates.",
      "explanation": "A stack adds items at the top and removes them from the top (LIFO).",
      "fact": "The 'Undo' feature in text editors is implemented using a stack structure!"
    },
    {
      "id": "tech_52",
      "type": "tf",
      "level": 3,
      "q": "Git is the same thing as GitHub.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Git is local version control; GitHub is cloud storage for repositories.",
      "explanation": "Git is a version control tool; GitHub is a cloud hosting service for Git repositories.",
      "fact": "Linus Torvalds, the creator of Linux, invented Git in 2005!"
    },
    {
      "id": "tech_53",
      "type": "fib",
      "level": 3,
      "q": "The standard network port used for secure HTTPS web traffic is ___.",
      "c": "443",
      "hint": "HTTP uses port 80; HTTPS adds security and uses a three-digit port.",
      "explanation": "Port 443 is the standard port for Secure Sockets Layer (SSL) traffic.",
      "fact": "HTTPS encrypts all data sent between browser and server, shielding passwords from snoopers!"
    },
    {
      "id": "tech_54",
      "type": "match",
      "level": 3,
      "q": "Match the web development architectures with their descriptions:",
      "left": [
        "Frontend",
        "Backend",
        "API"
      ],
      "right": [
        "Database and server logic",
        "Communication bridge between applications",
        "User interface in the browser"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Frontend is visible; backend works behind the scenes.",
      "explanation": "Frontend: browser UI, Backend: server logic, API: communication bridge.",
      "fact": "Full-stack developers are skilled in both frontend and backend systems!"
    },
    {
      "id": "tech_55",
      "type": "puzzle",
      "level": 3,
      "q": "What is the output of a NAND gate if both of its inputs are 1?",
      "a": [
        "0",
        "1",
        "Error",
        "Undefined"
      ],
      "c": 0,
      "hint": "NAND gate is the inverse of an AND gate.",
      "explanation": "AND(1,1) = 1. NAND is NOT-AND, so it returns 0.",
      "fact": "NAND gates are universal gates; any logical function can be built using only NAND gates!"
    },
    {
      "id": "tech_56",
      "type": "scenario",
      "level": 3,
      "q": "An e-commerce website experiences a massive surge of visitors on Black Friday, causing the servers to slow down and crash. What technique should the network engineers implement to distribute the traffic across multiple backup servers?",
      "a": [
        "Data Encryption",
        "Load Balancing",
        "Database Indexing",
        "Code Compression"
      ],
      "c": 1,
      "hint": "You want to balance the incoming load.",
      "explanation": "Load balancing routes network traffic to multiple backend servers, preventing overloading.",
      "fact": "Cloud services scale dynamically by spawning new server instances during high traffic!"
    },
    {
      "id": "tech_57",
      "type": "mcq",
      "level": 3,
      "q": "In relational databases, what property ensures that a column contains completely unique values for each record?",
      "a": [
        "Foreign Key",
        "Primary Key",
        "Index Table",
        "Query Limit"
      ],
      "c": 1,
      "hint": "It uniquely identifies a database row.",
      "explanation": "A primary key enforces uniqueness and cannot contain null values.",
      "fact": "A table can have only one primary key, but multiple unique keys!"
    },
    {
      "id": "tech_58",
      "type": "tf",
      "level": 3,
      "q": "A relational database stores data in documents like JSON, rather than tables.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Think of SQL tables versus NoSQL documents.",
      "explanation": "Relational databases use tables. NoSQL databases (like MongoDB) store data in documents.",
      "fact": "MySQL is relational, while MongoDB is non-relational (NoSQL)!"
    },
    {
      "id": "tech_59",
      "type": "fib",
      "level": 3,
      "q": "In CSS, the selector used to target an element by its ID starts with the ___ symbol.",
      "c": "#",
      "hint": "It is also called the hashtag or pound key.",
      "explanation": "The hash character (#) targets ID selectors in CSS style files.",
      "fact": "Class selectors in CSS are targeted using a dot (.) prefix!"
    },
    {
      "id": "tech_60",
      "type": "match",
      "level": 3,
      "q": "Match these languages with their primary software use case:",
      "left": [
        "Python",
        "JavaScript",
        "SQL"
      ],
      "right": [
        "Managing databases",
        "Data science and AI scripts",
        "Interactive web scripts"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Python is major in AI; SQL is query-based.",
      "explanation": "Python is for AI/data, JavaScript for web interactivity, and SQL for databases.",
      "fact": "Python's syntax was designed to be highly readable, using English words instead of brackets!"
    },
    {
      "id": "tech_61",
      "type": "puzzle",
      "level": 3,
      "q": "What is the output of this Python code snippet: `list = [10, 20, 30]; print(list[1])`?",
      "a": [
        "10",
        "20",
        "30",
        "Error"
      ],
      "c": 1,
      "hint": "Remember Python list indices are zero-based.",
      "explanation": "Index 0 is 10, index 1 is 20.",
      "fact": "Negative indices in Python count from the end: `list[-1]` returns 30!"
    },
    {
      "id": "tech_62",
      "type": "scenario",
      "level": 3,
      "q": "You are building a login form for a bank website. How should the user passwords be stored in the database to prevent hackers from reading them in plain text if the database is breached?",
      "a": [
        "In an encrypted Excel file",
        "Hashed using a cryptographic function (like bcrypt)",
        "Written in backwards characters",
        "Compressed into a zip file"
      ],
      "c": 1,
      "hint": "Hashing is a one-way security transformation.",
      "explanation": "Cryptographic hashing turns passwords into unique strings that cannot be reversed.",
      "fact": "A salted hash includes random characters before hashing, blocking lookup table attacks!"
    },
    {
      "id": "tech_63",
      "type": "tf",
      "level": 3,
      "q": "Git is a centralized version control system.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Git gives every programmer a full copy of the repository history.",
      "explanation": "Git is a distributed version control system; developers have local repository copies.",
      "fact": "Centralized systems (like SVN) rely on a single central server, making it a single point of failure!"
    },
    {
      "id": "tech_64",
      "type": "fib",
      "level": 3,
      "q": "The unique physical address of a network interface card is called the ___ address.",
      "c": "mac",
      "hint": "Stands for Media Access Control.",
      "explanation": "MAC addresses are burned into network cards by manufacturers to identify hardware devices.",
      "fact": "IP addresses are logical and change, but MAC addresses are permanent to the device hardware!"
    },
    {
      "id": "tech_65",
      "type": "match",
      "level": 3,
      "q": "Match these types of coding bugs with their descriptions:",
      "left": [
        "Syntax Bug",
        "Runtime Bug",
        "Logic Bug"
      ],
      "right": [
        "Wrong output but no crash",
        "Typo violating language rules",
        "Crash during execution"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Syntax is spelling; runtime is a crash; logic is a calculation error.",
      "explanation": "Syntax: grammar/typo, Runtime: crash, Logic: incorrect output.",
      "fact": "Logic bugs are the hardest to debug because compilers cannot detect them!"
    },
    {
      "id": "tech_66",
      "type": "puzzle",
      "level": 3,
      "q": "Convert decimal number 12 to its binary equivalent.",
      "a": [
        "1010",
        "1100",
        "1110",
        "1001"
      ],
      "c": 1,
      "hint": "12 = 8 + 4. Place values: [8s, 4s, 2s, 1s].",
      "explanation": "8 + 4 = 12, so binary has 1 in the 8s and 4s places, and 0 in 2s and 1s places: 1100.",
      "fact": "Subnet masks in networks use binary patterns to segment groups of IP addresses!"
    },
    {
      "id": "tech_67",
      "type": "scenario",
      "level": 3,
      "q": "An online quiz app displays user results instantly. However, if two students click 'Submit' at the exact same millisecond, the database records only one score, overwriting the other. What condition occurred?",
      "a": [
        "Memory Leak",
        "Race Condition",
        "Buffer Overflow",
        "Recursion Error"
      ],
      "c": 1,
      "hint": "Multiple tasks are racing to modify the same resource.",
      "explanation": "A race condition occurs when concurrent threads access and modify shared data without synchronization.",
      "fact": "Race conditions can be prevented using database transactions or thread locking mechanisms!"
    },
    {
      "id": "tech_68",
      "type": "mcq",
      "level": 3,
      "q": "What does REST stand for in web API services?",
      "a": [
        "Representation State Transfer",
        "Resource Entry Script Task",
        "Remote Encryption System Tool",
        "Representational Security Task"
      ],
      "c": 0,
      "hint": "It defines a representational architectural style.",
      "explanation": "REST stands for Representational State Transfer, standardizing web service interfaces.",
      "fact": "REST APIs typically exchange data formatting payloads in JSON or XML!"
    },
    {
      "id": "tech_69",
      "type": "tf",
      "level": 3,
      "q": "HTTP is a stateful protocol that remembers previous requests by default.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Think about why websites need cookies.",
      "explanation": "HTTP is stateless; each request is independent. Cookies and sessions are used to maintain state.",
      "fact": "The HTTP protocol is the foundation of data exchange on the World Wide Web!"
    },
    {
      "id": "tech_70",
      "type": "fib",
      "level": 3,
      "q": "A function that solves a problem by calling itself is called a ___ function.",
      "c": "recursive",
      "hint": "Like looking into two parallel mirrors.",
      "explanation": "Recursion calls the current function repeatedly until it hits a base case.",
      "fact": "Fractals and directory tree traversals are natural candidates for recursive algorithms!"
    },
    {
      "id": "tech_71",
      "type": "match",
      "level": 3,
      "q": "Match these search algorithms with their time complexities:",
      "left": [
        "Linear Search",
        "Binary Search",
        "Hash Map Lookup"
      ],
      "right": [
        "O(1) average time",
        "O(n) time",
        "O(log n) time"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Binary search divides search space by half each step (log); hash map is direct (constant).",
      "explanation": "Linear: O(n), Binary: O(log n), Hash Map: O(1).",
      "fact": "Binary search requires the target array to be sorted before searching!"
    },
    {
      "id": "tech_72",
      "type": "puzzle",
      "level": 3,
      "q": "Solve the boolean expression: `(5 > 3) && (2 > 4)`.",
      "a": [
        "true",
        "false",
        "null",
        "undefined"
      ],
      "c": 1,
      "hint": "Both sides of the AND (&&) operator must be true.",
      "explanation": "5 > 3 is true, but 2 > 4 is false. True AND False returns false.",
      "fact": "Short-circuit evaluation stops checking as soon as the first operand of AND is false!"
    },
    {
      "id": "tech_73",
      "type": "scenario",
      "level": 3,
      "q": "You want to speed up database searches on a user table. Queries using the 'username' column are taking too long. What database optimization should you perform on that column?",
      "a": [
        "Encrypt the table",
        "Create an Index",
        "Defragment the hard disk",
        "Compress the database logs"
      ],
      "c": 1,
      "hint": "Indexes act like a book index to speed up lookups.",
      "explanation": "An index creates a sorted pointer list, cutting query time from linear scan O(n) to tree lookup O(log n).",
      "fact": "While indexes speed up read queries, they slow down write queries because index pointers must update!"
    },
    {
      "id": "tech_74",
      "type": "tf",
      "level": 3,
      "q": "Encrypting data guarantees that the data can never be modified by hackers.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Encryption hides the content (privacy), but doesn't block deletion or modifications.",
      "explanation": "Encryption ensures confidentiality. To detect modification, digital signatures and hashing are used.",
      "fact": "Decryption is the reverse process of turning ciphertext back into readable plaintext!"
    },
    {
      "id": "tech_75",
      "type": "fib",
      "level": 3,
      "q": "The protocol used to send email messages across servers is ___.",
      "c": "smtp",
      "hint": "Stands for Simple Mail Transfer Protocol.",
      "explanation": "SMTP handles outgoing mail delivery over TCP port 25 or 587.",
      "fact": "Receiving protocols are different, such as IMAP or POP3!"
    },
    {
      "id": "tech_76",
      "type": "mcq",
      "level": 4,
      "q": "What is the worst-case time complexity of the Binary Search algorithm?",
      "a": [
        "O(1)",
        "O(n)",
        "O(log n)",
        "O(n log n)"
      ],
      "c": 2,
      "hint": "It cuts the sorted search array in half each time.",
      "explanation": "Binary search repeatedly divides the search range, yielding logarithmic O(log n) time.",
      "fact": "For an array of 1 million sorted items, binary search takes at most 20 comparisons!"
    },
    {
      "id": "tech_77",
      "type": "tf",
      "level": 4,
      "q": "Docker containers run inside their own lightweight sandbox, sharing the host operating system kernel.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "This makes them much faster and lighter than virtual machines.",
      "explanation": "Docker virtualization shares the OS kernel, whereas VMs package separate operating systems.",
      "fact": "Docker was launched in 2013 and transformed modern cloud deployment pipelines!"
    },
    {
      "id": "tech_78",
      "type": "fib",
      "level": 4,
      "q": "The directory service protocol that resolves human-readable web domain names (like google.com) to machine IP addresses is ___.",
      "c": "dns",
      "hint": "Stands for Domain Name System.",
      "explanation": "DNS acts as the phonebook of the internet, mapping names to numeric IPs.",
      "fact": "DNS records are cached globally to speed up web address resolution times!"
    },
    {
      "id": "tech_79",
      "type": "match",
      "level": 4,
      "q": "Match these design patterns with their core architectures:",
      "left": [
        "Singleton",
        "Model-View-Controller",
        "Observer"
      ],
      "right": [
        "Separates data, user interface, and control flow",
        "Notifies dependent objects of state changes",
        "Restricts class instantiation to a single object"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Singleton means only one instance exists.",
      "explanation": "Singleton: single object, MVC: separates data/UI/control, Observer: state change notification.",
      "fact": "Design patterns are standard templates for solving recurring software design problems!"
    },
    {
      "id": "tech_80",
      "type": "puzzle",
      "level": 4,
      "q": "What is the average time complexity of the Bubble Sort algorithm?",
      "a": [
        "O(n)",
        "O(n log n)",
        "O(n²)",
        "O(2^n)"
      ],
      "c": 2,
      "hint": "It uses nested loops to compare adjacent elements.",
      "explanation": "Bubble sort compares every element with adjacent values, giving quadratic O(n²) complexity.",
      "fact": "Bubble sort is rarely used in production due to its poor quadratic performance!"
    },
    {
      "id": "tech_81",
      "type": "scenario",
      "level": 4,
      "q": "A high-performance gaming backend needs to read player positions millions of times per second. Reading from a traditional SQL database is too slow. What architecture change should you implement?",
      "a": [
        "Upgrade to a faster database hard drive",
        "Use a memory cache (like Redis) in front of the database",
        "Rewrite database queries in assembly language",
        "Partition the user table"
      ],
      "c": 1,
      "hint": "RAM read times are significantly faster than disk read times.",
      "explanation": "In-memory caches (Redis/Memcached) serve active data from RAM, bypassing slow disk queries.",
      "fact": "In-memory databases can perform read/write operations in microseconds!"
    },
    {
      "id": "tech_82",
      "type": "tf",
      "level": 4,
      "q": "Symmetric cryptography uses different keys for encryption and decryption.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Symmetric means same on both sides.",
      "explanation": "Symmetric encryption uses a single shared secret key. Asymmetric uses public and private keys.",
      "fact": "AES is a popular symmetric encryption standard, whereas RSA is asymmetric!"
    },
    {
      "id": "tech_83",
      "type": "mcq",
      "level": 4,
      "q": "What is the primary underlying data structure of Git to track project versions?",
      "a": [
        "Stack",
        "Directed Acyclic Graph (DAG)",
        "Binary Search Tree",
        "Linked List"
      ],
      "c": 1,
      "hint": "It features branches that merge but never loop back in time.",
      "explanation": "Git commits are tracked as nodes in a Directed Acyclic Graph (DAG) pointing to parent commits.",
      "fact": "Commits in Git are identified by cryptographic SHA-1 hashes of their content!"
    },
    {
      "id": "tech_84",
      "type": "fib",
      "level": 4,
      "q": "A lightweight execution unit within a single process that shares memory resources is a ___.",
      "c": "thread",
      "hint": "Think of multithreading.",
      "explanation": "Threads allow programs to run concurrent tasks within the same process context.",
      "fact": "Modern multi-core processors can execute many threads in parallel!"
    },
    {
      "id": "tech_85",
      "type": "match",
      "level": 4,
      "q": "Match these programming paradigms with their philosophies:",
      "left": [
        "Object-Oriented",
        "Functional",
        "Procedural"
      ],
      "right": [
        "Step-by-step sequential procedures",
        "Bundling data and methods into classes",
        "Pure functions avoiding mutable states"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "OOP uses classes; functional avoids changing states.",
      "explanation": "OOP: classes/objects, Functional: pure functions, Procedural: sequential steps.",
      "fact": "Many modern languages (like Python, Java, C++) support multiple paradigms!"
    },
    {
      "id": "tech_86",
      "type": "puzzle",
      "level": 4,
      "q": "Perform binary addition: 1010 + 0101.",
      "a": [
        "1010",
        "1111",
        "1001",
        "1100"
      ],
      "c": 1,
      "hint": "Add place values: 10 + 5 = 15.",
      "explanation": "1010 (10) + 0101 (5) = 1111 (15 in binary).",
      "fact": "Arithmetic Logic Units in CPUs perform addition using logic gates like XOR and AND!"
    },
    {
      "id": "tech_87",
      "type": "scenario",
      "level": 4,
      "q": "A website's server is flooded with millions of fake connection requests from compromised computers worldwide, preventing legitimate users from accessing it. What type of cyber attack is this?",
      "a": [
        "SQL Injection",
        "Distributed Denial of Service (DDoS)",
        "Cross-Site Scripting (XSS)",
        "Man-in-the-Middle (MitM)"
      ],
      "c": 1,
      "hint": "It is a denial of service distributed across many bots.",
      "explanation": "DDoS attacks saturate server bandwidth using botnets, causing outages.",
      "fact": "The largest DDoS attacks exceed 2 terabits per second of malicious traffic!"
    },
    {
      "id": "tech_88",
      "type": "tf",
      "level": 4,
      "q": "Recursion always uses stack memory to keep track of active function calls.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "The program call stack is utilized.",
      "explanation": "Each recursive call pushes a frame onto the program call stack. If too deep, it causes a stack overflow.",
      "fact": "Tail-call optimization in some compilers can compile recursion into loops, saving stack space!"
    },
    {
      "id": "tech_89",
      "type": "mcq",
      "level": 4,
      "q": "Which cryptographic algorithm is asymmetric, widely securing online data exchanges using a public-private key pair?",
      "a": [
        "AES",
        "DES",
        "RSA",
        "Blowfish"
      ],
      "c": 2,
      "hint": "Named after Rivest, Shamir, and Adleman.",
      "explanation": "RSA is an asymmetric cipher relying on the difficulty of factoring large prime numbers.",
      "fact": "RSA key lengths are typically 2048 or 4096 bits long!"
    },
    {
      "id": "tech_90",
      "type": "fib",
      "level": 4,
      "q": "The SQL keyword used to insert new rows of data into a database table is ___.",
      "c": "insert",
      "hint": "You want to insert records.",
      "explanation": "The INSERT INTO statement is used to add new database rows.",
      "fact": "To modify existing records, you use the UPDATE SQL command instead!"
    },
    {
      "id": "tech_91",
      "type": "match",
      "level": 4,
      "q": "Match the web vulnerabilities with their descriptions:",
      "left": [
        "SQL Injection",
        "Cross-Site Scripting (XSS)",
        "Cross-Site Request Forgery"
      ],
      "right": [
        "Malicious browser script execution",
        "Unwanted authenticated commands",
        "Malicious SQL commands in inputs"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "SQL Injection attacks database parameters.",
      "explanation": "SQLi: query manipulation, XSS: browser script execution, CSRF: unauthorized commands.",
      "fact": "Sanitizing user inputs and using parameterized queries blocks SQL injection attacks!"
    },
    {
      "id": "tech_92",
      "type": "puzzle",
      "level": 4,
      "q": "Complete the MVC pattern: Model, View, ___.",
      "a": [
        "Routing",
        "Controller",
        "Service",
        "Database"
      ],
      "c": 1,
      "hint": "It handles the business logic and coordinates the other two.",
      "explanation": "Model stores data, View displays UI, and Controller translates user input into updates.",
      "fact": "The MVC architecture decouples backend data processing from frontend layouts!"
    },
    {
      "id": "tech_93",
      "type": "scenario",
      "level": 4,
      "q": "An application is running out of memory. Over time, memory consumption increases until the app crashes. You notice that temporary variables are never being cleared. What bug is this?",
      "a": [
        "Race Condition",
        "Memory Leak",
        "Buffer Overflow",
        "Null Pointer Dereference"
      ],
      "c": 1,
      "hint": "Memory is leaking away because allocated space is never freed.",
      "explanation": "A memory leak occurs when a program fails to release discarded memory allocation.",
      "fact": "Languages like Java and JavaScript use automatic Garbage Collectors to help prevent memory leaks!"
    },
    {
      "id": "tech_94",
      "type": "tf",
      "level": 4,
      "q": "JSON stands for JavaScript Object Notation.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "It is a popular text-based data format.",
      "explanation": "JSON is a language-independent text format for representing structured data.",
      "fact": "JSON is widely preferred over XML because of its simpler and lighter syntax!"
    },
    {
      "id": "tech_95",
      "type": "fib",
      "level": 4,
      "q": "The software component that acts as a bridge between relational database tables and object-oriented code is called an ___.",
      "c": "orm",
      "hint": "Stands for Object-Relational Mapping (or Mapper).",
      "explanation": "An ORM maps database rows to programming language objects.",
      "fact": "Popular ORMs include Hibernate (Java), SQLAlchemy (Python), and Sequelize (Node.js)!"
    },
    {
      "id": "tech_96",
      "type": "match",
      "level": 4,
      "q": "Match these sorting algorithms with their average-case time complexities:",
      "left": [
        "Merge Sort",
        "Quick Sort",
        "Insertion Sort"
      ],
      "right": [
        "O(n log n) (consistent)",
        "O(n²) time",
        "O(n log n) average (can degrade)"
      ],
      "c": [
        0,
        2,
        1
      ],
      "hint": "Merge sort guarantees O(n log n); quick sort is average O(n log n) but worst-case O(n²).",
      "explanation": "Merge Sort: O(n log n) consistent, Quick Sort: O(n log n) average, Insertion Sort: O(n²).",
      "fact": "Merge sort is stable and uses a divide-and-conquer strategy!"
    },
    {
      "id": "tech_97",
      "type": "puzzle",
      "level": 4,
      "q": "Solve the binary math: What is the decimal representation of binary 11011?",
      "a": [
        "11",
        "27",
        "23",
        "31"
      ],
      "c": 1,
      "hint": "11011 = 16 + 8 + 0 + 2 + 1.",
      "explanation": "16 + 8 + 2 + 1 = 27.",
      "fact": "Binary values can be converted to Hexadecimal (base-16) easily by grouping bits into fours!"
    },
    {
      "id": "tech_98",
      "type": "scenario",
      "level": 4,
      "q": "A system database is deadlocked. Thread A holds lock 1 and waits for lock 2. Thread B holds lock 2 and waits for lock 1. How can the database engine resolve this deadlock?",
      "a": [
        "Let them wait indefinitely",
        "Kill one of the threads and roll back its transaction",
        "Add more database memory",
        "Encrypt the database"
      ],
      "c": 1,
      "hint": "To break the cycle, one thread must release its hold.",
      "explanation": "Database engines resolve deadlocks by terminating one transaction (victim), rolling it back.",
      "fact": "Deadlocks can be avoided by acquiring locks in a strict, consistent order!"
    },
    {
      "id": "tech_99",
      "type": "tf",
      "level": 4,
      "q": "CSS Grid is a 2D layout system, while Flexbox is a 1D layout system.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Grid manages rows and columns together; Flexbox manages them one line at a time.",
      "explanation": "CSS Grid handles two dimensions, while Flexbox aligns items along a single axis.",
      "fact": "Combining CSS Grid and Flexbox is standard practice for modern web design!"
    },
    {
      "id": "tech_100",
      "type": "fib",
      "level": 4,
      "q": "The process of converting a data structure or object into a byte stream for storage or transmission is called ___.",
      "c": "serialization",
      "hint": "Also known as marshalling or deflating.",
      "explanation": "Serialization packs runtime objects into a transmittable format (like JSON or binary).",
      "fact": "The reverse process of recreating objects from byte streams is called deserialization!"
    }
  ],
  "engineering": [
    {
      "id": "eng_1",
      "type": "mcq",
      "level": 1,
      "q": "Which shape is strongest and most commonly used to build bridges and truss structures?",
      "a": [
        "Square",
        "Circle",
        "Triangle",
        "Rectangle"
      ],
      "c": 2,
      "hint": "It cannot be deformed without changing the length of its sides.",
      "explanation": "A triangle is the only rigid polygon, distributing forces evenly along its sides.",
      "fact": "Truss bridges use interlocking triangles to support heavy train loads!"
    },
    {
      "id": "eng_2",
      "type": "tf",
      "level": 1,
      "q": "A ramp is a simple machine called an inclined plane.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "It helps move heavy loads upward with less force.",
      "explanation": "An inclined plane reduces the effort force needed by increasing the distance traveled.",
      "fact": "The ancient Egyptians used massive inclined planes to lift heavy stones for the Pyramids!"
    },
    {
      "id": "eng_3",
      "type": "fib",
      "level": 1,
      "q": "A screwdriver is an example of a simple machine consisting of a wheel and ___.",
      "c": "axle",
      "hint": "It has a central shaft locked to a wheel.",
      "explanation": "Turning the larger handle (wheel) rotates the smaller shaft (axle) with greater force.",
      "fact": "The steering wheel of a car is another common wheel-and-axle system!"
    },
    {
      "id": "eng_4",
      "type": "match",
      "level": 1,
      "q": "Match these simple machines with their real-world examples:",
      "left": [
        "Lever",
        "Pulley",
        "Inclined Plane"
      ],
      "right": [
        "Ramp",
        "Seesaw",
        "Flagpole hoist"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Seesaw pivots on a point (fulcrum); flagpole lifts flags using ropes.",
      "explanation": "Lever is a seesaw, pulley is a flagpole hoist, and inclined plane is a ramp.",
      "fact": "A complex machine is just a combination of two or more simple machines!"
    },
    {
      "id": "eng_5",
      "type": "puzzle",
      "level": 1,
      "q": "Unscramble this engineering term for a physical crossing structure: R B E D I G",
      "a": [
        "Bridge",
        "Building",
        "Beam",
        "Bracket"
      ],
      "c": 0,
      "hint": "It spans across rivers or valleys.",
      "explanation": "A bridge is a structure built to span physical obstacles.",
      "fact": "The world's longest bridge is the Danyang-Kunshan Grand Canal in China, stretching 164 kilometers!"
    },
    {
      "id": "eng_6",
      "type": "scenario",
      "level": 1,
      "q": "You are building a toy tower out of wooden blocks. It keeps tipping over. What engineering change should you make to increase its stability?",
      "a": [
        "Make the top heavier",
        "Widen the base and lower the center of gravity",
        "Make it taller",
        "Use round blocks at the bottom"
      ],
      "c": 1,
      "hint": "Stable structures have a wide base and low weight distribution.",
      "explanation": "A wider base and lower center of gravity prevent rotational tipping forces.",
      "fact": "The Pyramids are highly stable because of their wide square bases and low centers of gravity!"
    },
    {
      "id": "eng_7",
      "type": "mcq",
      "level": 1,
      "q": "What type of engineer is responsible for designing airplanes, helicopters, and space rockets?",
      "a": [
        "Civil Engineer",
        "Aerospace Engineer",
        "Chemical Engineer",
        "Software Engineer"
      ],
      "c": 1,
      "hint": "Aero relates to air, space to outer space.",
      "explanation": "Aerospace engineers design flight vehicles for Earth and space.",
      "fact": "Aerospace engineering is divided into aeronautics (within atmosphere) and astronautics (in space)!"
    },
    {
      "id": "eng_8",
      "type": "tf",
      "level": 1,
      "q": "Copper is an excellent electrical conductor, which is why it is used in household wiring.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Electrical conductors allow currents to flow easily.",
      "explanation": "Copper has high electrical conductivity and is ductile (can be drawn into wires).",
      "fact": "Silver is a better conductor than copper, but it is too expensive for common wiring!"
    },
    {
      "id": "eng_9",
      "type": "fib",
      "level": 1,
      "q": "The first step of the Engineering Design Process is to define the ___.",
      "c": "problem",
      "hint": "You must know what you are trying to solve before starting.",
      "explanation": "Defining the problem outlines constraints, goals, and user requirements.",
      "fact": "Engineers spend up to 30% of their project time just clarifying the problem scope!"
    },
    {
      "id": "eng_10",
      "type": "match",
      "level": 1,
      "q": "Match the engineering materials with their primary structural uses:",
      "left": [
        "Steel",
        "Concrete",
        "Copper"
      ],
      "right": [
        "Foundation and columns",
        "Bridge trusses and beams",
        "Electrical wires"
      ],
      "c": [
        1,
        0,
        2
      ],
      "hint": "Steel holds pulling forces; concrete holds heavy weight.",
      "explanation": "Steel is for beams, concrete for foundations/columns, and copper for wiring.",
      "fact": "Concrete is the most consumed man-made material on Earth, second only to water!"
    },
    {
      "id": "eng_11",
      "type": "puzzle",
      "level": 1,
      "q": "Complete the steps of the engineering cycle: Ask, Imagine, Plan, Create, ___.",
      "a": [
        "Abandon",
        "Improve",
        "Sell",
        "Pave"
      ],
      "c": 1,
      "hint": "Engineers always test their design and make it better.",
      "explanation": "The engineering loop iterates by improving designs after testing.",
      "fact": "James Dyson created over 5,000 prototypes before perfecting his bagless vacuum!"
    },
    {
      "id": "eng_12",
      "type": "scenario",
      "level": 1,
      "q": "During heavy rains, soil keeps sliding down a slope behind your house. What simple engineering solution can hold the soil back?",
      "a": [
        "Watering it more",
        "Building a retaining wall with drainage holes",
        "Paving it with plastic wrap",
        "Digging a deep hole at the top"
      ],
      "c": 1,
      "hint": "You need a physical barrier that lets water exit but holds dirt.",
      "explanation": "Retaining walls resist lateral soil pressure; drainage holes prevent hydrostatic water pressure buildup.",
      "fact": "Ancient agricultural terraces are early examples of retaining walls!"
    },
    {
      "id": "eng_13",
      "type": "mcq",
      "level": 1,
      "q": "What simple machine consists of a wheel with a groove and a rope to lift heavy objects?",
      "a": [
        "Lever",
        "Pulley",
        "Screw",
        "Wedge"
      ],
      "c": 1,
      "hint": "It is used on flagpoles and cranes.",
      "explanation": "A pulley redirects the pulling force, allowing you to lift loads by pulling down.",
      "fact": "Using multiple pulleys (block and tackle) multiplies your pulling force, making heavy weights light!"
    },
    {
      "id": "eng_14",
      "type": "tf",
      "level": 1,
      "q": "Rubber is a good conductor of electricity.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Rubber is wrapped around copper wires for safety.",
      "explanation": "Rubber is an electrical insulator, resisting the flow of electrical charge.",
      "fact": "Electricians wear thick rubber gloves to isolate themselves from high-voltage circuits!"
    },
    {
      "id": "eng_15",
      "type": "fib",
      "level": 1,
      "q": "A scaled model or preliminary version of a design built for testing is called a ___.",
      "c": "prototype",
      "hint": "Starts with 'proto'.",
      "explanation": "Prototypes allow physical validation of theories and calculations.",
      "fact": "Modern engineers build digital prototypes using 3D simulation software!"
    },
    {
      "id": "eng_16",
      "type": "match",
      "level": 1,
      "q": "Match these mechanical components with their descriptions:",
      "left": [
        "Gear",
        "Shaft",
        "Bearing"
      ],
      "right": [
        "Rotating rod to transmit power",
        "Tooth wheel to change speed",
        "Reduces friction in rotating joints"
      ],
      "c": [
        1,
        0,
        2
      ],
      "hint": "Gears have interlocking teeth; shafts are long rods.",
      "explanation": "Gear: toothed wheel, Shaft: rotating rod, Bearing: friction reducer.",
      "fact": "Ball bearings use tiny metal spheres to convert sliding friction into rolling friction!"
    },
    {
      "id": "eng_17",
      "type": "puzzle",
      "level": 1,
      "q": "Unscramble this mechanical device name: A E R G",
      "a": [
        "Gear",
        "Grip",
        "Gate",
        "Gauge"
      ],
      "c": 0,
      "hint": "It has teeth that interlock with another wheel.",
      "explanation": "A gear is a rotating machine part having cut teeth.",
      "fact": "The oldest gears were found in China and date back to the 4th century BC!"
    },
    {
      "id": "eng_18",
      "type": "scenario",
      "level": 1,
      "q": "You are designing a playground slide. What material property is most important for the slide's surface?",
      "a": [
        "High Friction",
        "Low Friction",
        "Thermal Conductivity",
        "Flexibility"
      ],
      "c": 1,
      "hint": "Children need to slide down smoothly.",
      "explanation": "Low friction allows children to slide easily without sticking or generating heat.",
      "fact": "Slides are often made of plastic or stainless steel to minimize kinetic friction!"
    },
    {
      "id": "eng_19",
      "type": "mcq",
      "level": 1,
      "q": "What is the primary vertical load-supporting member of a building structure?",
      "a": [
        "Beam",
        "Column",
        "Truss",
        "Joist"
      ],
      "c": 1,
      "hint": "They stand straight up, supporting floors above.",
      "explanation": "Columns carry compressive loads downwards to the foundations.",
      "fact": "The ancient Greeks designed iconic columns like the Doric, Ionic, and Corinthian styles!"
    },
    {
      "id": "eng_20",
      "type": "tf",
      "level": 1,
      "q": "Biomimicry is the design of materials and systems modeled on biological entities and processes.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Bio means life, mimicry means copying.",
      "explanation": "Engineers copy nature's designs (like hook-and-loop fasteners inspired by burrs).",
      "fact": "The nose cone of Japan's bullet train was modeled after the beak of a kingfisher bird to reduce noise!"
    },
    {
      "id": "eng_21",
      "type": "fib",
      "level": 1,
      "q": "The vertical support pillars of a bridge are called ___.",
      "c": "piers",
      "hint": "They hold up the bridge spans above water.",
      "explanation": "Bridge piers transmit vertical loads to the riverbed or ground foundations.",
      "fact": "Piers must be streamlined to prevent water currents from eroding their bases!"
    },
    {
      "id": "eng_22",
      "type": "match",
      "level": 1,
      "q": "Match the engineering disciplines with their study objects:",
      "left": [
        "Mechanical",
        "Civil",
        "Electrical"
      ],
      "right": [
        "Bridges, dams, and roads",
        "Motors, gears, and thermodynamics",
        "Generators, circuits, and grids"
      ],
      "c": [
        1,
        0,
        2
      ],
      "hint": "Civil relates to public structures; mechanical to moving machines.",
      "explanation": "Mechanical is motors/gears, Civil is bridges/dams, and Electrical is circuits/grids.",
      "fact": "Civil engineering is the oldest engineering discipline after military engineering!"
    },
    {
      "id": "eng_23",
      "type": "puzzle",
      "level": 1,
      "q": "Solve the riddle: I convert electrical energy into mechanical movement. What device am I?",
      "a": [
        "Generator",
        "Motor",
        "Resistor",
        "Transformer"
      ],
      "c": 1,
      "hint": "Think of what spins a fan when electricity is turned on.",
      "explanation": "An electric motor uses electromagnetism to generate rotation.",
      "fact": "An electric generator does the exact opposite: it turns mechanical rotation into electricity!"
    },
    {
      "id": "eng_24",
      "type": "scenario",
      "level": 1,
      "q": "A solar panel system is failing to charge batteries during winter. What engineering adjustment can maximize the sunlight collected?",
      "a": [
        "Tilt the panels to match the lower winter sun angle",
        "Paint the panels white",
        "Cool the panels with ice",
        "Cover the panels with glass"
      ],
      "c": 0,
      "hint": "Sunlight should strike panels perpendicular to their surface.",
      "explanation": "Adjusting tilt angles compensates for the sun's lower trajectory in winter.",
      "fact": "Solar trackers automatically rotate panels to follow the sun across the sky!"
    },
    {
      "id": "eng_25",
      "type": "tf",
      "level": 1,
      "q": "Engineers only build final products and never make models or drawings.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Drawings and blueprints are crucial planning steps.",
      "explanation": "Engineers rely heavily on blueprints, computer models, and prototypes before building.",
      "fact": "Drafting is the graphic language of engineering!"
    },
    {
      "id": "eng_26",
      "type": "mcq",
      "level": 2,
      "q": "What is mechanical advantage?",
      "a": [
        "The ratio of output force to input force",
        "The speed of a motor",
        "The weight of a machine",
        "The electricity consumed"
      ],
      "c": 0,
      "hint": "It measures the force amplification achieved by a tool.",
      "explanation": "Mechanical advantage amplifies effort force, making work easier.",
      "fact": "A crowbar has high mechanical advantage, letting you lift heavy rocks easily!"
    },
    {
      "id": "eng_27",
      "type": "tf",
      "level": 2,
      "q": "Tension is a force that pulls or stretches a material apart.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Think of a rope in a tug-of-war game.",
      "explanation": "Tension acts along the length of a medium, pulling outward.",
      "fact": "Suspension bridge cables are held under massive tension forces!"
    },
    {
      "id": "eng_28",
      "type": "fib",
      "level": 2,
      "q": "A closed loop circuit that has only one path for electrical current to flow is a ___ circuit.",
      "c": "series",
      "hint": "The components are connected end-to-end.",
      "explanation": "In a series circuit, current remains constant through all components.",
      "fact": "If one bulb breaks in a series string of lights, the whole string goes dark!"
    },
    {
      "id": "eng_29",
      "type": "match",
      "level": 2,
      "q": "Match these electronics components with their schematic behaviors:",
      "left": [
        "Resistor",
        "Capacitor",
        "Diode"
      ],
      "right": [
        "Allows current in one direction only",
        "Opposes the flow of current",
        "Stores electrical charge temporarily"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Diode acts as a one-way gate; resistor restricts current.",
      "explanation": "Resistor opposes flow, Capacitor stores charge, Diode allows one-way flow.",
      "fact": "LEDs are a special type of diode that emit light when current flows!"
    },
    {
      "id": "eng_30",
      "type": "puzzle",
      "level": 2,
      "q": "Calculate the mechanical advantage of a lever if the effort arm is 6 meters and the load arm is 2 meters.",
      "a": [
        "3",
        "12",
        "4",
        "0.33"
      ],
      "c": 0,
      "hint": "MA = Effort Arm Length / Load Arm Length.",
      "explanation": "MA = 6 / 2 = 3.",
      "fact": "Archimedes famously said: 'Give me a lever long enough, and I shall move the world'!"
    },
    {
      "id": "eng_31",
      "type": "scenario",
      "level": 2,
      "q": "You are designing an electric toy. To prevent the battery from overheating and starting a fire if a short circuit occurs, what safety component must you include?",
      "a": [
        "A larger switch",
        "A fuse or circuit breaker",
        "A thicker plastic casing",
        "A capacitor"
      ],
      "c": 1,
      "hint": "It breaks the circuit when current exceeds safe limits.",
      "explanation": "Fuses contain a thin wire that melts when current is too high, safely breaking the circuit.",
      "fact": "Modern houses use magnetic circuit breakers that can be reset, rather than fuses!"
    },
    {
      "id": "eng_32",
      "type": "mcq",
      "level": 2,
      "q": "What does CAD stand for in design and drafting?",
      "a": [
        "Computer Aided Design",
        "Calculated Assembly Draft",
        "Core Assembly Drawing",
        "Creative Architecture Draft"
      ],
      "c": 0,
      "hint": "It uses software to create 2D/3D blueprints.",
      "explanation": "CAD software replaces hand drafting with digital modeling.",
      "fact": "CAD models can be exported directly to 3D printers and CNC machines!"
    },
    {
      "id": "eng_33",
      "type": "tf",
      "level": 2,
      "q": "A truss structure is a framework composed of triangular units.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Think of bridge skeletons.",
      "explanation": "Trusses use triangles because they maintain shape under load.",
      "fact": "Roof rafters are designed as trusses to bear heavy snow loads!"
    },
    {
      "id": "eng_34",
      "type": "fib",
      "level": 2,
      "q": "The force that resists the sliding motion of two surfaces in contact is ___.",
      "c": "friction",
      "hint": "It generates heat and slows things down.",
      "explanation": "Friction converts mechanical kinetic energy into thermal energy.",
      "fact": "Automobile brakes use high-friction pads to squeeze rotors and stop the car!"
    },
    {
      "id": "eng_35",
      "type": "match",
      "level": 2,
      "q": "Match these material mechanical properties with their definitions:",
      "left": [
        "Tensile Strength",
        "Compressive Strength",
        "Ductility"
      ],
      "right": [
        "Ability to be drawn into wires",
        "Resistance to pulling forces",
        "Resistance to crushing forces"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Concrete has high compressive strength; copper is ductile.",
      "explanation": "Tensile: resists pulling, Compressive: resists crushing, Ductility: drawn into wires.",
      "fact": "Spider silk has a higher tensile strength than high-grade steel of equal thickness!"
    },
    {
      "id": "eng_36",
      "type": "puzzle",
      "level": 2,
      "q": "Gear A (20 teeth) drives Gear B (40 teeth). How many times must Gear A rotate to spin Gear B exactly once?",
      "a": [
        "1 time",
        "2 times",
        "4 times",
        "0.5 times"
      ],
      "c": 1,
      "hint": "Gear ratio = Teeth of Driven / Teeth of Driver.",
      "explanation": "Ratio = 40 / 20 = 2. Gear A must turn twice.",
      "fact": "Gears with different sizes are used to trade speed for torque (rotational force)!"
    },
    {
      "id": "eng_37",
      "type": "scenario",
      "level": 2,
      "q": "You are choosing a material for the handle of a metal frying pan. What property is most critical for the handle material?",
      "a": [
        "High Thermal Conductivity",
        "Low Thermal Conductivity",
        "High Electrical Conductivity",
        "Elasticity"
      ],
      "c": 1,
      "hint": "You don't want heat to travel to your hand.",
      "explanation": "Low thermal conductivity (insulators like wood or plastic) keeps the handle cool.",
      "fact": "Metals have high thermal conductivity because of their free-flowing electrons!"
    },
    {
      "id": "eng_38",
      "type": "mcq",
      "level": 2,
      "q": "Which law states that electrical current is proportional to voltage and inversely proportional to resistance (I = V/R)?",
      "a": [
        "Newton's Law",
        "Ohm's Law",
        "Faraday's Law",
        "Boyle's Law"
      ],
      "c": 1,
      "hint": "V = I × R.",
      "explanation": "Ohm's Law defines relationship between voltage, current, and resistance.",
      "fact": "Ohm's Law is named after German physicist Georg Ohm, published in 1827!"
    },
    {
      "id": "eng_39",
      "type": "tf",
      "level": 2,
      "q": "A parallel circuit has only one pathway for current to flow.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Think of parallel streets side-by-side.",
      "explanation": "Parallel circuits branch out, providing multiple independent paths.",
      "fact": "Household electrical outlets are wired in parallel, so appliances can run independently!"
    },
    {
      "id": "eng_40",
      "type": "fib",
      "level": 2,
      "q": "The rate at which work is done or energy is consumed is called ___.",
      "c": "power",
      "hint": "Measured in Watts.",
      "explanation": "Power = Work / Time. A watt is one joule per second.",
      "fact": "Horsepower is a unit of power, originally defined by James Watt to compare steam engines to horses!"
    },
    {
      "id": "eng_41",
      "type": "match",
      "level": 2,
      "q": "Match these engine components with their tasks:",
      "left": [
        "Piston",
        "Crankshaft",
        "Spark Plug"
      ],
      "right": [
        "Ignites air-fuel mixture",
        "Compresses gas in cylinder",
        "Converts linear motion to rotation"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Crankshaft turns up-down motion into rotation.",
      "explanation": "Piston compresses gas, crankshaft converts motion, spark plug ignites fuel.",
      "fact": "Internal combustion engines power most cars by converting heat into mechanical work!"
    },
    {
      "id": "eng_42",
      "type": "puzzle",
      "level": 2,
      "q": "Find the total resistance of two 10-ohm resistors connected in series.",
      "a": [
        "5 ohms",
        "10 ohms",
        "20 ohms",
        "100 ohms"
      ],
      "c": 2,
      "hint": "In series, total resistance is the sum of individual resistances.",
      "explanation": "R_total = R1 + R2 = 10 + 10 = 20 ohms.",
      "fact": "Adding more resistors in series increases total resistance and reduces current!"
    },
    {
      "id": "eng_43",
      "type": "scenario",
      "level": 2,
      "q": "You are designing a hand-crank emergency flashlight. It needs to generate electricity from the rotation of the crank. What electromagnetic component must be inside?",
      "a": [
        "A resistor",
        "A generator/dynamo",
        "A capacitor",
        "A heating coil"
      ],
      "c": 1,
      "hint": "It converts mechanical rotation into electric current using coils and magnets.",
      "explanation": "A generator/dynamo spins a coil inside a magnetic field to induce electrical current.",
      "fact": "Generators operate on Michael Faraday's principle of electromagnetic induction!"
    },
    {
      "id": "eng_44",
      "type": "tf",
      "level": 2,
      "q": "Concrete is very strong when pulled (tension) but crumbles easily when compressed.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Think of columns holding heavy buildings.",
      "explanation": "Concrete has high compressive strength but low tensile strength.",
      "fact": "Concrete is reinforced with steel rods to add tensile strength!"
    },
    {
      "id": "eng_45",
      "type": "mcq",
      "level": 2,
      "q": "Which simple machine consists of a double-sided inclined plane used to split objects?",
      "a": [
        "Screw",
        "Wedge",
        "Lever",
        "Pulley"
      ],
      "c": 1,
      "hint": "An axe head or a doorstop are examples.",
      "explanation": "A wedge redirects forward force into perpendicular splitting forces.",
      "fact": "Your front teeth act as wedges when you bite into an apple!"
    },
    {
      "id": "eng_46",
      "type": "fib",
      "level": 2,
      "q": "A material that does not allow electricity or heat to pass through easily is called an ___.",
      "c": "insulator",
      "hint": "Opposite of conductor.",
      "explanation": "Insulators hold valence electrons tightly, resisting flow.",
      "fact": "Air is actually a very good thermal insulator, which is why double-pane windows work!"
    },
    {
      "id": "eng_47",
      "type": "match",
      "level": 2,
      "q": "Match these drawing views with their definitions:",
      "left": [
        "Orthographic",
        "Isometric",
        "Perspective"
      ],
      "right": [
        "2D projection views from top, front, side",
        "3D view with parallel lines at 30° angles",
        "3D view with lines converging to vanishing points"
      ],
      "c": [
        0,
        1,
        2
      ],
      "hint": "Orthographic is flat 2D; perspective mimics human vision.",
      "explanation": "Orthographic: 2D projections, Isometric: 30° parallel lines, Perspective: vanishing lines.",
      "fact": "Engineering drawings are standardized globally using ISO rules so anyone can read them!"
    },
    {
      "id": "eng_48",
      "type": "puzzle",
      "level": 2,
      "q": "Find the total resistance of two 10-ohm resistors connected in parallel.",
      "a": [
        "5 ohms",
        "10 ohms",
        "20 ohms",
        "100 ohms"
      ],
      "c": 0,
      "hint": "For parallel resistors, 1/R_total = 1/R1 + 1/R2.",
      "explanation": "1/R_total = 1/10 + 1/10 = 2/10 = 1/5. R_total = 5 ohms.",
      "fact": "Connecting resistors in parallel reduces total resistance below the smallest resistor!"
    },
    {
      "id": "eng_49",
      "type": "scenario",
      "level": 2,
      "q": "You are selecting a material for a diving board. It must bend under weight but return to its original shape without cracking. What property is required?",
      "a": [
        "Brittleness",
        "Elasticity",
        "Hardness",
        "Plasticity"
      ],
      "c": 1,
      "hint": "It must recover its shape after loading.",
      "explanation": "Elasticity is the ability of a material to deform under load and restore its shape.",
      "fact": "Rubber and spring steel have high elastic limits!"
    },
    {
      "id": "eng_50",
      "type": "tf",
      "level": 2,
      "q": "Kinetic energy is the energy stored inside an object due to its height.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Height stores potential energy; motion is kinetic.",
      "explanation": "Kinetic energy is the energy of motion. Potential energy is stored energy.",
      "fact": "Kinetic energy equals 0.5 × Mass × Velocity squared!"
    },
    {
      "id": "eng_51",
      "type": "mcq",
      "level": 3,
      "q": "What is structural stress?",
      "a": [
        "The weight of the building",
        "Force applied per unit area",
        "The deflection of a beam",
        "The temperature of steel"
      ],
      "c": 1,
      "hint": "Calculated as Stress = Force / Area.",
      "explanation": "Stress measures internal resistive forces distributed within a material.",
      "fact": "High stress concentrations occur near sharp corners, which is why airplane windows are rounded!"
    },
    {
      "id": "eng_52",
      "type": "tf",
      "level": 3,
      "q": "A cantilever is a beam supported at only one end.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Think of balconies or diving boards.",
      "explanation": "Cantilevers project outwards, anchored only on one side.",
      "fact": "The famous Fallingwater house by Frank Lloyd Wright features dramatic concrete cantilevers!"
    },
    {
      "id": "eng_53",
      "type": "fib",
      "level": 3,
      "q": "The ratio of stress to strain in the elastic region of a material is called Young's ___.",
      "c": "modulus",
      "hint": "Also known as modulus of elasticity.",
      "explanation": "Young's modulus measures the stiffness of a solid material.",
      "fact": "Steel has a high Young's modulus (approx 200 GPa), meaning it is very stiff!"
    },
    {
      "id": "eng_54",
      "type": "match",
      "level": 3,
      "q": "Match these thermodynamic heat transfer methods with their mechanisms:",
      "left": [
        "Conduction",
        "Convection",
        "Radiation"
      ],
      "right": [
        "Transfer through fluid motion",
        "Transfer through electromagnetic waves",
        "Direct molecular contact"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Conduction needs touching; radiation travels through space.",
      "explanation": "Conduction: direct contact, Convection: fluid currents, Radiation: infrared waves.",
      "fact": "Sunlight reaches Earth solely through radiation because space is a vacuum!"
    },
    {
      "id": "eng_55",
      "type": "puzzle",
      "level": 3,
      "q": "A driver gear has 10 teeth and turns at 100 RPM. The driven gear has 50 teeth. What is the output rotation speed?",
      "a": [
        "500 RPM",
        "20 RPM",
        "50 RPM",
        "10 RPM"
      ],
      "c": 1,
      "hint": "Output Speed = Input Speed × (Driver Teeth / Driven Teeth).",
      "explanation": "Output Speed = 100 × (10 / 50) = 20 RPM.",
      "fact": "A larger driven gear reduces speed but multiplies output torque!"
    },
    {
      "id": "eng_56",
      "type": "scenario",
      "level": 3,
      "q": "You are designing a long wooden shelf to hold heavy books. The shelf is bending too much in the middle. What modification will reduce bending (deflection) the most without adding central pillars?",
      "a": [
        "Use a wider shelf",
        "Use a thicker shelf",
        "Paint the shelf",
        "Use longer supports"
      ],
      "c": 1,
      "hint": "Stiffness against bending depends on thickness cubed.",
      "explanation": "Increasing thickness increases the moment of inertia exponentially, resisting bending.",
      "fact": "I-beams use thick top and bottom flanges to resist bending stress efficiently!"
    },
    {
      "id": "eng_57",
      "type": "mcq",
      "level": 3,
      "q": "What is the SI unit of electrical capacitance?",
      "a": [
        "Ohm",
        "Henry",
        "Farad",
        "Tesla"
      ],
      "c": 2,
      "hint": "Named after Michael Faraday.",
      "explanation": "The Farad measures the ability of a capacitor to store charge.",
      "fact": "One Farad is a very large capacitance; most electronics use microfarads (µF)!"
    },
    {
      "id": "eng_58",
      "type": "tf",
      "level": 3,
      "q": "Hydraulic systems transmit power using compressed air.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Air is pneumatic; fluids are hydraulic.",
      "explanation": "Hydraulics use incompressible liquids (oil/water); pneumatics use compressed gases.",
      "fact": "Hydraulic systems can transmit massive forces because liquids do not compress!"
    },
    {
      "id": "eng_59",
      "type": "fib",
      "level": 3,
      "q": "The point on a stress-strain curve where a material transitions from elastic (temporary) to plastic (permanent) deformation is the ___ point.",
      "c": "yield",
      "hint": "It is when the material 'yields' to the force.",
      "explanation": "Exceeding the yield point causes permanent molecular sliding and deformation.",
      "fact": "Springs are designed to operate safely below their yield point!"
    },
    {
      "id": "eng_60",
      "type": "match",
      "level": 3,
      "q": "Match these sensors with the physical quantities they measure:",
      "left": [
        "Photoresistor",
        "Thermistor",
        "Ultrasonic sensor"
      ],
      "right": [
        "Temperature",
        "Distance / Obstacles",
        "Light intensity"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Photo relates to light; thermal relates to heat.",
      "explanation": "Photoresistor: light, Thermistor: temperature, Ultrasonic: distance.",
      "fact": "Ultrasonic sensors mimic bats by emitting high-frequency sound waves and timing the echo!"
    },
    {
      "id": "eng_61",
      "type": "puzzle",
      "level": 3,
      "q": "A beam experiences a force of 1000 Newtons distributed over a cross-sectional area of 4 square meters. What is the structural stress?",
      "a": [
        "4000 N/m²",
        "250 N/m²",
        "1000 N/m²",
        "0.004 N/m²"
      ],
      "c": 1,
      "hint": "Stress = Force / Area.",
      "explanation": "Stress = 1000 N / 4 m² = 250 N/m².",
      "fact": "N/m² is also known as Pascal (Pa), the SI unit of pressure and stress!"
    },
    {
      "id": "eng_62",
      "type": "scenario",
      "level": 3,
      "q": "You are designing a solar thermal collector for a hot water system. To capture the maximum heat from sunlight, which material should you use for the absorber pipe?",
      "a": [
        "Glass",
        "Wood",
        "Copper",
        "Plastic"
      ],
      "c": 2,
      "hint": "You need a material that transfers heat quickly.",
      "explanation": "Copper has high thermal conductivity, transferring solar heat rapidly to the water.",
      "fact": "Copper conducts heat 20,000 times faster than air!"
    },
    {
      "id": "eng_63",
      "type": "mcq",
      "level": 3,
      "q": "What electronic component acts as a solid-state switch or amplifier, controlling current flow using a gate terminal?",
      "a": [
        "Diode",
        "Resistor",
        "Transistor",
        "Inductor"
      ],
      "c": 2,
      "hint": "It is the building block of modern microchips.",
      "explanation": "Transistors control current flow and act as binary switches (0 and 1) in computer chips.",
      "fact": "Modern computer processors contain billions of transistors on a single silicon die!"
    },
    {
      "id": "eng_64",
      "type": "tf",
      "level": 3,
      "q": "Alternating current (AC) flows in one continuous direction.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Batteries give Direct Current (DC); wall outlets give AC.",
      "explanation": "AC reverses its direction periodically (50 or 60 times per second).",
      "fact": "AC was championed by Nikola Tesla, while DC was backed by Thomas Edison!"
    },
    {
      "id": "eng_65",
      "type": "fib",
      "level": 3,
      "q": "The measure of a fluid's resistance to gradual deformation by shear or tensile stress is called ___.",
      "c": "viscosity",
      "hint": "Honey has high; water has low.",
      "explanation": "Viscosity represents internal friction and thickness of a fluid.",
      "fact": "Viscosity decreases as temperature rises; hot honey pours faster than cold honey!"
    },
    {
      "id": "eng_66",
      "type": "match",
      "level": 3,
      "q": "Match these fluid mechanics principles with their descriptions:",
      "left": [
        "Pascal's Principle",
        "Bernoulli's Principle",
        "Archimedes' Principle"
      ],
      "right": [
        "Buoyant force equals weight of displaced fluid",
        "Pressure applied to fluid is transmitted equally",
        "Fluid velocity increase correlates with pressure drop"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Pascal relates to hydraulic pressure; Archimedes to floating.",
      "explanation": "Pascal: pressure transmission, Bernoulli: velocity/pressure, Archimedes: buoyancy.",
      "fact": "Bernoulli's principle helps explain how airplane wings generate lift!"
    },
    {
      "id": "eng_67",
      "type": "puzzle",
      "level": 3,
      "q": "What is the gear ratio of a gear train with a driving gear of 12 teeth and a driven gear of 36 teeth?",
      "a": [
        "3:1",
        "1:3",
        "4:1",
        "12:36"
      ],
      "c": 0,
      "hint": "Gear ratio = Teeth of Driven / Teeth of Driver.",
      "explanation": "Ratio = 36 / 12 = 3 (often expressed as 3:1).",
      "fact": "A 3:1 gear ratio reduces output speed to 1/3 but triples output torque!"
    },
    {
      "id": "eng_68",
      "type": "scenario",
      "level": 3,
      "q": "You want to design a portable water filtration system for a rural community. The water has fine clay particles that won't settle. What substance can you add to make particles clump together for easy filtration?",
      "a": [
        "Salt",
        "Alum (Coagulant)",
        "Sand",
        "Charcoal"
      ],
      "c": 1,
      "hint": "Coagulation aggregates fine suspended particles.",
      "explanation": "Alum acts as a coagulant, neutralizing charges on clay particles so they clump into larger 'flocs' that settle.",
      "fact": "Coagulation is the first step in industrial water treatment processes worldwide!"
    },
    {
      "id": "eng_69",
      "type": "mcq",
      "level": 3,
      "q": "What does LED stand for in optoelectronics?",
      "a": [
        "Light Emitting Diode",
        "Liquid Electron Display",
        "Low Energy Device",
        "Linked Electric Driver"
      ],
      "c": 0,
      "hint": "It is a light-source semiconductor.",
      "explanation": "LED is a Light Emitting Diode, converting electrical energy directly into light.",
      "fact": "LEDs are up to 80% more efficient than traditional incandescent light bulbs!"
    },
    {
      "id": "eng_70",
      "type": "tf",
      "level": 3,
      "q": "Turbines convert the kinetic energy of a moving fluid (like steam, water, or air) into mechanical rotation.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Think of windmills or waterwheels.",
      "explanation": "Fluid flow drives turbine blades, spinning a shaft connected to a generator.",
      "fact": "Over 90% of the world's electricity is generated using steam, water, or wind turbines!"
    },
    {
      "id": "eng_71",
      "type": "fib",
      "level": 3,
      "q": "The instrument used to visualize and analyze electrical signal waveforms on a screen is the ___.",
      "c": "oscilloscope",
      "hint": "It shows voltage changes over time.",
      "explanation": "Oscilloscopes plot voltage (Y-axis) against time (X-axis).",
      "fact": "Early oscilloscopes used Cathode Ray Tubes, similar to old radar screens!"
    },
    {
      "id": "eng_72",
      "type": "match",
      "level": 3,
      "q": "Match these structural properties with their behaviors:",
      "left": [
        "Stiffness",
        "Hardness",
        "Toughness"
      ],
      "right": [
        "Resistance to scratching and indentation",
        "Ability to absorb energy without fracturing",
        "Resistance to elastic deformation under load"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Diamond is hard; rubber is tough; steel is stiff.",
      "explanation": "Stiffness: resists bending, Hardness: resists scratches, Toughness: absorbs impact energy.",
      "fact": "Glass is very hard but has low toughness, making it brittle and easy to shatter!"
    },
    {
      "id": "eng_73",
      "type": "puzzle",
      "level": 3,
      "q": "Unscramble this term for a design representation showing internal parts: E L X E O P D D V I E W",
      "a": [
        "Exploded View",
        "Elevational View",
        "External View",
        "Expanded View"
      ],
      "c": 0,
      "hint": "It shows assembly components separated but in alignment.",
      "explanation": "An exploded view drawing shows parts separated to illustrate assembly relationships.",
      "fact": "Exploded views are widely used in instruction manuals for assembly furniture!"
    },
    {
      "id": "eng_74",
      "type": "scenario",
      "level": 3,
      "q": "You are designing a small drone. To maximize its flight time, what material should you choose for the frame?",
      "a": [
        "Steel",
        "Carbon Fiber",
        "Wood",
        "Lead"
      ],
      "c": 1,
      "hint": "You need high strength but very low weight.",
      "explanation": "Carbon fiber has an extremely high strength-to-weight ratio, reducing drone mass.",
      "fact": "Carbon fiber composites are also used in Formula 1 race cars and modern passenger jets!"
    },
    {
      "id": "eng_75",
      "type": "tf",
      "level": 3,
      "q": "A photodiode increases its electrical resistance when exposed to light.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "LDRs do, but photodiodes generate current when hit by light.",
      "explanation": "Photodiodes convert light into electrical current, decreasing resistance or producing voltage.",
      "fact": "Solar panels are essentially large-area photodiodes!"
    },
    {
      "id": "eng_76",
      "type": "mcq",
      "level": 4,
      "q": "Which thermodynamic cycle is the idealized model for steam power plants?",
      "a": [
        "Carnot Cycle",
        "Rankine Cycle",
        "Otto Cycle",
        "Diesel Cycle"
      ],
      "c": 1,
      "hint": "It is the basis for steam engine design.",
      "explanation": "The Rankine cycle models steam turbine systems found in thermal power plants.",
      "fact": "Supercritical Rankine cycles operate at pressures where liquid and steam merge!"
    },
    {
      "id": "eng_77",
      "type": "tf",
      "level": 4,
      "q": "The yield strength of a material is always greater than its ultimate tensile strength.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Ultimate strength is the maximum peak stress before breaking.",
      "explanation": "Ultimate tensile strength (UTS) is the maximum stress on the curve, whereas yield strength is the onset of permanent deformation. UTS > Yield.",
      "fact": "After passing the ultimate strength point, ductile materials experience 'necking' where they thin out locally!"
    },
    {
      "id": "eng_78",
      "type": "fib",
      "level": 4,
      "q": "The SI unit of electrical inductance is the ___.",
      "c": "henry",
      "hint": "Named after American scientist Joseph Henry.",
      "explanation": "One henry is the inductance of a closed loop in which an electromotive force of one volt is produced when the current changes at the rate of one ampere per second.",
      "fact": "Inductors store energy inside magnetic fields!"
    },
    {
      "id": "eng_79",
      "type": "match",
      "level": 4,
      "q": "Match these engineering control systems with their architectures:",
      "left": [
        "Open-Loop",
        "Closed-Loop (Feedback)",
        "PID Control"
      ],
      "right": [
        "Adjusts output using Proportional, Integral, and Derivative gains",
        "Operates solely on timer/pre-sets without sensing",
        "Monitors output and adjusts input based on error"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Open-loop does not look at outputs; PID uses mathematical terms.",
      "explanation": "Open-loop: no feedback, Closed-loop: monitors output, PID: three term calculations.",
      "fact": "Cruise control in cars is a closed-loop system adjusting throttle to maintain speed!"
    },
    {
      "id": "eng_80",
      "type": "puzzle",
      "level": 4,
      "q": "What is the thermal efficiency of a heat engine that absorbs 1000 Joules of heat and performs 300 Joules of useful mechanical work?",
      "a": [
        "30%",
        "70%",
        "100%",
        "43%"
      ],
      "c": 0,
      "hint": "Efficiency = Work Output / Heat Input.",
      "explanation": "Efficiency = 300J / 1000J = 0.30 or 30%.",
      "fact": "The second law of thermodynamics dictates that no heat engine can achieve 100% efficiency!"
    },
    {
      "id": "eng_81",
      "type": "scenario",
      "level": 4,
      "q": "A chemical engineer is designing a chemical reactor. The reaction is highly exothermic (releases heat). What system must be designed to prevent a thermal runaway explosion?",
      "a": [
        "A heating jacket",
        "A cooling water jacket and safety relief valves",
        "An airtight lid",
        "A catalyst feeder"
      ],
      "c": 1,
      "hint": "You need to extract excess heat rapidly and dump overpressure.",
      "explanation": "Exothermic runaways are controlled by cooling heat exchangers and safety release paths.",
      "fact": "The Bhopal disaster in 1984 was caused by a thermal runaway reaction in a storage tank!"
    },
    {
      "id": "eng_82",
      "type": "mcq",
      "level": 4,
      "q": "Which microcontroller is widely used in hobbyist and student robotics for its simple C++ programming IDE and digital/analog pins?",
      "a": [
        "Intel i7",
        "Arduino Uno",
        "Raspberry Pi 4",
        "NVIDIA Jetson"
      ],
      "c": 1,
      "hint": "It is an open-source hardware board featuring an ATmega328P.",
      "explanation": "Arduino Uno is a microcontroller board designed for physical computing projects.",
      "fact": "Arduino was started in Ivrea, Italy in 2005 to make microcontroller programming accessible to design students!"
    },
    {
      "id": "eng_83",
      "type": "tf",
      "level": 4,
      "q": "Strain has no units because it is a ratio of change in length to original length.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "Strain = ΔL / L.",
      "explanation": "Since it divides meters by meters, strain is a dimensionless ratio.",
      "fact": "Very small strain values are often expressed in microstrain (10^-6)!"
    },
    {
      "id": "eng_84",
      "type": "fib",
      "level": 4,
      "q": "The measure of a material's resistance to localized plastic deformation (such as scratching or denting) is ___.",
      "c": "hardness",
      "hint": "Mohs scale is used to rank this.",
      "explanation": "Hardness is tested by pressing a diamond tip into a material.",
      "fact": "The Rockwell test is a common engineering test for metal hardness!"
    },
    {
      "id": "eng_85",
      "type": "match",
      "level": 4,
      "q": "Match these thermodynamic cycles with their engines:",
      "left": [
        "Otto Cycle",
        "Diesel Cycle",
        "Brayton Cycle"
      ],
      "right": [
        "Gas turbine / Jet engines",
        "Gasoline / Petrol engines",
        "Compression-ignition engines"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Otto is petrol; Brayton is jet engine.",
      "explanation": "Otto: petrol, Diesel: compression-ignition, Brayton: gas turbine/jets.",
      "fact": "The Brayton cycle operates on continuous combustion, unlike the intermittent Otto cycle!"
    },
    {
      "id": "eng_86",
      "type": "puzzle",
      "level": 4,
      "q": "A structural beam has a factor of safety of 3. If the allowable design load is 2000 Newtons, what is the ultimate failure load of the beam?",
      "a": [
        "666 N",
        "2000 N",
        "6000 N",
        "1000 N"
      ],
      "c": 2,
      "hint": "Factor of Safety = Ultimate Load / Allowable Load.",
      "explanation": "Ultimate Load = Allowable Load × Factor of Safety = 2000 × 3 = 6000 Newtons.",
      "fact": "Elevator cables are designed with a safety factor of 10 or higher for passenger safety!"
    },
    {
      "id": "eng_87",
      "type": "scenario",
      "level": 4,
      "q": "An engineer wants to optimize heat dissipation from a hot computer CPU. They design a heat sink. What geometry should the heat sink have to maximize heat transfer to the surrounding air?",
      "a": [
        "A solid metal block",
        "Multiple thin metal fins",
        "A hollow plastic cylinder",
        "A spherical enclosure"
      ],
      "c": 1,
      "hint": "Heat transfer by convection scales with surface area.",
      "explanation": "Thin fins dramatically increase the surface area in contact with air, improving cooling rate.",
      "fact": "Modern heat sinks use copper bases with aluminum fins to balance cost and conductivity!"
    },
    {
      "id": "eng_88",
      "type": "mcq",
      "level": 4,
      "q": "What is the Nyquist sampling rate requirement to prevent signal aliasing in digital processing?",
      "a": [
        "Equal to the signal frequency",
        "At least twice the highest frequency component of the signal",
        "At least ten times the signal frequency",
        "Half the signal frequency"
      ],
      "c": 1,
      "hint": "fs >= 2 × f_max.",
      "explanation": "Sampling must occur at twice the maximum frequency to reconstruct the wave correctly.",
      "fact": "CD audio is sampled at 44.1 kHz because human hearing caps at 20 kHz!"
    },
    {
      "id": "eng_89",
      "type": "tf",
      "level": 4,
      "q": "Heat engines can achieve 100% thermal efficiency if all friction is eliminated.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "The second law of thermodynamics forbids converting all heat to work.",
      "explanation": "Even with zero friction, some heat must be rejected to a cold reservoir (Kelvin-Planck statement).",
      "fact": "A Carnot engine operating between 600K and 300K has a maximum efficiency of only 50%!"
    },
    {
      "id": "eng_90",
      "type": "fib",
      "level": 4,
      "q": "The ratio of lateral strain to longitudinal strain in a stretched material is called Poisson's ___.",
      "c": "ratio",
      "hint": "Usually represented by the Greek letter ν (nu).",
      "explanation": "Poisson's ratio describes how materials thin out when stretched.",
      "fact": "Most metals have a Poisson's ratio of about 0.3. Auxiliary materials have negative ratios (expand when stretched)!"
    },
    {
      "id": "eng_91",
      "type": "match",
      "level": 4,
      "q": "Match these structural properties with their definitions:",
      "left": [
        "Elasticity",
        "Plasticity",
        "Brittleness"
      ],
      "right": [
        "Deforms permanently without cracking",
        "Fails suddenly with little deformation",
        "Restores original shape when load is removed"
      ],
      "c": [
        2,
        0,
        1
      ],
      "hint": "Clay has plasticity; glass is brittle.",
      "explanation": "Elasticity: restores shape, Plasticity: permanent deformation, Brittleness: sudden fracture.",
      "fact": "Chalk and cast iron are classic examples of brittle materials!"
    },
    {
      "id": "eng_92",
      "type": "puzzle",
      "level": 4,
      "q": "What is the degree of freedom of a free rigid body moving in three-dimensional space?",
      "a": [
        "3",
        "4",
        "6",
        "9"
      ],
      "c": 2,
      "hint": "It has 3 translational directions and 3 rotational axes.",
      "explanation": "A free object in 3D has 6 degrees of freedom (X, Y, Z translation, and Roll, Pitch, Yaw rotation).",
      "fact": "A train on a track has only 1 degree of freedom (forward/backward)!"
    },
    {
      "id": "eng_93",
      "type": "scenario",
      "level": 4,
      "q": "You are designing the suspension system for a rugged off-road vehicle. What combination of mechanical components will absorb bumps and dampen oscillations most effectively?",
      "a": [
        "Only rigid steel coils",
        "Coil springs and hydraulic shock absorbers",
        "Rubber blocks and grease",
        "Pneumatic pistons only"
      ],
      "c": 1,
      "hint": "Springs store energy; shocks dissipate kinetic energy into heat.",
      "explanation": "Springs absorb impact, and hydraulic dampers (shocks) stop the vehicle from bouncing continuously.",
      "fact": "Without shock absorbers, an off-road car would bounce out of control on bumpy tracks!"
    },
    {
      "id": "eng_94",
      "type": "tf",
      "level": 4,
      "q": "The Carnot cycle consists of two isothermal processes and two adiabatic processes.",
      "a": [
        "True",
        "False"
      ],
      "c": 0,
      "hint": "It is an idealized reversible thermodynamic cycle.",
      "explanation": "Carnot: isothermal expansion, adiabatic expansion, isothermal compression, adiabatic compression.",
      "fact": "A Carnot cycle is completely theoretical; real processes cannot be perfectly reversible!"
    },
    {
      "id": "eng_95",
      "type": "fib",
      "level": 4,
      "q": "The process of steel absorbing hydrogen, causing it to become brittle and crack under stress, is called hydrogen ___.",
      "c": "embrittlement",
      "hint": "It makes the metal brittle.",
      "explanation": "Hydrogen atoms diffuse into the metal lattice, causing stress cracks.",
      "fact": "Hydrogen embrittlement is a major challenge in designing pipelines for green hydrogen transport!"
    },
    {
      "id": "eng_96",
      "type": "match",
      "level": 4,
      "q": "Match these fluid system components with their roles:",
      "left": [
        "Check Valve",
        "Pressure Relief Valve",
        "Accumulator"
      ],
      "right": [
        "Vessel to store pressurized fluid",
        "Prevents reverse fluid flow",
        "Vents fluid to limit system pressure"
      ],
      "c": [
        1,
        2,
        0
      ],
      "hint": "Check valve is like a diode (one-way); accumulator stores charge.",
      "explanation": "Check: one-way flow, Relief: limits pressure, Accumulator: stores fluid pressure.",
      "fact": "Hydraulic accumulators often use compressed nitrogen gas to maintain fluid pressure!"
    },
    {
      "id": "eng_97",
      "type": "puzzle",
      "level": 4,
      "q": "Find the odd structural term out:",
      "a": [
        "Bending Moment",
        "Shear Force",
        "Torque",
        "Viscosity"
      ],
      "c": 3,
      "hint": "Three are internal structural loads; one is a fluid property.",
      "explanation": "Viscosity is a fluid flow property, whereas the others are mechanical loads on structures.",
      "fact": "Torque is a twisting force applied along the axis of a shaft!"
    },
    {
      "id": "eng_98",
      "type": "scenario",
      "level": 4,
      "q": "A pipeline is carrying high-pressure gas. To monitor and regulate flow rate automatically, what loop component should send active signals to the control valve?",
      "a": [
        "A manual handwheel",
        "A pressure transmitter (sensor)",
        "A thick insulation layer",
        "A check valve"
      ],
      "c": 1,
      "hint": "Feedback systems need active measurements.",
      "explanation": "A sensor measures physical state and sends signals to the controller to adjust the valve position.",
      "fact": "This is a closed-loop control system, maintaining safe pipeline pressure automatically!"
    },
    {
      "id": "eng_99",
      "type": "tf",
      "level": 4,
      "q": "The ultimate tensile strength is the point on the stress-strain curve where a material fractures.",
      "a": [
        "True",
        "False"
      ],
      "c": 1,
      "hint": "Fracture point is the end of the curve; ultimate is the peak.",
      "explanation": "Ultimate strength is the peak stress. The material actually fractures at the lower 'fracture point'.",
      "fact": "After reaching ultimate strength, the force needed to stretch the material decreases until it snaps!"
    },
    {
      "id": "eng_100",
      "type": "fib",
      "level": 4,
      "q": "The branch of mechanics that deals with bodies at rest or forces in equilibrium is ___.",
      "c": "statics",
      "hint": "Opposite of dynamics.",
      "explanation": "Statics analyzes load systems where acceleration is zero (ΣF = 0, ΣM = 0).",
      "fact": "Statics equations are the foundation of civil engineering designs for buildings and bridges!"
    }
  ]
}

// --- Badge Metadata ---
const BADGE_DETAILS = {
    "First Steps": { icon: "🌱", desc: "Completed your first subject quiz mission!" },
    "Science Star": { icon: "🧪", desc: "Scored 100% in a Science mission quiz." },
    "Math Master": { icon: "📐", desc: "Scored 100% in a Mathematics mission quiz." },
    "Tech Genius": { icon: "💻", desc: "Scored 100% in a Technology mission quiz." },
    "Engineering Builder": { icon: "⚙️", desc: "Scored 100% in an Engineering mission quiz." },
    "STEM Explorer": { icon: "🏅", desc: "Unlocked all basic subject badges!" },
    
    // Level Completion Badges
    "Science Apprentice": { icon: "🔬", desc: "Completed Science Level 1!" },
    "Science Specialist": { icon: "🧬", desc: "Completed Science Level 2!" },
    "Science Expert": { icon: "🌌", desc: "Completed Science Level 3!" },
    "Science Visionary": { icon: "☀️", desc: "Completed Science Level 4!" },
    
    "Math Apprentice": { icon: "📊", desc: "Completed Math Level 1!" },
    "Math Specialist": { icon: "📉", desc: "Completed Math Level 2!" },
    "Math Expert": { icon: "📐", desc: "Completed Math Level 3!" },
    "Math Master": { icon: "🏅", desc: "Completed Math Level 4!" },
    
    "Tech Apprentice": { icon: "🔌", desc: "Completed Technology Level 1!" },
    "Tech Specialist": { icon: "💾", desc: "Completed Technology Level 2!" },
    "Tech Expert": { icon: "🛡️", desc: "Completed Technology Level 3!" },
    "Tech Wizard": { icon: "🧙‍♂️", desc: "Completed Technology Level 4!" },
    
    "Engineering Apprentice": { icon: "🔨", desc: "Completed Engineering Level 1!" },
    "Engineering Specialist": { icon: "⚙️", desc: "Completed Engineering Level 2!" },
    "Engineering Expert": { icon: "Bridge", desc: "Completed Engineering Level 3!" }, // Fallback to bridge
    "Engineering Visionary": { icon: "🚀", desc: "Completed Engineering Level 4!" },
    
    // Streak Badges
    "Streak Beginner": { icon: "🔥", desc: "Achieved a 3-Day Login Streak!" },
    "Streak Challenger": { icon: "⚡", desc: "Achieved a 5-Day Login Streak!" },
    "Streak Champion": { icon: "👑", desc: "Achieved a 7-Day Login Streak!" }
};

// --- Daily Challenges Pool ---
const DAILY_CHALLENGES = [
    { id: 1, text: "Play at least 2 missions in any STEM subject.", target: 2, type: "play", reward: { xp: 50, stars: 10 } },
    { id: 2, text: "Get at least 4/5 questions correct in a Math mission.", target: 1, type: "score_math", reward: { xp: 60, stars: 15 } },
    { id: 3, text: "Get at least 4/5 questions correct in a Science mission.", target: 1, type: "score_science", reward: { xp: 60, stars: 15 } },
    { id: 4, text: "Play 1 Technology mission.", target: 1, type: "play_tech", reward: { xp: 40, stars: 8 } },
    { id: 5, text: "Complete an Engineering mission.", target: 1, type: "play_engineering", reward: { xp: 40, stars: 8 } }
];

// --- Initializing Application ---
document.addEventListener("DOMContentLoaded", () => {
    // Check if user is logged in
    loadUserSession();
    
    // Hash Routing setup
    window.addEventListener("hashchange", handleRouting);
    handleRouting();
    
    // Auth Form - Avatar Selector Click Events
    setupAvatarSelection("signup-avatar-gallery");
    setupAvatarSelection("profile-avatar-gallery");
});

// --- Helper Functions for Date and Streaks ---
function getTodayDateString() {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
}

function isYesterdayDateString(prevStr) {
    if (!prevStr) return false;
    const prev = new Date(prevStr);
    const today = new Date();
    prev.setHours(0,0,0,0);
    today.setHours(0,0,0,0);
    const diffTime = today - prev;
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 1;
}

// --- Hash-based Router ---
function handleRouting() {
    const hash = window.location.hash || "#home";
    const views = document.querySelectorAll(".view-container");
    
    // Hide all views
    views.forEach(v => v.classList.remove("active"));
    
    // Determine target view
    let targetId = hash.replace("#", "") + "-view";
    let targetView = document.getElementById(targetId);
    
    // Direct unauthorized visitors to login or home
    if (!state.currentUser && ["dashboard-view", "subjects-view", "quiz-view", "leaderboard-view", "achievements-view", "profile-view"].includes(targetId)) {
        window.location.hash = "#home";
        return;
    }
    
    // If target view doesn't exist, fallback to home
    if (!targetView) {
        targetView = document.getElementById("home-view");
        window.location.hash = "#home";
    }
    
    // Make view active
    targetView.classList.add("active");
    
    // Update navigation active states
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === hash) {
            link.classList.add("active");
        }
    });
    
    // Load page-specific content
    if (hash === "#dashboard") {
        renderDashboard();
    } else if (hash === "#leaderboard") {
        renderLeaderboard();
    } else if (hash === "#achievements") {
        renderAchievements();
    } else if (hash === "#profile") {
        renderProfilePage();
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// --- Session Logic ---
function loadUserSession() {
    const savedUser = localStorage.getItem("stemquest_user");
    if (savedUser) {
        state.currentUser = JSON.parse(savedUser);
        
        // Data Migration / Normalization for older local storage keys
        if (!state.currentUser.subjectLevels) {
            state.currentUser.subjectLevels = { science: 1, math: 1, tech: 1, engineering: 1 };
        }
        if (state.currentUser.stars === undefined) state.currentUser.stars = 0;
        if (state.currentUser.streak === undefined) state.currentUser.streak = 1;
        if (!state.currentUser.lastLoginDate) state.currentUser.lastLoginDate = getTodayDateString();
        
        // Handle Streak updates
        const todayStr = getTodayDateString();
        if (state.currentUser.lastLoginDate !== todayStr) {
            if (isYesterdayDateString(state.currentUser.lastLoginDate)) {
                // Increment streak
                state.currentUser.streak++;
                // Award streak milestones
                checkStreakMilestones();
            } else {
                // Reset streak
                state.currentUser.streak = 1;
            }
            state.currentUser.lastLoginDate = todayStr;
            saveCurrentUser();
        }

        // Setup Daily Challenge
        loadDailyChallenge();
        
        // Show protected nav links
        document.getElementById("nav-subjects").style.display = "block";
        document.getElementById("nav-leaderboard").style.display = "block";
        document.getElementById("nav-achievements").style.display = "block";
        document.getElementById("nav-auth").style.display = "none";
        
        // Show User widget in header
        updateHeaderUserWidget();
        
        // Redirect if on auth page
        if (window.location.hash === "#auth") {
            window.location.hash = "#dashboard";
        }
    } else {
        state.currentUser = null;
        
        // Hide protected nav links
        document.getElementById("nav-subjects").style.display = "none";
        document.getElementById("nav-leaderboard").style.display = "none";
        document.getElementById("nav-achievements").style.display = "none";
        document.getElementById("nav-auth").style.display = "block";
        document.getElementById("header-user-widget").style.display = "none";
    }
}

function saveCurrentUser() {
    if (state.currentUser) {
        localStorage.setItem(`stem_user_${state.currentUser.username.toLowerCase()}`, JSON.stringify(state.currentUser));
        localStorage.setItem("stemquest_user", JSON.stringify(state.currentUser));
    }
}

function updateHeaderUserWidget() {
    const widget = document.getElementById("header-user-widget");
    if (state.currentUser) {
        document.getElementById("widget-user-avatar").innerText = state.currentUser.avatar;
        document.getElementById("widget-user-name").innerText = state.currentUser.username;
        document.getElementById("widget-user-xp").innerText = `${state.currentUser.xp} XP (Level ${state.currentUser.level})`;
        document.getElementById("widget-user-streak").innerText = `🔥 ${state.currentUser.streak}`;
        document.getElementById("widget-user-stars").innerText = `⭐ ${state.currentUser.stars}`;
        widget.style.display = "flex";
    }
}

function checkStreakMilestones() {
    if (!state.currentUser) return;
    const streak = state.currentUser.streak;
    let unlocked = false;
    let badgeName = "";
    
    if (streak >= 3 && !state.currentUser.badges.includes("Streak Beginner")) {
        state.currentUser.badges.push("Streak Beginner");
        state.currentUser.xp += 30;
        badgeName = "Streak Beginner";
        unlocked = true;
    } else if (streak >= 5 && !state.currentUser.badges.includes("Streak Challenger")) {
        state.currentUser.badges.push("Streak Challenger");
        state.currentUser.xp += 50;
        badgeName = "Streak Challenger";
        unlocked = true;
    } else if (streak >= 7 && !state.currentUser.badges.includes("Streak Champion")) {
        state.currentUser.badges.push("Streak Champion");
        state.currentUser.xp += 100;
        badgeName = "Streak Champion";
        unlocked = true;
    }
    
    if (unlocked) {
        alert(`🔥 Streak Milestone! You reached a ${streak}-day login streak! Earned "${badgeName}" Badge!`);
    }
}

// --- Daily Challenge Logic ---
function loadDailyChallenge() {
    if (!state.currentUser) return;
    const todayStr = getTodayDateString();
    
    // Choose challenge based on simple hash of the date
    let hash = 0;
    for (let i = 0; i < todayStr.length; i++) {
        hash += todayStr.charCodeAt(i);
    }
    const index = hash % DAILY_CHALLENGES.length;
    const challenge = DAILY_CHALLENGES[index];
    
    // Set daily challenge if not active or if date has changed
    if (!state.currentUser.dailyChallenge || state.currentUser.dailyChallenge.date !== todayStr) {
        state.currentUser.dailyChallenge = {
            date: todayStr,
            id: challenge.id,
            text: challenge.text,
            target: challenge.target,
            progress: 0,
            completed: false,
            claimed: false,
            reward: challenge.reward,
            type: challenge.type
        };
        saveCurrentUser();
    }
}

function updateDailyChallengeProgress(type, count = 1) {
    if (!state.currentUser || !state.currentUser.dailyChallenge) return;
    const dc = state.currentUser.dailyChallenge;
    
    if (dc.completed || dc.claimed) return;
    if (dc.type === type) {
        dc.progress = Math.min(dc.progress + count, dc.target);
        if (dc.progress >= dc.target) {
            dc.completed = true;
        }
        saveCurrentUser();
    }
}

function claimDailyReward() {
    if (!state.currentUser || !state.currentUser.dailyChallenge) return;
    const dc = state.currentUser.dailyChallenge;
    
    if (dc.completed && !dc.claimed) {
        dc.claimed = true;
        state.currentUser.xp += dc.reward.xp;
        state.currentUser.stars += dc.reward.stars;
        
        // Level up checks
        let newLevel = Math.floor(state.currentUser.xp / 100) + 1;
        state.currentUser.level = newLevel;
        
        saveCurrentUser();
        loadUserSession();
        triggerConfetti();
        alert(`🎁 Reward Claimed! Received +${dc.reward.xp} XP and +${dc.reward.stars} Stars!`);
        renderDashboard();
    }
}

// --- Setup Avatar Selectors ---
function setupAvatarSelection(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const options = container.querySelectorAll(".avatar-option");
    options.forEach(opt => {
        opt.addEventListener("click", () => {
            options.forEach(o => o.classList.remove("selected"));
            opt.classList.add("selected");
        });
    });
}

function getSelectedAvatar(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return "👦";
    const selected = container.querySelector(".avatar-option.selected");
    return selected ? selected.dataset.avatar : "👦";
}

// --- Authentication UI Handling ---
let currentAuthMode = "login";

function toggleAuthTab(mode) {
    currentAuthMode = mode;
    const tabLogin = document.getElementById("tab-login");
    const tabSignup = document.getElementById("tab-signup");
    const classGroup = document.getElementById("class-select-group");
    const avatarGroup = document.getElementById("avatar-select-group");
    const authTitle = document.getElementById("auth-title");
    const authBtn = document.getElementById("auth-submit-btn");

    if (mode === "login") {
        tabLogin.classList.add("active");
        tabSignup.classList.remove("active");
        classGroup.style.display = "none";
        avatarGroup.style.display = "none";
        authTitle.innerText = "Welcome Back!";
        authBtn.innerText = "Enter Dashboard";
    } else {
        tabLogin.classList.remove("active");
        tabSignup.classList.add("active");
        classGroup.style.display = "block";
        avatarGroup.style.display = "block";
        authTitle.innerText = "Join the Quest!";
        authBtn.innerText = "Create Adventurer Profile";
    }
}

function handleAuthSubmit(e) {
    e.preventDefault();
    const usernameInput = document.getElementById("auth-username").value.trim();
    if (!usernameInput) return;

    if (currentAuthMode === "login") {
        // Look up user in localStorage
        const savedData = localStorage.getItem(`stem_user_${usernameInput.toLowerCase()}`);
        if (savedData) {
            const user = JSON.parse(savedData);
            localStorage.setItem("stemquest_user", JSON.stringify(user));
            loadUserSession();
            triggerConfetti();
        } else {
            alert(`No profile found for explorer name "${usernameInput}". Please select "Sign Up" to create one!`);
        }
    } else {
        // Sign Up Mode
        const selectedClass = document.getElementById("auth-class").value;
        const selectedAvatar = getSelectedAvatar("signup-avatar-gallery");
        
        // Check if name is taken
        if (localStorage.getItem(`stem_user_${usernameInput.toLowerCase()}`)) {
            alert("This name is already registered! Please choose a unique name or Log In.");
            return;
        }

        const newUser = {
            username: usernameInput,
            classLevel: selectedClass,
            avatar: selectedAvatar,
            xp: 0,
            level: 1,
            stars: 0,
            streak: 1,
            lastLoginDate: getTodayDateString(),
            subjectLevels: { science: 1, math: 1, tech: 1, engineering: 1 },
            badges: [],
            quizzesAttempted: 0,
            totalQuestions: 0,
            correctQuestions: 0
        };

        // Save new user profile
        localStorage.setItem(`stem_user_${usernameInput.toLowerCase()}`, JSON.stringify(newUser));
        localStorage.setItem("stemquest_user", JSON.stringify(newUser));
        
        loadUserSession();
        triggerConfetti();
    }
}

// --- Dashboard Render ---
function renderDashboard() {
    if (!state.currentUser) return;
    
    // Update labels
    document.getElementById("db-user-name").innerText = state.currentUser.username;
    document.getElementById("db-user-avatar").innerText = state.currentUser.avatar;
    document.getElementById("db-user-class").innerText = `Class ${state.currentUser.classLevel} Explorer`;
    
    // Level & XP math
    const xp = state.currentUser.xp;
    const currentLevel = state.currentUser.level;
    const nextLevelXP = currentLevel * 100;
    const prevLevelXP = (currentLevel - 1) * 100;
    
    const xpNeededForNext = nextLevelXP - prevLevelXP;
    const xpEarnedInLevel = xp - prevLevelXP;
    const percentage = Math.min((xpEarnedInLevel / xpNeededForNext) * 100, 100);
    
    document.getElementById("db-level-badge").innerText = `Level ${currentLevel}`;
    document.getElementById("db-current-xp").innerText = `${xp} XP`;
    document.getElementById("db-next-level-xp").innerText = `${nextLevelXP - xp} XP Needed for Level ${currentLevel + 1}`;
    
    // Animate progress bar width
    setTimeout(() => {
        const bar = document.getElementById("db-xp-progress-bar");
        if (bar) bar.style.width = `${percentage}%`;
    }, 100);

    // Stats
    document.getElementById("db-stat-attempted").innerText = state.currentUser.quizzesAttempted;
    
    let accuracy = 0;
    if (state.currentUser.totalQuestions > 0) {
        accuracy = Math.round((state.currentUser.correctQuestions / state.currentUser.totalQuestions) * 100);
    }
    document.getElementById("db-stat-accuracy").innerText = `${accuracy}%`;
    document.getElementById("db-stat-badges").innerText = state.currentUser.badges.length;
    document.getElementById("db-stat-streak").innerText = state.currentUser.streak;
    document.getElementById("db-stat-stars").innerText = state.currentUser.stars;

    // Load Daily challenge panel
    const dc = state.currentUser.dailyChallenge;
    if (dc) {
        document.getElementById("daily-challenge-text").innerText = dc.text;
        document.getElementById("daily-challenge-progress").innerText = `Progress: ${dc.progress}/${dc.target}`;
        document.getElementById("daily-challenge-reward-text").innerText = `+${dc.reward.xp} XP & ${dc.reward.stars} Stars`;
        
        const claimBtn = document.getElementById("claim-challenge-btn");
        if (dc.completed && !dc.claimed) {
            claimBtn.style.display = "block";
            claimBtn.innerText = "Claim Reward! 🎁";
        } else if (dc.claimed) {
            claimBtn.style.display = "block";
            claimBtn.innerText = "Completed & Claimed ✓";
            claimBtn.disabled = true;
        } else {
            claimBtn.style.display = "none";
        }
    }
}

// --- Profile Update ---
function renderProfilePage() {
    if (!state.currentUser) return;
    
    document.getElementById("profile-username").value = state.currentUser.username;
    document.getElementById("profile-class").value = state.currentUser.classLevel;
    document.getElementById("profile-current-avatar").innerText = state.currentUser.avatar;
    
    // Highlight correct avatar selection
    const options = document.querySelectorAll("#profile-avatar-gallery .avatar-option");
    options.forEach(opt => {
        if (opt.dataset.avatar === state.currentUser.avatar) {
            opt.classList.add("selected");
        } else {
            opt.classList.remove("selected");
        }
    });
}

function handleProfileUpdate(e) {
    e.preventDefault();
    if (!state.currentUser) return;

    const newName = document.getElementById("profile-username").value.trim();
    const newClass = document.getElementById("profile-class").value;
    const newAvatar = getSelectedAvatar("profile-avatar-gallery");

    if (!newName) return;

    // Check if renaming to someone else
    if (newName.toLowerCase() !== state.currentUser.username.toLowerCase() && localStorage.getItem(`stem_user_${newName.toLowerCase()}`)) {
        alert("This username is already taken by another explorer!");
        return;
    }

    // Clean up old key if renamed
    if (newName.toLowerCase() !== state.currentUser.username.toLowerCase()) {
        localStorage.removeItem(`stem_user_${state.currentUser.username.toLowerCase()}`);
    }

    state.currentUser.username = newName;
    state.currentUser.classLevel = newClass;
    state.currentUser.avatar = newAvatar;

    // Save profile updates
    saveCurrentUser();
    loadUserSession();
    alert("Profile updated successfully!");
    window.location.hash = "#dashboard";
}

function handleLogout() {
    localStorage.removeItem("stemquest_user");
    loadUserSession();
    window.location.hash = "#home";
}

// --- Quiz Engine ---
function startQuiz(subject) {
    if (!state.currentUser) {
        window.location.hash = "#auth";
        return;
    }

    state.activeSubject = subject;
    state.quizCurrentIndex = 0;
    state.quizCorrectAnswers = 0;
    state.consecutiveIncorrect = 0;
    state.consecutiveCorrect = 0;
    
    // Set starting level of quiz based on user's current subject level
    state.activeQuizLevel = state.currentUser.subjectLevels[subject] || 1;
    
    // Select 5 questions adapted dynamically
    state.quizQuestions = [];
    state.recentlyAsked = []; // clear per mission session

    // Setup UI and switch view
    document.getElementById("quiz-active-state").style.display = "block";
    document.getElementById("quiz-complete-state").style.display = "none";
    document.getElementById("quiz-feedback-box").style.display = "none";
    
    const displayTitles = {
        science: "Science Mission: Cosmos & Chemistry",
        math: "Mathematics Mission: Master of Logic",
        tech: "Technology Mission: Cyber Explorer",
        engineering: "Engineering Mission: Structural Builder"
    };
    
    document.getElementById("quiz-title").innerText = displayTitles[subject];
    window.location.hash = "#quiz";
    
    loadQuizQuestion();
}

function loadQuizQuestion() {
    clearInterval(state.quizTimerInterval);
    
    // We complete the quiz after 5 questions
    if (state.quizCurrentIndex >= 5) {
        finishQuiz();
        return;
    }

    // Adaptively pick a question from current level
    const subject = state.activeSubject;
    const currentLevel = state.activeQuizLevel;
    
    let pool = QUESTION_BANK[subject].filter(q => q.level === currentLevel && !state.recentlyAsked.includes(q.id));
    
    // If pool is empty, reset recently asked filter for this subject
    if (pool.length === 0) {
        state.recentlyAsked = state.recentlyAsked.filter(id => !id.startsWith(subject.substring(0, 3)));
        pool = QUESTION_BANK[subject].filter(q => q.level === currentLevel && !state.recentlyAsked.includes(q.id));
    }
    
    // Fallback: if still empty, pick any question from the level
    if (pool.length === 0) {
        pool = QUESTION_BANK[subject].filter(q => q.level === currentLevel);
    }
    
    // Select a random question from pool
    const question = pool[Math.floor(Math.random() * pool.length)];
    state.currentQuestion = question;
    state.recentlyAsked.push(question.id);
    
    // Update difficulty tag
    const levelLabels = { 1: "Level 1: Basic", 2: "Level 2: Intermediate", 3: "Level 3: Advanced", 4: "Level 4: Expert" };
    document.getElementById("quiz-difficulty-tag").innerText = levelLabels[currentLevel];
    
    // Update Progress
    document.getElementById("quiz-progress-label").innerText = `Question ${state.quizCurrentIndex + 1} of 5`;
    document.getElementById("quiz-question-text").innerText = question.q;
    
    // Clear Hint box
    document.getElementById("quiz-hint-btn").style.display = "inline-block";
    document.getElementById("quiz-hint-text").style.display = "none";
    document.getElementById("quiz-feedback-box").style.display = "none";
    
    // Render based on Question Type
    renderQuestionInputs(question);
    
    // Reset and start timer
    state.quizSecondsRemaining = state.quizTimePerQuestion;
    document.getElementById("quiz-timer-value").innerText = state.quizSecondsRemaining;
    document.getElementById("quiz-timer-box").style.color = "var(--primary)";
    
    state.quizTimerInterval = setInterval(() => {
        state.quizSecondsRemaining--;
        document.getElementById("quiz-timer-value").innerText = state.quizSecondsRemaining;
        
        if (state.quizSecondsRemaining <= 5) {
            document.getElementById("quiz-timer-box").style.color = "var(--danger)";
        }
        
        if (state.quizSecondsRemaining <= 0) {
            clearInterval(state.quizTimerInterval);
            timeOutAnswer();
        }
    }, 1000);
}

function revealHint() {
    if (state.currentQuestion) {
        const hintBox = document.getElementById("quiz-hint-text");
        hintBox.innerText = state.currentQuestion.hint;
        hintBox.style.display = "block";
        document.getElementById("quiz-hint-btn").style.display = "none";
    }
}

function renderQuestionInputs(q) {
    const container = document.getElementById("quiz-options-container");
    container.innerHTML = "";
    
    if (q.type === "mcq" || q.type === "puzzle" || q.type === "scenario") {
        // Standard MCQ 4-button options
        const markers = ["A", "B", "C", "D"];
        q.a.forEach((optionText, idx) => {
            const btn = document.createElement("button");
            btn.className = "option-btn";
            btn.onclick = () => submitMCQAnswer(idx, btn);
            btn.innerHTML = `<span class="option-marker">${markers[idx]}</span><span>${optionText}</span>`;
            container.appendChild(btn);
        });
    } else if (q.type === "tf") {
        // True/False 2-button layout
        const markers = ["True", "False"];
        markers.forEach((optionText, idx) => {
            const btn = document.createElement("button");
            btn.className = "option-btn";
            btn.onclick = () => submitMCQAnswer(idx, btn);
            btn.innerHTML = `<span class="option-marker">${idx === 0 ? "✓" : "✗"}</span><span>${optionText}</span>`;
            container.appendChild(btn);
        });
    } else if (q.type === "fib") {
        // Fill in the Blanks text field
        const div = document.createElement("div");
        div.className = "fib-container";
        div.innerHTML = `
            <div class="fib-input-wrapper">
                <input type="text" id="fib-input" class="fib-text-input" placeholder="Type your answer here..." autocomplete="off">
                <button class="btn btn-primary" onclick="submitFibAnswer()">Submit Answer</button>
            </div>
        `;
        container.appendChild(div);
        
        // Add Enter key listener
        const input = document.getElementById("fib-input");
        input.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                submitFibAnswer();
            }
        });
        input.focus();
    } else if (q.type === "match") {
        // Match the Following rows with dropdowns
        const div = document.createElement("div");
        div.className = "match-grid-container";
        
        // Shuffle right options
        const indexedRight = q.right.map((val, idx) => ({ val, idx }));
        state.shuffledRight = [...indexedRight].sort(() => 0.5 - Math.random());
        
        let matchRowsHTML = "";
        q.left.forEach((leftItem, lIdx) => {
            let optionsHTML = `<option value="">Choose match...</option>`;
            state.shuffledRight.forEach(item => {
                optionsHTML += `<option value="${item.idx}">${item.val}</option>`;
            });
            
            matchRowsHTML += `
                <div class="match-row" id="match-row-${lIdx}">
                    <span class="match-left-item">${leftItem}</span>
                    <select class="match-select" id="match-select-${lIdx}">
                        ${optionsHTML}
                    </select>
                </div>
            `;
        });
        
        div.innerHTML = `
            ${matchRowsHTML}
            <button class="btn btn-primary match-submit-btn" onclick="submitMatchAnswer()">Submit Matches</button>
        `;
        container.appendChild(div);
    }
}

function submitMCQAnswer(selectedIdx, clickedBtn) {
    clearInterval(state.quizTimerInterval);
    const q = state.currentQuestion;
    const isCorrect = selectedIdx === q.c;
    
    // Disable all options
    const btns = document.querySelectorAll(".option-btn");
    btns.forEach(btn => btn.disabled = true);

    if (isCorrect) {
        clickedBtn.classList.add("correct");
        triggerQuestionCorrect();
    } else {
        clickedBtn.classList.add("incorrect");
        btns[q.c].classList.add("correct");
        triggerQuestionIncorrect();
    }
    
    showQuestionExplanation(isCorrect);
}

function submitFibAnswer() {
    const input = document.getElementById("fib-input");
    if (!input) return;
    
    const value = input.value.trim().toLowerCase();
    if (!value) {
        alert("Please type an answer before submitting!");
        return;
    }
    
    clearInterval(state.quizTimerInterval);
    const q = state.currentQuestion;
    const isCorrect = (value === q.c.toLowerCase());
    
    input.disabled = true;
    const btn = document.querySelector(".fib-input-wrapper button");
    if (btn) btn.disabled = true;
    
    if (isCorrect) {
        input.style.borderColor = "var(--secondary)";
        input.style.backgroundColor = "rgba(46, 204, 113, 0.1)";
        triggerQuestionCorrect();
    } else {
        input.style.borderColor = "var(--danger)";
        input.style.backgroundColor = "rgba(231, 76, 60, 0.1)";
        triggerQuestionIncorrect();
    }
    
    showQuestionExplanation(isCorrect);
}

function submitMatchAnswer() {
    const q = state.currentQuestion;
    let allSelected = true;
    let isCorrect = true;
    
    q.left.forEach((_, lIdx) => {
        const select = document.getElementById(`match-select-${lIdx}`);
        if (!select || select.value === "") {
            allSelected = false;
        }
    });
    
    if (!allSelected) {
        alert("Please select a match for every row!");
        return;
    }
    
    clearInterval(state.quizTimerInterval);
    
    q.left.forEach((_, lIdx) => {
        const select = document.getElementById(`match-select-${lIdx}`);
        const row = document.getElementById(`match-row-${lIdx}`);
        select.disabled = true;
        
        // Correct answer maps left index to right index, which corresponds to the value of select option
        const correctRightIdx = q.c[lIdx];
        const selectedRightIdx = parseInt(select.value);
        
        if (selectedRightIdx === correctRightIdx) {
            row.style.borderColor = "var(--secondary)";
            row.style.backgroundColor = "rgba(46, 204, 113, 0.1)";
        } else {
            row.style.borderColor = "var(--danger)";
            row.style.backgroundColor = "rgba(231, 76, 60, 0.1)";
            isCorrect = false;
        }
    });
    
    const submitBtn = document.querySelector(".match-submit-btn");
    if (submitBtn) submitBtn.disabled = true;
    
    if (isCorrect) {
        triggerQuestionCorrect();
    } else {
        triggerQuestionIncorrect();
    }
    
    showQuestionExplanation(isCorrect);
}

function timeOutAnswer() {
    clearInterval(state.quizTimerInterval);
    const q = state.currentQuestion;
    
    // Disable inputs
    if (q.type === "mcq" || q.type === "tf" || q.type === "puzzle" || q.type === "scenario") {
        const btns = document.querySelectorAll(".option-btn");
        btns.forEach(btn => btn.disabled = true);
        btns[q.c].classList.add("correct");
    } else if (q.type === "fib") {
        const input = document.getElementById("fib-input");
        if (input) {
            input.disabled = true;
            input.style.borderColor = "var(--danger)";
        }
        const btn = document.querySelector(".fib-input-wrapper button");
        if (btn) btn.disabled = true;
    } else if (q.type === "match") {
        q.left.forEach((_, lIdx) => {
            const select = document.getElementById(`match-select-${lIdx}`);
            if (select) select.disabled = true;
        });
        const btn = document.querySelector(".match-submit-btn");
        if (btn) btn.disabled = true;
    }
    
    triggerQuestionIncorrect();
    showQuestionExplanation(false, true); // Timed out
}

function triggerQuestionCorrect() {
    state.quizCorrectAnswers++;
    state.consecutiveCorrect++;
    state.consecutiveIncorrect = 0;
    
    // Adapt upward: If correct, increase level (max 4)
    if (state.activeQuizLevel < 4) {
        state.activeQuizLevel++;
    }
}

function triggerQuestionIncorrect() {
    state.consecutiveIncorrect++;
    state.consecutiveCorrect = 0;
    
    // Adapt downward: If wrong twice in a row, decrease level (min 1)
    if (state.consecutiveIncorrect >= 2) {
        if (state.activeQuizLevel > 1) {
            state.activeQuizLevel--;
        }
        state.consecutiveIncorrect = 0; // reset counter after adjusting
    }
}

function showQuestionExplanation(isCorrect, isTimeout = false) {
    const box = document.getElementById("quiz-feedback-box");
    const title = document.getElementById("feedback-title");
    const explanation = document.getElementById("feedback-explanation");
    const fact = document.getElementById("feedback-fact");
    
    if (isTimeout) {
        title.innerHTML = "⏱️ Time Out!";
        title.style.color = "var(--danger)";
    } else if (isCorrect) {
        title.innerHTML = "🎉 Correct!";
        title.style.color = "var(--secondary)";
    } else {
        title.innerHTML = "❌ Incorrect";
        title.style.color = "var(--danger)";
    }
    
    let correctText = "";
    const q = state.currentQuestion;
    if (q.type === "fib") {
        correctText = ` Correct answer: <b>${q.c}</b>. `;
    } else if (q.type === "match") {
        const mappings = q.left.map((item, idx) => `[${item} → ${q.right[q.c[idx]]}]`).join(", ");
        correctText = ` Correct pairings: <b>${mappings}</b>. `;
    }
    
    explanation.innerHTML = correctText + q.explanation;
    fact.innerText = q.fact;
    
    box.style.display = "block";
    
    // Scroll feedback into view
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function advanceQuiz() {
    state.quizCurrentIndex++;
    loadQuizQuestion();
}

function confirmExitQuiz() {
    if (confirm("Are you sure you want to exit the current mission? Any progress will be lost.")) {
        clearInterval(state.quizTimerInterval);
        window.location.hash = "#subjects";
    }
}

function finishQuiz() {
    clearInterval(state.quizTimerInterval);
    
    const totalQuestions = 5;
    const correct = state.quizCorrectAnswers;
    const scorePercentage = (correct / totalQuestions) * 100;
    
    // Quiz completion rewards
    let xpEarned = correct * 10;
    let starsEarned = correct * 2;
    
    if (correct === 5) {
        starsEarned += 5; // Perfect score bonus
    }
    
    // Apply subject level progression
    const subject = state.activeSubject;
    const oldSubLevel = state.currentUser.subjectLevels[subject] || 1;
    let subLevelMessage = "";
    
    if (scorePercentage >= 80) {
        // Upgrade subject level
        if (oldSubLevel < 4) {
            state.currentUser.subjectLevels[subject] = oldSubLevel + 1;
            subLevelMessage = `🌟 level Up! Your ${subject} skill level is now Level ${oldSubLevel + 1}! `;
            checkSubjectLevelBadges(subject, oldSubLevel + 1);
        } else {
            // Already Level 4, check for perfect score to award Mastery
            if (correct === 5) {
                checkSubjectLevelBadges(subject, 4, true);
            }
        }
    } else if (scorePercentage < 50) {
        // Downgrade subject level
        if (oldSubLevel > 1) {
            state.currentUser.subjectLevels[subject] = oldSubLevel - 1;
            subLevelMessage = `⚠️ Level Adjusted. Starting next ${subject} quiz at Level ${oldSubLevel - 1} for study review. `;
        }
    }

    // Save final stats
    state.currentUser.xp += xpEarned;
    state.currentUser.stars += starsEarned;
    state.currentUser.quizzesAttempted++;
    state.currentUser.totalQuestions += totalQuestions;
    state.currentUser.correctQuestions += correct;
    
    // Recalculate main level
    let oldMainLevel = state.currentUser.level;
    let newMainLevel = Math.floor(state.currentUser.xp / 100) + 1;
    state.currentUser.level = newMainLevel;
    
    let badgeUnlockText = "";
    // First Steps Badge
    if (state.currentUser.quizzesAttempted === 1 && !state.currentUser.badges.includes("First Steps")) {
        state.currentUser.badges.push("First Steps");
        badgeUnlockText += "🌱 'First Steps' Badge Unlocked! ";
    }
    
    // Subject specific perfect score badges (backward compatibility)
    const baseBadges = {
        science: "Science Star",
        math: "Math Master",
        tech: "Tech Genius",
        engineering: "Engineering Builder"
    };
    if (correct === 5 && !state.currentUser.badges.includes(baseBadges[subject])) {
        state.currentUser.badges.push(baseBadges[subject]);
        badgeUnlockText += `${BADGE_DETAILS[baseBadges[subject]].icon} '${baseBadges[subject]}' Badge Unlocked! `;
    }
    
    // STEM Explorer Master Badge Check
    const req = ["Science Star", "Math Master", "Tech Genius", "Engineering Builder"];
    if (req.every(b => state.currentUser.badges.includes(b)) && !state.currentUser.badges.includes("STEM Explorer")) {
        state.currentUser.badges.push("STEM Explorer");
        badgeUnlockText += "🏅 'STEM Explorer' Master Badge Unlocked! ";
    }

    if (newMainLevel > oldMainLevel) {
        badgeUnlockText += `🎉 Level Up! You reached global Level ${newMainLevel}! `;
    }

    // Update Daily Challenge progress
    updateDailyChallengeProgress("play", 1);
    if (subject === "tech") updateDailyChallengeProgress("play_tech", 1);
    if (subject === "engineering") updateDailyChallengeProgress("play_engineering", 1);
    if (correct >= 4) {
        if (subject === "science") updateDailyChallengeProgress("score_science", 1);
        if (subject === "math") updateDailyChallengeProgress("score_math", 1);
    }

    // Save user state
    saveCurrentUser();
    loadUserSession();
    
    // Render Results panel
    document.getElementById("quiz-active-state").style.display = "none";
    document.getElementById("quiz-complete-state").style.display = "block";
    
    document.getElementById("quiz-result-score").innerText = `${correct}/${totalQuestions}`;
    document.getElementById("quiz-result-xp-earned").innerText = `+${xpEarned} XP & +${starsEarned} Stars!`;
    
    const badgeLabel = document.getElementById("quiz-result-badge-unlocked");
    const infoText = subLevelMessage + badgeUnlockText;
    if (infoText) {
        badgeLabel.innerHTML = infoText;
        badgeLabel.style.display = "block";
    } else {
        badgeLabel.style.display = "none";
    }
    
    // Trigger celebration effects
    if (correct === 5 || badgeUnlockText || scorePercentage >= 80) {
        triggerConfetti();
    }
}

function checkSubjectLevelBadges(subj, level, completedLevel4 = false) {
    if (!state.currentUser) return;
    
    const subjectPrefix = {
        science: "Science",
        math: "Math",
        tech: "Tech",
        engineering: "Engineering"
    };
    
    const prefix = subjectPrefix[subj];
    let badgeName = "";
    
    if (completedLevel4) {
        const finalBadges = {
            science: "Science Visionary",
            math: "Math Master",
            tech: "Tech Wizard",
            engineering: "Engineering Visionary"
        };
        badgeName = finalBadges[subj];
    } else if (level === 2) {
        badgeName = `${prefix} Apprentice`;
    } else if (level === 3) {
        badgeName = `${prefix} Specialist`;
    } else if (level === 4) {
        badgeName = `${prefix} Expert`;
    }
    
    if (badgeName && !state.currentUser.badges.includes(badgeName)) {
        state.currentUser.badges.push(badgeName);
    }
}

// --- Leaderboard Rendering ---
function renderLeaderboard() {
    const podiumContainer = document.getElementById("leaderboard-podium");
    const listContainer = document.getElementById("leaderboard-list-container");
    
    if (!podiumContainer || !listContainer) return;

    // Combine mock users and current user
    let allPlayers = [...state.mockUsers];
    
    if (state.currentUser) {
        allPlayers = allPlayers.filter(p => p.name.toLowerCase() !== state.currentUser.username.toLowerCase());
        allPlayers.push({
            name: state.currentUser.username,
            class: state.currentUser.classLevel,
            xp: state.currentUser.xp,
            stars: state.currentUser.stars,
            streak: state.currentUser.streak,
            avatar: state.currentUser.avatar,
            badges: state.currentUser.badges,
            isCurrent: true
        });
    }

    // Filter based on dropdown grade
    const gradeFilter = document.getElementById("leaderboard-class-filter").value;
    if (gradeFilter !== "all") {
        allPlayers = allPlayers.filter(p => p.class === gradeFilter);
    }

    // Sort by XP descending
    allPlayers.sort((a, b) => b.xp - a.xp);

    // Render Podium (Top 3)
    podiumContainer.innerHTML = "";
    const top3 = allPlayers.slice(0, 3);
    
    const spotClasses = ["spot-1", "spot-2", "spot-3"];
    const trophies = ["🥇", "🥈", "🥉"];
    
    top3.forEach((player, idx) => {
        const podiumSpot = document.createElement("div");
        podiumSpot.className = `podium-spot ${spotClasses[idx]}`;
        podiumSpot.innerHTML = `
            <div class="podium-avatar">
                ${player.avatar}
                <span class="podium-badge">${trophies[idx]}</span>
            </div>
            <div class="podium-pedestal">
                <span class="podium-rank">${idx + 1}</span>
                <span class="podium-name" title="${player.name}">${player.name}</span>
                <span class="podium-xp">${player.xp} XP</span>
            </div>
        `;
        podiumContainer.appendChild(podiumSpot);
    });

    // Render Rankings List
    listContainer.innerHTML = "";
    allPlayers.forEach((player, idx) => {
        const row = document.createElement("div");
        row.className = `leaderboard-row ${player.isCurrent ? 'current-user-row' : ''}`;
        
        let badgesHTML = "";
        if (player.badges) {
            player.badges.slice(0, 3).forEach(bName => {
                const bMeta = BADGE_DETAILS[bName];
                if (bMeta) {
                    badgesHTML += `<span class="leaderboard-badge-icon" title="${bName}">${bMeta.icon}</span>`;
                }
            });
        }

        row.innerHTML = `
            <div class="leaderboard-rank-col">#${idx + 1}</div>
            <div class="leaderboard-avatar-col">${player.avatar}</div>
            <div class="leaderboard-name-col">${player.name} <span style="font-size:0.75rem; color:var(--text-muted);">(${player.isCurrent ? 'You - ' : ''}Class ${player.class})</span></div>
            <div class="leaderboard-xp-col">${player.xp} XP</div>
            <div class="leaderboard-badges-col">${badgesHTML}</div>
        `;
        listContainer.appendChild(row);
    });
}

// --- Achievements Rendering ---
function renderAchievements() {
    const shelf = document.getElementById("badges-shelf-container");
    if (!shelf) return;

    shelf.innerHTML = "";
    const userBadges = state.currentUser ? state.currentUser.badges : [];

    Object.keys(BADGE_DETAILS).forEach(badgeName => {
        const badge = BADGE_DETAILS[badgeName];
        const isUnlocked = userBadges.includes(badgeName);
        
        const card = document.createElement("div");
        card.className = `badge-card ${isUnlocked ? 'unlocked' : 'locked'}`;
        card.innerHTML = `
            <div class="badge-art">${badge.icon}</div>
            <div class="badge-name">${badgeName}</div>
            <div class="badge-desc">${badge.desc}</div>
            <span class="badge-status">${isUnlocked ? '✓ Unlocked' : '🔒 Locked'}</span>
        `;
        shelf.appendChild(card);
    });

    // Update Preview Text for active certificates
    updateCertificatePreview();
}

function updateCertificatePreview() {
    if (!state.currentUser) return;
    
    const selector = document.getElementById("cert-type-selector");
    const certType = selector ? selector.value : "global";
    
    const studentName = document.getElementById("cert-student-name");
    const dateText = document.getElementById("cert-date-text");
    const lockMsg = document.getElementById("cert-lock-message");
    const printBtn = document.getElementById("print-cert-btn");
    const previewContainer = document.getElementById("cert-preview");
    
    const titleDisplay = document.getElementById("cert-title-display");
    const subtitleDisplay = document.getElementById("cert-subtitle-display");
    const descriptionDisplay = document.getElementById("cert-description-display");
    
    studentName.innerText = state.currentUser.username;
    
    // Date formatting
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = String(today.getMonth() + 1).padStart(2, '0');
    let dd = String(today.getDate()).padStart(2, '0');
    dateText.innerText = `${yyyy}-${mm}-${dd}`;
    
    // Check unlock status based on certType
    let isUnlocked = false;
    let thresholdText = "";
    
    if (certType === "global") {
        isUnlocked = state.currentUser.xp >= 300;
        thresholdText = "Level 4 (300+ XP)";
        titleDisplay.innerText = "STEMQuest Certificate";
        subtitleDisplay.innerText = "Certificate of STEM Achievement";
        descriptionDisplay.innerText = "for successfully completing multiple learning missions across Science, Mathematics, Technology, and Engineering subjects and proving themselves as a qualified explorer.";
    } else {
        const subLevel = state.currentUser.subjectLevels[certType] || 1;
        isUnlocked = subLevel >= 4;
        thresholdText = `${certType.toUpperCase()} Level 4`;
        
        const subjTitles = {
            science: "Master of Science",
            math: "Master of Mathematics",
            tech: "Master of Technology",
            engineering: "Master of Engineering"
        };
        
        const subjDescs = {
            science: "for successfully mastering physical sciences, celestial models, and biology challenges to complete Level 4.",
            math: "for successfully mastering algebra, geometric theorems, and advanced probability to complete Level 4.",
            tech: "for successfully mastering programming structures, logical gates, and network layers to complete Level 4.",
            engineering: "for successfully mastering load-bearing design, simple machinery, and thermodynamics to complete Level 4."
        };
        
        titleDisplay.innerText = subjTitles[certType];
        subtitleDisplay.innerText = `STEMQuest ${certType.toUpperCase()} Certification`;
        descriptionDisplay.innerText = subjDescs[certType];
    }
    
    if (isUnlocked) {
        lockMsg.style.display = "none";
        printBtn.style.display = "inline-block";
        previewContainer.style.filter = "none";
    } else {
        lockMsg.style.display = "block";
        lockMsg.innerText = `🔒 Locked: Reach ${thresholdText} to activate print & download!`;
        printBtn.style.display = "none";
        previewContainer.style.filter = "blur(1.5px) opacity(0.8)";
    }
}

// --- Contact Submit Simulation ---
function handleContactSubmit(e) {
    e.preventDefault();
    document.getElementById("contact-name").value = "";
    document.getElementById("contact-message").value = "";
    
    const successBox = document.getElementById("contact-success");
    successBox.style.display = "block";
    
    setTimeout(() => {
        successBox.style.display = "none";
    }, 4000);
}

// --- Particles celebration confetti effect ---
function triggerConfetti() {
    const container = document.createElement("div");
    container.className = "confetti-container";
    document.body.appendChild(container);

    const colors = ["#4A90E2", "#2ECC71", "#F1C40F", "#E74C3C", "#FFD700", "#9B59B6"];
    
    // Spawn 80 confetti particles
    for (let i = 0; i < 80; i++) {
        const particle = document.createElement("div");
        particle.className = "confetti-particle";
        
        // Random coloring
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Random positioning across horizontal axis
        particle.style.left = `${Math.random() * 100}%`;
        
        // Random sizing
        const size = Math.random() * 8 + 6;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random delay & animation properties
        particle.style.animationDelay = `${Math.random() * 2}s`;
        particle.style.animationDuration = `${Math.random() * 2 + 2}s`;
        
        // Different shapes
        if (Math.random() > 0.5) {
            particle.style.borderRadius = "0"; // Squares
        }
        
        container.appendChild(particle);
    }

    // Remove particle container after animations end
    setTimeout(() => {
        container.remove();
    }, 4500);
}
