// NAME

const myName =
"Hello, I'm Neelmayank Rawat";



// ABOUT

const aboutMe =

"Passionate about Artificial Intelligence, Data Science, Machine Learning, Cloud Computing, Generative AI and scalable intelligent systems.";





// SKILLS

const mySkills = [

    "Python",
    "Java",
    "C++",
    "JavaScript",
    "SQL",

    "Machine Learning",
    "Deep Learning",
    "Artificial Intelligence",
    "Neural Networks",
    "Computer Vision",
    "Natural Language Processing",

    "Generative AI",
    "Large Language Models",
    "Prompt Engineering",

    "Data Science",
    "Data Analytics",
    "Data Visualization",
    "Statistical Analysis",

    "TensorFlow",
    "PyTorch",
    "Scikit-learn",
    "Pandas",
    "NumPy",

    "Apache Spark",
    "Databricks",
    "Hadoop",

    "Cloud Computing",
    "AWS",
    "Microsoft Azure",

    "MySQL",
    "MongoDB",

    "REST APIs",
    "Git",
    "GitHub",

    "MLOps",
    "Feature Engineering",
    "Model Deployment",

    "Problem Solving",
    "Analytical Thinking"
];




// INSERT NAME

document.getElementById("name").innerHTML =

`<span>${myName}</span>`;




// INSERT ABOUT

document.getElementById("about").innerHTML =

aboutMe;




// DISPLAY SKILLS

let skillsHTML = "";

for(let i = 0; i < mySkills.length; i++) {

    skillsHTML +=

    `<span>${mySkills[i]}</span>`;
}

document.getElementById("skills").innerHTML =

skillsHTML;




// TYPING EFFECT

const text =

"B.Tech Student | AI & Data Science Enthusiast";


let index = 0;


function typingEffect() {

    if(index < text.length) {

        document.getElementById("typing")
        .innerHTML += text.charAt(index);

        index++;

        setTimeout(typingEffect, 80);
    }
}

typingEffect();




// BUTTON SCROLL

function scrollToSection() {

    document.getElementById("future")
    .scrollIntoView({

        behavior: "smooth"
    });
}