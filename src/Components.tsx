export type SquareValue = "❌" | "🔵" | null;

function Square({
  value,
  onSquareClick,
}: {
  value: SquareValue;
  onSquareClick: () => void;
}) {
  return (
    <button
      className="w-full border-4 h-full text-8xl"
      onClick={onSquareClick}
      aria-label={`square-${value}`}
    >
      {value}
    </button>
  );
}

export function Board({xIsNext, squares, onPlay,}: {xIsNext: boolean; squares: SquareValue[];
     onPlay: (nextSquares: SquareValue[]) => void;
}) {
  function handleClick(i: number) {
    if (calculateWinner(squares) || squares[i]) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "❌" : "🔵";
    onPlay(nextSquares);
  }

  return (
    <div className="grid grid-cols-3 grid-rows-3 gap-1 size-112">
      {squares.map((value, i) => (
        <Square key={i} value={value} onSquareClick={() => handleClick(i)} />
      ))}
    </div>
  );
}

export function calculateWinner(squares: SquareValue[]): SquareValue {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  return null;
}
