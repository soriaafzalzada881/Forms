import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z
  .object({
    username: z.string().min(1, "Username is required"),
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password is required"),
    confirmPassword: z.string().min(1, "Password confirmation is required"),
    terms: z.boolean().refine((val) => val === true, {
      message: "You must accept the terms and conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-420px bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6">Create an account</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Username */}
          <div>
            <label className="text-sm font-medium">Your username</label>
            <input
              className="w-full border rounded-md p-2 mt-1"
              placeholder="Your name"
              {...register("username")}
            />
            <p className="text-red-500 text-sm">{errors.username?.message}</p>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium">Your email</label>
            <input
              className="w-full border rounded-md p-2 mt-1"
              placeholder="name@company.com"
              {...register("email")}
            />
            <p className="text-red-500 text-sm">{errors.email?.message}</p>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium">Password</label>
            <input
              type="password"
              className="w-full border rounded-md p-2 mt-1"
              {...register("password")}
            />
            <p className="text-red-500 text-sm">{errors.password?.message}</p>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-sm font-medium">Confirm password</label>
            <input
              type="password"
              className="w-full border rounded-md p-2 mt-1"
              {...register("confirmPassword")}
            />
            <p className="text-red-500 text-sm">
              {errors.confirmPassword?.message}
            </p>
          </div>

          {/* Checkbox */}
          <div className="flex items-center gap-2">
            <input type="checkbox" {...register("terms")} />
            <span className="text-sm">
              I accept the{" "}
              <span className="text-blue-600">Terms and Conditions</span>
            </span>
          </div>

          <p className="text-red-500 text-sm">{errors.terms?.message}</p>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700"
          >
            Create an account
          </button>
        </form>
      </div>
    </div>
  );
}
