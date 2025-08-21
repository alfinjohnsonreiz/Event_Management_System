import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  Typography,
} from "@mui/material";
import { addBudgetCategory } from "../services/allApi";
import { toast } from "react-toastify";
interface AddEventProps {
  eventId: number | string;
  open: boolean;
  handleClose: () => void;
  onEventAdd: () => void;
}
const AddBudgetCategory: React.FC<AddEventProps> = ({
  eventId,
  open,
  handleClose,
  onEventAdd,
}) => {
  const [form, setForm] = useState({
    name: "",
    allocated: "",
  });

  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    try {
      console.log("Form submitted:", form);
      const response = await addBudgetCategory(form, eventId);
      if (response.data.success) {
        setMessage(response.data.msg);
        handleClose();
        onEventAdd(); //!refrshing
        setForm({ name: "", allocated: "" });
      } else {
        setError(response.data.msg || "Failed to create event.");
      }
    } catch (error: any) {
      const errorData = error?.data || error.response?.data;
      setError(errorData?.msg || errorData?.message || "Something went wrong");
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
    <>
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Fill in the Form</DialogTitle>
        {/* inside DialogContent, before form inputs */}
        {/* {error && (
          <Typography color="error" variant="body2" sx={{ mb: 1 }}>
            {error}
          </Typography>
        )} */}
        <form onSubmit={handleSubmit}>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Budgetname"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  type="number"
                  label="Allocated Amount"
                  name="allocated"
                  value={form.allocated}
                  onChange={handleChange}
                  required
                />
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained" color="primary">
              Submit
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
};

export default AddBudgetCategory;
