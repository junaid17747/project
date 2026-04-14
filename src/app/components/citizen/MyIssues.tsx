import { useState } from "react";
import { MapPin, Calendar, Eye } from "lucide-react";
import { useIssues } from "../../contexts/IssuesContext";
import { useTheme } from "../../contexts/ThemeContext";

interface MyIssuesProps {
  onViewDetails: (issueId: string) => void;
}

export function MyIssues({ onViewDetails }: MyIssuesProps) {
  const [filterStatus, setFilterStatus] =
    useState<string>("all");
  const { issues } = useIssues();
  const { effectiveTheme } = useTheme();
  const isDark = effectiveTheme === "dark";

  const filterOptions = [
    { value: "all", label: "All Issues" },
    { value: "Pending", label: "Pending" },
    { value: "Accepted", label: "Accepted" },
    { value: "Assigned", label: "Assigned" },
    { value: "Completed", label: "Completed" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-gray-100 text-gray-700";
      case "Accepted":
        return "bg-blue-100 text-blue-700";
      case "Assigned":
        return "bg-orange-100 text-orange-700";
      case "Completed":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Food":
        return "bg-purple-100 text-purple-700";
      case "Health":
        return "bg-red-100 text-red-700";
      case "Infrastructure":
        return "bg-blue-100 text-blue-700";
      case "Disaster":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const filteredIssues =
    filterStatus === "all"
      ? issues
      : issues.filter((issue) => issue.status === filterStatus);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1
          className={`text-3xl ${isDark ? "text-gray-100" : "text-gray-900"} mb-2`}
        >
          My Issues
        </h1>
        <p
          className={isDark ? "text-gray-400" : "text-gray-600"}
        >
          Track and manage all your reported issues
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => setFilterStatus(option.value)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filterStatus === option.value
                ? "bg-[#3B82F6] text-white"
                : isDark
                  ? "bg-gray-800 text-gray-300 border border-gray-700 hover:border-[#3B82F6]"
                  : "bg-white text-gray-700 border border-gray-300 hover:border-[#3B82F6]"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Issues List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredIssues.length === 0 ? (
          <div
            className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} rounded-xl shadow-sm border p-12 text-center`}
          >
            <p
              className={
                isDark ? "text-gray-400" : "text-gray-500"
              }
            >
              No issues found
            </p>
          </div>
        ) : (
          filteredIssues.map((issue) => (
            <div
              key={issue.id}
              className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3
                      className={`text-lg ${isDark ? "text-gray-200" : "text-gray-900"}`}
                    >
                      {issue.title}
                    </h3>
                    <span
                      className={`text-xs px-3 py-1 rounded-full ${getStatusColor(issue.status)}`}
                    >
                      {issue.status}
                    </span>
                  </div>

                  <div
                    className={`flex flex-wrap items-center gap-4 text-sm ${isDark ? "text-gray-400" : "text-gray-600"} mb-3`}
                  >
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{issue.location}</span>
                    </div>
                    <span
                      className={`px-2 py-1 rounded ${getCategoryColor(issue.category)}`}
                    >
                      {issue.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{issue.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
                    >
                      Priority:
                    </span>
                    <span
                      className={`text-sm ${
                        issue.urgency === "High"
                          ? "text-red-600"
                          : issue.urgency === "Medium"
                            ? "text-orange-600"
                            : "text-green-600"
                      }`}
                    >
                      {issue.urgency}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onViewDetails(issue.id)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors whitespace-nowrap"
                >
                  <Eye className="w-4 h-4" />
                  View Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}