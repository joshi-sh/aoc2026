import {parseArgs} from 'node:util';

const {values} = parseArgs({
    options: {
        day: {
            type: 'string',
        },
        problem: {
            type: 'string',
            default: '1'
        }
    }
});

const {day, problem} = values;

const {run} = await import(`./solve/day/${day}/problem${problem}.js`);

console.log(JSON.stringify({day, problem, solution: await run()}));
