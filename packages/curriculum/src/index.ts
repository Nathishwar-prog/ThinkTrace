export type Level = {
  id: string;
  slug: string;
  title: string;
  description: string;
  displayOrder: number;
};
export type Module = {
  id: string;
  levelId: string;
  slug: string;
  title: string;
  description: string;
  displayOrder: number;
  difficulty: string;
  releaseStatus: string;
  prerequisites: string[];
  lessonCount?: number;
  completedLessons?: number;
  estimatedMinutes?: number | null;
};
export const levels: Level[] = [
  {
    id: "level-1",
    slug: "level-1",
    title: "Programming and Problem-Solving Foundations",
    description:
      "A structured path through programming and problem-solving foundations.",
    displayOrder: 1,
  },
  {
    id: "level-2",
    slug: "level-2",
    title: "Essential Data Structures",
    description: "A structured path through essential data structures.",
    displayOrder: 2,
  },
  {
    id: "level-3",
    slug: "level-3",
    title: "Fundamental Algorithms and Patterns",
    description:
      "A structured path through fundamental algorithms and patterns.",
    displayOrder: 3,
  },
  {
    id: "level-4",
    slug: "level-4",
    title: "Nonlinear Data Structures",
    description: "A structured path through nonlinear data structures.",
    displayOrder: 4,
  },
  {
    id: "level-5",
    slug: "level-5",
    title: "Advanced Problem-Solving",
    description: "A structured path through advanced problem-solving.",
    displayOrder: 5,
  },
  {
    id: "level-6",
    slug: "level-6",
    title: "Interview and Competitive Training",
    description:
      "A structured path through interview and competitive training.",
    displayOrder: 6,
  },
];
export const modules: Module[] = [
  {
    id: "module-1",
    levelId: "level-1",
    slug: "computational-thinking",
    title: "Computational Thinking",
    description:
      "Break problems into precise inputs, outputs and repeatable steps.",
    displayOrder: 1,
    difficulty: "BEGINNER",
    releaseStatus: "PLANNED",
    prerequisites: [],
  },
  {
    id: "module-2",
    levelId: "level-1",
    slug: "programming-essentials",
    title: "Programming Essentials",
    description:
      "Build fluency with variables, control flow, functions and collections.",
    displayOrder: 2,
    difficulty: "BEGINNER",
    releaseStatus: "PLANNED",
    prerequisites: ["module-1"],
  },
  {
    id: "module-3",
    levelId: "level-1",
    slug: "mathematical-foundations",
    title: "Mathematical Foundations",
    description:
      "Use logic, sets, counting and modular arithmetic to reason about solutions.",
    displayOrder: 3,
    difficulty: "BEGINNER",
    releaseStatus: "PLANNED",
    prerequisites: [],
  },
  {
    id: "module-4",
    levelId: "level-1",
    slug: "complexity-analysis",
    title: "Complexity Analysis",
    description: "Compare time and space growth as inputs get larger.",
    displayOrder: 4,
    difficulty: "BEGINNER",
    releaseStatus: "PLANNED",
    prerequisites: ["module-2", "module-3"],
  },
  {
    id: "module-5",
    levelId: "level-1",
    slug: "memory-fundamentals",
    title: "Memory Fundamentals",
    description:
      "Understand references, the stack, the heap and memory trade-offs.",
    displayOrder: 5,
    difficulty: "BEGINNER",
    releaseStatus: "PLANNED",
    prerequisites: ["module-2"],
  },
  {
    id: "module-6",
    levelId: "level-1",
    slug: "basic-problem-solving",
    title: "Basic Problem-Solving",
    description: "Practice decomposition, examples and correctness arguments.",
    displayOrder: 6,
    difficulty: "BEGINNER",
    releaseStatus: "PLANNED",
    prerequisites: ["module-1", "module-2"],
  },
  {
    id: "module-7",
    levelId: "level-2",
    slug: "arrays",
    title: "Arrays",
    description:
      "Organize indexed data and reason about traversal and updates.",
    displayOrder: 7,
    difficulty: "BEGINNER",
    releaseStatus: "PLANNED",
    prerequisites: ["module-2"],
  },
  {
    id: "module-8",
    levelId: "level-2",
    slug: "strings",
    title: "Strings",
    description:
      "Process characters, substrings and common text transformations.",
    displayOrder: 8,
    difficulty: "BEGINNER",
    releaseStatus: "PLANNED",
    prerequisites: ["module-2"],
  },
  {
    id: "module-9",
    levelId: "level-2",
    slug: "hashing",
    title: "Hashing",
    description: "Use keys and frequency tables for efficient lookup.",
    displayOrder: 9,
    difficulty: "BEGINNER",
    releaseStatus: "PLANNED",
    prerequisites: ["module-7", "module-8"],
  },
  {
    id: "module-10",
    levelId: "level-2",
    slug: "linked-lists",
    title: "Linked Lists",
    description: "Work with nodes, references and linked sequences.",
    displayOrder: 10,
    difficulty: "BEGINNER",
    releaseStatus: "PLANNED",
    prerequisites: ["module-5"],
  },
  {
    id: "module-11",
    levelId: "level-2",
    slug: "stacks",
    title: "Stacks",
    description: "Model last-in, first-out processing and deferred work.",
    displayOrder: 11,
    difficulty: "BEGINNER",
    releaseStatus: "PLANNED",
    prerequisites: ["module-7"],
  },
  {
    id: "module-12",
    levelId: "level-2",
    slug: "queues",
    title: "Queues",
    description: "Model first-in, first-out processing and ordered work.",
    displayOrder: 12,
    difficulty: "BEGINNER",
    releaseStatus: "PLANNED",
    prerequisites: ["module-7"],
  },
  {
    id: "module-13",
    levelId: "level-3",
    slug: "searching",
    title: "Searching",
    description: "Find values with linear and logarithmic strategies.",
    displayOrder: 13,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-7", "module-4"],
  },
  {
    id: "module-14",
    levelId: "level-3",
    slug: "sorting",
    title: "Sorting",
    description:
      "Compare ordering algorithms and their stability and complexity.",
    displayOrder: 14,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-7", "module-4"],
  },
  {
    id: "module-15",
    levelId: "level-3",
    slug: "two-pointers",
    title: "Two Pointers",
    description: "Coordinate two positions to reduce redundant work.",
    displayOrder: 15,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-7"],
  },
  {
    id: "module-16",
    levelId: "level-3",
    slug: "sliding-window",
    title: "Sliding Window",
    description: "Maintain a moving range and update its state efficiently.",
    displayOrder: 16,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-7", "module-9"],
  },
  {
    id: "module-17",
    levelId: "level-3",
    slug: "prefix-and-suffix-techniques",
    title: "Prefix and Suffix Techniques",
    description:
      "Precompute cumulative information for efficient range reasoning.",
    displayOrder: 17,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-7"],
  },
  {
    id: "module-18",
    levelId: "level-3",
    slug: "binary-search-patterns",
    title: "Binary Search Patterns",
    description: "Recognize monotonic decisions and search the answer space.",
    displayOrder: 18,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-13"],
  },
  {
    id: "module-19",
    levelId: "level-3",
    slug: "intervals",
    title: "Intervals",
    description: "Reason about overlapping ranges and scheduling.",
    displayOrder: 19,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-14"],
  },
  {
    id: "module-20",
    levelId: "level-3",
    slug: "monotonic-structures",
    title: "Monotonic Structures",
    description: "Maintain ordered stacks and queues to track candidates.",
    displayOrder: 20,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-11", "module-12"],
  },
  {
    id: "module-21",
    levelId: "level-3",
    slug: "bit-manipulation",
    title: "Bit Manipulation",
    description: "Represent and manipulate information at the bit level.",
    displayOrder: 21,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-3"],
  },
  {
    id: "module-22",
    levelId: "level-4",
    slug: "recursion",
    title: "Recursion",
    description:
      "Define base cases, recursive subproblems and call-stack behavior.",
    displayOrder: 22,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-2"],
  },
  {
    id: "module-23",
    levelId: "level-4",
    slug: "trees",
    title: "Trees",
    description: "Traverse hierarchical data and reason about subtrees.",
    displayOrder: 23,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-22", "module-10"],
  },
  {
    id: "module-24",
    levelId: "level-4",
    slug: "binary-search-trees",
    title: "Binary Search Trees",
    description: "Use ordering invariants for tree lookup and updates.",
    displayOrder: 24,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-23"],
  },
  {
    id: "module-25",
    levelId: "level-4",
    slug: "heaps",
    title: "Heaps",
    description: "Maintain priorities with efficient access to extreme values.",
    displayOrder: 25,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-23", "module-7"],
  },
  {
    id: "module-26",
    levelId: "level-4",
    slug: "tries",
    title: "Tries",
    description: "Organize strings by shared prefixes.",
    displayOrder: 26,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-23", "module-8"],
  },
  {
    id: "module-27",
    levelId: "level-4",
    slug: "graphs",
    title: "Graphs",
    description: "Represent connections, paths and graph traversal.",
    displayOrder: 27,
    difficulty: "INTERMEDIATE",
    releaseStatus: "PLANNED",
    prerequisites: ["module-11", "module-12", "module-22"],
  },
  {
    id: "module-28",
    levelId: "level-5",
    slug: "backtracking",
    title: "Backtracking",
    description: "Explore choices, undo state and prune invalid branches.",
    displayOrder: 28,
    difficulty: "ADVANCED",
    releaseStatus: "PLANNED",
    prerequisites: ["module-22"],
  },
  {
    id: "module-29",
    levelId: "level-5",
    slug: "greedy-algorithms",
    title: "Greedy Algorithms",
    description:
      "Identify when locally optimal choices produce a global optimum.",
    displayOrder: 29,
    difficulty: "ADVANCED",
    releaseStatus: "PLANNED",
    prerequisites: ["module-14"],
  },
  {
    id: "module-30",
    levelId: "level-5",
    slug: "dynamic-programming",
    title: "Dynamic Programming",
    description:
      "Reuse overlapping subproblems with memoization and tabulation.",
    displayOrder: 30,
    difficulty: "ADVANCED",
    releaseStatus: "PLANNED",
    prerequisites: ["module-22", "module-3"],
  },
  {
    id: "module-31",
    levelId: "level-5",
    slug: "advanced-dynamic-programming",
    title: "Advanced Dynamic Programming",
    description: "Design multidimensional states and optimize transitions.",
    displayOrder: 31,
    difficulty: "ADVANCED",
    releaseStatus: "PLANNED",
    prerequisites: ["module-30"],
  },
  {
    id: "module-32",
    levelId: "level-5",
    slug: "graph-algorithms",
    title: "Graph Algorithms",
    description: "Explore BFS, DFS, shortest paths and spanning trees.",
    displayOrder: 32,
    difficulty: "ADVANCED",
    releaseStatus: "PLANNED",
    prerequisites: ["module-27", "module-12", "module-22"],
  },
  {
    id: "module-33",
    levelId: "level-5",
    slug: "advanced-graphs",
    title: "Advanced Graphs",
    description:
      "Study connectivity, topological constraints and advanced graph methods.",
    displayOrder: 33,
    difficulty: "ADVANCED",
    releaseStatus: "PLANNED",
    prerequisites: ["module-32"],
  },
  {
    id: "module-34",
    levelId: "level-5",
    slug: "range-queries",
    title: "Range Queries",
    description: "Answer range queries using appropriate indexed structures.",
    displayOrder: 34,
    difficulty: "ADVANCED",
    releaseStatus: "PLANNED",
    prerequisites: ["module-17", "module-23"],
  },
  {
    id: "module-35",
    levelId: "level-5",
    slug: "string-algorithms",
    title: "String Algorithms",
    description:
      "Compare efficient pattern matching and string-processing techniques.",
    displayOrder: 35,
    difficulty: "ADVANCED",
    releaseStatus: "PLANNED",
    prerequisites: ["module-8", "module-9"],
  },
  {
    id: "module-36",
    levelId: "level-6",
    slug: "pattern-recognition",
    title: "Pattern Recognition",
    description:
      "Choose useful patterns from the structure of unfamiliar problems.",
    displayOrder: 36,
    difficulty: "ADVANCED",
    releaseStatus: "PLANNED",
    prerequisites: ["module-15", "module-16", "module-18"],
  },
  {
    id: "module-37",
    levelId: "level-6",
    slug: "mixed-problem-solving",
    title: "Mixed Problem-Solving",
    description: "Combine techniques and justify a solution strategy.",
    displayOrder: 37,
    difficulty: "ADVANCED",
    releaseStatus: "PLANNED",
    prerequisites: ["module-28", "module-29", "module-30"],
  },
  {
    id: "module-38",
    levelId: "level-6",
    slug: "optimization-challenges",
    title: "Optimization Challenges",
    description: "Improve bottlenecks while preserving correctness.",
    displayOrder: 38,
    difficulty: "ADVANCED",
    releaseStatus: "PLANNED",
    prerequisites: ["module-4", "module-37"],
  },
  {
    id: "module-39",
    levelId: "level-6",
    slug: "interview-preparation",
    title: "Interview Preparation",
    description:
      "Communicate assumptions, trade-offs and implementation choices.",
    displayOrder: 39,
    difficulty: "ADVANCED",
    releaseStatus: "PLANNED",
    prerequisites: ["module-36", "module-37"],
  },
  {
    id: "module-40",
    levelId: "level-6",
    slug: "assessment-arena",
    title: "Assessment Arena",
    description:
      "Evaluate reasoning and identify areas for deliberate practice.",
    displayOrder: 40,
    difficulty: "ADVANCED",
    releaseStatus: "PLANNED",
    prerequisites: ["module-39"],
  },
];
export function validateCurriculum(items: Module[]) {
  const ids = new Set(items.map((m) => m.id));
  if (ids.size !== items.length) throw new Error("Duplicate module");
  const visited = new Set<string>(),
    active = new Set<string>();
  function visit(id: string) {
    if (active.has(id)) throw new Error("Cyclic prerequisite");
    if (visited.has(id)) return;
    const m = items.find((m) => m.id === id);
    if (!m) throw new Error("Missing prerequisite");
    if (new Set(m.prerequisites).size !== m.prerequisites.length)
      throw new Error("Duplicate prerequisite");
    active.add(id);
    m.prerequisites.forEach(visit);
    active.delete(id);
    visited.add(id);
  }
  items.forEach((m) => visit(m.id));
  return true;
}
