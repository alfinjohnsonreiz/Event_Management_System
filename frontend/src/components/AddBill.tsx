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
import { addBill } from "../services/allApi";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface Props {
  open: boolean;
  handleClose: () => void;
  budgetId: number;
  onBillAdded: () => void;
}
const AddBill: React.FC<Props> = ({
  open,
  handleClose,
  budgetId,
  onBillAdded,
}) => {
  const [form, setForm] = useState({
    amount: "",
    description: "",
    date: "",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=> {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { amount, description, date } = form;

    if (!amount || !description || !date) {
      const errMsg = "All fields are required";
      setError(errMsg);

      return;
    }

    try {
      await addBill(form, budgetId);
      setForm({ amount: "", description: "", date: "" });
      setError("");
      setMessage("Added Succefully");
      handleClose();
      onBillAdded();
    } catch (err) {
      console.error(err);
      const errMsg = "Something went wrong";
      setError(errMsg);
    }
  };
  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);
  useEffect(() => {
    if (message) {
      toast.success(message);
    }
  }, [message]);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add Bill</DialogTitle>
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
            Add Bill
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default AddBill;
