var questions = [{
    ques : "What does HTML stand for?",
    a : "Hyper Text Markup",
    b : "Home tool Markup language",
    c : "HyperLinks and Text Markup language",
    correct : "a"
},{
       ques : "Which HTML element is used to define a paragraph?",
    a : "<br>",
    b : "<p>",
    c : "<pre>",
   correct : "b"
 
},{
    ques : "Which character is used to indicate an end tag (closing tag)?",
    a : ">",
    b : "<",
    c : "/",
    correct : "a"

},{
    ques : "HTML tags are enclosed within which type of brackets?",
    a : "< >",
    b : "{ }",
    c : "[ ]",
    correct : "a"

},{
    ques : "In HTML, which attribute is used to specify that an input field must be filled out",
    a : "required",
    b : "validate",
    c : "placeholder",
    correct : "a"


}];
var total = questions.length
var right = 0
var wrong = 0
var data1;
var quesbox = document.getElementById("quesbox")
var index = 0;

var optionInputs = document.querySelectorAll('.options')
function loadQuestion(){
    if(index === total){
       return  endQuiz()
    }
    reset()
    data1 = questions[index]
    console.log(data1);
    quesbox.innerText = `${index+1})   ${data1.ques}`;
    optionInputs[0].nextElementSibling.innerText = data1.a
        optionInputs[1].nextElementSibling.innerText = data1.b
    optionInputs[2].nextElementSibling.innerText = data1.c


}


function SubmitQuiz(){
        var ans = getAnswer()

    if(ans === data1.correct){
        right++
    }else{
        wrong++
    }
    index++;
    loadQuestion();
    return
}
function getAnswer() {
  let answer;




optionInputs.forEach(
        (input) => {
            if(input.checked){
                answer = input.value;
                 
                
            }
        }
    )
    return answer
}
function reset(){
    optionInputs.forEach(
        (input)=>{
            input.checked = false
        }
    )
}
function endQuiz(){
    document.getElementById("box").innerHTML = `<h2>Thankyou for playing</h2> <h2>${right} / ${total} are correct</h2>`
}
loadQuestion()
