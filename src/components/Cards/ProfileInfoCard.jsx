
import React, { useContext } from "react";
import { UserContext } from "../../context/userContext";
import { useNavigate } from "react-router-dom";
import {
    LogOut,
    Crown,
    UserRound,
    ChevronDown,
    ShieldCheck,
} from "lucide-react";

const ProfileInfoCard = () => {
    const { user, clearUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handelLogout = () => {
        localStorage.clear();
        clearUser();
        navigate("/");
    };

    if (!user) return null;

    const isPremium = user.subscriptionPlan === "premium";

    return (
        <div className="group relative">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 transition-all duration-300 hover:border-blue-400/30 hover:bg-white/[0.07]">

                {/* Profile Image */}
                <div className="relative shrink-0">
                    {user.profileImageUrl ? (
                        <img
                            src={user.profileImageUrl}
                            alt={user.name || "User"}
                            className="h-10 w-10 rounded-xl border border-white/10 bg-gray-700 object-cover"
                        />
                    ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white">
                            <UserRound size={20} />
                        </div>
                    )}

                    <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#111827] bg-emerald-400" />
                </div>

                {/* User Information */}
                <div className="min-w-0">
                    <div className="flex items-center gap-2">
                        <p className="max-w-[130px] truncate text-sm font-semibold text-white">
                            {user.name || "User"}
                        </p>

                        <span
                            className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                isPremium
                                    ? "border border-purple-400/20 bg-purple-500/15 text-purple-300"
                                    : "border border-orange-400/20 bg-orange-500/15 text-orange-300"
                            }`}
                        >
                            {isPremium && <Crown size={10} />}
                            {isPremium ? "Premium" : "Basic"}
                        </span>
                    </div>

                    <p className="mt-1 text-[11px] text-gray-500">
                        {isPremium ? "Premium Member" : "Free Account"}
                    </p>
                </div>

                <ChevronDown
                    size={15}
                    className="ml-1 text-gray-500 transition-transform duration-300 group-hover:rotate-180"
                />
            </div>

            {/* Dropdown */}
            <div className="invisible absolute right-0 top-full z-50 w-56 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111827] p-2 shadow-2xl shadow-black/40">

                    <div className="border-b border-white/[0.07] px-3 py-3">
                        <p className="truncate text-sm font-semibold text-white">
                            {user.name || "User"}
                        </p>
                        <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
                            <ShieldCheck size={13} className="text-emerald-400" />
                            {isPremium ? "Premium Account" : "Basic Account"}
                        </div>
                    </div>

                    <button
                        onClick={handelLogout}
                        className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-300 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400"
                    >
                        <LogOut size={17} />
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProfileInfoCard;
