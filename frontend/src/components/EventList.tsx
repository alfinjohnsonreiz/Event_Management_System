import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Divider,
  CircularProgress,
  Grid,
  Button,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import { Link } from "react-router-dom";

import { ScrollMenu } from "react-horizontal-scrolling-menu";
import "react-horizontal-scrolling-menu/dist/styles.css";
import HorizontalScrollContainer from "./HorizontalScroll";
import { Box } from "@mui/material";

interface BudgetCategory {
  name: string;
  allocated: number;
}

interface AppEvent {
  eid: number;
  eventname: string;
  totalBudget: number;
  date: string;
  budgetcategories?: BudgetCategory[];
}
interface Props {
  events: AppEvent[];
  loading: boolean;
  error: string | null;
  handleDelete: (eid: number) => void;
}

const EventList: React.FC<Props> = ({
  events,
  loading,
  error,
  handleDelete,
}) => {
  if (loading)
    return <CircularProgress sx={{ mt: 4, display: "block", mx: "auto" }} />;
  if (error) return <Typography color="error">{error}</Typography>;

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedEid, setSelectedEid] = useState<number | null>(null);
  const handleDialogOpen = (eid: number) => {
    setSelectedEid(eid);
    setOpenDialog(true);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setSelectedEid(null);
  };

  const confirmDelete = () => {
    if (selectedEid !== null) {
      handleDelete(selectedEid);
      handleDialogClose();
    }
  };
  return (
    <Container
      sx={{
        mx: "auto",
        mt: 4,
        borderRadius: 3,
        // background: `linear-gradient(135deg, rgba(150, 177, 70, 0.7), rgb(152, 205, 0))`,
        // boxShadow: "0px 6px 18px rgba(0, 0, 0, 0.1)",
        // background: "rgba(255, 255, 255, 0.49)",
        padding: 3,
        height: "80%",
      }}
    >
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{
          color: "#fff",
          // fontFamily: "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
          fontWeight: 600,
        }}
      >
        Your Events
      </Typography>

      {events.length === 0 ? (
        <Typography>No events found.</Typography>
      ) : (
        <HorizontalScrollContainer>
          {/* <Grid container spacing={3}> */}
          {events.map((event: any) => (
            <Box
              key={event.eid}
              sx={{
                width: 300,
                height: 320, // fixed height (adjust as needed)
                flexShrink: 0,
              }}
            >
              <Card
                elevation={4}
                sx={{
                  borderRadius: 3,
                  transition:
                    "transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease",
                  background: "#5b63b7",
                  //  "linear-gradient(135deg,#005862,#26a8cc)", // base
                  color: "#ebe3ea",
                  // fontFamily:
                  //   "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0px 12px 24px rgba(0,0,0,0.2)",
                    background:
                      "linear-gradient(135deg,#005862,rgb(33, 158, 184))", // hover
                  },
                  "&:active": {
                    transform: "translateY(-2px)",
                    boxShadow: "0px 6px 12px rgba(0,0,0,0.15)",
                    background: "linear-gradient(135deg, #1aa9b5, #1596a8)", // active
                  },
                }}
              >
                {/* Link to event */}
                <Link
                  to={`/event/${event.eid}`}
                  style={{ textDecoration: "none" }}
                >
                  <CardContent>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 600,
                        // fontFamily:
                        //   "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
                        // color: "#2e2e2e",
                        color: "#e6feff",
                      }}
                    >
                      {event.eventname}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#fcfcd4",
                        // fontFamily:
                        //   "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
                        mt: 0.5,
                      }}
                    >
                      📅 Date: {new Date(event.date).toLocaleDateString()}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#fcfcd4",
                        // fontFamily:
                        //   "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
                        mb: 1,
                      }}
                    >
                      💰 Total Budget: ₹{event.totalBudget}
                    </Typography>

                    <Divider sx={{ my: 1 }} />

                    {/* <Typography variant="subtitle2" color="text.secondary">
                      Budget Categories:
                    </Typography> */}

                    {/* {event.budgetcategories &&
                    event.budgetcategories.length > 0 ? (
                      <List dense>
                        {event.budgetcategories.map((cat: any, idx: any) => (
                          <ListItem key={idx} disablePadding>
                            <ListItemText
                              primary={`${cat.name}: ₹${cat.allocated}`}
                            />
                          </ListItem>
                        ))}
                      </List>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        No categories yet.
                      </Typography>
                    )} */}
                  </CardContent>
                </Link>
                <Button
                  onClick={() => handleDialogOpen(event.eid)}
                  variant="contained"
                  sx={{
                    mt: 1.5,
                    background:
                      "linear-gradient(135deg,rgb(26, 144, 150), #20b8e0)",
                    color: "#fff",
                    // fontFamily:
                    //   "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
                    textTransform: "none",
                    fontWeight: 500,
                    transition: "background 0.3s ease, transform 0.2s ease",
                    "&:hover": {
                      background: "linear-gradient(135deg, #4ee8f1, #2fcbe9)",
                      transform: "scale(1.03)",
                    },
                    "&:active": {
                      background: "linear-gradient(135deg, #1aa9b5, #1596a8)",
                      transform: "scale(0.98)",
                    },
                  }}
                >
                  Delete Event ID: {event.eid}
                </Button>
              </Card>
            </Box>

            // {/* </Grid> */}
          ))}
          {/* </Grid> */}
        </HorizontalScrollContainer>
      )}
      <Dialog open={openDialog} onClose={handleDialogClose}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this event? This action cannot be
            undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose} color="primary">
            Cancel
          </Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default EventList;
