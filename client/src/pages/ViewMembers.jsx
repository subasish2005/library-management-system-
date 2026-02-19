import { useEffect, useState } from "react";
import { useMemberStore } from "../store/useMemberStore";
import { Users, Search, Loader, User, UserX } from "lucide-react";

const ViewMembers = () => {
  const { members, isLoading, getMembers } = useMemberStore();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  useEffect(() => {
    getMembers();
  }, [getMembers]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = {};
    if (search) params.search = search;
    if (roleFilter) params.role = roleFilter;
    getMembers(params);
  };

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const roleBadgeStyles = {
    student: "bg-info/10 text-info",
    librarian: "bg-primary/10 text-primary",
    admin: "bg-error/10 text-error",
  };

  return (
    <div className="min-h-screen bg-base-200/50 pt-20">
      <div className="page-container container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 animate-fade-in-up">
          <div className="p-3 rounded-xl bg-success/10">
            <Users className="w-6 h-6 text-success" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Library Members</h1>
            <p className="text-sm text-base-content/45 mt-0.5">Manage and view all registered members</p>
          </div>
          <span className="text-xs bg-base-content/5 text-base-content/60 px-2 py-0.5 rounded-full font-medium ml-auto">
            {members.length} members
          </span>
        </div>

        {/* Search & Filter */}
        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-3 mb-6 animate-fade-in-up"
        >
          <div className="flex-1 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/30" />
            <input
              type="text"
              placeholder="Search by name, username, or email..."
              className="input input-bordered w-full pl-10 rounded-xl"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="select select-bordered w-full sm:w-40 rounded-xl"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="">All Roles</option>
            <option value="student">Student</option>
            <option value="librarian">Librarian</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit" className="btn btn-primary rounded-xl">
            Search
          </button>
        </form>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader className="w-6 h-6 animate-spin text-base-content/30" />
          </div>
        ) : members.length === 0 ? (
          <div className="text-center py-24 animate-fade-in-up">
            <div className="inline-flex p-4 rounded-2xl bg-base-content/5 mb-4">
              <UserX className="w-10 h-10 text-base-content/25" />
            </div>
            <p className="text-base font-medium text-base-content/60">No members found</p>
            <p className="text-sm text-base-content/45 mt-1">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-base-200/80 bg-base-100 animate-fade-in-up">
            <table className="table">
              <thead>
                <tr className="border-b border-base-200/80">
                  <th className="text-xs uppercase tracking-wider text-base-content/45 font-medium">Member</th>
                  <th className="text-xs uppercase tracking-wider text-base-content/45 font-medium">Username</th>
                  <th className="text-xs uppercase tracking-wider text-base-content/45 font-medium">Email</th>
                  <th className="text-xs uppercase tracking-wider text-base-content/45 font-medium">Role</th>
                  <th className="text-xs uppercase tracking-wider text-base-content/45 font-medium">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-base-200/80">
                {members.map((member) => (
                  <tr key={member._id} className="hover:bg-base-200/30 transition-colors">
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-base-200/60 flex items-center justify-center overflow-hidden flex-shrink-0">
                          {member.profilePic ? (
                            <img
                              src={member.profilePic}
                              alt={member.fullName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <User className="w-4 h-4 text-base-content/25" />
                          )}
                        </div>
                        <div className="font-semibold text-sm">{member.fullName}</div>
                      </div>
                    </td>
                    <td className="text-sm text-base-content/45">@{member.username}</td>
                    <td className="text-sm text-base-content/60">{member.email}</td>
                    <td>
                      <span
                        className={`rounded-lg text-xs font-medium px-2 py-0.5 ${
                          roleBadgeStyles[member.role] || "bg-base-content/5 text-base-content/50"
                        }`}
                      >
                        {member.role}
                      </span>
                    </td>
                    <td className="text-sm text-base-content/45">
                      {formatDate(member.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewMembers;
