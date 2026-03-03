import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { MainLayout, SidebarLayout } from "../../layouts";
import {
  AssignmentsSidebar,
  AssignmentDetailForm,
} from "../../shared/components";
import { useCreateAssignment } from "../../hooks/useAssignments";
import type { AssignmentDetailFormData } from "../../shared/components/AssignmentDetailForm/AssignmentDetailForm.types";

const CreateAssignmentPage: React.FC = () => {
  const navigate = useNavigate();
  const { mutateAsync: createAssignment } = useCreateAssignment();

  const handleCancel = () => {
    navigate("/assignment");
  };

  const handleSubmit = async (data: AssignmentDetailFormData) => {
    const payload = {
      label: data.label,
      status: data.status,
    } as const;

    const created = await createAssignment(payload);
    if (created?.id) {
      navigate(`/assignment/${created.id}`);
    } else {
      navigate("/assignment");
    }
  };

  return (
    <MainLayout
      sidebar={
        <SidebarLayout title="Assignments" subtitle="Assignments list">
          <AssignmentsSidebar />
        </SidebarLayout>
      }
    >
      <Box sx={{ display: "flex", justifyContent: "flex-end", m: 2 }}>
        <Button variant="outlined" size="small" onClick={handleCancel}>
          Back to Assignments
        </Button>
      </Box>
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Create Assignment
        </Typography>
        <AssignmentDetailForm
          onSubmit={handleSubmit}
          requiredFields={{ label: true, status: true }}
        />
      </Box>
    </MainLayout>
  );
};

export default CreateAssignmentPage;
