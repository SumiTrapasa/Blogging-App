import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../config/firebase/firebaseconfig";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { handleFirebaseActionError } from "../utils/helpers";
import { RegisterFormInputs } from "../types";

const Register: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormInputs>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);

  const registerUser = async (data: RegisterFormInputs) => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password,
      );
      const user = userCredential.user;

      await setDoc(doc(db, "User", user.uid), {
        FirstName: data.FirstName,
        LastName: data.LastName,
        Email: data.email,
        CreatedAt: serverTimestamp(),
      });

      navigate("/");
    } catch (error) {
      handleFirebaseActionError(error, "Registration");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-2xl rounded-lg p-8 w-full max-w-xs">
        <h1 className="text-center text-2xl font-bold mb-6">Register</h1>
        <form onSubmit={handleSubmit(registerUser)} className="space-y-4">
          <input
            type="text"
            placeholder="First Name"
            className="input input-bordered input-neutral w-full bg-white hover:border-indigo-600"
            {...register("FirstName", { required: true })}
          />
          {errors.FirstName && (
            <span className="text-error text-sm">This field is required</span>
          )}

          <input
            type="text"
            placeholder="Last Name"
            className="input input-bordered input-neutral w-full bg-white hover:border-indigo-600"
            {...register("LastName", { required: true })}
          />
          {errors.LastName && (
            <span className="text-error text-sm">This field is required</span>
          )}

          <input
            type="email"
            placeholder="Email"
            className="input input-bordered input-neutral w-full bg-white hover:border-indigo-600"
            {...register("email", { required: true })}
          />
          {errors.email && (
            <span className="text-error text-sm">This field is required</span>
          )}

          <input
            type="password"
            placeholder="Password"
            className="input input-bordered input-neutral w-full bg-white hover:border-indigo-600"
            {...register("password", { required: true })}
          />
          {errors.password && (
            <span className="text-error text-sm">This field is required</span>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
