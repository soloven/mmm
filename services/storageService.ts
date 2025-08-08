import { GameMode, LearnedItems } from '../types';

const STORAGE_KEY = 'bopomofo-learned-items';

/**
 * Retrieves the learned items from localStorage.
 * @returns An object containing arrays of learned items for each game mode.
 */
export const getLearnedItems = (): LearnedItems => {
    // Check if localStorage is available (for SSR or environments where it's disabled)
    if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
        return {};
    }
    try {
        const items = localStorage.getItem(STORAGE_KEY);
        // If items exist, parse them, otherwise return an empty object.
        return items ? JSON.parse(items) : {};
    } catch (error) {
        console.error("Error reading learned items from localStorage", error);
        // In case of a parsing error, return an empty object to prevent app crash.
        return {};
    }
};

/**
 * Adds a new learned item to localStorage if it doesn't already exist.
 * @param mode The game mode for the learned item.
 * @param item The question string of the learned item.
 */
export const addLearnedItem = (mode: GameMode, item: string): void => {
    if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
        return;
    }
    const currentItems = getLearnedItems();
    const modeItems = currentItems[mode] || [];
    
    // Add item only if it's not already in the list to ensure uniqueness.
    if (!modeItems.includes(item)) {
        // Add the new item and sort the list alphabetically.
        const updatedModeItems = [...modeItems, item].sort((a, b) => a.localeCompare(b, 'zh-Hant'));
        const newItems = { ...currentItems, [mode]: updatedModeItems };
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
        } catch (error) {
            // This can happen if storage is full.
            console.error("Error writing learned items to localStorage", error);
        }
    }
};
