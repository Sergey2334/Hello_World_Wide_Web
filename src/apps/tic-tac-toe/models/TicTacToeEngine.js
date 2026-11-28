import {
    BOARD_SIZE,
    PLAYERS,
    GAME_STATUS,
    BOT_DIFFICULTIES,
    BOT_CONFIG,
} from '../config/gameConfig';

export class TicTacToeEngine {
    constructor(size = BOARD_SIZE, players = PLAYERS) {
        this.size = size;
        this.players = players;
        this.winningLines = this.#generateWinningLines();

        // Strategy Pattern: map difficulty keys cleanly to private AI methods
        this.botStrategies = {
            [BOT_DIFFICULTIES.CASUAL.id]: (board) => this.#getRandomMove(board),
            [BOT_DIFFICULTIES.UNBEATABLE.id]: (board) => this.#getMinimaxMove(board),
        };
    }

    #generateWinningLines() {
        const lines = [];
        const diagMain = [];
        const diagAnti = [];

        for (let r = 0; r < this.size; r++) {
            const row = [];
            const col = [];

            for (let c = 0; c < this.size; c++) {
                row.push(r * this.size + c);
                col.push(c * this.size + r);
            }

            lines.push(row, col);
            diagMain.push(r * this.size + r);
            diagAnti.push(r * this.size + (this.size - 1 - r));
        }

        lines.push(diagMain, diagAnti);
        return lines;
    }

    createInitialBoard() {
        return Array(this.size * this.size).fill(null);
    }

    getNextPlayer(currentPlayerId) {
        return currentPlayerId === this.players.X.id
            ? this.players.O.id
            : this.players.X.id;
    }

    evaluateBoard(board) {
        for (const line of this.winningLines) {
            const firstCell = board[line[0]];
            if (firstCell && line.every((index) => board[index] === firstCell)) {
                return {
                    status: GAME_STATUS.WON,
                    winner: firstCell,
                    winningLine: line,
                };
            }
        }

        const isFull = board.every((cell) => cell !== null);
        if (isFull) {
            return {
                status: GAME_STATUS.DRAW,
                winner: null,
                winningLine: [],
            };
        }

        return {
            status: GAME_STATUS.PLAYING,
            winner: null,
            winningLine: [],
        };
    }

    // Public entry point for Byte's move
    getBotMove(board, difficultyId = BOT_DIFFICULTIES.UNBEATABLE.id) {
        const strategy =
            this.botStrategies[difficultyId] ||
            this.botStrategies[BOT_DIFFICULTIES.CASUAL.id];

        return strategy(board);
    }

    // Strategy 1: Pick any available empty square at random
    #getRandomMove(board) {
        const emptyIndices = board
            .map((cell, idx) => (cell === null ? idx : null))
            .filter((idx) => idx !== null);

        if (emptyIndices.length === 0) return -1;
        const randomIdx = Math.floor(Math.random() * emptyIndices.length);
        return emptyIndices[randomIdx];
    }

    // Strategy 2: Unbeatable Minimax AI
    #getMinimaxMove(board) {
        let bestScore = -Infinity;
        let bestMove = -1;
        const boardCopy = [...board];

        for (let i = 0; i < boardCopy.length; i++) {
            if (boardCopy[i] === null) {
                boardCopy[i] = BOT_CONFIG.BOT_PLAYER_ID;
                const score = this.#minimax(boardCopy, 0, false);
                boardCopy[i] = null;

                if (score > bestScore) {
                    bestScore = score;
                    bestMove = i;
                }
            }
        }

        return bestMove;
    }

    // Recursive Minimax tree search with depth penalty (prefers faster wins!)
    #minimax(board, depth, isMaximizing) {
        const outcome = this.evaluateBoard(board);

        if (outcome.status === GAME_STATUS.WON) {
            return outcome.winner === BOT_CONFIG.BOT_PLAYER_ID
                ? 10 - depth
                : depth - 10;
        }

        if (outcome.status === GAME_STATUS.DRAW) {
            return 0;
        }

        if (isMaximizing) {
            let bestScore = -Infinity;
            for (let i = 0; i < board.length; i++) {
                if (board[i] === null) {
                    board[i] = BOT_CONFIG.BOT_PLAYER_ID;
                    bestScore = Math.max(bestScore, this.#minimax(board, depth + 1, false));
                    board[i] = null;
                }
            }
            return bestScore;
        } else {
            let bestScore = Infinity;
            for (let i = 0; i < board.length; i++) {
                if (board[i] === null) {
                    board[i] = BOT_CONFIG.HUMAN_PLAYER_ID;
                    bestScore = Math.min(bestScore, this.#minimax(board, depth + 1, true));
                    board[i] = null;
                }
            }
            return bestScore;
        }
    }
}