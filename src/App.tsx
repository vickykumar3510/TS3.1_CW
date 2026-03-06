import Header from "./components/Header"
import Quiz from "./components/Quiz";
import Score from "./components/Score";
import { quizData } from "./data/quizData.content";

export default function App(){
  return(
    <div>
      <Header title={'Quiz App'}/>

      {quizData.map((quiz, index) => (
              <Quiz key={index} quiz={quiz} />
      ))}

      <Score currentScore={0} totalScore={3}/>

    </div>
  )
}