import React from "react";
import { Box, Button, Card, CardContent, Chip, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditIcon from "@mui/icons-material/Edit";
import {
  formatRupeeFromPlan,
  parseFeatureLines,
} from "../app/pages/Plans/membershipPlanUtils";

export function AppMembershipPlanCard({ plan, isLiveInApp, onEdit }) {
  if (!plan) return null;

  const features = parseFeatureLines(plan.features);
  const displayFeatures =
    features.length >= 3
      ? features
      : [
          "Full access to live market rates",
          "Create & manage enquiries",
          "Place & track orders",
          "Rate history & market insights",
        ];

  const gstLabel = plan.gstInclusive !== false ? " · incl. GST" : "";

  return (
    <Card sx={{ maxWidth: 420, width: "100%", borderRadius: 2, overflow: "hidden" }}>
      <Box sx={{ background: "#159D99", color: "#fff", p: 2.5 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 1 }}>
          <Typography sx={{ fontSize: 18, fontWeight: 600 }}>{plan.name}</Typography>
          {isLiveInApp ? (
            <Chip label="Live in app" size="small" sx={{ bgcolor: "#FF8604", color: "#fff", fontWeight: 600 }} />
          ) : (
            <Chip label="Not shown in app" size="small" variant="outlined" sx={{ borderColor: "#fff", color: "#fff" }} />
          )}
        </Box>
        <Typography sx={{ fontSize: 28, fontWeight: 700, mt: 1.5 }}>
          {formatRupeeFromPlan(plan)}
          <Typography component="span" sx={{ fontSize: 16, fontWeight: 400, ml: 0.5, opacity: 0.9 }}>
            / year{gstLabel}
          </Typography>
        </Typography>
      </Box>

      <CardContent>
        <Typography sx={{ fontSize: 16, fontWeight: 600, mb: 0.5 }}>What you get</Typography>
        <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 2 }}>
          Preview matches Collectors app Membership screen
        </Typography>

        {displayFeatures.map((line) => (
          <Box
            key={line}
            sx={{ display: "flex", alignItems: "flex-start", gap: 1, mb: 1.25 }}
          >
            <CheckCircleIcon sx={{ fontSize: 18, color: "#159D99", mt: 0.2 }} />
            <Typography variant="body2">{line}</Typography>
          </Box>
        ))}

        <Box sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            onClick={onEdit}
            sx={{ bgcolor: "#FF8604", "&:hover": { bgcolor: "#e67700" } }}
          >
            Edit plan
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}