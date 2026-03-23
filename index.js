// Brute-Force and Greedy Algorithms implementation for Task Scheduling Problem

// Task Scheduling Problem: Given a list of tasks with start and end times,
// determine the maximum number of non-overlapping tasks that can be scheduled.


// 1. Implement the Brute-Force and Greedy Algorithms
const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 },
];

// non-overlapping tasks
function isNonOverlappingTask(tasks) {
  for (let i = 1; i < tasks.length; i++) {
    if (tasks[i].start < tasks[i - 1].end) {
      return false;
    }
  }
  return true;
}

// Brute-Force Approach
function bruteForceTaskScheduling(tasks) {
  const n = tasks.length;
  const total = 1 << n;

  let best = [];

  for (let mask = 0; mask < total; mask++) {
    let subset = [];

    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) {
        subset.push(tasks[i]);
      }
    }

    subset.sort((a, b) => a.start - b.start);

    if (isNonOverlappingTask(subset) && subset.length > best.length) {
      best = subset;
    }
  }

  return best;
}

// Greedy Approach
function greedyTaskScheduling(tasks) {
  const sorted = [...tasks].sort((a, b) => a.end - b.end);

  const result = [];
  let lastEnd = -Infinity;

  for (const task of sorted) {
    if (task.start >= lastEnd) {
      result.push(task);
      lastEnd = task.end;
    }
  }

  return result;
}

// 2. Run Both Implementations, Confirm that both return the same correct result.

const bruteForceResult = bruteForceTaskScheduling(tasks);
const greedyResult = greedyTaskScheduling(tasks);

console.log();
console.log("Results match:", JSON.stringify(bruteForceResult) == JSON.stringify(greedyResult));
console.log();

console.log("Brute-force solutions: ");
console.log();
console.log(bruteForceResult);

console.log("Greedy Task solutions: ");
console.log();
console.log(greedyResult);

//3. Compare the Two Approaches In a short paragraph,

// In a brute-force approach, the algorithm checks all possible combinations of tasks, which comes with a heavy time complexity of O(2^n), while greedy algorithms would sort the tasks by the end property and choose the tasks without overlapping time, resulting in better performance with a time complexity of 0(n log n). Using both approaches results in the same outcome for this problem, but the greedy algorithm is more efficient and suitable for real-time applications handling thousands of tasks per second.
// Memmory usage is also more efficient in the greedy approach as it does not require storing all combinations of tasks, unlike the brute-force method which can consume a lot of memory for larger datasets.

// 4- Justify Your Choice
// I would recommend the greedy algorithm for this task scheduling problem because it is significantly more efficient than the brute-force approach. The greedy algorithm has a time complexity of O(n log n) due to sorting, while the brute-force approach has an exponential time complexity of O(2^n). In a real-time system that must handle thousands of tasks per second, the greedy algorithm's efficiency makes it the more practical choice, ensuring that the system can quickly determine the optimal schedule without excessive computational overhead.