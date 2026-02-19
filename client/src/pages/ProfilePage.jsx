import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import {
  Camera,
  Mail,
  User,
  Shield,
  Calendar,
  CircleCheckBig,
  AtSign,
} from "lucide-react";

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  return (
    <div className="min-h-screen bg-base-200/50">
      <div className="page-container pt-24 pb-12">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Avatar Card */}
          <div className="bg-base-100/60 backdrop-blur-xl rounded-2xl border border-base-200/80 overflow-hidden animate-fade-in-up">
            {/* Gradient Banner */}
            <div className="h-28 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/10 relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(var(--p)/.15),transparent_60%)]" />
            </div>

            <div className="px-6 pb-6 -mt-14 flex flex-col items-center text-center">
              {/* Avatar */}
              <div className="relative mb-4">
                <div className="w-28 h-28 rounded-full ring-4 ring-base-100 overflow-hidden shadow-lg">
                  <img
                    src={selectedImg || authUser.profilePic || "/avatar.png"}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <label
                  htmlFor="avatar-upload"
                  className={`
                    absolute bottom-1 right-1
                    w-8 h-8 rounded-full
                    bg-primary text-primary-content
                    flex items-center justify-center
                    cursor-pointer shadow-md
                    hover:scale-110 transition-transform duration-200
                    ${isUpdatingProfile ? "animate-pulse pointer-events-none" : ""}
                  `}
                >
                  <Camera className="w-4 h-4" />
                  <input
                    type="file"
                    id="avatar-upload"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={isUpdatingProfile}
                  />
                </label>
              </div>

              <h1 className="text-xl font-bold">{authUser?.fullName}</h1>
              <p className="text-sm text-base-content/45 mt-0.5">
                @{authUser?.username}
              </p>
              <div className="mt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium capitalize">
                  <Shield className="w-3 h-3" />
                  {authUser?.role}
                </span>
              </div>

              {isUpdatingProfile && (
                <p className="text-xs text-primary mt-3 animate-pulse">
                  Uploading photo...
                </p>
              )}
              {!isUpdatingProfile && (
                <p className="text-xs text-base-content/35 mt-3">
                  Click the camera icon to update your photo
                </p>
              )}
            </div>
          </div>

          {/* Info Card */}
          <div
            className="bg-base-100/60 backdrop-blur-xl rounded-2xl border border-base-200/80 p-6 animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            <h2 className="text-xs font-semibold uppercase tracking-wider text-base-content/45 mb-5">
              Personal Information
            </h2>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 rounded-xl bg-base-200/40">
                <div className="w-9 h-9 rounded-lg bg-base-200/80 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-base-content/50" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-base-content/40 uppercase tracking-wider font-medium">
                    Full Name
                  </p>
                  <p className="text-sm font-medium truncate">
                    {authUser?.fullName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-xl bg-base-200/40">
                <div className="w-9 h-9 rounded-lg bg-base-200/80 flex items-center justify-center shrink-0">
                  <AtSign className="w-4 h-4 text-base-content/50" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-base-content/40 uppercase tracking-wider font-medium">
                    Username
                  </p>
                  <p className="text-sm font-medium truncate">
                    {authUser?.username}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-xl bg-base-200/40">
                <div className="w-9 h-9 rounded-lg bg-base-200/80 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-base-content/50" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-base-content/40 uppercase tracking-wider font-medium">
                    Email Address
                  </p>
                  <p className="text-sm font-medium truncate">
                    {authUser?.email}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Account Info Card */}
          <div
            className="bg-base-100/60 backdrop-blur-xl rounded-2xl border border-base-200/80 p-6 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <h2 className="text-xs font-semibold uppercase tracking-wider text-base-content/45 mb-5">
              Account Details
            </h2>

            <div className="divide-y divide-base-200/80">
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-base-content/40" />
                  <span className="text-sm text-base-content/60">
                    Member Since
                  </span>
                </div>
                <span className="text-sm font-medium">
                  {authUser.createdAt?.split("T")[0]}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <Shield className="w-4 h-4 text-base-content/40" />
                  <span className="text-sm text-base-content/60">Role</span>
                </div>
                <span className="text-sm font-medium capitalize px-2.5 py-0.5 rounded-full bg-base-200/60">
                  {authUser.role}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <CircleCheckBig className="w-4 h-4 text-success/70" />
                  <span className="text-sm text-base-content/60">Status</span>
                </div>
                <span className="text-sm font-medium text-success px-2.5 py-0.5 rounded-full bg-success/10">
                  Active
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
