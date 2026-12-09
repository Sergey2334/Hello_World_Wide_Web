import React from "react";
import styles from "./JokesAPI.module.css";
import { LANGUAGES, EN_CATEGORIES, RU_CATEGORIES, JOKE_TYPES } from "./jokeConstants.js";

const ChevronIcon = () => (
    <svg
        className={styles.chevron}
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <polyline points="6 9 12 15 18 9" />
    </svg>
);

export function JokeFilters({ filters, onChange, onSubmit, onReset, isLoading }) {
    const isRussian = filters.language === "ru";
    const activeCategories = isRussian ? RU_CATEGORIES : EN_CATEGORIES;
    const categoryKey = isRussian ? "ruCategory" : "category";

    return (
        <form className={styles.controls} onSubmit={onSubmit}>
            <div className={styles.filtersGrid}>
                <div className={styles.selectWrapper}>
                    <label className={styles.filterLabel}>Language</label>
                    <div className={styles.selectBox}>
                        <select
                            className={`input-field ${styles.select}`}
                            value={filters.language}
                            onChange={(e) => onChange("language", e.target.value)}
                            disabled={isLoading}
                        >
                            {LANGUAGES.map((lang) => (
                                <option key={lang.value} value={lang.value}>{lang.label}</option>
                            ))}
                        </select>
                        <ChevronIcon />
                    </div>
                </div>

                <div className={styles.selectWrapper}>
                    <label className={styles.filterLabel}>Category</label>
                    <div className={styles.selectBox}>
                        <select
                            className={`input-field ${styles.select}`}
                            value={filters[categoryKey]}
                            onChange={(e) => onChange(categoryKey, e.target.value)}
                            disabled={isLoading}
                        >
                            {activeCategories.map((cat) => (
                                <option key={cat.value} value={cat.value}>{cat.label}</option>
                            ))}
                        </select>
                        <ChevronIcon />
                    </div>
                </div>

                <div className={styles.selectWrapper}>
                    <label className={styles.filterLabel}>Format</label>
                    <div className={styles.selectBox}>
                        <select
                            className={`input-field ${styles.select}`}
                            value={filters.jokeType}
                            onChange={(e) => onChange("jokeType", e.target.value)}
                            disabled={isLoading || isRussian}
                        >
                            {JOKE_TYPES.map((t) => (
                                <option key={t.value} value={t.value}>{t.label}</option>
                            ))}
                        </select>
                        <ChevronIcon />
                    </div>
                </div>
            </div>

            <div className={styles.searchRow}>
                <input
                    className="input-field"
                    type="text"
                    placeholder={isRussian ? "Keyword search disabled for RU" : "Keyword (press Enter to search)"}
                    value={filters.searchText}
                    onChange={(e) => onChange("searchText", e.target.value)}
                    disabled={isLoading || isRussian}
                />
                <button type="submit" className="btn-primary" disabled={isLoading}>
                    {isLoading ? <span className={styles.spinner} /> : "Get Joke"}
                </button>
                <button type="button" className="btn-ghost" onClick={onReset} disabled={isLoading}>
                    Reset
                </button>
            </div>
        </form>
    );
}