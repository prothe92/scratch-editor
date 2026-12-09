import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import {defineMessages, FormattedMessage, useIntl} from 'react-intl';

import styles from './shortcuts-modal.css';

import keyboardIcon from './icon--keyboard.svg';

const messages = defineMessages({
    openShortcuts: {
        id: 'gui.menuBar.shortcuts',
        defaultMessage: 'Shortcuts',
        description: 'Label for the button that opens the keyboard shortcuts sheet'
    },
    title: {
        id: 'gui.shortcuts.title',
        defaultMessage: 'Keyboard shortcuts',
        description: 'Title of the keyboard shortcuts sheet'
    },
    editorHeading: {
        id: 'gui.shortcuts.editorHeading',
        defaultMessage: 'In the code area',
        description: 'Heading for shortcut group that applies inside the blocks workspace'
    },
    appHeading: {
        id: 'gui.shortcuts.appHeading',
        defaultMessage: 'Anywhere in the editor',
        description: 'Heading for shortcut group that applies across the editor'
    },
    close: {
        id: 'gui.shortcuts.close',
        defaultMessage: 'Close',
        description: 'Label for the button that closes the keyboard shortcuts sheet'
    },
    undo: {
        id: 'gui.shortcuts.undo',
        defaultMessage: 'Undo',
        description: 'Description of the undo shortcut'
    },
    redo: {
        id: 'gui.shortcuts.redo',
        defaultMessage: 'Redo',
        description: 'Description of the redo shortcut'
    },
    copy: {
        id: 'gui.shortcuts.copy',
        defaultMessage: 'Copy a block',
        description: 'Description of the copy shortcut'
    },
    cut: {
        id: 'gui.shortcuts.cut',
        defaultMessage: 'Cut a block',
        description: 'Description of the cut shortcut'
    },
    paste: {
        id: 'gui.shortcuts.paste',
        defaultMessage: 'Paste a block',
        description: 'Description of the paste shortcut'
    },
    contextMenu: {
        id: 'gui.shortcuts.contextMenu',
        defaultMessage: 'Block options',
        description: 'Description of the shortcut that opens a block context menu'
    },
    escape: {
        id: 'gui.shortcuts.escape',
        defaultMessage: 'Close a menu or dialog',
        description: 'Description of the escape shortcut'
    },
    openSheet: {
        id: 'gui.shortcuts.openSheet',
        defaultMessage: 'Open this sheet',
        description: 'Description of the shortcut that opens the keyboard shortcuts sheet'
    },
    hint: {
        id: 'gui.shortcuts.hint',
        defaultMessage: 'Shortcuts vary by keyboard layout. On a Mac, use Command instead of Control.',
        description: 'Note under the shortcut list about keyboard layouts'
    }
});

const ShortcutRow = ({keys, children}) => (
    <div className={styles.row}>
        <span className={styles.keys}>
            {keys.map(key => (
                <kbd
                    key={key}
                    className={styles.key}
                >{key}</kbd>
            ))}
        </span>
        <span className={styles.action}>{children}</span>
    </div>
);

ShortcutRow.propTypes = {
    children: PropTypes.node,
    keys: PropTypes.arrayOf(PropTypes.string)
};

const ShortcutsButton = ({className, enable}) => {
    const intl = useIntl();
    const [isOpen, setIsOpen] = React.useState(false);
    const closeButtonRef = React.useRef(null);

    const close = React.useCallback(() => setIsOpen(false), []);
    const toggle = React.useCallback(() => setIsOpen(open => !open), []);
    const handleBackdropMouseDown = React.useCallback(event => {
        if (event.target === event.currentTarget) setIsOpen(false);
    }, []);

    React.useEffect(() => {
        const handleKeyDown = event => {
            if (!enable) return;

            const target = event.target;
            const isTyping = target && (
                target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.isContentEditable
            );
            if (isTyping) return;

            if (event.key === '?' || (event.key === '/' && (event.ctrlKey || event.metaKey))) {
                event.preventDefault();
                setIsOpen(open => !open);
            } else if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [enable]);

    React.useEffect(() => {
        if (isOpen && closeButtonRef.current) closeButtonRef.current.focus();
    }, [isOpen]);

    if (!enable) return null;

    return (
        <React.Fragment>
            <button
                aria-expanded={isOpen}
                aria-haspopup="dialog"
                aria-label={intl.formatMessage(messages.openShortcuts)}
                className={classNames(styles.trigger, className)}
                onClick={toggle}
            >
                <img
                    className={styles.icon}
                    src={keyboardIcon}
                />
                <span className={styles.label}>
                    <FormattedMessage {...messages.openShortcuts} />
                </span>
            </button>
            {isOpen && (
                <div
                    aria-label={intl.formatMessage(messages.title)}
                    aria-modal="true"
                    className={styles.backdrop}
                    role="dialog"
                    onMouseDown={handleBackdropMouseDown}
                >
                    <div className={styles.panel}>
                        <div className={styles.header}>
                            <h2 className={styles.title}>
                                <FormattedMessage {...messages.title} />
                            </h2>
                            <button
                                className={styles.close}
                                ref={closeButtonRef}
                                onClick={close}
                            >
                                <FormattedMessage {...messages.close} />
                            </button>
                        </div>
                        <h3 className={styles.heading}>
                            <FormattedMessage {...messages.editorHeading} />
                        </h3>
                        <ShortcutRow keys={['Ctrl', 'Z']}>
                            <FormattedMessage {...messages.undo} />
                        </ShortcutRow>
                        <ShortcutRow keys={['Ctrl', 'Shift', 'Z']}>
                            <FormattedMessage {...messages.redo} />
                        </ShortcutRow>
                        <ShortcutRow keys={['Ctrl', 'C']}>
                            <FormattedMessage {...messages.copy} />
                        </ShortcutRow>
                        <ShortcutRow keys={['Ctrl', 'X']}>
                            <FormattedMessage {...messages.cut} />
                        </ShortcutRow>
                        <ShortcutRow keys={['Ctrl', 'V']}>
                            <FormattedMessage {...messages.paste} />
                        </ShortcutRow>
                        <ShortcutRow keys={['Right click']}>
                            <FormattedMessage {...messages.contextMenu} />
                        </ShortcutRow>
                        <h3 className={styles.heading}>
                            <FormattedMessage {...messages.appHeading} />
                        </h3>
                        <ShortcutRow keys={['?']}>
                            <FormattedMessage {...messages.openSheet} />
                        </ShortcutRow>
                        <ShortcutRow keys={['Esc']}>
                            <FormattedMessage {...messages.escape} />
                        </ShortcutRow>
                        <p className={styles.hint}>
                            <FormattedMessage {...messages.hint} />
                        </p>
                    </div>
                </div>
            )}
        </React.Fragment>
    );
};

ShortcutsButton.propTypes = {
    className: PropTypes.string,
    enable: PropTypes.bool
};

ShortcutsButton.defaultProps = {
    enable: true
};

export default ShortcutsButton;
