import { STORAGE_KEYS } from '../config/gameConfig.js';
import { StorageRepository } from '../../../shared/services/StorageRepository.js';

const DEFAULT_STATS = Object.freeze({
    p1Points: 0,
    p2Points: 0,
    wins: 0,
    losses: 0,
    draws: 0,
    p1Streak: 0,
    p1BestStreak: 0,
    p2Streak: 0,
    p2BestStreak: 0,
});

export class StatsStorage extends StorageRepository {
    constructor(storageKey = STORAGE_KEYS.PLAYER_STATS) {
        super(storageKey, DEFAULT_STATS);
    }

    static #instance = new StatsStorage();

    static load() {
        return this.#instance.load();
    }

    static save(stats) {
        return this.#instance.save(stats);
    }

    static clear() {
        return this.#instance.clear();
    }
}