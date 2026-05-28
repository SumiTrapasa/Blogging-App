import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../config/firebase/firebaseconfig";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import { handleFirebaseActionError, notify } from "../utils/helpers";
import { RegisterFormInputs } from "../types";
import { VALIDATION_RULES } from "../utils/validation";
import {
  COLLECTIONS,
  ROUTES,
  MESSAGES,
  LOADING_LABELS,
} from "../constants/appConstants";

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

      await setDoc(doc(db, COLLECTIONS.USERS, user.uid), {
        FirstName: data.FirstName,
        LastName: data.LastName,
        Email: data.email,
        CreatedAt: serverTimestamp(),
      });

      notify(MESSAGES.AUTH.REGISTER_SUCCESS, "success");
      navigate(ROUTES.HOME);
    } catch (error) {
      handleFirebaseActionError(error, "Registration");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen flex items-center justify-center px-4">
      <div className="bg-white shadow-2xl rounded-lg p-8 w-full max-w-xs">
        <h1 className="text-center text-2xl font-bold mb-6 text-gray-800">
          Register
        </h1>
        <form onSubmit={handleSubmit(registerUser)} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="First Name"
              className="input input-bordered input-neutral w-full bg-white hover:border-indigo-600 focus:border-indigo-600"
              {...register("FirstName", VALIDATION_RULES.firstName)}
            />
            {errors.FirstName && (
              <span className="text-error text-sm block mt-1">
                {errors.FirstName.message || MESSAGES.FORMS.FIELD_REQUIRED}
              </span>
            )}
          </div>

          <div>
            <input
              type="text"
              placeholder="Last Name"
              className="input input-bordered input-neutral w-full bg-white hover:border-indigo-600 focus:border-indigo-600"
              {...register("LastName", VALIDATION_RULES.lastName)}
            />
            {errors.LastName && (
              <span className="text-error text-sm block mt-1">
                {errors.LastName.message || MESSAGES.FORMS.FIELD_REQUIRED}
              </span>
            )}
          </div>

          <div>
            <input
              type="email"
              placeholder="Email"
              className="input input-bordered input-neutral w-full bg-white hover:border-indigo-600 focus:border-indigo-600"
              {...register("email", VALIDATION_RULES.email)}
            />
            {errors.email && (
              <span className="text-error text-sm block mt-1">
                {errors.email.message || MESSAGES.FORMS.FIELD_REQUIRED}
              </span>
            )}
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              className="input input-bordered input-neutral w-full bg-white hover:border-indigo-600 focus:border-indigo-600"
              {...register("password", VALIDATION_RULES.password)}
            />
            {errors.password && (
              <span className="text-error text-sm block mt-1">
                {errors.password.message || MESSAGES.FORMS.FIELD_REQUIRED}
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full"
          >
            {loading ? LOADING_LABELS.REGISTERING : LOADING_LABELS.REGISTER}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link to={ROUTES.LOGIN} className="link link-primary font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
