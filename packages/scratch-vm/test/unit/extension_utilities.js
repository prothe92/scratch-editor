const test = require('tap').test;
const Utilities = require('../../src/extensions/scratch3_utilities/index.js');

const blocks = new Utilities({});

test('randomNumber stays inside the requested bounds', t => {
    for (let i = 0; i < 200; i++) {
        const value = blocks.randomNumber({FROM: 1, TO: 6});
        t.ok(value >= 1 && value <= 6, `${value} is between 1 and 6`);
        t.equal(value, Math.floor(value), `${value} is a whole number`);
    }
    t.end();
});

test('randomNumber handles swapped and fractional bounds', t => {
    for (let i = 0; i < 200; i++) {
        const value = blocks.randomNumber({FROM: 10.7, TO: 2.2});
        t.ok(value >= 3 && value <= 10, `${value} is between 3 and 10`);
    }
    t.end();
});

test('randomItem picks from a comma separated list', t => {
    const options = ['rock', 'paper', 'scissors'];
    for (let i = 0; i < 50; i++) {
        const value = blocks.randomItem({LIST: ' rock , paper ,scissors '});
        t.ok(options.includes(value), `${value} came from the list`);
    }
    t.equal(blocks.randomItem({LIST: '  ,  '}), '');
    t.end();
});

test('itemCount counts comma separated items', t => {
    t.equal(blocks.itemCount({LIST: 'a, b ,  c'}), 3);
    t.equal(blocks.itemCount({LIST: '  '}), 0);
    t.end();
});

test('itemAt counts from 1 and reports nothing out of range', t => {
    t.equal(blocks.itemAt({INDEX: 1, LIST: 'a, b, c'}), 'a');
    t.equal(blocks.itemAt({INDEX: 3, LIST: 'a, b, c'}), 'c');
    t.equal(blocks.itemAt({INDEX: 0, LIST: 'a, b, c'}), '');
    t.equal(blocks.itemAt({INDEX: 4, LIST: 'a, b, c'}), '');
    t.end();
});

test('shuffleItems keeps every item', t => {
    const items = ['a', 'b', 'c', 'd'];
    for (let i = 0; i < 25; i++) {
        const shuffled = blocks.shuffleItems({LIST: 'a, b, c, d'}).split(', ');
        t.equal(shuffled.length, items.length);
        t.same(
            shuffled.slice().sort(),
            items
        );
    }
    t.end();
});

test('uniqueId generates distinct values', t => {
    const ids = new Set();
    for (let i = 0; i < 100; i++) ids.add(blocks.uniqueId());
    t.equal(ids.size, 100);
    t.end();
});

test('toCase changes case', t => {
    t.equal(blocks.toCase({TEXT: 'hello world', CASE: 'upper'}), 'HELLO WORLD');
    t.equal(blocks.toCase({TEXT: 'HELLO WORLD', CASE: 'lower'}), 'hello world');
    t.equal(blocks.toCase({TEXT: 'hello world', CASE: 'title'}), 'Hello World');
    t.end();
});

test('replace swaps every occurrence without regex escaping problems', t => {
    t.equal(blocks.replace({TEXT: 'a.b.a.b', FIND: '.', REPLACE: '-'}), 'a-b-a-b');
    t.equal(blocks.replace({TEXT: 'aaaa', FIND: 'aa', REPLACE: 'b'}), 'bb');
    t.equal(blocks.replace({TEXT: 'unchanged', FIND: '', REPLACE: 'x'}), 'unchanged');
    t.end();
});

test('wordCount ignores extra whitespace', t => {
    t.equal(blocks.wordCount({TEXT: '  one   small\tstep '}), 3);
    t.equal(blocks.wordCount({TEXT: '   '}), 0);
    t.end();
});

test('roundTo keeps the requested number of decimal places', t => {
    t.equal(blocks.roundTo({NUMBER: 3.14159, PLACES: 2}), '3.14');
    t.equal(blocks.roundTo({NUMBER: 2.5, PLACES: 0}), '3');
    t.equal(blocks.roundTo({NUMBER: -1.005, PLACES: 3}), '-1.005');
    t.equal(blocks.roundTo({NUMBER: 'not a number', PLACES: 2}), '0.00');
    t.end();
});

test('current reports parts of the date', t => {
    const now = new Date();
    t.equal(blocks.current({UNIT: 'year'}), String(now.getFullYear()));
    t.equal(blocks.current({UNIT: 'hour'}), String(now.getHours()));
    t.equal(blocks.current({UNIT: 'day'}), String(now.getDate()));
    t.ok(blocks.current({UNIT: 'weekday'}).length > 0);
    t.ok(Number(blocks.current({UNIT: 'timestamp'})) > 0);
    t.end();
});

test('getInfo describes the extension', t => {
    const info = blocks.getInfo();
    t.equal(info.id, 'utilities');
    t.ok(info.blocks.length > 0);
    t.ok(info.blocks.every(block => block === '---' || block.opcode));
    t.end();
});
