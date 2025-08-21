import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { updateBill } from "../services/allApi";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface Props {
  open: boolean;
  handleClose: () => void;
  bill: {
    bid: number;
    amount: number;
    description: string;
    date: string;
  };
  onBillUpdated: () => void;
}

const UpdateBill: React.FC<Props> = ({
  open,
  handleClose,
  bill,
  onBillUpdated,
}) => {
  const [form, setForm] = useState({
    amount: "",
    description: "",
    date: "",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (bill) {
        // declaring old values here
      setForm({ 
        amount: bill.amount.toString(),
        description: bill.description,
        date: bill.date.split("T")[0], 
      });
    }
  }, [bill]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { amount, description, date } = form;

    if (!amount || !description || !date) {
      setError("All fields are required");
      return;
    }

    try {
        console.log(bill.bid,typeof bill.bid);
        
      await updateBill({ amount, description, date },bill.bid, );
      toast.success("Bill updated successfully");
      onBillUpdated();
      handleClose();
    } catch (err) {
      console.error(err);
      setError("Failed to update bill");
    }
  };

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Update Bill</DialogTitle>
      {error && (
        <Typography color="error" variant="body2" sx={{ mb: 1, mx: 3 }}>
          {error}
        </Typography>
      )}
      <form onSubmit={handleSubmit}>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <TextField
                label="Amount"
                name="amount"
                type="number"
                fullWidth
                value={form.amount}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                label="Description"
                name="description"
                fullWidth
                value={form.description}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                label="Date"
                name="date"
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={form.date}
                onChange={handleChange}
                required
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" variant="contained" color="primary">
            Update Bill
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default UpdateBill;
