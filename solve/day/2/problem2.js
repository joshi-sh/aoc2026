import {createReadStream} from 'node:fs';
import {createInterface} from 'node:readline';

const colorMap = Object.fromEntries('roygbv'.split('').map((c, i) => [c, i]));

const moveDistance = function(state, target){
    const stateNum = colorMap[state];
    const targetNum = colorMap[target];
    return (targetNum - stateNum) + (targetNum <= stateNum ? 6 : 0);
};

const decrement = function(state){
    const decState = colorMap[state] - 1;
    return 'roygbv'[decState + (decState < 0 ? 6 : 0)];
};

const findBestTarget = function(state, moves){
    let candidate = decrement(state);
    while(candidate != state && moves[candidate] === 0){
        candidate = decrement(candidate);
    }
    return candidate;
};

const solve = function(moves){
    // Start at 'r' state with 0 units traveled
    let state = 'r';
    let distance = 0;
    // keep going while moves are left
    while(Object.values(moves).some(movesLeft => movesLeft > 0)){
        if(moves[state] > 0){
            // If we can move back to the same state
            // Do them all in one shot
            const steps = moves[state];
            moves[state] = 0;
            distance += steps * 6;
        }
        else {
            // Move to the next best state and repeat
            const targetState = findBestTarget(state, moves);
            moves[targetState] -= 1;
            distance += moveDistance(state, targetState);
            state = targetState;
        }
    }
    return distance;
};

const run = async function(){
    const rl = createInterface({
        input: createReadStream('data/day/2/input'),
        crlfDelay: Infinity,
    });

    const input = []

    for await (const line of rl){
        input.push(line);
    }

    const moves = Object.fromEntries('roygbv'.split('').map(state => [state, 0]));

    for(const state of input[0]){
        moves[state] += 1;
    };

    return solve(moves);
};

export {run};
