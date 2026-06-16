import React from "react";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  country: z.string().min(1, "Country is required"),
});

function SignupForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onSubmit",
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f2f2f2",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: 700,
          p: 6,
          borderRadius: 6,
        }}
      >
        <Typography variant="h3" align="center" gutterBottom>
          Signup
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            fullWidth
            label="Email"
            margin="normal"
            error={!!errors.email}
            helperText={errors.email?.message}
            {...register("email")}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            error={!!errors.password}
            helperText={errors.password?.message}
            {...register("password")}
          />

          <TextField
            fullWidth
            label="Phone Number"
            margin="normal"
            error={!!errors.phone}
            helperText={errors.phone?.message}
            {...register("phone")}
          />

          <Controller
            name="country"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField
                select
                fullWidth
                label="Country"
                margin="normal"
                error={!!errors.country}
                helperText={errors.country?.message}
                {...field}
              >
                <MenuItem value="">Select Country</MenuItem>
                <MenuItem value="AFG">Afghanistan</MenuItem>
                <MenuItem value="India">India</MenuItem>
                <MenuItem value="Canada">Canada</MenuItem>
              </TextField>
            )}
          />

          <Box textAlign="center" mt={4}>
            <Button variant="contained" type="submit" size="large">
              Submit
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}

export default SignupForm;
