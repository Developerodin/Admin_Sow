import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { Base_url } from "../../Config/BaseUrl";
import { AppMembershipPlanCard } from "../../../Components/AppMembershipPlanCard";
import { MembershipPlanEditorDialog } from "../../../Components/MembershipPlanEditorDialog";
import {
  pickAppMembershipPlan,
  formatRupeeFromPlan,
} from "./membershipPlanUtils";

export const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);

  const fetchPlans = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${Base_url}plans`);
      setPlans(response.data || []);
    } catch (error) {
      console.error("Error fetching plans:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlans();
  }, [fetchPlans]);

  const livePlan = pickAppMembershipPlan(plans);
  const otherPlans = plans.filter((p) => {
    const id = p._id || p.id;
    const liveId = livePlan?._id || livePlan?.id;
    return id !== liveId;
  });

  const openCreate = () => {
    setEditingPlan(null);
    setEditorOpen(true);
  };

  const openEdit = (plan) => {
    setEditingPlan(plan);
    setEditorOpen(true);
  };

  const setAsOnlyActiveYearly = async (plan) => {
    if (
      !window.confirm(
        `Activate "${plan.name}" for the app? Other yearly plans will be marked inactive.`
      )
    ) {
      return;
    }
    try {
      const id = plan._id || plan.id;
      await axios.put(`${Base_url}plans/${id}`, { active: true, billingPeriod: "yearly", priceType: "yearly" });
      await Promise.all(
        plans
          .filter((p) => (p._id || p.id) !== id)
          .map((p) =>
            axios.put(`${Base_url}plans/${p._id || p.id}`, { active: false })
          )
      );
      fetchPlans();
    } catch (error) {
      alert(error.response?.data?.error || error.message);
    }
  };

  return (
    <Box>
      <Card sx={{ minHeight: "100vh" }}>
        <CardContent>
          <Box
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <Box>
              <Typography style={{ fontSize: "40px", fontWeight: 600, fontFamily: "sans-serif" }}>
                Membership plan
              </Typography>
              <Typography color="text.secondary" sx={{ maxWidth: 560, mt: 1 }}>
                Only the <strong>latest active yearly</strong> plan is shown in the Collectors app
                (name, price, GST note, and benefit lines).
              </Typography>
            </Box>
            <Button
              variant="contained"
              sx={{ background: "#FF8604" }}
              startIcon={<AddIcon />}
              onClick={openCreate}
              disabled={loading}
            >
              New plan
            </Button>
          </Box>

          <Box sx={{ borderBottom: 1, borderColor: "divider", marginTop: 2, mb: 3 }} />

          {!livePlan ? (
            <Alert severity="warning" sx={{ mb: 3 }}>
              No active yearly plan found. Create one or activate an existing plan so the app can show
              membership pricing.
            </Alert>
          ) : (
            <Box sx={{ display: "flex", justifyContent: "flex-start", mb: 4 }}>
              <AppMembershipPlanCard
                plan={livePlan}
                isLiveInApp
                onEdit={() => openEdit(livePlan)}
              />
            </Box>
          )}

          {otherPlans.length > 0 ? (
            <>
              <Typography variant="h6" fontWeight={600} sx={{ mb: 1 }}>
                Other plans (not shown in app)
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Legacy or inactive plans. Use &quot;Use in app&quot; to switch the live plan, or edit the
                current live plan above.
              </Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Price</TableCell>
                    <TableCell>Period</TableCell>
                    <TableCell>Active</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {otherPlans.map((plan) => (
                    <TableRow key={plan._id || plan.id}>
                      <TableCell>{plan.name}</TableCell>
                      <TableCell>{formatRupeeFromPlan(plan)}</TableCell>
                      <TableCell>{plan.billingPeriod || plan.priceType || "—"}</TableCell>
                      <TableCell>{plan.active === false ? "No" : "Yes"}</TableCell>
                      <TableCell align="right">
                        <Button size="small" onClick={() => openEdit(plan)}>
                          Edit
                        </Button>
                        <Button size="small" onClick={() => setAsOnlyActiveYearly(plan)}>
                          Use in app
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </>
          ) : null}
        </CardContent>
      </Card>

      <MembershipPlanEditorDialog
        open={editorOpen}
        plan={editingPlan}
        onClose={() => setEditorOpen(false)}
        onSaved={fetchPlans}
      />
    </Box>
  );
};