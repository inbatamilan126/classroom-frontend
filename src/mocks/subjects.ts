import type { Subject } from "@/types";

export const mockSubjects: Subject[] = [
  {
    id: 1,
    code: "CS-101",
    name: "Introduction to Computer Science",
    department: "CS",
    description:
      "A foundational course covering algorithms, programming fundamentals, and problem-solving techniques with an emphasis on computational thinking.",
    createdAt: "2026-01-15T09:00:00.000Z",
  },
  {
    id: 2,
    code: "MATH-201",
    name: "Linear Algebra",
    department: "Math",
    description:
      "An introduction to vector spaces, matrices, linear transformations, and eigenvalues, with applications to science and engineering.",
    createdAt: "2026-01-20T10:30:00.000Z",
  },
  {
    id: 3,
    code: "ENG-110",
    name: "Introduction to Literature",
    department: "English",
    description:
      "A survey of major literary genres, including poetry, drama, and prose, focused on close reading and analytical writing.",
    createdAt: "2026-02-01T08:15:00.000Z",
  },
];
