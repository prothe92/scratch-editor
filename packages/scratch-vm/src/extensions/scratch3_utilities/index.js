const ArgumentType = require('../../extension-support/argument-type');
const BlockType = require('../../extension-support/block-type');
const Cast = require('../../util/cast');
const formatMessage = require('format-message');

/**
 * Icon shown in the extension menu and at the left edge of each block.
 * @type {string}
 */
// eslint-disable-next-line @stylistic/max-len
const iconURI = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MCA0MCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI3LjEgNC42YTEwIDEwIDAgMCAwLTExLjkgMTIuOUw1LjIgMjcuNGEzLjEgMy4xIDAgMCAwIDQuNCA0LjRsMTAuMS0xMC4xYTEwIDEwIDAgMCAwIDEyLjktMTEuOWwtNS40IDUuNC00LjItMS4yLTEuMi00LjJ6Ii8+PC9zdmc+';

/**
 * The units offered by the "current ..." reporter.
 * @type {Array.<object>}
 */
const timeUnits = [
    {text: 'date', value: 'date'},
    {text: 'time', value: 'time'},
    {text: 'weekday', value: 'weekday'},
    {text: 'month', value: 'month'},
    {text: 'day of the month', value: 'day'},
    {text: 'year', value: 'year'},
    {text: 'hour', value: 'hour'},
    {text: 'minute', value: 'minute'},
    {text: 'second', value: 'second'},
    {text: 'timestamp', value: 'timestamp'}
];

/**
 * The text transforms offered by the "case" reporter.
 * @type {Array.<object>}
 */
const cases = [
    {text: 'UPPERCASE', value: 'upper'},
    {text: 'lowercase', value: 'lower'},
    {text: 'Title Case', value: 'title'}
];

/**
 * Utilities blocks: small, dependency-free helpers for time, randomness and text.
 */
class Scratch3UtilitiesBlocks {
    constructor (runtime) {
        this.runtime = runtime;
    }

