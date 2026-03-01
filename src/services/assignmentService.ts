import type { Assignment } from "./types/assignment.types";
import assignmentsData from "./mock-data/assignments.json";

export class AssignmentService {
  private static assignments: Assignment[] =
    assignmentsData.assignments as Assignment[];

  static getAllAssignments(): Assignment[] {
    return this.assignments;
  }

  static getAssignmentById(id: string): Assignment | undefined {
    return this.assignments.find((assignment) => assignment.id === id);
  }
}

export default AssignmentService;
