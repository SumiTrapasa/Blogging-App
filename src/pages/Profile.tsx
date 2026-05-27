import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useBlogOperations } from "../hooks/useBlogOperations";
import { handleFirebaseActionError } from "../utils/helpers";
import { UserProfileData } from "../types";
import { MESSAGES, ROUTES } from "../constants/appConstants";

const Profile: React.FC = () => {
  const [profileData, setProfileData] = useState<UserProfileData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigate = useNavigate();
  const { user, isLoading: authLoading } = useAuth();
  const { fetchUserProfile } = useBlogOperations();

  useEffect(() => {
    if (!authLoading) {
      if (user) {
        loadProfileData(user.uid);
      } else {
        navigate(ROUTES.LOGIN);
      }
    }
  }, [user, authLoading]);

  const loadProfileData = async (userId: string) => {
    setIsLoading(true);
    try {
      const userData = await fetchUserProfile(userId);
      if (userData) {
        setProfileData(userData as UserProfileData);
      }
    } catch (error) {
      handleFirebaseActionError(error, "Fetching user profile");
    } finally {
      setIsLoading(false);
    }
  };

  if (authLoading || isLoading) {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg"></span>
          <p className="mt-4 text-gray-600">{MESSAGES.PROFILE.LOADING}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <button onClick={() => navigate(-1)} className="btn btn-ghost mb-8">
          ← Back
        </button>

        {profileData ? (
          <div className="flex flex-col items-center gap-6 bg-gray-50 p-10 rounded-3xl border border-gray-100 shadow-sm">
            <div className="space-y-4 text-center w-full">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-gray-600">
                    First Name
                  </span>
                </label>
                <input
                  type="text"
                  value={profileData.FirstName}
                  disabled
                  className="input input-bordered bg-white text-gray-800"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-gray-600">
                    Last Name
                  </span>
                </label>
                <input
                  type="text"
                  value={profileData.LastName}
                  disabled
                  className="input input-bordered bg-white text-gray-800"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-gray-600">
                    Email
                  </span>
                </label>
                <input
                  type="email"
                  value={profileData.Email}
                  disabled
                  className="input input-bordered bg-white text-gray-800"
                />
              </div>
            </div>

            {profileData.ProfileImageUrl && (
              <img
                src={profileData.ProfileImageUrl}
                alt="Profile"
                className="w-56 h-56 rounded-lg object-cover shadow-lg border-4 border-white"
              />
            )}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
            <p className="text-lg text-gray-500">{MESSAGES.PROFILE.LOADING}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
