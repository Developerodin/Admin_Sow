import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import { Base_url } from "../../Config/BaseUrl";

export const Memberships = () => {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("");
  const [registerAs, setRegisterAs] = useState("");
  const [search, setSearch] = useState("");
  const [grantDays, setGrantDays] = useState(365);
  const [loading, setLoading] = useState(false);

  const fetchList = async () => {
    setLoading(true);
    try {
      const params = {};
      if (status) params.status = status;
      if (registerAs) params.registerAs = registerAs;
      const res = await axios.get(`${Base_url}membership/list`, { params });
      setUsers(res.data.users || []);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, [status, registerAs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      [u.name, u.phoneNumber, u.businessName, u.registerAs, u.membership?.status]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [users, search]);

  const grant = async (userId) => {
    try {
      await axios.post(`${Base_url}membership/admin/grant`, {
        userId,
        days: Number(grantDays) || 365,
        status: "active",
      });
      fetchList();
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const migrateTrials = async () => {
    if (!window.confirm("Grant a fresh 30-day trial to all users missing membership?")) return;
    try {
      const res = await axios.post(`${Base_url}membership/admin/migrate-trials`);
      alert(res.data.message);
      fetchList();
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Card>
        <CardContent>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, gap: 2, flexWrap: "wrap" }}>
            <Typography variant="h5" fontWeight={600}>
              Memberships
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              <Button variant="outlined" onClick={migrateTrials}>
                Migrate missing trials
              </Button>
              <Button variant="contained" onClick={fetchList} disabled={loading}>
                Refresh
              </Button>
            </Box>
          </Box>

          <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
            <TextField
              size="small"
              label="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel>Status</InputLabel>
              <Select value={status} label="Status" onChange={(e) => setStatus(e.target.value)}>
                <MenuItem value="">All</MenuItem>
                <MenuItem value="trial">Trial</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="expired">Expired</MenuItem>
                <MenuItem value="cancelled">Cancelled</MenuItem>
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel>Role</InputLabel>
              <Select
                value={registerAs}
                label="Role"
                onChange={(e) => setRegisterAs(e.target.value)}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="Retailer">Retailer</MenuItem>
                <MenuItem value="Wholesaler">Wholesaler</MenuItem>
                <MenuItem value="Mediator">Mediator</MenuItem>
                <MenuItem value="Factory">Factory</MenuItem>
              </Select>
            </FormControl>
            <TextField
              size="small"
              type="number"
              label="Grant days"
              value={grantDays}
              onChange={(e) => setGrantDays(e.target.value)}
              sx={{ width: 120 }}
            />
          </Box>

          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Trial ends</TableCell>
                <TableCell>Period ends</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((u) => (
                <TableRow key={u._id || u.id}>
                  <TableCell>{u.name}</TableCell>
                  <TableCell>{u.phoneNumber}</TableCell>
                  <TableCell>{u.registerAs}</TableCell>
                  <TableCell>{u.membership?.status || "—"}</TableCell>
                  <TableCell>
                    {u.membership?.trialEndsAt
                      ? new Date(u.membership.trialEndsAt).toLocaleDateString()
                      : "—"}
                  </TableCell>
                  <TableCell>
                    {u.membership?.currentPeriodEnd
                      ? new Date(u.membership.currentPeriodEnd).toLocaleDateString()
                      : "—"}
                  </TableCell>
                  <TableCell>
                    <Button size="small" onClick={() => grant(u._id || u.id)}>
                      Grant / Extend
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7}>No memberships found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Box>
  );
};
