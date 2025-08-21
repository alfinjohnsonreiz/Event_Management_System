import { useEffect, useState } from "react";
import EventList from "../components/EventList";
import {
  Box,
  Button,
  CircularProgress,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import AddEvent from "../components/AddEvent";
import { deleteEvent, eventList } from "../services/allApi";

const Dashboard = () => {
  // dialog
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  //fetching the list
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  // !refreshing
  const [refresh, setRefresh] = useState(false);
  const triggerRefresh = () => setRefresh((prev) => !prev);

  // !fetching event s and passing as props
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await eventList();
        if (response.data.success) {
          setEvents(response.data.events);
        } else {
          setError("Failed to fetch events.");
        }
      } catch (err) {
        console.error("Error fetching events:", err);
        setError("Error fetching events.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [refresh]);

  if (loading)
    return <CircularProgress sx={{ mt: 4, display: "block", mx: "auto" }} />;
  if (error) return <Typography color="error">{error}</Typography>;

  const handleDelete = async (eid: any) => {
    try {
      await deleteEvent(eid);
      triggerRefresh();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <Container
        maxWidth={false}
        sx={{
          width: "100%",
          minHeight: "90vh",
          p: 2,
          display: "flex",
          flexGrow: 1,
          // justifyContent: "center",
          // alignItems:"center",
          background: "#9296f0",
          // "linear-gradient(135deg, rgba(46, 213, 222, 0.57), #2ed5de)",
          boxShadow: "0px 6px 18px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Box
        // sx={{border:"1px solid"}}
        >
          <Grid
            container
            height={"100%"}
            spacing={2}
            alignItems="center"
            justifyContent="center"
            // border={"1px solid"}
          >
            {/* Left Panel: Text and Button */}
            <Grid
              size={{ xs: 10, md: 4, lg: 3 }}
              height={"100%"}
              sx={{
                // border: "1px solid",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  backgroundColor: "#cbccff",
                  padding: 3,
                  borderRadius: 4,
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: 2,
                  height: "60%",
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    color: "#4a4a4a",
                    // fontFamily:
                    //   "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
                  }}
                >
                  Manage your events seamlessly. Add, view, and organize your
                  event data all in one place.
                </Typography>

                <Button
                  variant="contained"
                  onClick={handleOpen}
                  sx={{
                    background:
                      // "#bda5ab",
                      "linear-gradient(to right, #2ed5de, #20b8e0)", // base gradient
                    color: "#fff",
                    "&:hover": {
                      background: "linear-gradient(to right, #51e4ed, #36cbe9)", // lighter hover
                    },
                    "&:active": {
                      background: "linear-gradient(to right, #1aa9b5, #1596a8)", // darker active
                    },
                    fontWeight: 500,
                    // fontFamily:
                    //   "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
                    textTransform: "none",
                    px: 3,
                    py: 1.5,
                    borderRadius: "8px",
                    width: "fit-content",
                  }}
                >
                  + Add Event
                </Button>
              </Box>
            </Grid>

            {/* Right Panel: Event List and Dialog */}
            <Grid
              height={"100%"}
              size={{ xs: 12, md: 6 }}
              sx={{
                // border: "1px solid",
                display: "flex",
                alignItems: "center",
              }}
            >
              <EventList
                events={events}
                loading={loading}
                error={error}
                handleDelete={handleDelete}
              />
            </Grid>
          </Grid>
          <AddEvent
            open={open}
            handleClose={handleClose}
            onEventAdd={triggerRefresh}
          />
        </Box>
      </Container>
    </>
  );
};

export default Dashboard;
