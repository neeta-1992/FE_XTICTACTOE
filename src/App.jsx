
import React, { useState } from "react";
import "./index.css";

function App() {
    // Winning combinations
    const winningPatterns = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    // Game states
    const [board, setBoard] = useState(Array(9).fill(""));
    const [currentPlayer, setCurrentPlayer] = useState("X");
    const [winner, setWinner] = useState(null);
    const [winningCells, setWinningCells] = useState([]);
    const [isDraw, setIsDraw] = useState(false);

    // Score states
    const [scores, setScores] = useState({
        X: 0,
        O: 0,
        draws: 0,
    });

    // Check winner
    const checkWinner = (updatedBoard) => {
        for (const pattern of winningPatterns) {
            const [a, b, c] = pattern;

            if (
                updatedBoard[a] &&
                updatedBoard[a] === updatedBoard[b] &&
                updatedBoard[a] === updatedBoard[c]
            ) {
                return {
                    player: updatedBoard[a],
                    cells: pattern,
                };
            }
        }

        return null;
    };

    // Handle cell click
    const handleCellClick = (index) => {
        // Ignore clicks if cell is occupied or game is over
        if (board[index] || winner || isDraw) {
            return;
        }

        const updatedBoard = [...board];
        updatedBoard[index] = currentPlayer;

        setBoard(updatedBoard);

        // Check for winner
        const result = checkWinner(updatedBoard);

        if (result) {
            setWinner(result.player);
            setWinningCells(result.cells);

            setScores((prevScores) => ({
                ...prevScores,
                [result.player]: prevScores[result.player] + 1,
            }));

            return;
        }

        // Check for draw
        if (updatedBoard.every((cell) => cell !== "")) {
            setIsDraw(true);

            setScores((prevScores) => ({
                ...prevScores,
                draws: prevScores.draws + 1,
            }));

            return;
        }

        // Switch player
        setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    };

    // Restart current round while keeping scores
    const restartRound = () => {
        setBoard(Array(9).fill(""));
        setCurrentPlayer("X");
        setWinner(null);
        setWinningCells([]);
        setIsDraw(false);
    };

    // Reset entire game including scores
    const resetAll = () => {
        restartRound();

        setScores({
            X: 0,
            O: 0,
            draws: 0,
        });
    };

    return (
        <div className="app-container">
            <div className="game-card">

                {/* Heading */}
                <div className="header">
                    <h1>Tic-Tac-Toe</h1>
                    <p>Play with a friend and see who wins!</p>
                </div>

                {/* Score Section */}
                <div className="score-section">
                    <div className="score-card">
                        <span className="score-label">X:</span>
                        <strong>{scores.X}</strong>
                    </div>

                    <div className="score-card">
                        <span className="score-label">Draws:</span>
                        <strong>{scores.draws}</strong>
                    </div>

                    <div className="score-card">
                        <span className="score-label">O:</span>
                        <strong>{scores.O}</strong>
                    </div>
                </div>

                {/* Turn Display */}
                <div className="turn-message">
                    {winner
                        ? `${winner} Wins!`
                        : isDraw
                            ? "It's a Draw!"
                            : `Current Turn: ${currentPlayer}`}
                </div>

                {/* Game Board */}
                <div className="game-board">
                    {board.map((cell, index) => (
                        <button
                            type="button"
                            key={index}
                            className={`cell ${winningCells.includes(index) ? "winning-cell" : ""
                                } ${cell === "X" ? "x-cell" : "o-cell"}`}
                            onClick={() => handleCellClick(index)}
                            disabled={Boolean(cell) || Boolean(winner) || isDraw}
                        >
                            {cell}
                        </button>
                    ))}
                </div>

                {/* Game Actions */}
                <div className="game-actions">
                    <button
                        type="button"
                        className="restart-button"
                        onClick={restartRound}
                    >
                        {winner || isDraw ? "Play Again" : "Restart Round"}
                    </button>

                    <button
                        type="button"
                        className="reset-button"
                        onClick={resetAll}
                    >
                        Reset All
                    </button>
                </div>

            </div>
        </div>
    );
}

export default App;
