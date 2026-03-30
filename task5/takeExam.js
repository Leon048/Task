// --- Comprehensive Question Database (9 Exams x 10 Questions) ---
const allExams = {
    "Java Basic": [
        { q: "What is JVM?", options: ["Java Virtual Machine", "Java Variable Method", "Java Visual Mode", "None"], correct: 0 },
        { q: "Which keyword is used to create a class?", options: ["class()", "class", "struct", "define"], correct: 1 },
        { q: "Syntax to print in Java?", options: ["print()", "System.out.println()", "console.log()", "echo"], correct: 1 },
        { q: "Data type for 'A'?", options: ["String", "char", "Float", "int"], correct: 1 },
        { q: "How to declare an int?", options: ["int x = 5;", "num x = 5;", "var x : 5", "x = 5"], correct: 0 },
        { q: "Operator for addition?", options: ["&", "+", "*", "add"], correct: 1 },
        { q: "Boolean default value?", options: ["true", "null", "false", "0"], correct: 2 },
        { q: "Visibility in same class only?", options: ["public", "private", "protected", "global"], correct: 1 },
        { q: "Is Java a pointer-based language?", options: ["Yes", "No"], correct: 1 },
        { q: "Entry point method?", options: ["start()", "init()", "main()", "run()"], correct: 2 }
    ],
    "Java Intermediate": [
        { q: "Which keyword is used for inheritance?", options: ["implements", "extends", "inherits", "import"], correct: 1 },
        { q: "What is an Interface?", options: ["A class", "A blueprint for a class", "A variable", "A method"], correct: 1 },
        { q: "What is Polymorphism?", options: ["One form", "Many forms", "No forms", "Static forms"], correct: 1 },
        { q: "Which collection allows unique elements only?", options: ["List", "Set", "Map", "Vector"], correct: 1 },
        { q: "What is 'super' used for?", options: ["Access parent class", "Access child class", "Kill a thread", "None"], correct: 0 },
        { q: "Keyword to handle exceptions?", options: ["try-catch", "if-else", "error-handle", "check"], correct: 0 },
        { q: "What is encapsulation?", options: ["Data hiding", "Inheritance", "Speed", "Memory management"], correct: 0 },
        { q: "Which class is the root of all classes?", options: ["String", "Object", "Main", "Root"], correct: 1 },
        { q: "Can a constructor be private?", options: ["Yes", "No"], correct: 0 },
        { q: "What is the size of int in Java?", options: ["16-bit", "32-bit", "64-bit", "8-bit"], correct: 1 }
    ],
    "Java Advanced": [
        { q: "What is a Lambda expression?", options: ["Anonymous function", "New variable type", "A class", "A loop"], correct: 0 },
        { q: "What does JVM stand for?", options: ["Java Virtual Machine", "Java Very Much", "Java Visual Mode", "None"], correct: 0 },
        { q: "Which package contains the Stream API?", options: ["java.util.stream", "java.io", "java.lang", "java.sql"], correct: 0 },
        { q: "What is Reflection API?", options: ["Introspecting classes at runtime", "A mirror", "Drawing graphics", "UI tool"], correct: 0 },
        { q: "What is Hibernate?", options: ["ORM Framework", "Database", "Browser", "Compiler"], correct: 0 },
        { q: "Purpose of 'volatile' keyword?", options: ["Memory visibility", "Speed", "Security", "Serialization"], correct: 0 },
        { q: "What is the Spring Framework?", options: ["Dependency Injection", "A text editor", "A browser", "Operating System"], correct: 0 },
        { q: "Functional Interface has how many abstract methods?", options: ["One", "Two", "Zero", "Unlimited"], correct: 0 },
        { q: "Which tool is used to build Java projects?", options: ["Maven", "Node", "Pip", "Apt"], correct: 0 },
        { q: "Is 'String' immutable in Java?", options: ["Yes", "No"], correct: 0 }
    ],
    "Python Basic": [
        { q: "Python file extension?", options: [".py", ".python", ".pt", ".p"], correct: 0 },
        { q: "How to output text?", options: ["print()", "echo()", "printf()", "console.log()"], correct: 0 },
        { q: "Correct variable declaration?", options: ["x = 5", "int x = 5", "var x = 5", "let x = 5"], correct: 0 },
        { q: "Which keyword starts a function?", options: ["def", "func", "function", "define"], correct: 0 },
        { q: "Python is which type?", options: ["Interpreted", "Compiled", "Machine", "Assembly"], correct: 0 },
        { q: "List syntax?", options: ["[]", "{}", "()", "<>"], correct: 0 },
        { q: "Comment symbol?", options: ["#", "//", "/*", "--"], correct: 0 },
        { q: "Exponentiation operator?", options: ["**", "^", "exp", "^^"], correct: 0 },
        { q: "Is Python case sensitive?", options: ["Yes", "No"], correct: 0 },
        { q: "Logical 'and' in Python?", options: ["and", "&&", "&", "AND"], correct: 0 }
    ],
    "Python Intermediate": [
        { q: "What is a 'List Comprehension'?", options: ["Shorthand for loops", "A way to compress files", "A sorting method", "None"], correct: 0 },
        { q: "Dictionary key-value separator?", options: [":", "=", "->", "-"], correct: 0 },
        { q: "What is *args?", options: ["Variable arguments", "A pointer", "A multiplication", "A list"], correct: 0 },
        { q: "What is 'self' in a class?", options: ["Instance reference", "Static variable", "Global variable", "A keyword"], correct: 0 },
        { q: "How to handle errors?", options: ["try/except", "try/catch", "error/handle", "check/if"], correct: 0 },
        { q: "What is a decorator?", options: ["Function modifier", "A GUI tool", "A class", "A comment"], correct: 0 },
        { q: "Module for math operations?", options: ["math", "calc", "numbers", "science"], correct: 0 },
        { q: "How to import a library?", options: ["import", "include", "require", "using"], correct: 0 },
        { q: "Immutable sequence type?", options: ["tuple", "list", "set", "dict"], correct: 0 },
        { q: "Lambda functions are?", options: ["Anonymous", "Named", "Recursive", "Class-based"], correct: 0 }
    ],
    "Python Advanced": [
        { q: "What are Generators?", options: ["Functions with yield", "Power plants", "Class creators", "Variable types"], correct: 0 },
        { q: "What is PEP 8?", options: ["Style Guide", "A Python version", "A library", "A compiler"], correct: 0 },
        { q: "What is Global Interpreter Lock (GIL)?", options: ["Thread restriction", "Security tool", "A compiler", "Database lock"], correct: 0 },
        { q: "Dunder methods start with?", options: ["__", "$", "@", "#"], correct: 0 },
        { q: "What is a MetaClass?", options: ["Class that creates classes", "A big class", "A module", "None"], correct: 0 },
        { q: "Pickle module is used for?", options: ["Serialization", "Web scraping", "Hacking", "Math"], correct: 0 },
        { q: "What is Cython?", options: ["C-extensions for Python", "A snake", "A website", "A library"], correct: 0 },
        { q: "Asynchronous programming keyword?", options: ["async/await", "run/now", "fast/slow", "parallel"], correct: 0 },
        { q: "What is __init__?", options: ["Constructor", "Destructor", "Method", "Variable"], correct: 0 },
        { q: "Context managers use which keyword?", options: ["with", "use", "open", "for"], correct: 0 }
    ],
    "C++ Basic": [
        { q: "Who created C++?", options: ["Bjarne Stroustrup", "Guido van Rossum", "Dennis Ritchie", "James Gosling"], correct: 0 },
        { q: "End of statement character?", options: [";", ":", ".", ","], correct: 0 },
        { q: "Input function?", options: ["cin", "scanf", "input", "read"], correct: 0 },
        { q: "How to declare a constant?", options: ["const", "final", "fixed", "val"], correct: 0 },
        { q: "Header for input/output?", options: ["iostream", "stdio.h", "conio.h", "math.h"], correct: 0 },
        { q: "Boolean true value?", options: ["1", "T", "Yes", "true"], correct: 0 },
        { q: "Loop syntax?", options: ["for", "repeat", "loop", "during"], correct: 0 },
        { q: "Which operator is modulo?", options: ["%", "/", "*", "&"], correct: 0 },
        { q: "String header?", options: ["<string>", "<text>", "<char>", "none"], correct: 0 },
        { q: "Main function return type?", options: ["int", "void", "char", "float"], correct: 0 }
    ],
    "C++ Intermediate": [
        { q: "What is a Pointer?", options: ["Memory address", "A variable", "A function", "A class"], correct: 0 },
        { q: "Keyword for dynamic memory?", options: ["new", "malloc", "alloc", "create"], correct: 0 },
        { q: "Function with same name but different params?", options: ["Overloading", "Overriding", "Inheritance", "Friend"], correct: 0 },
        { q: "What is a 'Friend' function?", options: ["Accesses private members", "A public function", "A constructor", "None"], correct: 0 },
        { q: "Default access in Class?", options: ["private", "public", "protected", "friend"], correct: 0 },
        { q: "What is STL?", options: ["Standard Template Library", "Static Tool", "Simple Text", "None"], correct: 0 },
        { q: "Destructor symbol?", options: ["~", "!", "#", "@"], correct: 0 },
        { q: "Template purpose?", options: ["Generic programming", "Layout", "Security", "Design"], correct: 0 },
        { q: "Base class of inheritance?", options: ["Parent", "Base", "Super", "Root"], correct: 1 },
        { q: "Virtual function purpose?", options: ["Runtime polymorphism", "Speed", "Space", "Security"], correct: 0 }
    ],
    "C++ Advanced": [
        { q: "What is RAII?", options: ["Resource Acquisition Is Initialization", "Random Access", "A loop", "A class"], correct: 0 },
        { q: "Purpose of 'constexpr'?", options: ["Compile-time constant", "Fast speed", "Memory", "None"], correct: 0 },
        { q: "What are Smart Pointers?", options: ["Automatic memory management", "Faster pointers", "C pointers", "None"], correct: 0 },
        { q: "What is Move Semantics?", options: ["Efficient object transfer", "Moving files", "Animation", "Sorting"], correct: 0 },
        { q: "Lvalue vs Rvalue?", options: ["Expression types", "Left/Right math", "Pointers", "Classes"], correct: 0 },
        { q: "What is Multi-threading header?", options: ["<thread>", "<multi>", "<parallel>", "<process>"], correct: 0 },
        { q: "Exception safety levels?", options: ["Basic, Strong, Nothrow", "Good, Bad", "Easy, Hard", "None"], correct: 0 },
        { q: "What is Name Mangling?", options: ["Internal symbol naming", "Encryption", "Spam", "Optimization"], correct: 0 },
        { q: "Type of 'this' pointer?", options: ["Constant pointer", "Static", "Void", "Global"], correct: 0 },
        { q: "What is SFINAE?", options: ["Substitution Failure Is Not An Error", "A library", "A tool", "A compiler"], correct: 0 }
    ]
};

