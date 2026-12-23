import { useState } from "react";

import inkColorsData from "../data/inkColors.json";

function shuffle(array: Array<any>) {
  let currentIndex = array.length;

  // While there remain elements to shuffle...
  while (currentIndex != 0) {
    // Pick a remaining element...
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }

  return array;
}

const data = shuffle(inkColorsData.data);

export default function Quiz() {
  const [score, setScore] = useState<number>(0);
  const [currentAnswer, setCurrentAnswer] = useState<number>(0);
  const [questionNumber, setQuestionNumber] = useState(0);
  const [message, setMessage] = useState<string>();

  return (
    <div className="flex flex-col justify-center items-center">
      <h1 className="text-9xl">Name the Fountain pen ink!</h1>
      {
        <div
          className={`w-3/4 h-[50vh] my-4 border-white border`}
          style={{ backgroundColor: data[questionNumber].strokeStyle }}
        ></div>
      }
      <ul className="menu menu-paged menu-vertical bg-base-200 rounded-box w-56 lg:w-auto">
        <li>
          <details>
            <summary className="">Choose an answer</summary>
            <ul className="">
              {data.map((item, i) => (
                <li key={i}>
                  <button onClick={() => setCurrentAnswer(i)}>{item.name}</button>
                </li>
              ))}
            </ul>
          </details>
        </li>
      </ul>

      <h1 className="my-3">Current answer: {data[currentAnswer].name}</h1>
      <h1>Score: {score}</h1>
      <h1 className="my-3">{message}</h1>
      <button
        className="btn btn-primary btn-outline"
        onClick={() => {
          if (data[currentAnswer].name === data[questionNumber].name) {
            setScore((prev: number) => prev + 1);
            setMessage("Correct!");
          } else {
            setMessage(`Incorrect. the answer was ${data[questionNumber].name}`);
          }

          if (questionNumber + 1 >= data.length) {
            setMessage((prev) => prev + "\nYou have completed the quiz! Thank you for your time.");
          } else {
            setQuestionNumber((prev) => prev + 1);
          }
        }}
      >
        Submit
      </button>
    </div>
  );
}
