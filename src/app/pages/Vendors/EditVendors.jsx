import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Button,
  TextField,
  Grid,
  Card,
  CardContent,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Alert,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Base_url } from "../../Config/BaseUrl";
import { ThemColor } from "../../Them/ThemColor";

const ROLE_OPTIONS = ["Retailer", "Wholesaler", "Mediator", "Factory"];

export const EditVendors = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    businessName: "",
    registerAs: "",
    status: false,
    active: false,
    isKYCVerified: false,
    referralCode: "",
  });
  const [originalRegisterAs, setOriginalRegisterAs] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [roleWarning, setRoleWarning] = useState("");
  const [saving, setSaving] = useState(false);

  const [PanimageFile1, setPanImageFile1] = useState(null);
  const [PanimageFile2, setPanImageFile2] = useState(null);
  const [AddharimageFile1, setAddharImageFile1] = useState(null);
  const [AddharimageFile2, setAddharImageFile2] = useState(null);

  const handelGoBack = () => {
    window.history.back();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange1 = (e) => {
    setPanImageFile1(e.target.files[0]);
  };

  const handleFileChange2 = (e) => {
    setPanImageFile2(e.target.files[0]);
  };

  const handleFileChange3 = (e) => {
    setAddharImageFile1(e.target.files[0]);
  };

  const handleFileChange4 = (e) => {
    setAddharImageFile2(e.target.files[0]);
  };

  useEffect(() => {
    const fetchVendorData = async () => {
      try {
        const response = await axios.get(`${Base_url}b2bUser/${id}`);
        const vendorData = response.data;

        setFormData({
          name: vendorData.name || "",
          email: vendorData.email || "",
          phoneNumber: vendorData.phoneNumber || "",
          businessName: vendorData.businessName || "",
          registerAs: vendorData.registerAs || "",
          status: vendorData.status || false,
          active: vendorData.active || false,
          isKYCVerified: vendorData.isKYCVerified || false,
          referralCode: vendorData.referralCode || "",
        });
        setOriginalRegisterAs(vendorData.registerAs || "");
      } catch (error) {
        console.error("Error fetching vendor data:", error);
      }
    };

    fetchVendorData();
  }, [id]);

  const submitUpdate = async () => {
    const formDataToSend = new FormData();

    Object.keys(formData).forEach((key) => {
      formDataToSend.append(key, formData[key]);
    });

    if (PanimageFile1) formDataToSend.append("panImageFile1", PanimageFile1);
    if (PanimageFile2) formDataToSend.append("panImageFile2", PanimageFile2);
    if (AddharimageFile1) formDataToSend.append("addharImageFile1", AddharimageFile1);
    if (AddharimageFile2) formDataToSend.append("addharImageFile2", AddharimageFile2);

    setSaving(true);
    try {
      const response = await axios.put(`${Base_url}b2bUser/${id}`, formDataToSend, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.status === 200) {
        if (response.data?.roleChangeWarning) {
          setRoleWarning(response.data.roleChangeWarning);
          alert(response.data.roleChangeWarning);
        }
        setConfirmOpen(false);
        handelGoBack();
      }
    } catch (error) {
      console.error("Error:", error.message);
      alert(error.response?.data?.message || error.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async () => {
    const roleChanged =
      formData.registerAs &&
      originalRegisterAs &&
      formData.registerAs !== originalRegisterAs;

    if (roleChanged) {
      setConfirmOpen(true);
      return;
    }

    await submitUpdate();
  };

  return (
    <Box>
      <Box style={{ marginTop: "30px" }}>
        <Card>
          <CardContent>
            <Box style={{ display: "flex", alignItems: "center" }}>
              <ArrowBackIcon
                onClick={handelGoBack}
                style={{ marginRight: "20px", color: `${ThemColor.buttons}` }}
              />
              <Typography variant="h6" style={{ letterSpacing: 1 }}>
                Edit Vendor
              </Typography>
            </Box>

            {roleWarning ? (
              <Alert severity="info" sx={{ mt: 2 }}>
                {roleWarning}
              </Alert>
            ) : null}

            <Box style={{ marginTop: "20px" }}>
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <Box sx={{ minWidth: 120 }}>
                    <FormControl fullWidth>
                      <InputLabel id="register-as-label">Register As (Role)</InputLabel>
                      <Select
                        labelId="register-as-label"
                        id="register-as"
                        value={formData.registerAs}
                        label="Register As (Role)"
                        name="registerAs"
                        onChange={handleInputChange}
                      >
                        {ROLE_OPTIONS.map((role) => (
                          <MenuItem key={role} value={role}>
                            {role}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <Typography variant="caption" color="text.secondary">
                      Switching role keeps the same phone, KYC, and orders. App tabs update on next login.
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={4}>
                  <TextField
                    label="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    fullWidth
                    required
                  />
                </Grid>

                <Grid item xs={4}>
                  <TextField
                    label="Business Name"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    fullWidth
                    required
                  />
                </Grid>

                <Grid item xs={4}>
                  <TextField
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    fullWidth
                    required
                  />
                </Grid>

                <Grid item xs={4}>
                  <TextField
                    label="Phone Number"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    fullWidth
                    required
                  />
                </Grid>

                <Grid item xs={4}>
                  <TextField
                    label="Referral Code"
                    name="referralCode"
                    value={formData.referralCode}
                    onChange={handleInputChange}
                    fullWidth
                  />
                </Grid>
              </Grid>

              <Box style={{ marginTop: "30px", display: "flex", gap: 12 }}>
                <Button
                  variant="contained"
                  style={{ background: ThemColor.buttons }}
                  onClick={handleSubmit}
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Update Vendor"}
                </Button>
                <Button variant="outlined" onClick={handelGoBack}>
                  Cancel
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Confirm role switch</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Change role from <strong>{originalRegisterAs}</strong> to{" "}
            <strong>{formData.registerAs}</strong>?
            <br />
            <br />
            The user keeps the same phone number and KYC. Historical orders are not deleted. App tabs
            will change on their next session refresh.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button onClick={submitUpdate} variant="contained" disabled={saving} autoFocus>
            Confirm switch
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
