import axios from "axios";
import { RU_CATEGORIES } from "./jokeConstants";

export class JokeService {
    static JOKE_API_URL = "https://v2.jokeapi.dev/joke";
    static RU_API_URL = "https://rzhunemogu.ru/api/randjson";

    static async fetchJoke({ language, category, ruCategory, jokeType, searchText }) {
        if (language === "ru") {
            return this.#fetchRussianJoke(ruCategory);
        }
        return this.#fetchStandardJoke({ language, category, jokeType, searchText });
    }

    static async #fetchRussianJoke(ruCategory) {
        const { data } = await axios.get(this.RU_API_URL, {
            params: { CType: ruCategory },
        });

        const content = data?.content?.trim();
        if (!content) {
            throw new Error("Empty response from RzhuNeMogu.");
        }

        const matchedCat = RU_CATEGORIES.find((c) => c.value === ruCategory);
        const cleanCategory = matchedCat
            ? matchedCat.label.replace(/^[^\s]+\s/, "")
            : "Анекдот";

        return {
            type: "single",
            category: cleanCategory,
            lang: "ru",
            joke: content,
        };
    }

    static async #fetchStandardJoke({ language, category, jokeType, searchText }) {
        const { data } = await axios.get(`${this.JOKE_API_URL}/${category}`, {
            params: {
                lang: language,
                "safe-mode": "True",
                contains: searchText || undefined,
                type: jokeType || undefined,
            },
        });

        if (data.error) {
            throw new Error(data.message || "No matching jokes found!");
        }

        return data;
    }
}