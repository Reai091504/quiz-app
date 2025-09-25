// Quiz Questions Database for Elementary Students
const quizQuestions = {
    filipino: [
        {
            question: "Ano ang tawag sa pangunahing tauhan sa kwento?",
            options: ["Protagonist", "Antagonist", "Narrator", "Author"],
            correct: 0,
            explanation: "Ang protagonist ay ang pangunahing tauhan sa kwento."
        },
        {
            question: "Alin sa mga sumusunod ang pangngalan?",
            options: ["Mabilis", "Kumakain", "Bahay", "Maganda"],
            correct: 2,
            explanation: "Ang 'bahay' ay pangngalan dahil ito ay pangalan ng bagay."
        },
        {
            question: "Ano ang kahulugan ng salitang 'masaya'?",
            options: ["Malungkot", "Galit", "Tuwa", "Takot"],
            correct: 2,
            explanation: "Ang 'masaya' ay nangangahulugang may tuwa o kasiyahan."
        },
        {
            question: "Ilang pantig ang meron sa salitang 'pamilya'?",
            options: ["2", "3", "4", "5"],
            correct: 1,
            explanation: "Ang 'pamilya' ay may tatlong pantig: pa-mil-ya."
        },
        {
            question: "Ano ang tamang baybay ng salitang 'eskwela'?",
            options: ["Iskwela", "Eskwela", "Askwela", "Uskwela"],
            correct: 1,
            explanation: "Ang tamang baybay ay 'eskwela' na may E sa simula."
        },
        {
            question: "Alin ang tamang pagkakaayos ng mga salita ayon sa alpabeto?",
            options: ["Aso, Bata, Dahon", "Bata, Aso, Dahon", "Dahon, Bata, Aso", "Aso, Dahon, Bata"],
            correct: 0,
            explanation: "Ang tamang pagkakaayos ay A, B, D: Aso, Bata, Dahon."
        },
        {
            question: "Ano ang tawag sa grupo ng mga salita na may kumpletong kaisipan?",
            options: ["Salita", "Pangungusap", "Talata", "Kwento"],
            correct: 1,
            explanation: "Ang pangungusap ay grupo ng mga salita na may kumpletong kaisipan."
        },
        {
            question: "Alin sa mga sumusunod ang pang-uri?",
            options: ["Takbo", "Malaki", "Mesa", "Kumain"],
            correct: 1,
            explanation: "Ang 'malaki' ay pang-uri dahil naglalarawan ito ng pangngalan."
        },
        {
            question: "Ano ang tawag sa simula ng kwento?",
            options: ["Gitna", "Wakas", "Simula", "Panimula"],
            correct: 3,
            explanation: "Ang panimula ay ang simula ng kwento kung saan nagsisimula ang mga pangyayari."
        },
        {
            question: "Alin ang tamang gamit ng malaking titik?",
            options: ["juan dela cruz", "Juan Dela Cruz", "JUAN DELA CRUZ", "juan DELA cruz"],
            correct: 1,
            explanation: "Ang mga pangalan ng tao ay nagsisimula sa malaking titik sa bawat salita."
        }
    ],
    
    english: [
        {
            question: "What is the plural form of 'child'?",
            options: ["Childs", "Children", "Childes", "Child's"],
            correct: 1,
            explanation: "The plural form of 'child' is 'children', which is an irregular plural."
        },
        {
            question: "Which word is a verb?",
            options: ["Happy", "Run", "Blue", "Cat"],
            correct: 1,
            explanation: "'Run' is a verb because it shows an action."
        },
        {
            question: "What comes after 'A' in the alphabet?",
            options: ["C", "B", "D", "E"],
            correct: 1,
            explanation: "The letter 'B' comes after 'A' in the alphabet."
        },
        {
            question: "Which sentence is correct?",
            options: ["I are happy.", "I is happy.", "I am happy.", "I be happy."],
            correct: 2,
            explanation: "'I am happy' is correct because 'am' is the right form of 'be' with 'I'."
        },
        {
            question: "What is the opposite of 'big'?",
            options: ["Large", "Huge", "Small", "Tall"],
            correct: 2,
            explanation: "'Small' is the opposite of 'big'."
        },
        {
            question: "Which word rhymes with 'cat'?",
            options: ["Dog", "Hat", "Fish", "Bird"],
            correct: 1,
            explanation: "'Hat' rhymes with 'cat' because they both end with the '-at' sound."
        },
        {
            question: "What type of word is 'quickly'?",
            options: ["Noun", "Verb", "Adjective", "Adverb"],
            correct: 3,
            explanation: "'Quickly' is an adverb because it describes how something is done."
        },
        {
            question: "Which is a complete sentence?",
            options: ["Running fast", "The dog", "She reads books", "Very happy"],
            correct: 2,
            explanation: "'She reads books' is complete because it has a subject and a verb."
        },
        {
            question: "What is the past tense of 'go'?",
            options: ["Goed", "Gone", "Went", "Going"],
            correct: 2,
            explanation: "The past tense of 'go' is 'went'."
        },
        {
            question: "Which word needs a capital letter?",
            options: ["dog", "monday", "happy", "run"],
            correct: 1,
            explanation: "'Monday' needs a capital letter because it's the name of a day."
        }
    ],
    
    math: [
        {
            question: "What is 5 + 3?",
            options: ["6", "7", "8", "9"],
            correct: 2,
            explanation: "5 + 3 = 8. When we add 5 and 3, we get 8."
        },
        {
            question: "What is 10 - 4?",
            options: ["5", "6", "7", "8"],
            correct: 1,
            explanation: "10 - 4 = 6. When we subtract 4 from 10, we get 6."
        },
        {
            question: "How many sides does a triangle have?",
            options: ["2", "3", "4", "5"],
            correct: 1,
            explanation: "A triangle has 3 sides. That's why it's called a 'tri-angle'."
        },
        {
            question: "What is 2 × 4?",
            options: ["6", "7", "8", "9"],
            correct: 2,
            explanation: "2 × 4 = 8. This means 2 groups of 4, or 4 + 4 = 8."
        },
        {
            question: "Which number comes next: 2, 4, 6, __?",
            options: ["7", "8", "9", "10"],
            correct: 1,
            explanation: "The pattern is counting by 2s: 2, 4, 6, 8."
        },
        {
            question: "What is half of 10?",
            options: ["3", "4", "5", "6"],
            correct: 2,
            explanation: "Half of 10 is 5. When we divide 10 by 2, we get 5."
        },
        {
            question: "How many minutes are in 1 hour?",
            options: ["50", "60", "70", "80"],
            correct: 1,
            explanation: "There are 60 minutes in 1 hour."
        },
        {
            question: "What is 15 ÷ 3?",
            options: ["4", "5", "6", "7"],
            correct: 1,
            explanation: "15 ÷ 3 = 5. This means 15 divided into 3 equal groups gives us 5 in each group."
        },
        {
            question: "Which is the largest number?",
            options: ["25", "52", "15", "35"],
            correct: 1,
            explanation: "52 is the largest number among the choices."
        },
        {
            question: "What shape has 4 equal sides?",
            options: ["Circle", "Triangle", "Square", "Rectangle"],
            correct: 2,
            explanation: "A square has 4 equal sides and 4 right angles."
        }
    ],
    
    science: [
        {
            question: "What do plants need to grow?",
            options: ["Only water", "Only sunlight", "Water, sunlight, and air", "Only soil"],
            correct: 2,
            explanation: "Plants need water, sunlight, and air (carbon dioxide) to grow through photosynthesis."
        },
        {
            question: "How many legs does a spider have?",
            options: ["6", "8", "10", "12"],
            correct: 1,
            explanation: "Spiders have 8 legs. This makes them different from insects, which have 6 legs."
        },
        {
            question: "What is the closest star to Earth?",
            options: ["Moon", "Sun", "Mars", "Venus"],
            correct: 1,
            explanation: "The Sun is the closest star to Earth. The Moon is not a star, it's a satellite."
        },
        {
            question: "What happens to water when it freezes?",
            options: ["It becomes gas", "It becomes ice", "It disappears", "It becomes hot"],
            correct: 1,
            explanation: "When water freezes at 0°C (32°F), it becomes ice, which is solid water."
        },
        {
            question: "Which animal is a mammal?",
            options: ["Fish", "Bird", "Dog", "Butterfly"],
            correct: 2,
            explanation: "A dog is a mammal because it has fur, gives birth to live babies, and feeds milk to its young."
        },
        {
            question: "What do we call baby frogs?",
            options: ["Puppies", "Kittens", "Tadpoles", "Chicks"],
            correct: 2,
            explanation: "Baby frogs are called tadpoles. They live in water and have tails before becoming adult frogs."
        },
        {
            question: "How many seasons are there in a year?",
            options: ["2", "3", "4", "5"],
            correct: 2,
            explanation: "There are 4 seasons in a year: spring, summer, fall (autumn), and winter."
        },
        {
            question: "What gas do we breathe in?",
            options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"],
            correct: 1,
            explanation: "We breathe in oxygen from the air. Our bodies need oxygen to survive."
        },
        {
            question: "What is the hardest natural substance?",
            options: ["Gold", "Iron", "Diamond", "Silver"],
            correct: 2,
            explanation: "Diamond is the hardest natural substance. It's so hard it can cut through glass."
        },
        {
            question: "What do caterpillars turn into?",
            options: ["Bees", "Butterflies", "Birds", "Beetles"],
            correct: 1,
            explanation: "Caterpillars turn into butterflies through a process called metamorphosis."
        }
    ],

    colors: [
        {
            question: "What color is the sky on a sunny day?",
            options: ["Blue", "Green", "Orange", "Purple"],
            correct: 0,
            explanation: "On a clear, sunny day, the sky looks blue."
        },
        {
            question: "Which fruit is usually red when ripe?",
            options: ["Banana", "Apple", "Grapes", "Orange"],
            correct: 1,
            explanation: "Ripe apples are commonly red in color."
        },
        {
            question: "What color do you get when you mix blue and yellow?",
            options: ["Green", "Purple", "Orange", "Pink"],
            correct: 0,
            explanation: "Mixing blue and yellow makes green."
        },
        {
            question: "Which color means stop on a traffic light?",
            options: ["Blue", "Yellow", "Red", "Green"],
            correct: 2,
            explanation: "Red on a traffic light means stop."
        },
        {
            question: "What color are most school buses?",
            options: ["Purple", "Yellow", "Black", "White"],
            correct: 1,
            explanation: "Most school buses are bright yellow so they can be seen easily."
        },
        {
            question: "Which color is made when you mix red and white?",
            options: ["Pink", "Brown", "Gray", "Teal"],
            correct: 0,
            explanation: "Red mixed with white makes pink."
        },
        {
            question: "What color are the leaves of most trees?",
            options: ["Green", "Blue", "Red", "Black"],
            correct: 0,
            explanation: "Most tree leaves are green because they contain chlorophyll."
        },
        {
            question: "Which color is associated with being calm and like the ocean?",
            options: ["Blue", "Red", "Yellow", "Orange"],
            correct: 0,
            explanation: "Blue is often described as calm like the ocean or sky."
        },
        {
            question: "Which of these is a primary color?",
            options: ["Green", "Orange", "Purple", "Yellow"],
            correct: 3,
            explanation: "Yellow is one of the three primary colors (red, blue, yellow)."
        },
        {
            question: "What color is a ripe banana?",
            options: ["Blue", "Yellow", "Red", "Brown"],
            correct: 1,
            explanation: "Ripe bananas are bright yellow."
        }
    ],

    shapes: [
        {
            question: "How many sides does a square have?",
            options: ["3", "4", "5", "6"],
            correct: 1,
            explanation: "A square has 4 equal sides."
        },
        {
            question: "What shape is a pizza when it comes in a whole pie?",
            options: ["Square", "Triangle", "Circle", "Rectangle"],
            correct: 2,
            explanation: "A whole pizza is usually shaped like a circle."
        },
        {
            question: "Which shape looks like a ball?",
            options: ["Cube", "Sphere", "Pyramid", "Cylinder"],
            correct: 1,
            explanation: "A sphere is round like a ball."
        },
        {
            question: "How many corners does a triangle have?",
            options: ["2", "3", "4", "5"],
            correct: 1,
            explanation: "A triangle has 3 corners (vertices)."
        },
        {
            question: "Which shape rolls easily because it has no corners?",
            options: ["Square", "Rectangle", "Circle", "Triangle"],
            correct: 2,
            explanation: "A circle has no corners, so it rolls smoothly."
        },
        {
            question: "What do you call a shape with 5 sides?",
            options: ["Triangle", "Pentagon", "Hexagon", "Octagon"],
            correct: 1,
            explanation: "A pentagon is a shape that has 5 sides."
        },
        {
            question: "Which shape looks like a slice of pizza?",
            options: ["Circle", "Triangle", "Square", "Rectangle"],
            correct: 1,
            explanation: "A slice of pizza looks like a triangle."
        },
        {
            question: "How many faces does a cube have?",
            options: ["4", "6", "8", "10"],
            correct: 1,
            explanation: "A cube has 6 square faces."
        },
        {
            question: "Which shape is used for traffic stop signs?",
            options: ["Triangle", "Circle", "Octagon", "Hexagon"],
            correct: 2,
            explanation: "Stop signs are shaped like an octagon with 8 sides."
        },
        {
            question: "What shape is a doorway usually?",
            options: ["Rectangle", "Circle", "Triangle", "Pentagon"],
            correct: 0,
            explanation: "Most doorways are rectangular in shape."
        }
    ]
};

// Subject information for display
const subjectInfo = {
    filipino: {
        title: "Filipino Quiz",
        icon: "🇵🇭",
        description: "Mga tanong sa wikang Filipino"
    },
    english: {
        title: "English Quiz", 
        icon: "📚",
        description: "Fun English questions"
    },
    math: {
        title: "Math Quiz",
        icon: "🔢", 
        description: "Numbers and calculations"
    },
    science: {
        title: "Science Quiz",
        icon: "🔬",
        description: "Discover the world around us"
    },
    colors: {
        title: "Colors Quiz",
        icon: "🎨",
        description: "Learn all about colors"
    },
    shapes: {
        title: "Shapes Quiz",
        icon: "🔺",
        description: "Explore fun shapes"
    }
};
