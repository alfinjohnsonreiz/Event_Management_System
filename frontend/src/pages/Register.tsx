import React, { useState } from "react";
import {
  Box,
  Grid,
  TextField,
  Button,
  Typography,
  CircularProgress,
  Divider,
  Link as MuiLink,
} from "@mui/material";
import { registerUser } from "../services/allApi";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const response = await registerUser(form);
      setSuccess("Registration successful!");
      setForm({ name: "", email: "", password: "" });
      console.log("Response:", response.data);
      navigate("/login");
    } catch (err: any) {
      const errorData = err?.data || err?.response?.data;

      if (errorData) {
        setError(errorData.msg || errorData.message || "Server error");
      } else if (err.request) {
        setError("No response from server. Try again later.");
      } else {
        setError("Something went wrong: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, rgba(46, 213, 222, 0.57), #2ed5de)",
      }}
    >
      <Box
        sx={{
          height: "70%",
          p: 4,
          borderRadius: 2,
          display: "flex",
          // flexDirection: { xs: "column", md: "row" },
          overflow: "hidden",
        }}
      >
        {/* welcome panel */}
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{
            bgcolor: "linear-gradient(135deg, #a0e418, #74c400)",
            color: "white",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            // p: { xs: 3, md: 6 },
            borderTopLeftRadius: 12,
            borderBottomLeftRadius: 12,
            textAlign: "center",
            // fontFamily: "Indie Flower",
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: "bold",
              // fontFamily: "Indie Flower",
              mb: 2,
              lineHeight: 1.3,
            }}
          >
            Join EventMaster
          </Typography>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 300,
              mb: 4,
              maxWidth: 500,
            }}
          >
            Organize. Collaborate. Celebrate.
          </Typography>

          <Box
            component="ul"
            sx={{
              textAlign: "left",
              // maxWidth: 500,
              listStyle: "none",
              pl: 0,
              fontSize: 27,
              // fontFamily: "Indie Flower",

              "& li::before": {
                content: '"✔️"',
                marginRight: 1,
              },
            }}
          >
            <li>Create and manage events with ease</li>
            <li>Invite team members effortlessly</li>
            <li>Track analytics and performance</li>
            <li>Stay organized and on schedule</li>
          </Box>
        </Grid>

        {/* register  */}
        <Grid
          size={{ xs: 12, md: 5 }}
          sx={{
            p: 4,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            bgcolor: "rgb(255, 250, 220)",
            borderTopRightRadius: 12,
            borderBottomRightRadius: 12,
            boxShadow: 2,
          }}
        >
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3} direction="column">
              <Grid>
                <Typography
                  variant="h5"
                  component="h1"
                  align="center"
                  gutterBottom
                >
                  Register
                </Typography>
              </Grid>
              <Grid>
                <TextField
                  fullWidth
                  label="Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  variant="outlined"
                  required
                />
              </Grid>
              <Grid>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  variant="outlined"
                  required
                />
              </Grid>
              <Grid>
                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  variant="outlined"
                  required
                />
              </Grid>
              <Grid>
                <Button
                  fullWidth
                  variant="contained"
                  color="inherit"
                  type="submit"
                  disabled={loading}
                  size="large"
                >
                  {loading ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    "Register"
                  )}
                </Button>
                <Divider />
              </Grid>
              <Typography align="center" sx={{ mt: 2 }}>
                <MuiLink
                  component={Link}
                  to="/login"
                  underline="hover"
                  color="primary"
                  fontWeight={500}
                >
                  Already have an account?
                </MuiLink>
              </Typography>

              {error && (
                <Grid>
                  <Typography color="error" align="center">
                    {error}
                  </Typography>
                </Grid>
              )}
              {success && (
                <Grid>
                  <Typography color="success.main" align="center">
                    {success}
                  </Typography>
                </Grid>
              )}
            </Grid>
          </form>
        </Grid>
      </Box>
    </Box>
  );
};

export default Register;
