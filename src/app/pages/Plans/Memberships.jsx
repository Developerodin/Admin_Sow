import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Tab,
  Tabs,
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

const formatInr = (paise) => {
  if (paise == null || Number.isNaN(Number(paise))) return "—";
  return `₹${(Number(paise) / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const formatDt = (value) => (value ? new Date(value).toLocaleString() : "—");

export const Memberships = () => {
  const [tab, setTab] = useState(0);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("");
  const [orderStatus, setOrderStatus] = useState("");
  const [registerAs, setRegisterAs] = useState("");
  const [search, setSearch] = useState("");
  const [orderSearch, setOrderSearch] = useState("");
  const [grantDays, setGrantDays] = useState(365);
  const [loading, setLoading] = useState(false);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const [events, setEvents] = useState([]);
  const [eventsOrder, setEventsOrder] = useState(null);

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

  const fetchOrders = async () => {
    setOrdersLoading(true);
    try {
      const params = { limit: 100 };
      if (orderStatus) params.status = orderStatus;
      const res = await axios.get(`${Base_url}membership/orders`, { params });
      setOrders(res.data.orders || []);
    } catch (error) {
      console.error(error);
      const msg = error.response?.data?.message || error.message;
      if (error.response?.status === 404) {
        alert(
          `${msg}\n\nThe backend may be running old code. Restart Sow_backend_v1 so GET /v1/membership/orders is loaded.`
        );
      } else {
        alert(msg);
      }
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, [status, registerAs]);

  useEffect(() => {
    if (tab === 1) fetchOrders();
  }, [tab, orderStatus]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      [u.name, u.phoneNumber, u.businessName, u.registerAs, u.membership?.status]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [users, search]);

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter((o) => {
      const u = o.userId;
      return [
        u?.name,
        u?.phoneNumber,
        o.status,
        o.razorpayOrderId,
        o.razorpayPaymentId,
        o.receipt,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [orders, orderSearch]);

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

  const openEvents = async (order) => {
    setEventsOrder(order);
    setEventsOpen(true);
    setEvents([]);
    try {
      const res = await axios.get(`${Base_url}membership/orders/events`, {
        params: { paymentOrderId: order._id },
      });
      setEvents(res.data.events || []);
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Card>
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
              gap: 2,
              flexWrap: "wrap",
            }}
          >
            <Typography variant="h5" fontWeight={600}>
              Memberships
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              {tab === 0 ? (
                <Button variant="outlined" onClick={migrateTrials}>
                  Migrate missing trials
                </Button>
              ) : null}
              <Button
                variant="contained"
                onClick={tab === 0 ? fetchList : fetchOrders}
                disabled={tab === 0 ? loading : ordersLoading}
              >
                Refresh
              </Button>
            </Box>
          </Box>

          <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
            <Tab label="Users" />
            <Tab label="Payment transactions" />
          </Tabs>

          {tab === 0 ? (
            <>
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
            </>
          ) : (
            <>
              <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
                <TextField
                  size="small"
                  label="Search orders"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                />
                <FormControl size="small" sx={{ minWidth: 160 }}>
                  <InputLabel>Order status</InputLabel>
                  <Select
                    value={orderStatus}
                    label="Order status"
                    onChange={(e) => setOrderStatus(e.target.value)}
                  >
                    <MenuItem value="">All</MenuItem>
                    <MenuItem value="created">Created</MenuItem>
                    <MenuItem value="paid">Paid</MenuItem>
                    <MenuItem value="failed">Failed</MenuItem>
                    <MenuItem value="refunded">Refunded</MenuItem>
                    <MenuItem value="cancelled">Cancelled</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Created</TableCell>
                    <TableCell>User</TableCell>
                    <TableCell>Phone</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Razorpay order</TableCell>
                    <TableCell>Payment id</TableCell>
                    <TableCell>Paid at</TableCell>
                    <TableCell>Events</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredOrders.map((o) => (
                    <TableRow key={o._id}>
                      <TableCell>{formatDt(o.createdAt)}</TableCell>
                      <TableCell>{o.userId?.name || "—"}</TableCell>
                      <TableCell>{o.userId?.phoneNumber || "—"}</TableCell>
                      <TableCell>{formatInr(o.amount)}</TableCell>
                      <TableCell>{o.status}</TableCell>
                      <TableCell sx={{ maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }}>
                        {o.razorpayOrderId || "—"}
                      </TableCell>
                      <TableCell sx={{ maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }}>
                        {o.razorpayPaymentId || "—"}
                      </TableCell>
                      <TableCell>{formatDt(o.paidAt)}</TableCell>
                      <TableCell>
                        <Button size="small" onClick={() => openEvents(o)}>
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filteredOrders.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={9}>No payment orders found</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </>
          )}
        </CardContent>
      </Card>

      <Dialog open={eventsOpen} onClose={() => setEventsOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Payment events</DialogTitle>
        <DialogContent dividers>
          {eventsOrder ? (
            <Typography variant="body2" sx={{ mb: 2, color: "text.secondary" }}>
              Order {eventsOrder.razorpayOrderId} · {eventsOrder.status} ·{" "}
              {formatInr(eventsOrder.amount)}
            </Typography>
          ) : null}
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Time</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Source</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {events.map((ev) => (
                <TableRow key={ev._id}>
                  <TableCell>{formatDt(ev.createdAt)}</TableCell>
                  <TableCell>{ev.type}</TableCell>
                  <TableCell>{ev.source || "—"}</TableCell>
                </TableRow>
              ))}
              {events.length === 0 && (
                <TableRow>
                  <TableCell colSpan={3}>No events recorded</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEventsOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};