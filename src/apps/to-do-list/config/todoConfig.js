export const TODO_MESSAGES = {
    ALL_COMPLETED: [
        "100% crushed! Byte is super proud of you! ⚡🎉",
        "All Focus Tasks complete! Time for a well-earned break! 🚀",
        "Zero tasks left! You're unstoppable today! ✨",
    ],
};

export function getRandomCompletionMessage() {
    const list = TODO_MESSAGES.ALL_COMPLETED;
    return list[Math.floor(Math.random() * list.length)];
}