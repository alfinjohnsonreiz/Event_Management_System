import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { deletBill, eventSummaryOne, updateBill } from "../services/allApi";
import {
  Box,
  Grid,
  Typography,
  Alert,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import AddBudgetCategory from "../components/AddBudgetCategory"; // adjust path
import { Button } from "@mui/material";
import AddBill from "./AddBill";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UpdateBill from "./UpdateBill";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const Event = () => {
  const { eid } = useParams<{ eid: string }>();
  const intEid = eid ? parseInt(eid) : null;

  const [event, setEvent] = useState({
    name: "",
    totalBudget: "",
  });

  const [summary, setSummary] = useState({
    totalAllocated: "",
    totalSpent: "",
    remaining: "",
    budgetExceeded: false,
  });

  const [budgetCategories, setBudgetCategories] = useState<
    {
      name: string;
      bid: number;
      allocated: number;
      isOverBudget: boolean;
      totalBillAmount: number;
      exceededAmount: number;
      bills: {
        bid: number;
        amount: number;
        description: string;
        date: string;
      }[];
    }[]
  >([]);

  const [error, setError] = useState<null | string>(null);
  const [warning, setWarning] = useState<null | string>(null);

  const fetchEventDetails = async () => {
    try {
      const response = await eventSummaryOne(intEid);
      if (response.data.success) {
        const event = response.data.event;
        const summary = response.data.summary;
        const categories = response.data.categories;

        setEvent(event);
        setSummary(summary);
        setBudgetCategories(categories);
      } else {
        setWarning("Failed to load event details.");
        toast.error("Failed to load events details");
      }
    } catch (err: any) {
      const errorData = err.response?.data?.msg;
      setError(errorData || "Something went wrong");
      toast.error(errorData || "Something Went Wrong");
    }
  };
  // !refreshing
  const [refresh, setRefresh] = useState(false);
  const triggerRefresh = () => setRefresh((prev) => !prev);

  useEffect(() => {
    if (!intEid || isNaN(intEid)) {
      setError("Invalid Event ID");
      toast.error("Invalid Event ID");
      return;
    }
    fetchEventDetails(); // calling api
  }, [refresh]);

  // ! deleting bill
  const handleDeleteBill = async (billId: any) => {
    try {
      await deletBill(billId);
      console.log("deleted");
      triggerRefresh();
    } catch (error) {
      console.log(error);
    }
  };
  // !updating bill making entire bill into dialog
  const [editBillDialogOpen, setEditBillDialogOpen] = useState(false);
  const [selectedBill, setSelectedBill] = useState<any | null>(null);
  const handleOpenEditBill = (bill: any) => {
    setSelectedBill(bill);
    setEditBillDialogOpen(true);
  };

  const handleCloseEditBill = () => {
    setSelectedBill(null);
    setEditBillDialogOpen(false);
  };

  const [openDialog1, setOpenDialog1] = useState(false);
  const handleOpenDialog1 = () => setOpenDialog1(true);
  const handleCloseDialog1 = () => setOpenDialog1(false);

  const [activeBillDialog, setActiveBillDialog] = useState<number | null>(null);
  const handleOpenBillDialog = (bid: number) => setActiveBillDialog(bid);
  const handleCloseBillDialog = () => setActiveBillDialog(null);

  return (
    <Box
      sx={{
        mx: "auto",
        my: 4,
        px: 3,
        py: 4,
        maxWidth: "1000px",
        background:
          "linear-gradient(135deg,rgba(37, 175, 182, 0.28),rgb(20, 143, 177))",
        boxShadow: "0px 12px 24px rgba(0,0,0,0.1)",
        borderRadius: 3,
        color: "#fff",
        fontFamily:
          "'indie-flower-regular', 'Roboto', 'Helvetica Neue', sans-serif",
      }}
    >
      <ToastContainer
        position="bottom-center"
        autoClose={5000}
        theme="colored"
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
      />

      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{
          fontFamily: "'Nata Sans', sans-serif",
          fontWeight: 600,
          color: "hsla(0, 0.00%, 100.00%, 0.99)",
        }}
      >
        Event - {event.name || "Unnamed Event"}
      </Typography>

      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 2,
            backgroundColor: "#ffebee",
            color: "#c62828",
            fontWeight: 600,
            borderRadius: 2,
            fontFamily: "'Nata Sans', sans-serif",
          }}
        >
          {error}
        </Alert>
      )}

      <Typography
        align="center"
        variant="h6"
        sx={{ mt: 1, fontFamily: "'Nata Sans', sans-serif" }}
      >
        🎯 Total Budget: ₹{event.totalBudget || 0}
      </Typography>
      <Typography
        align="center"
        variant="h6"
        sx={{ mt: 1, fontFamily: "'Nata Sans', sans-serif" }}
      >
        Total Spent: ₹{summary.totalSpent || 0}
      </Typography>
      {summary.budgetExceeded && (
        <>
          <Typography
            color="error"
            align="center"
            sx={{ mt: 1, fontFamily: "'Nata Sans', sans-serif" }}
          >
            Budget exceeded ₹{summary.totalSpent - event.totalBudget || 0}
          </Typography>
        </>
      )}

      <Box textAlign="center" sx={{ mt: 3, mb: 4 }}>
        <Button
          variant="contained"
          onClick={handleOpenDialog1}
          sx={{
            background: "linear-gradient(135deg, #1aa9b5, #1596a8)",
            color: "#fff",
            fontFamily: "'Nata Sans', sans-serif",

            fontWeight: 500,
            textTransform: "none",
            px: 3,
            py: 1,
            borderRadius: 2,
            "&:hover": {
              background: "linear-gradient(135deg, #4ee8f1, #2fcbe9)",
            },
          }}
        >
          + Add Budget Category
        </Button>
      </Box>

      <Typography
        variant="h5"
        sx={{ mb: 2, fontWeight: 500, fontFamily: "'Nata Sans', sans-serif" }}
      >
        Budget Categories
      </Typography>

      <Grid container spacing={3}>
        {budgetCategories.map((category, index) => (
          <Grid size={{ xs: 12 }} key={index}>
            <Card
              elevation={4}
              sx={{
                borderRadius: 3,
                background: "linear-gradient(135deg, #2ed5de, #20b8e0)",
                color: "#fff",
                fontFamily: "'Nata Sans', sans-serif",

                // fontFamily:
                //   " 'Roboto', 'Helvetica Neue', sans-serif",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0px 10px 20px rgba(0,0,0,0.2)",
                },
              }}
            >
              <CardContent>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Typography
                      variant="h6"
                      fontFamily={"'Nata Sans', sans-serif"}
                    >
                      {category.name}{" "}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Typography fontFamily={"'Nata Sans', sans-serif"}>
                      Allocated: ₹{category.allocated}
                    </Typography>
                    <Typography fontFamily={"'Nata Sans', sans-serif"}>
                      Total Bills: ₹{category.totalBillAmount}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Button
                      variant="contained"
                      onClick={() => handleOpenBillDialog(category.bid)}
                      sx={{
                        background:
                          "linear-gradient(to right, #1aa9b5, #1596a8)",
                        color: "#fff",
                        fontWeight: 500,
                        textTransform: "none",
                        mt: { xs: 2, sm: 0 },
                        "&:hover": {
                          background:
                            "linear-gradient(to right, #4ee8f1, #2fcbe9)",
                        },
                      }}
                    >
                      + Add Bill
                    </Button>
                  </Grid>

                  {category.isOverBudget && (
                    <Grid size={{ xs: 12 }}>
                      <Alert
                        severity="warning"
                        sx={{
                          mt: 2,
                          bgcolor: "#fff4e5",
                          color: "#663c00",
                          fontWeight: 800,
                          fontSize: 17,
                          fontFamily: "'Nata Sans', sans-serif",
                          border: "1.5px solid #ffc107",
                          boxShadow: "0 2px 8px rgba(255, 193, 7, 0.3)",
                          borderRadius: 2,
                        }}
                      >
                        ⚠ Budget Exceeded by ₹{category.exceededAmount}
                      </Alert>
                    </Grid>
                  )}

                  <Grid size={{ xs: 12 }}>
                    {category.bills.length > 0 ? (
                      <>
                        <Typography
                          fontWeight="bold"
                          fontFamily="'Nata Sans', sans-serif"
                          fontSize={18}
                          sx={{ mt: 2 }}
                        >
                          Bills:
                        </Typography>
                        <List dense>
                          {category.bills.map((bill, i) => (
                            <ListItem key={i} sx={{ pl: 0 }}>
                              <ListItemText
                                sx={{ fontFamily: "Nata Sans', sans-serif" }}
                                primary={`₹${bill.amount} - ${bill.description}`}
                                secondary={new Date(
                                  bill.date
                                ).toLocaleDateString()}
                              />
                              <Box display={"flex"} gap={2}>
                                <Button
                                  variant="contained"
                                   color="error"
                                  onClick={() => handleDeleteBill(bill.bid)}
                                  size="small"
                                  sx={{
                                    fontFamily: "Nata Sans', sans-serif",
                                  }}
                                >
                                 <DeleteIcon />
                                </Button>
                                <Button
                                  variant="contained"
                                 
                                  onClick={() => handleOpenEditBill(bill)}
                                  size="small"
                                  sx={{
                                    fontFamily: "Nata Sans', sans-serif",
                                  }}
                                >
                                   <EditIcon />
                                  
                                </Button>
                              </Box>
                            </ListItem>
                          ))}
                        </List>
                      </>
                    ) : (
                      <Typography
                        color="text.secondary"
                        fontStyle="italic"
                        sx={{ mt: 2 }}
                      >
                        No bills yet.
                      </Typography>
                    )}
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Dialogs */}
      <AddBudgetCategory
        eventId={intEid || 0}
        open={openDialog1}
        handleClose={handleCloseDialog1}
        onEventAdd={triggerRefresh}
      />

      {activeBillDialog && (
        <AddBill
          budgetId={activeBillDialog}
          open={!!activeBillDialog}
          handleClose={handleCloseBillDialog}
          onBillAdded={triggerRefresh}
        />
      )}

      <UpdateBill
        open={editBillDialogOpen}
        handleClose={handleCloseEditBill}
        bill={selectedBill}
        onBillUpdated={triggerRefresh}
      />
    </Box>
  );
};

export default Event;
