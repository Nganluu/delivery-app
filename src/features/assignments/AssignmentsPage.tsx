import { AssignmentsSidebar } from "../../shared/components";
import { MainLayout, SidebarLayout } from "../../layouts";

const AssignmentsPage = () => {
  return (
    <MainLayout
      sidebar={
        <SidebarLayout title="Assignments" subtitle="Assignments list">
          <AssignmentsSidebar />
        </SidebarLayout>
      }
    >
      <div>
        <h1>Assignments List</h1>
      </div>
    </MainLayout>
  );
};
export default AssignmentsPage;
