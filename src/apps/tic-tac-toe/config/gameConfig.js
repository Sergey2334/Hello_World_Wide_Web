export const BOARD_SIZE = 3;

export const PLAYERS = {
    X: { id: 'X', symbol: 'X', label: 'Player X' },
    O: { id: 'O', symbol: 'O', label: 'Player O' },
};

export const GAME_MODES = {
    PVP: { id: 'PVP', label: '2 Players' },
    PVE: { id: 'PVE', label: 'Vs. Byte' },
};

export const BOT_DIFFICULTIES = {
    CASUAL: { id: 'CASUAL', label: 'Casual Byte' },
    UNBEATABLE: { id: 'UNBEATABLE', label: 'Genius Byte' },
};

export const BOT_CONFIG = {
    BOT_PLAYER_ID: PLAYERS.O.id,
    HUMAN_PLAYER_ID: PLAYERS.X.id,
    THINK_DELAY_MS: 450, // Natural pause so Byte feels like he's thinking!
};

export const GAME_STATUS = {
    PLAYING: 'PLAYING',
    WON: 'WON',
    DRAW: 'DRAW',
};

export const TIC_TAC_TOE_MESSAGES = {
    WIN: {
        [GAME_MODES.PVP.id]: {
            [PLAYERS.X.id]: 'Player X takes the crown! What a match! 🏆⚡',
            [PLAYERS.O.id]: 'Player O dominates the grid! GG! 🎉✨',
        },
        [GAME_MODES.PVE.id]: {
            [PLAYERS.X.id]: 'You beat Byte?! Impressive human! 🏆⚡',
            [PLAYERS.O.id]: 'Beep boop! Byte wins this round! 🤖🎉',
        },
    },
    DRAW: {
        [GAME_MODES.PVP.id]: "It's a tie! Two great minds think alike! 🤝",
        [GAME_MODES.PVE.id]: "It's a tie! Even Byte couldn't break your defense! 🤝",
    },
};