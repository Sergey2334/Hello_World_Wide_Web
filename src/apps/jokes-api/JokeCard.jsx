import React from "react";
import styles from "./JokesAPI.module.css";

export function JokeCard({ joke, isLoading }) {
    const [copied, setCopied] = React.useState(false);

    React.useEffect(() => {
        setCopied(false);
    }, [joke]);

    const handleCopy = () => {
        const textToCopy = joke.type === "single"
            ? joke.joke
            : `${joke.setup}\n\n${joke.delivery}`;

        navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className={`${styles.card} ${isLoading ? styles.cardDimmed : ""}`}>
            <div className={styles.meta}>
                <div className={styles.metaLeft}>
                    <span className={styles.badge}>{joke.category}</span>
                    <span className={styles.typeTag}>
                        {joke.type === "single" ? "One-Liner" : "Two-Part"} • {joke.lang?.toUpperCase()}
                    </span>
                </div>

                <button
                    type="button"
                    className={`${styles.copyBtn} ${copied ? styles.copyBtnSuccess : ""}`}
                    onClick={handleCopy}
                >
                    {copied ? "Copied!" : "Copy"}
                </button>
            </div>

            {joke.type === "single" ? (
                <p className={styles.jokeText}>{joke.joke}</p>
            ) : (
                <>
                    <p className={styles.setup}>{joke.setup}</p>
                    <p className={styles.delivery}>{joke.delivery}</p>
                </>
            )}
        </div>
    );
}