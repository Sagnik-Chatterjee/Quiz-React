import quizComplete from "../assets/quiz-complete.png";
import questions from "../questions";
export default function Summary({answers}){
    const n=questions.length;
    let unattemped=0;
    let c=0;
    let w=0;
    for(let i=0;i<n;i++){
        if(answers[i]===null){
            unattemped++;
        }
        else if(questions[i].answers[0]===answers[i]){
            c++;
        }else{
            w++;
        }
    }
    return <div id="summary">
            <img src={quizComplete} alt="" />
            <h2>Quiz Completed</h2>
            <div id="summary-stats">
                <p>
                    <span className="number">{unattemped}</span>
                    <span className="text">skipped</span>
                </p>
                <p>
                    <span className="number">{c}</span>
                    <span className="text">answered correctly</span>
                </p>
                <p>
                    <span className="number">{w}</span>
                    <span className="text">answered incorrectly</span>
                </p>
            </div>

            <ol>
                {questions.map(function(question,i){
                    return <li>
                    <h3>{i+1}</h3>
                    <p className="question">{question.text}</p>
                    <p className="user-answer">{question.answers[0]}</p>
                </li>
                })}
                
            </ol>
        </div>
}