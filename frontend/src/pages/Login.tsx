import React, { useState } from "react";
import {
  Box,
  Grid,
  TextField,
  Button,
  Typography,
  CircularProgress,
  Container,
} from "@mui/material";
import { loginUser } from "../services/allApi";
import { useNavigate } from "react-router-dom";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { InputAdornment, IconButton } from "@mui/material";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const toggleShowPassword = () => setShowPassword((show) => !show);
  const toggleShowConfirmPassword = () =>
    setShowConfirmPassword((show) => !show);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const navigate = useNavigate();
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      // Check if passwords match
      if (form.password !== form.confirmPassword) {
        setError("Passwords do not match");
        return;
      }
      const response = await loginUser(form);
      setSuccess("Login successful!");

      setForm((prev) => ({ ...prev, email: "", password: "" }));
      console.log("Response:", response.data);
      const { token, name, email, msg } = response.data;

      // Store data in localStorage
      localStorage.setItem("authToken", token);
      localStorage.setItem("authUser", JSON.stringify({ name, email }));
      navigate("/dashboard");
    } catch (err: any) {
      console.log("Axios error object:", err);

      const errorData = err?.data || err?.response?.data;

      if (errorData) {
        setError(errorData.msg || errorData.message || "Server error");
        console.log(
          "Set error to:",
          errorData.msg || errorData.message || "Server error"
        );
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
          "linear-gradient(135deg, hsla(183, 72.70%, 52.50%, 0.57), #2ed5de)",
      }}
    >
      <Box
        sx={{
          height: "70%", // a bit taller for better balance
          // width: { xs: "90%", md: "70%", lg: "50%" }, // responsive width
          p: 4,
          // boxShadow: 1,
          borderRadius: 2,
          // bgcolor: "",
          display: "flex",
          // flexDirection: { xs: "column", md: "row" }, // stack on mobile, side by side on desktop
          overflow: "hidden",
        }}
      >
        <Grid container spacing={2}>
          {/* Left side - Welcome message */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              color: "white",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              p: { xs: 3, md: 6 },
              borderTopLeftRadius: 12,
              borderBottomLeftRadius: 12,
              textAlign: "center",
              // fontFamily: "Indie Flower",
              background: "#002d38",
            }}
          >
            <Typography
              variant="h3"
              component="h1"
              sx={{
                fontWeight: "bold",
                // fontFamily: "Indie Flower",
                mb: 2,
                lineHeight: 1.2,
              }}
            >
              Welcome to EventMaster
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
                maxWidth: 600,
                listStyle: "none",
                pl: 0,
                // padding: 2,
                fontSize: 20,
                // fontFamily: "Indie Flower",

                "& li::before": {
                  content: '"✔️"',
                  marginRight: 1,
                },
              }}
            >
              <li>Track and manage events with ease</li>
              <li>Real-time collaboration tools</li>
              <li>Secure, fast, and user-friendly</li>
              <li>Analytics and insights at your fingertips</li>
            </Box>
          </Grid>

          {/* right side */}
          <Grid
            size={{ xs: 12, md: 6 }}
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
                    Login
                  </Typography>
                </Grid>

                <Grid>
                  <TextField
                    fullWidth
                    label="Email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    variant="outlined"
                    required
                  />
                </Grid>

                <Grid>
                  <TextField
                    fullWidth
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    variant="outlined"
                    required
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                            onClick={toggleShowPassword}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                {/* confirm Password */}
                <Grid>
                  <TextField
                    fullWidth
                    label="Confirm Password"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    variant="outlined"
                    required
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label={
                              showConfirmPassword
                                ? "Hide password"
                                : "Show password"
                            }
                            onClick={toggleShowConfirmPassword}
                            edge="end"
                          >
                            {showConfirmPassword ? (
                              <VisibilityOff />
                            ) : (
                              <Visibility />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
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
                      "Login"
                    )}
                  </Button>
                </Grid>

                {error && (
                  <Grid>
                    <Typography color="error" align="center">
                      {error}
                    </Typography>
                  </Grid>
                )}

                {success && (
                  <Grid>
                    <Typography color="rgb(152, 205, 0)" align="center">
                      {success}
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </form>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Login;
