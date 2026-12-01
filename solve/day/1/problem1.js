import {createReadStream} from 'node:fs';
import {createInterface} from 'node:readline';

const run = async function(){
    const rl = createInterface({
        input: createReadStream('data/day/1/input'),
        crlfDelay: Infinity,
    });

    const result = {};

    for await (const line of rl){
        result[line] = line in result ? result[line] + 1 : 1;
    }

    const [[item1, _ct1], [item2, _ct2], [item3, _ct3],..._rest] = Object.entries(result).toSorted(([id1, ct1], [id2, ct2]) => ct2 - ct1);
    return item1 * item2 * item3;
};

export {run};
