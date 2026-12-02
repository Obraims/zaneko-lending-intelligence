import { useState, useEffect } from 'react';
/**
 * A custom hook wrapping useState that automatically persists state in localStorage
 * and handles proper JSON serialization/deserialization.
 */
export function usePersistentState(key, initialValue) {
    const [state, setState] = useState(() => {
        try {
            const item = localStorage.getItem(key);
            if (item !== null) {
                return JSON.parse(item);
            }
        }
        catch (error) {
            console.warn(`[usePersistentState] Error reading localStorage key "${key}":`, error);
        }
        return initialValue;
    });
    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(state));
        }
        catch (error) {
            console.warn(`[usePersistentState] Error writing localStorage key "${key}":`, error);
        }
    }, [key, state]);
    return [state, setState];
}
