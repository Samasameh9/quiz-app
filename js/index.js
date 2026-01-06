var selectcategory = document.getElementById("selectcategory");
var selectlevel = document.getElementById("selectlevel");
var nomofque = document.getElementById("nomofque");
var btnn = document.getElementById("btnn");
var form = document.getElementById("form");
var rowQuestion = document.getElementById("rowQuestion");
let questions;
let myquiz;

btnn.addEventListener("click", async function () {
  myquiz = new Quiz(selectcategory.value, nomofque.value, selectlevel.value);
  questions = await myquiz.getallque();
  form.classList.replace("d-flex", "d-none");
  let myque = new Questions(0);
  myque.display();
});
class Quiz {
  constructor(category, numbers, difficulty) {
    this.category = category;
    this.numbers = numbers;
    this.difficulty = difficulty;
    this.score = 0;
  }
  getapi() {
    return `https://opentdb.com/api.php?amount=${this.numbers}&category=${this.category}&difficulty=${this.difficulty}`;
  }
  async getallque() {
    let res = await fetch(this.getapi());
    let data = await res.json();
    return data.results;
  }
  showResult() {
    return `
      <div
        class="question shadow-lg col-lg-12  p-4 rounded-3 d-flex flex-column justify-content-center align-items-center gap-3"
      >
        <h2 class="mb-0">
        ${
          this.score == this.numbers
            ? `Congratulations 🎉`
            : `Your score is ${this.score}`
        }      
        </h2>
        <button class="again btn btn-primary rounded-pill"><i class="bi bi-arrow-repeat"></i> Try Again</button>
      </div>
    `;
  }
}
class Questions {
  constructor(index) {
    this.index = index;
    this.question = questions[index].question;
    this.category = questions[index].category;
    this.difficulty = questions[index].difficulty;
    this.correctAnswer = questions[index].correct_answer;
    this.incorrectAnswer = questions[index].incorrect_answers;
    this.myallanswers = this.getallanswers();
    this.isAnswered = false;
  }
  getallanswers() {
    let allanswers = [...this.incorrectAnswer, this.correctAnswer];
    allanswers.sort();
    return allanswers;
  }
  display() {
    const questionMarkUp = `
      <div
        class="question shadow-lg col-lg-6 offset-lg-3  p-4 rounded-3 d-flex flex-column justify-content-center align-items-center gap-3 animate__animated animate__bounceIn"
      >
        <div class="w-100 d-flex justify-content-between">
          <span class="btn btn-category">${this.category}</span>
          <span class="fs-6 btn btn-questions">${this.index + 1} of ${
      questions.length
    } Questions</span>
        </div>
        <h2 class="text-capitalize h4 text-center">${this.question}</h2>  
        <ul class="choices w-100 list-unstyled m-0 d-flex flex-wrap text-center">
        ${this.myallanswers
          .map((choice) => `<li>${choice}</li>`)
          .toString()
          .replaceAll(",", "")}
        </ul>
        <h2 class="text-capitalize text-center score-color h3 fw-bold"><i class="bi bi-emoji-laughing"></i> Score: ${
          myquiz.score
        }</h2>        
      </div>
    `;
    rowQuestion.innerHTML = questionMarkUp;

    let allchoices = document.querySelectorAll(".choices li");
    allchoices.forEach((li) => {
      li.addEventListener("click", () => {
        this.checkAnswer(li);
        this.nextQuestion();
      });
    });
  }

  checkAnswer(li) {
    if (!this.isAnswered) {
      this.isAnswered = true;
      if (li.innerHTML == this.correctAnswer) {
        li.classList.add("correct");
        myquiz.score++;
      } else {
        li.classList.add("wrong");
      }
    }
  }
  nextQuestion() {
    this.index++;

    setTimeout(() => {
      if (this.index < questions.length) {
        let mynewquestion = new Questions(this.index);
        mynewquestion.display();
      } else {
        let result = myquiz.showResult();
        rowQuestion.innerHTML = result;
        document.querySelector(".again").addEventListener("click", function () {
          window.location.reload();
        });
      }
    }, 1000);
  }
}
