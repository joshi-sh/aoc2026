import {createReadStream} from 'node:fs';
import {createInterface} from 'node:readline';

const run = async function(){
    const rl = createInterface({
        input: createReadStream('data/day/2/input'),
        crlfDelay: Infinity,
    });

    const input = []

    for await (const line of rl){
        input.push(line);
    }

    const colorMap = Object.fromEntries('roygbv'.split('').map((c, i) => [c, i]));

    let state = colorMap['r'];
    let result = 0;
    for (const target of input[0]){
        const targetNum = colorMap[target];
        // If we are moving forward (eg r -> o) then the distance is simply the difference between the two
        // If we are staying still (eg r -> r) or moving backwards (eg o -> r) then we add 6 to the difference
        // This accounts for needing to move to the next loop of n % 6
        const distance = (targetNum - state) + (targetNum <= state ? 6 : 0);
        result += distance;
        state = colorMap[target];
    }
    return result;
};

export {run};
