import PropTypes from 'prop-types';
import React, {useCallback, useState} from 'react';
import {defineMessages, useIntl} from 'react-intl';

import {DARK, getColorScheme, toggleColorScheme} from '../../lib/color-scheme.js';

import moonIcon from './icon--theme-moon.svg';
import sunIcon from './icon--theme-sun.svg';
import styles from './theme-toggle.css';

const messages = defineMessages({
    toDark: {
        id: 'gui.menuBar.toggleDarkMode',
        defaultMessage: 'Switch to dark mode',
        description: 'Accessible label for the button which turns on the dark theme'
    },
    toLight: {
        id: 'gui.menuBar.toggleLightMode',
        defaultMessage: 'Switch to light mode',
        description: 'Accessible label for the button which turns on the light theme'
    }
});

const ThemeToggle = ({className}) => {
    const intl = useIntl();
    const [isDark, setIsDark] = useState(() => getColorScheme() === DARK);

    const handleClick = useCallback(() => {
        setIsDark(toggleColorScheme() === DARK);
    }, []);

    return (
        <button
            aria-label={intl.formatMessage(isDark ? messages.toLight : messages.toDark)}
            aria-pressed={isDark}
            className={className}
            onClick={handleClick}
        >
            <img
                className={styles.themeIcon}
                draggable={false}
                src={isDark ? sunIcon : moonIcon}
            />
        </button>
    );
};

ThemeToggle.propTypes = {
    className: PropTypes.string
};

export default ThemeToggle;
