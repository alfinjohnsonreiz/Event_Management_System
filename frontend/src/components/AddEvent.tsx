import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
} from "@mui/material";
import { addEvent } from "../services/allApi";
interface AddEventProps {
  open: boolean;
  handleClose: () => void;
  onEventAdd: () => void;
}
const AddEvent: React.FC<AddEventProps> = ({
  open,
  handleClose,
  onEventAdd,
}) => {
  const [form, setForm] = useState({
    eventname: "",
    totalBudget: "",
    date: "",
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
      const response = await addEvent(form);
      if (response.data.success) {
        setMessage(response.data.msg);
        handleClose();
        onEventAdd();
        setForm({ eventname: "", totalBudget: "", date: "" });
      } else {
        setError(response.data.msg || "Failed to create event.");
      }
    } catch (error: any) {
      const errorData = error?.data || error.response?.data;
      setError(errorData?.msg || errorData?.message || "Something went wrong");
    }
  };

  return (
    <>
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle
          sx={{
            backgroundColor: "#f5f5f5",
            fontWeight: 600,
            fontFamily: "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
            fontSize: "1.25rem",
            color: "#333",
            py: 2,
            px: 3,
          }}
        >
          Fill in the Event Form
        </DialogTitle>

        <form onSubmit={handleSubmit}>
          <DialogContent
            dividers
            sx={{
              backgroundColor: "#fcfcfc",
              px: 3,
              py: 2,
              fontFamily: "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
            }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Event Name"
                  name="eventname"
                  value={form.eventname}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  sx={{
                    backgroundColor: "#fff",
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Total Budget"
                  name="totalBudget"
                  value={form.totalBudget}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  sx={{
                    backgroundColor: "#fff",
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                  InputLabelProps={{ shrink: true }}
                  variant="outlined"
                  sx={{
                    backgroundColor: "#fff",
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions
            sx={{
              px: 3,
              py: 2,
              backgroundColor: "#f5f5f5",
            }}
          >
            <Button
              onClick={handleClose}
              variant="outlined"
              sx={{
                borderColor: "#ccc",
                color: "#555",
                textTransform: "none",
                fontFamily:
                  "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
                "&:hover": {
                  borderColor: "#999",
                  backgroundColor: "#f0f0f0",
                },
                px: 3,
                py: 1.5,
                borderRadius: "8px",
                width: "fit-content",
              }}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              sx={{
                background: "linear-gradient(to right, #2ed5de, #20b8e0)", // base gradient
                color: "#fff",
                "&:hover": {
                  background: "linear-gradient(to right, #51e4ed, #36cbe9)", // lighter hover
                },
                "&:active": {
                  background: "linear-gradient(to right, #1aa9b5, #1596a8)", // darker active
                },
                fontWeight: 500,
                fontFamily:
                  "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
                textTransform: "none",
                px: 3,
                py: 1.5,
                borderRadius: "8px",
                width: "fit-content",
              }}
            >
              Submit
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
};

export default AddEvent;
