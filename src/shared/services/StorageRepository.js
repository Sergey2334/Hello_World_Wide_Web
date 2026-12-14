export class StorageRepository {
    constructor(storageKey, defaultValue = {}) {
        if (!storageKey) {
            throw new Error('StorageRepository requires a valid storageKey.');
        }
        this.storageKey = storageKey;
        this.defaultValue = defaultValue;
    }

    load() {
        try {
            const raw = window.localStorage.getItem(this.storageKey);
            if (!raw) {
                return structuredClone(this.defaultValue);
            }
            const parsed = JSON.parse(raw);
            return Array.isArray(this.defaultValue)
                ? parsed
                : { ...structuredClone(this.defaultValue), ...parsed };
        } catch {
            return structuredClone(this.defaultValue);
        }
    }

    save(data) {
        try {
            window.localStorage.setItem(this.storageKey, JSON.stringify(data));
            return true;
        } catch {
            return false;
        }
    }

    clear() {
        const empty = structuredClone(this.defaultValue);
        this.save(empty);
        return empty;
    }
}