const STORAGE_KEY = 'pounce-color-scheme';

const LIGHT = 'light';
const DARK = 'dark';

const isValidScheme = scheme => scheme === LIGHT || scheme === DARK;

/**
 * The color scheme currently applied to the document.
 * @returns {string} Either "light" or "dark".
 */
const getColorScheme = () => (
    document.documentElement.dataset.theme === DARK ? DARK : LIGHT
);

/**
 * Applies a color scheme to the document and remembers the choice.
 * Passing null keeps the current scheme but forgets the stored preference.
 * @param {?string} scheme Either "light", "dark" or null to follow the system.
 * @returns {string} The scheme which was applied.
 */
const setColorScheme = scheme => {
    const next = isValidScheme(scheme) ? scheme : LIGHT;

    if (next === DARK) {
        document.documentElement.dataset.theme = DARK;
    } else {
        delete document.documentElement.dataset.theme;
    }

    try {
        if (isValidScheme(scheme)) {
            window.localStorage.setItem(STORAGE_KEY, scheme);
        } else {
            window.localStorage.removeItem(STORAGE_KEY);
        }
    } catch (e) {
        // Storage can be unavailable (private mode, disabled cookies); the theme still applies.
    }

    return next;
};

const toggleColorScheme = () => setColorScheme(getColorScheme() === DARK ? LIGHT : DARK);

/**
 * Reads the stored preference, falling back to the system color scheme.
 * @returns {string} Either "light" or "dark".
 */
const detectColorScheme = () => {
    let stored = null;

    try {
        stored = window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
        stored = null;
    }

    if (isValidScheme(stored)) return stored;

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return DARK;
    }

    return LIGHT;
};

export {
    DARK,
    LIGHT,
    STORAGE_KEY,
    detectColorScheme,
    getColorScheme,
    setColorScheme,
    toggleColorScheme
};
