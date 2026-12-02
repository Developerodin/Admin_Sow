import React, { useEffect, useState } from "react";
import { Box, Card, CardContent } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import { MembershipPlanEditorDialog } from "../../../Components/MembershipPlanEditorDialog";

/** Redirected flow: open editor dialog then return to plans list. */
export const CreatePlan = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (!open) navigate("/plans");
  }, [open, navigate]);

  return (
    <Card>
      <CardContent>
        <Box
          onClick={() => navigate("/plans")}
          sx={{
            backgroundColor: "#7265bd",
            width: 35,
            height: 35,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          <ArrowBackIcon sx={{ fontSize: 16, color: "#fff" }} />
        </Box>
      </CardContent>
      <MembershipPlanEditorDialog
        open={open}
        plan={null}
        onClose={() => setOpen(false)}
        onSaved={() => setOpen(false)}
      />
    </Card>
  );
};