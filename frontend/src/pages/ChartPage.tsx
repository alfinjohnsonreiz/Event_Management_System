import React, { useState, useEffect } from "react";
import { Box, Grid, Typography, Paper, Stack } from "@mui/material";
import { eventList } from "../services/allApi";
import BarChart from "../components/BarChart";

const ChartPage = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null);

  useEffect(() => {
    const fetchEventsAll = async () => {
      try {
        const response = await eventList();
        if (response.data.success) {
          setEvents(response.data.events);
          if (response.data.events.length > 0) {
            setSelectedEventId(response.data.events[0].eid); // select first by default
          }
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
    fetchEventsAll();
  }, []);

  if (loading) return <Typography>Loading events...</Typography>;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <Box
  sx={{
    flexGrow: 1,
    height: "100%",
    width: "100%",
    p: 2,
    border: "1px solid",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  }}
>
  <Stack
    direction="row"
    spacing={2}
    sx={{ height: "100%", width: "100%", maxWidth: "1200px" }}
  >
    {/* Events list (left) */}
    <Box
      sx={{
        minWidth: 100,
        flex: { xs: "1 1 100%", md: "0 0 60%" }, // responsive width: full on xs, 60% on md+
        height: "80%",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 2,
          height: "100%",
          overflowY: "auto",
          bgcolor: "#fafafa",
          borderRadius: 2,
        }}
      >
        <Typography variant="h6" gutterBottom>
          Events
        </Typography>
        <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0 }}>
          {events.map((event) => (
            <Box
              key={event.eid}
              component="li"
              onClick={() => setSelectedEventId(event.eid)}
              sx={{
                p: 1,
                mb: 1,
                borderRadius: 1,
                textAlign: "center",
                cursor: "pointer",
                bgcolor:
                  selectedEventId === event.eid ? "primary.main" : "grey.300",
                color:
                  selectedEventId === event.eid
                    ? "common.white"
                    : "text.primary",
                transition: "background-color 0.3s",
                "&:hover": {
                  bgcolor:
                    selectedEventId === event.eid
                      ? "primary.dark"
                      : "grey.400",
                },
              }}
            >
              {event.eventname}
            </Box>
          ))}
        </Box>
      </Paper>
    </Box>

    {/* Bar chart  */}
    <Box
      sx={{
        minWidth: 100,
        flex: { xs: "1 1 100%", md: "0 0 40%" }, // responsive width: full on xs, 40% on md+
        height: "80%",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 2,
          height: "100%",
          borderRadius: 2,
        }}
      >
        {selectedEventId ? (
          <BarChart eventId={selectedEventId} />
        ) : (
          <Typography>Please select an event</Typography>
        )}
      </Paper>
    </Box>
  </Stack>
</Box>
  );
};

export default ChartPage;
