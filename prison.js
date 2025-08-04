var prisonAfterNdays = function(nums, days) {
    let seen = new Map();
    let cycleDetected = false;
    let cycleLength = 0;

    for (let day = 0; day < days; day++) {
        let next = new Array(8).fill(0);

        for (let i = 1; i < 7; i++) {
            next[i] = nums[i - 1] === nums[i + 1] ? 1 : 0;
        }

        let stateKey = next.join('');
        if (seen.has(stateKey)) {
            cycleDetected = true;
            cycleLength = day - seen.get(stateKey);

            // Use modulo to avoid simulating full cycles
            let remainingDays = (days - day - 1) % cycleLength;
            return prisonAfterNdays(next, remainingDays);
        } else {
            seen.set(stateKey, day);
        }

        nums = next;
    }

    return nums;
};

console.log(prisonAfterNdays([0,1,0,1,1,0,0,1], 7));               // ➤ [0,0,1,1,0,0,0,0]
console.log(prisonAfterNdays([1,0,0,1,0,0,1,0], 1000000000));      // ➤ [0,0,1,1,1,1,1,0]