    getInfo () {
        return {
            id: 'utilities',
            name: formatMessage({
                id: 'utilities.categoryName',
                default: 'Utilities',
                description: 'Name of the Utilities extension'
            }),
            menuIconURI: iconURI,
            blockIconURI: iconURI,
            color1: '#16657D',
            color2: '#124F62',
            color3: '#0D3A48',
            blocks: [
                {
                    opcode: 'current',
                    blockType: BlockType.REPORTER,
                    text: formatMessage({
                        id: 'utilities.current',
                        default: 'current [UNIT]',
                        description: 'Reporter that returns part of the current date or time'
                    }),
                    arguments: {
                        UNIT: {
                            type: ArgumentType.STRING,
                            menu: 'UNIT',
                            defaultValue: 'date'
                        }
                    }
                },
                '---',
                {
                    opcode: 'randomNumber',
                    blockType: BlockType.REPORTER,
                    text: formatMessage({
                        id: 'utilities.randomNumber',
                        default: 'random number from [FROM] to [TO]',
                        description: 'Reporter that returns a random whole number between two bounds'
                    }),
                    arguments: {
                        FROM: {
                            type: ArgumentType.NUMBER,
                            defaultValue: 1
                        },
                        TO: {
                            type: ArgumentType.NUMBER,
                            defaultValue: 10
                        }
                    }
                },
                {
                    opcode: 'randomItem',
                    blockType: BlockType.REPORTER,
                    text: formatMessage({
                        id: 'utilities.randomItem',
                        default: 'random item from [LIST]',
                        description: 'Reporter that picks one item from a comma separated list'
                    }),
                    arguments: {
                        LIST: {
                            type: ArgumentType.STRING,
                            defaultValue: 'rock, paper, scissors'
                        }
                    }
                },
                {
                    opcode: 'uniqueId',
                    blockType: BlockType.REPORTER,
                    text: formatMessage({
                        id: 'utilities.uniqueId',
                        default: 'random id',
                        description: 'Reporter that generates a random identifier'
                    })
                },
                {
                    opcode: 'itemCount',
                    blockType: BlockType.REPORTER,
                    text: formatMessage({
                        id: 'utilities.itemCount',
                        default: 'number of items in [LIST]',
                        description: 'Reporter that counts the items in a comma separated list'
                    }),
                    arguments: {
                        LIST: {
                            type: ArgumentType.STRING,
                            defaultValue: 'rock, paper, scissors'
                        }
                    }
                },
                {
                    opcode: 'itemAt',
                    blockType: BlockType.REPORTER,
                    text: formatMessage({
                        id: 'utilities.itemAt',
                        default: 'item [INDEX] of [LIST]',
                        description: 'Reporter that returns one item from a comma separated list'
                    }),
                    arguments: {
                        INDEX: {
                            type: ArgumentType.NUMBER,
                            defaultValue: 1
                        },
                        LIST: {
                            type: ArgumentType.STRING,
                            defaultValue: 'rock, paper, scissors'
                        }
                    }
                },
                {
                    opcode: 'shuffleItems',
                    blockType: BlockType.REPORTER,
                    text: formatMessage({
                        id: 'utilities.shuffleItems',
                        default: 'shuffle [LIST]',
                        description: 'Reporter that shuffles the items of a comma separated list'
                    }),
                    arguments: {
                        LIST: {
                            type: ArgumentType.STRING,
                            defaultValue: 'rock, paper, scissors'
                        }
                    }
                },
                '---',
                {
                    opcode: 'toCase',
                    blockType: BlockType.REPORTER,
                    text: formatMessage({
                        id: 'utilities.toCase',
                        default: '[TEXT] in [CASE]',
                        description: 'Reporter that changes the case of a piece of text'
                    }),
                    arguments: {
                        TEXT: {
                            type: ArgumentType.STRING,
                            defaultValue: 'hello world'
                        },
                        CASE: {
                            type: ArgumentType.STRING,
                            menu: 'CASE',
                            defaultValue: 'upper'
                        }
                    }
                },
                {
                    opcode: 'replace',
                    blockType: BlockType.REPORTER,
                    text: formatMessage({
                        id: 'utilities.replace',
                        default: 'replace [FIND] with [REPLACE] in [TEXT]',
                        description: 'Reporter that replaces every occurrence of some text inside other text'
                    }),
                    arguments: {
                        TEXT: {
                            type: ArgumentType.STRING,
                            defaultValue: 'the cat sat on the mat'
                        },
                        FIND: {
                            type: ArgumentType.STRING,
                            defaultValue: 'cat'
                        },
                        REPLACE: {
                            type: ArgumentType.STRING,
                            defaultValue: 'dog'
                        }
                    }
                },
                {
                    opcode: 'wordCount',
                    blockType: BlockType.REPORTER,
                    text: formatMessage({
                        id: 'utilities.wordCount',
                        default: 'word count of [TEXT]',
                        description: 'Reporter that counts the words in a piece of text'
                    }),
                    arguments: {
                        TEXT: {
                            type: ArgumentType.STRING,
                            defaultValue: 'one small step'
                        }
                    }
                },
                {
                    opcode: 'roundTo',
                    blockType: BlockType.REPORTER,
                    text: formatMessage({
                        id: 'utilities.roundTo',
                        default: 'round [NUMBER] to [PLACES] decimal places',
                        description: 'Reporter that rounds a number to a given number of decimal places'
                    }),
                    arguments: {
                        NUMBER: {
                            type: ArgumentType.NUMBER,
                            defaultValue: 3.14159
                        },
                        PLACES: {
                            type: ArgumentType.NUMBER,
                            defaultValue: 2
                        }
                    }
                }
            ],
            menus: {
                UNIT: {
                    acceptReporters: true,
                    items: timeUnits
                },
                CASE: {
                    acceptReporters: true,
                    items: cases
                }
            }
        };
    }

    /**
     * Report part of the current date or time.
     * @param {object} args - the block's arguments.
     * @param {string} args.UNIT - which part of the date or time to report.
     * @returns {string} the requested part of the current date or time.
     */
    current (args) {
        const now = new Date();
        switch (args.UNIT) {
        case 'time':
            return now.toLocaleTimeString();
        case 'weekday':
            return now.toLocaleDateString([], {weekday: 'long'});
        case 'month':
            return now.toLocaleDateString([], {month: 'long'});
        case 'day':
            return String(now.getDate());
        case 'year':
            return String(now.getFullYear());
        case 'hour':
            return String(now.getHours());
        case 'minute':
            return String(now.getMinutes());
        case 'second':
            return String(now.getSeconds());
        case 'timestamp':
            return String(now.getTime());
        case 'date':
        default:
            return now.toLocaleDateString();
        }
    }

    /**
     * Pick a random whole number between two bounds, inclusive.
     * @param {object} args - the block's arguments.
     * @param {number} args.FROM - one bound.
     * @param {number} args.TO - the other bound.
     * @returns {number} a random whole number between the bounds.
     */
    randomNumber (args) {
        const from = Cast.toNumber(args.FROM);
        const to = Cast.toNumber(args.TO);
        const low = Math.ceil(Math.min(from, to));
        const high = Math.floor(Math.max(from, to));
        if (low > high) return Math.round((from + to) / 2);
        return low + Math.floor(Math.random() * ((high - low) + 1));
    }

