import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase/firebaseconfig";
import { Link, useNavigate } from "react-router-dom";
import { handleFirebaseActionError, notify } from "../utils/helpers";
import {
  VALIDATION_RULES,
  isValidEmail,
  isValidPassword,
} from "../utils/validation";
import { LoginFormInputs } from "../types";
import { ROUTES, MESSAGES, LOADING_LABELS } from "../constants/appConstants";

const Login: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    resolver: undefined,
    mode: "onBlur",
  });

  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);

  const loginUserFromFirebase = async (data: LoginFormInputs) => {
    // Additional client-side validation
    if (!isValidEmail(data.email)) {
      notify(VALIDATION_RULES.email.pattern.message, "error");
      return;
    }

    if (!isValidPassword(data.password)) {
      notify(VALIDATION_RULES.password.minLength.message, "error");
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      notify(MESSAGES.AUTH.LOGIN_SUCCESS, "success");
      navigate(ROUTES.HOME);
    } catch (error) {
      handleFirebaseActionError(error, "Login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen flex items-center justify-center px-4">
      <div className="bg-white shadow-2xl rounded-lg p-8 w-full max-w-xs">
        <h1 className="text-center text-2xl font-bold mb-6 text-gray-800">
          Login
        </h1>
        <form
          onSubmit={handleSubmit(loginUserFromFirebase)}
          className="space-y-4"
        >
          <div>
            <input
              type="email"
              placeholder="Email"
              {...register("email", VALIDATION_RULES.email)}
              className="input input-bordered input-neutral w-full bg-white hover:border-indigo-600 focus:border-indigo-600"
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
              {...register("password", VALIDATION_RULES.password)}
              className="input input-bordered input-neutral w-full bg-white hover:border-indigo-600 focus:border-indigo-600"
            />
            {errors.password && (
              <span className="text-error text-sm block mt-1">
                {errors.password.message || MESSAGES.FORMS.FIELD_REQUIRED}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full"
            disabled={loading}
          >
            {loading ? LOADING_LABELS.LOGGING_IN : LOADING_LABELS.LOGIN}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link
            to={ROUTES.REGISTER}
            className="text-primary hover:text-primary-focus transition-colors font-semibold"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
