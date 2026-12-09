import React from "react";
import styles from "./JokesAPI.module.css";
import { JokeService } from "./JokeService";
import { JokeFilters } from "./JokeFilters.jsx";
import { JokeCard } from "./JokeCard.jsx";

const INITIAL_FILTERS = {
    language: "en",
    category: "Any",
    ruCategory: "1",
    jokeType: "",
    searchText: "",
};

export function JokesAPI() {
    const [filters, setFilters] = React.useState(INITIAL_FILTERS);
    const [joke, setJoke] = React.useState(null);
    const [isLoading, setIsLoading] = React.useState(false);
    const [errorMsg, setErrorMsg] = React.useState(null);

    const updateFilter = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    const handleGetJoke = async (e) => {
        if (e) e.preventDefault();
        setIsLoading(true);
        setErrorMsg(null);

        try {
            const data = await JokeService.fetchJoke(filters);
            setJoke(data);
        } catch (err) {
            setJoke(null);
            setErrorMsg(err.response?.data?.message || err.message || "Failed to fetch joke.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setFilters(INITIAL_FILTERS);
        setJoke(null);
        setErrorMsg(null);
    };

    return (
        <div className={styles.container}>
            <h3 className={styles.title}>JokeAPI Explorer :D</h3>

            <JokeFilters
                filters={filters}
                onChange={updateFilter}
                onSubmit={handleGetJoke}
                onReset={handleReset}
                isLoading={isLoading}
            />

            {errorMsg && <p className={styles.error}>{errorMsg}</p>}
            {joke && !errorMsg && joke.type && <JokeCard joke={joke} isLoading={isLoading} />}
        </div>
    );
}