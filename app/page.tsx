'use client';

import { useMemo, useState } from "react";
import {
  DoublyLinkedList,
  insertSortDescending,
  reverseLongestIncreasingRun,
  sortQueueDescending,
  sortQueueDescendingComplexity
} from "@/lib/algorithms";

const parseNumbers = (value: string): number[] =>
  value
    .split(/[\s,]+/)
    .map((token) => token.trim())
    .filter(Boolean)
    .map(Number)
    .filter((num) => Number.isFinite(num));

const formatSequence = (values: number[]) => values.join(" → ");

export default function Home() {
  const [listInput, setListInput] = useState("12 15 10 11 5 6 2 3");
  const [queueInput, setQueueInput] = useState("15 11 6 3");
  const [queueSortInput, setQueueSortInput] = useState("4 7 9 2 3 5 1 8 10 12 7 10");
  const [insertValue, setInsertValue] = useState("9");

  const listResult = useMemo(() => {
    const numbers = parseNumbers(listInput);
    const list = DoublyLinkedList.fromArray(numbers);
    list.removeGreat();
    return list.toArray();
  }, [listInput]);

  const queueResult = useMemo(() => {
    const numbers = parseNumbers(queueInput);
    const value = Number.parseFloat(insertValue);
    if (!Number.isFinite(value)) {
      return {
        inserted: numbers,
        value
      };
    }
    return {
      inserted: insertSortDescending(numbers, value),
      value
    };
  }, [queueInput, insertValue]);

  const sortedQueue = useMemo(() => {
    const numbers = parseNumbers(queueSortInput);
    return sortQueueDescending(numbers);
  }, [queueSortInput]);

  const reversedQueue = useMemo(() => {
    const numbers = parseNumbers(queueSortInput);
    return reverseLongestIncreasingRun(numbers);
  }, [queueSortInput]);

  const queueSortIncreasingSlice = useMemo(() => {
    const original = parseNumbers(queueSortInput);
    if (original.length === 0) {
      return [];
    }

    let bestStart = 0;
    let bestLength = 1;
    let currentStart = 0;

    for (let i = 1; i < original.length; i += 1) {
      if (original[i] > original[i - 1]) {
        const currentLength = i - currentStart + 1;
        if (currentLength > bestLength) {
          bestStart = currentStart;
          bestLength = currentLength;
        }
      } else {
        currentStart = i;
      }
    }

    return bestLength > 1
      ? original.slice(bestStart, bestStart + bestLength)
      : [original[bestStart]];
  }, [queueSortInput]);

  return (
    <main>
      <h1>Algorithm Exercises</h1>
      <p>
        Explore the three requested algorithms with interactive inputs and live
        outputs.
      </p>

      <section>
        <h2>Exercise 1 — Remove elements whose next node is greater</h2>
        <p>
          Provide the values in the doubly linked list in traversal order. The
          procedure removes any node whose follower holds a greater value.
        </p>
        <label htmlFor="list-input">List contents (front → back)</label>
        <textarea
          id="list-input"
          value={listInput}
          onChange={(event) => setListInput(event.target.value)}
          rows={3}
        />
        <div className="results">
          <strong>Result:</strong> {formatSequence(listResult)}
        </div>
      </section>

      <section>
        <h2>Exercise 2 — Queue insertion and sorting</h2>
        <p>
          Insertion assumes the queue is already sorted in descending order from
          head to tail.
        </p>
        <label htmlFor="queue-input">
          Sorted queue (largest at the head, separated by spaces or commas)
        </label>
        <textarea
          id="queue-input"
          value={queueInput}
          onChange={(event) => setQueueInput(event.target.value)}
          rows={2}
        />
        <label htmlFor="insert-value">Value to insert</label>
        <input
          id="insert-value"
          value={insertValue}
          onChange={(event) => setInsertValue(event.target.value)}
          type="number"
          placeholder="Value"
        />
        <div className="results">
          <strong>InsertSort result:</strong>{" "}
          {formatSequence(queueResult.inserted)} (inserted {queueResult.value})
        </div>
        <hr />
        <label htmlFor="queue-sort-input">
          Unsorted queue for SortQueue (head → tail)
        </label>
        <textarea
          id="queue-sort-input"
          value={queueSortInput}
          onChange={(event) => setQueueSortInput(event.target.value)}
          rows={2}
        />
        <div className="results">
          <strong>SortQueue result:</strong> {formatSequence(sortedQueue)}
          <br />
          <strong>Complexity:</strong> {sortQueueDescendingComplexity} — Each
          insertion scans the current partial queue, leading to quadratic time in
          the number of elements.
        </div>
      </section>

      <section>
        <h2>Exercise 3 — Reverse the longest increasing run</h2>
        <p>
          Enter the queue values; the longest contiguous strictly increasing
          sequence is reversed in place.
        </p>
        <div className="results">
          <strong>Original queue:</strong> {formatSequence(parseNumbers(queueSortInput))}
          <br />
          <strong>Longest increasing run:</strong> {formatSequence(queueSortIncreasingSlice)}
          <br />
          <strong>Resulting queue:</strong> {formatSequence(reversedQueue)}
        </div>
      </section>
    </main>
  );
}
