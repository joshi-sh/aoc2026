import {parseArgs} from 'node:util';
import {createReadStream} from 'node:fs';
import {createInterface} from 'node:readline';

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

const rl = createInterface({
    input: createReadStream(`data/day/${day}/input`),
    crlfDelay: Infinity,
});


const {run} = await import(`./solve/day/${day}/problem${problem}.js`);

console.log(JSON.stringify({day, problem, solution: await run(rl)}));
