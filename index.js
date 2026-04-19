// Step 01; quiz data

let quizData = [
    {
        question: "What does HTML Stands for?",
        Option: [
            "Hypertext Markup Language",
           "Hyper Transfer Markup Language",
           "HyperText Machine Language",
           "Hyperlink and Text Markup Language",
        ],
        correct: 0,
    },
    {
         question: "which CSS property is used to control spacing between elements?",
        Option: ["Margin", "Padding", "Spacing", "border-spacing"],
        correct: 1,
    },
    {
         question: "what is the Javascript function used to select an Html element by its id",
        Option: [
            "document.querry",
           "getElementById",
           "selectElement",
           "findElementById",
        ],
        correct: 1,
    },
    {
         question: "In React.Js, which hook is used to perform side effect in function component?",
        Option: ["useEffect", "useState", "useContext", "useReducer"],
        correct: 0,
    },
    {
         question: "Which Html tag is used to create an ordered list?",
        Option: ["<ul>", "<li>", "<ol>", "<dl>"],
        correct: 2,
    }
];

// step 2: Javascript initialization
let quiz = document.querySelector("#quiz")
let AnswerElm = document.querySelectorAll(".Answer");
let [questionElm, option_1, option_2, option_3, option_4,]= document.querySelectorAll
("#question, #option_1, #option_2, #option_3, #option_4");
let SubmitBtn = document.querySelector("#submit")
let currentQuiz = 0;
let score = 0;

// step:3 Load Quiz Function
let loadQuiz = ( ) => {
    let { question, Option}= quizData[currentQuiz];
    console.log(Option);
    questionElm.innerHTML= question;
    Option.forEach(
        (curOption, index)=>(window[`option_${index + 1}`].textContent = curOption)
    );
};
loadQuiz();

// step:4 Get Selected Answer Function on Button Click

let getSelectedOption = () =>{
    let ans_index;
    AnswerElm.forEach((curOption, index)=> {
        if(curOption.checked){
            ans_index= index;
        }
    });
    return ans_index;
};
let deselectedAnswers = () => {
    AnswerElm.forEach((curOption)=> curOption.checked = false);
};
SubmitBtn.addEventListener(`click`, function(){
    let selectedOptionIndex = getSelectedOption();
    console.log(selectedOptionIndex);

if(selectedOptionIndex === quizData[currentQuiz].correct){
    score = score + 1;
}
    currentQuiz++;
    if(currentQuiz < quizData.length){
        deselectedAnswers();
        loadQuiz();
    } else {
        quiz.innerHTML = `
        <div class="result">
            <h2> 🏆 Your Score: ${score}/${quizData.length} Correct Answers</h2>
            <p>Congratulations on completing the quiz!🎉</p>
            <button class="reload-btn" onClick="location.reload()">🔄 Play Again</button>
        </div>
        `;
    }
});