import type { Assignment } from "./types/assignment.types";
import assignmentsData from "../../assignments.json";

export class AssignmentService {
  private static assignments: Assignment[] =
    assignmentsData.assignments as Assignment[];

  static getAllAssignments(): Assignment[] {
    return this.assignments;
  }

  static getAssignmentById(id: string): Assignment | undefined {
    return this.assignments.find((assignment) => assignment.id === id);
  }

  static searchAssignmentsByLabel(keyword: string): Assignment[] {
    if (!keyword.trim()) return this.assignments;

    const normalizedKeyword = keyword.trim().toLowerCase();

    return this.assignments.filter((assignment) =>
      assignment.label.toLowerCase().includes(normalizedKeyword),
    );
  }

  static deleteAssignment(id: string): Assignment | undefined {
    const index = this.assignments.findIndex((assignment) => assignment.id === id);

    if (index === -1) return undefined;

    const [deleted] = this.assignments.splice(index, 1);
    return deleted;
  }
}

export default AssignmentService;
