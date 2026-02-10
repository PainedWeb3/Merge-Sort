# Merge Sort Implementation in JavaScript

A classic **recursive merge sort** implementation in Node.js that:

- Reads a list of integers from a text file
- Sorts them using merge sort
- Counts the number of comparisons performed
- Prints the result in the requested format

## Features

- Pure recursive merge sort (no built-in `.sort()`)
- Tracks comparison count during merging
- Handles negative numbers, duplicates, already sorted / reverse sorted lists
- Proper error handling for file reading and invalid input

## Usage

```bash
# Example file content (list.txt)
48 -2 6 12 0 -4

# Run the program
node merge_sort.js list.txt