import React, { useState } from 'react';
import axios from 'axios';
import {
  Button,
  TextField,
  FormControl,
  RadioGroup,
  Card,
  CardContent,
  FormControlLabel,
  Radio,
  Box,
  FormControlLabel as MuiFormControlLabel,
  Switch,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Base_url } from '../../Config/BaseUrl';

export const CreatePlan = () => {
  const [planDetails, setPlanDetails] = useState({
    name: 'Yearly Membership',
    price: '2300',
    features: 'Full access to live rates, enquiry, and orders',
    priceType: 'yearly',
    billingPeriod: 'yearly',
    amountInPaise: 230000,
    trialDays: 30,
    gstInclusive: true,
    active: true,
    currency: 'INR',
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPlanDetails((prevState) => {
      const next = {
        ...prevState,
        [name]: type === 'checkbox' ? checked : value,
      };
      if (name === 'price') {
        const n = Number(value);
        if (!Number.isNaN(n)) next.amountInPaise = Math.round(n * 100);
      }
      if (name === 'priceType') {
        next.billingPeriod = value;
      }
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...planDetails,
        amountInPaise:
          planDetails.amountInPaise ||
          Math.round(Number(planDetails.price || 0) * 100),
        billingPeriod: planDetails.billingPeriod || planDetails.priceType,
      };
      await axios.post(`${Base_url}plans`, payload);
      handleBackButton();
    } catch (error) {
      console.error('Error submitting plan details:', error);
      alert(error.response?.data?.error || error.message);
    }
  };

  const handleBackButton = () => {
    window.history.back();
  };

  return (
    <Card>
      <CardContent>
        <Box sx={{ flexGrow: 1 }}>
          <div className="card-title m-0">
            <div
              onClick={handleBackButton}
              style={{
                backgroundColor: '#7265bd',
                width: '35px',
                height: '35px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '10px',
                cursor: 'pointer',
              }}
            >
              <ArrowBackIcon style={{ fontSize: '16px', color: '#fff' }} />
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                marginLeft: '15px',
              }}
            >
              <h3 className="fw-bolder ">Create Plan</h3>
            </div>
          </div>
        </Box>

        <Box
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '20px',
          }}
        >
          <form onSubmit={handleSubmit}>
            <Box
              sx={{
                width: '420px',
                padding: '20px',
                border: '1px solid #ccc',
                borderRadius: '5px',
              }}
            >
              <TextField
                fullWidth
                margin="normal"
                label="Plan Name"
                name="name"
                value={planDetails.name}
                onChange={handleInputChange}
                required
              />
              <TextField
                fullWidth
                margin="normal"
                label="Price (₹)"
                name="price"
                value={planDetails.price}
                onChange={handleInputChange}
                helperText="Default yearly membership is ₹2300 incl. GST"
                required
              />
              <TextField
                fullWidth
                margin="normal"
                label="Amount in paise"
                name="amountInPaise"
                type="number"
                value={planDetails.amountInPaise}
                onChange={handleInputChange}
              />
              <TextField
                fullWidth
                margin="normal"
                label="Trial days"
                name="trialDays"
                type="number"
                value={planDetails.trialDays}
                onChange={handleInputChange}
              />
              <TextField
                fullWidth
                margin="normal"
                label="Features"
                name="features"
                value={planDetails.features}
                onChange={handleInputChange}
                multiline
                rows={2}
              />
              <FormControl component="fieldset" sx={{ marginTop: '20px' }}>
                <RadioGroup
                  aria-label="priceType"
                  name="priceType"
                  value={planDetails.priceType}
                  onChange={handleInputChange}
                >
                  <FormControlLabel
                    value="monthly"
                    control={<Radio />}
                    label="Price Per Month"
                  />
                  <FormControlLabel
                    value="yearly"
                    control={<Radio />}
                    label="Price Per Year"
                  />
                </RadioGroup>
              </FormControl>
              <MuiFormControlLabel
                control={
                  <Switch
                    checked={!!planDetails.gstInclusive}
                    onChange={(e) =>
                      setPlanDetails((p) => ({ ...p, gstInclusive: e.target.checked }))
                    }
                    name="gstInclusive"
                  />
                }
                label="GST inclusive"
              />
              <MuiFormControlLabel
                control={
                  <Switch
                    checked={!!planDetails.active}
                    onChange={(e) =>
                      setPlanDetails((p) => ({ ...p, active: e.target.checked }))
                    }
                    name="active"
                  />
                }
                label="Active"
              />
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: '20px',
                }}
              >
                <Button type="submit" variant="contained" color="primary">
                  Submit
                </Button>
              </Box>
            </Box>
          </form>
        </Box>
      </CardContent>
    </Card>
  );
};
