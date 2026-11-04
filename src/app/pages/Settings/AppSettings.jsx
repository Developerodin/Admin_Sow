import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  FormControlLabel,
  Switch,
  TextField,
  Typography,
  Alert,
} from "@mui/material";
import axios from "axios";
import { Base_url } from "../../Config/BaseUrl";

export const AppSettings = () => {
  const [config, setConfig] = useState({
    liveSummaryWindowDays: 3,
    membershipEnforcement: false,
    targetedRatePush: true,
    defaultTrialDays: 30,
    yearlyMembershipAmountInPaise: 230000,
    gstInclusive: true,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchConfig = async () => {
    try {
      const res = await axios.get(`${Base_url}app-config`);
      setConfig((prev) => ({ ...prev, ...res.data }));
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  useEffect(() => {
    fetchConfig();
  }, []);

  const handleSave = async () => {
    setLoading(true);
    setMessage("");
    setError("");
    try {
      const res = await axios.patch(`${Base_url}app-config`, {
        liveSummaryWindowDays: Number(config.liveSummaryWindowDays),
        membershipEnforcement: !!config.membershipEnforcement,
        targetedRatePush: !!config.targetedRatePush,
        defaultTrialDays: Number(config.defaultTrialDays),
        yearlyMembershipAmountInPaise: Number(config.yearlyMembershipAmountInPaise),
        gstInclusive: !!config.gstInclusive,
      });
      setConfig((prev) => ({ ...prev, ...res.data }));
      setMessage("Settings saved successfully.");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Card>
        <CardContent>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
            App Settings
          </Typography>

          {message ? <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert> : null}
          {error ? <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert> : null}

          <TextField
            label="Live summary window (days)"
            type="number"
            inputProps={{ min: 1, max: 14 }}
            value={config.liveSummaryWindowDays}
            onChange={(e) =>
              setConfig({ ...config, liveSummaryWindowDays: e.target.value })
            }
            helperText="Controls how many IST calendar days appear on home live rates (1–14)."
            fullWidth
            sx={{ mb: 2, maxWidth: 420 }}
          />

          <TextField
            label="Default free trial days"
            type="number"
            inputProps={{ min: 0, max: 365 }}
            value={config.defaultTrialDays}
            onChange={(e) => setConfig({ ...config, defaultTrialDays: e.target.value })}
            fullWidth
            sx={{ mb: 2, maxWidth: 420 }}
          />

          <TextField
            label="Yearly membership amount (paise)"
            type="number"
            value={config.yearlyMembershipAmountInPaise}
            onChange={(e) =>
              setConfig({ ...config, yearlyMembershipAmountInPaise: e.target.value })
            }
            helperText="230000 = ₹2300 including GST"
            fullWidth
            sx={{ mb: 2, maxWidth: 420 }}
          />

          <FormControlLabel
            control={
              <Switch
                checked={!!config.gstInclusive}
                onChange={(e) => setConfig({ ...config, gstInclusive: e.target.checked })}
              />
            }
            label="Price includes GST"
          />

          <FormControlLabel
            control={
              <Switch
                checked={!!config.targetedRatePush}
                onChange={(e) => setConfig({ ...config, targetedRatePush: e.target.checked })}
              />
            }
            label="Target rate push to favourite / notification mandis only"
          />

          <FormControlLabel
            control={
              <Switch
                checked={!!config.membershipEnforcement}
                onChange={(e) =>
                  setConfig({ ...config, membershipEnforcement: e.target.checked })
                }
              />
            }
            label="Enforce membership paywall (keep OFF until QA done)"
          />

          <Box sx={{ mt: 3 }}>
            <Button variant="contained" onClick={handleSave} disabled={loading}>
              {loading ? "Saving..." : "Save settings"}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};
