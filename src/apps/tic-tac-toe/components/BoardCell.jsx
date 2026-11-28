import { motion } from 'framer-motion';
import { PLAYERS } from '../config/gameConfig';

export function BoardCell({ value, index, isWinningCell, disabled, onSelect }) {
    const playerSymbol = value ? PLAYERS[value]?.symbol : '';
    const playerModifier = value ? `ttt-cell--${value.toLowerCase()}` : '';
    const winnerModifier = isWinningCell ? 'ttt-cell--winner' : '';

    return (
        <motion.button
            type="button"
            onClick={() => onSelect(index)}
            disabled={disabled || Boolean(value)}
            whileHover={!disabled && !value ? { scale: 1.04 } : {}}
            whileTap={!disabled && !value ? { scale: 0.95 } : {}}
            aria-label={`Cell ${index + 1}${playerSymbol ? `, occupied by ${playerSymbol}` : ''}`}
            className={`ttt-cell ${playerModifier} ${winnerModifier}`.trim()}
        >
            {playerSymbol && (
                <motion.span
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                >
                    {playerSymbol}
                </motion.span>
            )}
        </motion.button>
    );
}