    /**
     * Pick one item from a comma separated list.
     * @param {object} args - the block's arguments.
     * @param {string} args.LIST - comma separated options.
     * @returns {string} a randomly chosen item, or an empty string if there are no items.
     */
    randomItem (args) {
        const items = this._splitItems(args.LIST);
        if (items.length === 0) return '';
        return items[Math.floor(Math.random() * items.length)];
    }

    /**
     * Split a comma separated list into trimmed, non-empty items.
     * @param {string} list - the list to split.
     * @returns {Array.<string>} the items in the list.
     */
    _splitItems (list) {
        return Cast.toString(list)
            .split(',')
            .map(item => item.trim())
            .filter(item => item.length > 0);
    }

    /**
     * Count the items in a comma separated list.
     * @param {object} args - the block's arguments.
     * @param {string} args.LIST - comma separated items.
     * @returns {number} the number of items.
     */
    itemCount (args) {
        return this._splitItems(args.LIST).length;
    }

    /**
     * Report one item of a comma separated list, counting from 1.
     * @param {object} args - the block's arguments.
     * @param {number} args.INDEX - which item to report.
     * @param {string} args.LIST - comma separated items.
     * @returns {string} the requested item, or an empty string if it does not exist.
     */
    itemAt (args) {
        const items = this._splitItems(args.LIST);
        const index = Math.round(Cast.toNumber(args.INDEX));
        if (index < 1 || index > items.length) return '';
        return items[index - 1];
    }

    /**
     * Shuffle a comma separated list.
     * @param {object} args - the block's arguments.
     * @param {string} args.LIST - comma separated items.
     * @returns {string} the items in a random order.
     */
    shuffleItems (args) {
        const items = this._splitItems(args.LIST);
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const swap = items[i];
            items[i] = items[j];
            items[j] = swap;
        }
        return items.join(', ');
    }

    /**
     * Generate a random identifier.
     * @returns {string} a random identifier.
     */
    uniqueId () {
        if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
            return crypto.randomUUID();
        }
        const randomPart = Math.random()
            .toString(36)
            .slice(2, 10);
        return `${Date.now().toString(36)}-${randomPart}`;
    }

    /**
     * Change the case of some text.
     * @param {object} args - the block's arguments.
     * @param {string} args.TEXT - the text to transform.
     * @param {string} args.CASE - 'upper', 'lower' or 'title'.
     * @returns {string} the transformed text.
     */
    toCase (args) {
        const text = Cast.toString(args.TEXT);
        switch (args.CASE) {
        case 'lower':
            return text.toLowerCase();
        case 'title':
            return text.toLowerCase().replace(/(^|\s)(\S)/g, (match, space, letter) => space + letter.toUpperCase());
        case 'upper':
        default:
            return text.toUpperCase();
        }
    }

    /**
     * Replace every occurrence of some text inside other text.
     * @param {object} args - the block's arguments.
     * @param {string} args.TEXT - the text to search in.
     * @param {string} args.FIND - the text to look for.
     * @param {string} args.REPLACE - the replacement text.
     * @returns {string} the text with replacements applied.
     */
    replace (args) {
        const text = Cast.toString(args.TEXT);
        const find = Cast.toString(args.FIND);
        if (find.length === 0) return text;
        return text.split(find).join(Cast.toString(args.REPLACE));
    }

    /**
     * Count the words in some text.
     * @param {object} args - the block's arguments.
     * @param {string} args.TEXT - the text to count words in.
     * @returns {number} the number of words.
     */
    wordCount (args) {
        const words = Cast.toString(args.TEXT)
            .split(/\s+/)
            .filter(word => word.length > 0);
        return words.length;
    }

    /**
     * Round a number to a given number of decimal places.
     * @param {object} args - the block's arguments.
     * @param {number} args.NUMBER - the number to round.
     * @param {number} args.PLACES - how many decimal places to keep.
     * @returns {string} the rounded number.
     */
    roundTo (args) {
        const number = Cast.toNumber(args.NUMBER);
        const places = Math.min(Math.max(Math.round(Cast.toNumber(args.PLACES)), 0), 20);
        return number.toFixed(places);
    }
}

module.exports = Scratch3UtilitiesBlocks;
