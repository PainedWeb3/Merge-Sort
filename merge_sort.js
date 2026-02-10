const fs = require('fs');

function merge(left, right, stats) {
    const result = [];
    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
        stats.comparisons++;
        if (left[i] <= right[j]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }

    while (i < left.length) result.push(left[i++]);
    while (j < right.length) result.push(right[j++]);

    return result;
}

function mergeSort(arr, stats = { comparisons: 0 }) {
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid), stats);
    const right = mergeSort(arr.slice(mid), stats);

    return merge(left, right, stats);
}

// ────────────────────────────────────────────────

if (process.argv.length !== 3) {
    console.log("Usage: node merge_sort.js <filename>");
    process.exit(1);
}

const filename = process.argv[2];

try {
    const data = fs.readFileSync(filename, 'utf8').trim();
    const numbers = data.split(/\s+/).map(Number);

    if (numbers.some(isNaN)) {
        console.error("Error: file must contain only numbers");
        process.exit(1);
    }

    const stats = { comparisons: 0 };
    const sorted = mergeSort(numbers, stats);

    console.log(
        `Merge sort: ${stats.comparisons} comparisons - [${sorted.join(', ')}]`
    );
} catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
}