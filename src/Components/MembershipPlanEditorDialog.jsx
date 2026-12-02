import React, { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import { Base_url } from "../app/Config/BaseUrl";

const emptyForm = () => ({
  name: "Yearly Membership",
  price: "2300",
  amountInPaise: 230000,
  features:
    "Full access to live market rates\nCreate & manage enquiries\nPlace & track orders\nRate history & market insights",
  gstInclusive: true,
  active: true,
  billingPeriod: "yearly",
  priceType: "yearly",
  currency: "INR",
});

export function MembershipPlanEditorDialog({ open, plan, onClose, onSaved }) {
  const [form, setForm] = useState(emptyForm());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isEdit = Boolean(plan?._id || plan?.id);

  useEffect(() => {
    if (!open) return;
    setError("");
    if (plan) {
      const paise =
        plan.amountInPaise != null
          ? Number(plan.amountInPaise)
          : Math.round(Number(plan.price || 0) * 100);
      setForm({
        name: plan.name || "",
        price: paise ? String(paise / 100) : plan.price || "",
        amountInPaise: paise || 230000,
        features: plan.features || "",
        gstInclusive: plan.gstInclusive !== false,
        active: plan.active !== false,
        billingPeriod: "yearly",
        priceType: "yearly",
        currency: plan.currency || "INR",
      });
    } else {
      setForm(emptyForm());
    }
  }, [open, plan]);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => {
      const next = {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };
      if (name === "price") {
        const n = Number(value);
        if (!Number.isNaN(n)) next.amountInPaise = Math.round(n * 100);
      }
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        name: form.name,
        price: String(form.price),
        amountInPaise: form.amountInPaise,
        features: form.features,
        gstInclusive: form.gstInclusive,
        active: form.active,
        billingPeriod: "yearly",
        priceType: "yearly",
        currency: "INR",
      };
      if (isEdit) {
        const id = plan._id || plan.id;
        await axios.put(`${Base_url}plans/${id}`, payload);
      } else {
        await axios.post(`${Base_url}plans`, payload);
      }
      onSaved?.();
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.details || err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>{isEdit ? "Edit app membership plan" : "Create membership plan"}</DialogTitle>
        <DialogContent dividers>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            These fields match the Collectors app Membership screen: plan name, yearly price, GST label,
            and benefit lines under &quot;What you get&quot;. Trial length is set under App Settings.
          </Typography>
          {error ? (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          ) : null}
          <TextField
            fullWidth
            margin="dense"
            label="Plan name (shown in app)"
            name="name"
            value={form.name}
            onChange={onChange}
            required
          />
          <TextField
            fullWidth
            margin="normal"
            label="Yearly price (₹)"
            name="price"
            value={form.price}
            onChange={onChange}
            required
            helperText={`Charged via Razorpay: ${form.amountInPaise} paise`}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Benefits (one per line)"
            name="features"
            value={form.features}
            onChange={onChange}
            multiline
            minRows={4}
            helperText="Each line appears as a bullet under “What you get”. Use at least 3 lines or the app shows defaults."
          />
          <FormControlLabel
            control={
              <Switch
                checked={!!form.gstInclusive}
                onChange={onChange}
                name="gstInclusive"
              />
            }
            label='Show "incl. GST" next to price in app'
          />
          <FormControlLabel
            control={
              <Switch checked={!!form.active} onChange={onChange} name="active" />
            }
            label="Active (only the latest active yearly plan is used in the app)"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={saving} sx={{ bgcolor: "#FF8604" }}>
            {saving ? "Saving…" : "Save"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}