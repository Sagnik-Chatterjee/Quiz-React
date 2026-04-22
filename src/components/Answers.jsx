import { useRef } from "react";
export default function Answers({answers,selectedAnswer,answerState, onSelect}){
    const shuffledAnswers=useRef();
    if(!shuffledAnswers.current){
    shuffledAnswers.current=[...answers];
    shuffledAnswers.current.sort(()=>Math.random() -0.5);
    }

    return (<ul id="answers">
        {shuffledAnswers.current.map(function (ans){
            const isSelected=selectedAnswer===ans;
            let cssclass='';
            if(answerState==='answered' && isSelected){
                cssclass='selected'
            }
            if((answerState==='correct' || answerState==='wrong') && isSelected){
                cssclass=answerState
            }

            return <li key={ans} className="answer">
                <button onClick={()=>onSelect(ans)} className={cssclass} disabled={answerState!==''}>{ans}</button>
            </li>;
        })}
    </ul>)
}