// --- Logic ---
let currentExamName = "";
let questions = [];
let currentIndex = 0;
let userAnswers = new Array(10).fill(null);

function init() {
    // 1. Get Exam Name from URL
    const urlParams = new URLSearchParams(window.location.search);
    currentExamName = urlParams.get('exam') || "Java Basic";

    // 2. Load Questions
    questions = allExams[currentExamName] || allExams["Java Basic"];

    // 3. Set Header
    document.getElementById('header-title').innerText = currentExamName + " Exam";

    renderQuestion();
}

function renderQuestion() {
    const q = questions[currentIndex];

    // Update Progress
    document.getElementById('question-tracker').innerText = `Question ${currentIndex + 1} / 10`;
    const progress = ((currentIndex + 1) / 10) * 100;
    document.getElementById('percentage-tracker').innerText = `${progress}%`;
    document.getElementById('progress-fill').style.width = `${progress}%`;

    // Update Text
    document.getElementById('question-text').innerText = q.q;

    // Update Options
    const container = document.getElementById('options-container');
    container.innerHTML = "";
    q.options.forEach((opt, index) => {
        const div = document.createElement('div');
        div.className = "option";
        if (userAnswers[currentIndex] === index) div.classList.add('selected');
        div.innerText = opt;
        div.onclick = () => {
            userAnswers[currentIndex] = index;
            renderQuestion();
        };
        container.appendChild(div);
    });

    // Handle Buttons
    document.getElementById('prev-btn').disabled = (currentIndex === 0);
    document.getElementById('next-btn').innerText = (currentIndex === 9) ? "Finish" : "Next";
}

function changeQuestion(dir) {
    if (dir === 1 && userAnswers[currentIndex] === null) {
        alert("Select an answer first!");
        return;
    }

    if (currentIndex + dir >= 0 && currentIndex + dir < 10) {
        currentIndex += dir;
        renderQuestion();
    } else if (currentIndex + dir === 10) {
        showResults();
    }
}

function showResults() {
    let score = 0;
    userAnswers.forEach((ans, i) => {
        if (ans === questions[i].correct) score++;
    });

    document.getElementById('quiz-section').classList.add('hidden');
    document.getElementById('result-section').classList.remove('hidden');

    document.getElementById('final-score').innerText = `${score} / 10`;
    document.getElementById('final-percent').innerText = `${(score/10)*100}%`;
}

init();