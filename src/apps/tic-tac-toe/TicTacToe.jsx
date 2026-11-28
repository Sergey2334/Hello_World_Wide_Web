import { useState, useMemo, useEffect, useCallback } from 'react';
import { RotateCcw, Trash2 } from 'lucide-react';
import {
    BOARD_SIZE,
    PLAYERS,
    GAME_MODES,
    BOT_DIFFICULTIES,
    BOT_CONFIG,
    GAME_STATUS,
    TIC_TAC_TOE_MESSAGES,
} from './config/gameConfig';
import { TicTacToeEngine } from './models/TicTacToeEngine';
import { BoardCell } from './components/BoardCell';
import { useCelebration } from '../../shared/context/CelebrationContext';
import './TicTacToe.css';

const INITIAL_SCORES = {
    [PLAYERS.X.id]: 0,
    [PLAYERS.O.id]: 0,
    draws: 0,
};

export function TicTacToe() {
    const engine = useMemo(() => new TicTacToeEngine(BOARD_SIZE, PLAYERS), []);
    const { celebrate } = useCelebration();

    const [board, setBoard] = useState(() => engine.createInitialBoard());
    const [currentPlayer, setCurrentPlayer] = useState(PLAYERS.X.id);
    const [scores, setScores] = useState(INITIAL_SCORES);

    // Mode & Difficulty State (Default: Vs. Byte on Genius difficulty!)
    const [gameMode, setGameMode] = useState(GAME_MODES.PVE.id);
    const [difficulty, setDifficulty] = useState(BOT_DIFFICULTIES.UNBEATABLE.id);

    const { status, winner, winningLine } = useMemo(
        () => engine.evaluateBoard(board),
        [engine, board]
    );

    const isGameOver = status !== GAME_STATUS.PLAYING;
    const isVsBot = gameMode === GAME_MODES.PVE.id;
    const isBotTurn =
        !isGameOver && isVsBot && currentPlayer === BOT_CONFIG.BOT_PLAYER_ID;

    // Shared move handler used by both Human clicks and Byte's AI!
    const applyMove = useCallback(
        (index, playerId) => {
            if (board[index] !== null) return;

            const nextBoard = [...board];
            nextBoard[index] = playerId;
            setBoard(nextBoard);

            const outcome = engine.evaluateBoard(nextBoard);

            if (outcome.status === GAME_STATUS.WON) {
                setScores((prev) => ({
                    ...prev,
                    [outcome.winner]: prev[outcome.winner] + 1,
                }));
                celebrate(TIC_TAC_TOE_MESSAGES.WIN[gameMode][outcome.winner]);
            } else if (outcome.status === GAME_STATUS.DRAW) {
                setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
                celebrate(TIC_TAC_TOE_MESSAGES.DRAW[gameMode]);
            } else {
                setCurrentPlayer(engine.getNextPlayer(playerId));
            }
        },
        [board, engine, celebrate, gameMode]
    );

    // Trigger Byte's move automatically when it's his turn
    useEffect(() => {
        if (!isBotTurn) return;

        const timer = setTimeout(() => {
            const botIndex = engine.getBotMove(board, difficulty);
            if (botIndex !== -1) {
                applyMove(botIndex, BOT_CONFIG.BOT_PLAYER_ID);
            }
        }, BOT_CONFIG.THINK_DELAY_MS);

        return () => clearTimeout(timer);
    }, [isBotTurn, board, difficulty, engine, applyMove]);

    function handleCellSelect(index) {
        if (isGameOver || isBotTurn || board[index] !== null) return;
        applyMove(index, currentPlayer);
    }

    function handleNextRound() {
        setBoard(engine.createInitialBoard());
        setCurrentPlayer(PLAYERS.X.id);
    }

    function handleResetAll() {
        handleNextRound();
        setScores(INITIAL_SCORES);
    }

    function handleModeChange(newModeId) {
        setGameMode(newModeId);
        handleResetAll();
    }

    function handleDifficultyChange(newDiffId) {
        setDifficulty(newDiffId);
        handleNextRound();
    }

    // Dynamic labels (switches Player O -> Byte automatically in Vs. Byte mode!)
    const playerOLabel = isVsBot ? 'Byte (O)' : PLAYERS.O.label;

    const highlightedPlayer =
        status === GAME_STATUS.WON
            ? winner
            : status === GAME_STATUS.DRAW
                ? null
                : currentPlayer;

    const playerList = Object.values(PLAYERS);

    return (
        <div className="ttt-container">
            {/* Header with Glowing X | O Indicator */}
            <header className="ttt-header">
                <h2>Tic-Tac-Toe</h2>

                <div className="ttt-turn-pill" aria-label="Turn indicator">
                    {playerList.map((player, idx) => {
                        const isHighlighted = highlightedPlayer === player.id;
                        const symbolClass = `ttt-turn-symbol ttt-turn-symbol--${player.id.toLowerCase()} ${
                            isHighlighted ? 'ttt-turn-symbol--active' : ''
                        }`;

                        return (
                            <span key={player.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <span className={symbolClass}>{player.symbol}</span>
                                {idx < playerList.length - 1 && (
                                    <span className="ttt-turn-divider">|</span>
                                )}
              </span>
                        );
                    })}
                </div>
            </header>

            {/* Data-Driven Mode & Difficulty Selectors */}
            <div className="ttt-controls-bar">
                <div className="ttt-pill-group">
                    {Object.values(GAME_MODES).map((mode) => (
                        <button
                            key={mode.id}
                            type="button"
                            onClick={() => handleModeChange(mode.id)}
                            className={`ttt-pill-btn ${
                                gameMode === mode.id ? 'ttt-pill-btn--active' : ''
                            }`}
                        >
                            {mode.label}
                        </button>
                    ))}
                </div>

                {isVsBot && (
                    <div className="ttt-pill-group">
                        {Object.values(BOT_DIFFICULTIES).map((diff) => (
                            <button
                                key={diff.id}
                                type="button"
                                onClick={() => handleDifficultyChange(diff.id)}
                                className={`ttt-pill-btn ${
                                    difficulty === diff.id ? 'ttt-pill-btn--active' : ''
                                }`}
                            >
                                {diff.label}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Scoreboard */}
            <div className="ttt-scoreboard">
                <div
                    className={`ttt-score-card ${
                        !isGameOver && currentPlayer === PLAYERS.X.id ? 'ttt-score-card--active' : ''
                    }`}
                >
                    <span className="ttt-score-label">{PLAYERS.X.label}</span>
                    <span className="ttt-score-value">{scores[PLAYERS.X.id]}</span>
                </div>

                <div className="ttt-score-card">
                    <span className="ttt-score-label">Draws</span>
                    <span className="ttt-score-value">{scores.draws}</span>
                </div>

                <div
                    className={`ttt-score-card ${
                        !isGameOver && currentPlayer === PLAYERS.O.id ? 'ttt-score-card--active' : ''
                    }`}
                >
                    <span className="ttt-score-label">{playerOLabel}</span>
                    <span className="ttt-score-value">{scores[PLAYERS.O.id]}</span>
                </div>
            </div>

            {/* Dynamic N x N Game Board */}
            <div className="ttt-board" style={{ gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)` }}>
                {board.map((cellValue, index) => (
                    <BoardCell
                        key={index}
                        index={index}
                        value={cellValue}
                        isWinningCell={winningLine.includes(index)}
                        disabled={isGameOver || isBotTurn}
                        onSelect={handleCellSelect}
                    />
                ))}
            </div>

            {/* Controls */}
            <div className="ttt-actions">
                <button type="button" className="btn-primary" onClick={handleNextRound}>
                    <RotateCcw size={16} />
                    <span>New Round</span>
                </button>

                <button type="button" className="btn-danger" onClick={handleResetAll}>
                    <Trash2 size={16} />
                    <span>Reset Scores</span>
                </button>
            </div>
        </div>
    );
}