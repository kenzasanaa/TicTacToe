import './App.css'
import type { SquareValue } from "./Components";
import { Board, calculateWinner } from "./Components";
import { useState } from 'react';

export default function App() {
const [history, setHistory] = useState<SquareValue[][]>([Array(9).fill(null)]);
const [currentMove, setCurrentMove] = useState<number>(0);
const winner = calculateWinner(history[currentMove]);
const xIsNext = !(currentMove % 2);
const status = winner ? "Winner"  + winner : "Next player : " + (xIsNext ? "❌" : "🔵");

 function handleplay(nextSquares: SquareValue[]){
  const newHistory = history.slice(0, currentMove + 1);
  
  setHistory([...newHistory, nextSquares]);
  setCurrentMove(newHistory.length);
 }

  function clear(){
    setHistory([Array(9).fill(null) as SquareValue[]]);
    setCurrentMove(0);
  }
  return (
    <main className="py-24 min-h-dvh bg-gray-100 p-4">
      <div className="flex flex-col gap-8 w-full max-w-3xl mx-auto shadow-2xl p-8 bg-white rounded-2xl">
        <h1 className="text-4xl font-bold text-center">Tic Tac Toe</h1>
        <div className="mx-auto flex gap-4">
          <Board
            xIsNext={xIsNext}
            squares={history[currentMove] ?? Array(9).fill(null) as SquareValue[]}

            onPlay={handleplay}
          />
          <ul className="flex flex-col gap-1">
            {history.map(
              (_ , i) => (
                <li key={i}>
                  <button className="py-1 px-2 bg-amber-500 rounded-xl hover:bg-amber-700 text-white cursor-pointer text-xs"
                  onClick={() => setCurrentMove(i)}>
                    {i === 0 ? "Go to game start" : "Go to move #" + i}
                  </button>
                </li>
              ),
            )}
          </ul>
        </div>
        <div className="flex justify-between items-center">
          <div className="text-3xl"> {status}</div>

          <button className="px-4 py-2 bg-teal-500 rounded-xl hover:bg-teal-700 text-white cursor-pointer"
          onClick={clear}>
            clear
          </button>
        </div>
      </div>
    </main>
  );
}