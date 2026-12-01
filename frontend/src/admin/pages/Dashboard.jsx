import { useEffect, useState } from "react";
import {
  Users,
  CalendarCheck,
  FileText,
  Mail,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { getDashboardStats } from "../../services/dashboardService";
import LoadingSpinner from "../../components/common/LoadingSpinner";

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getDashboardStats();
      setDashboard(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-100 rounded-xl p-5">
        <div className="flex items-center gap-2 text-red-600 font-semibold">
          <AlertCircle size={20} />
          Dashboard Error
        </div>

        <p className="text-sm text-red-500 mt-2">{error}</p>

        <button
          onClick={fetchDashboard}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg text-sm"
        >
          Try Again
        </button>
      </div>
    );
  }

  const stats = dashboard?.stats || {};

  const cards = [
    {
      title: "Total Contacts",
      value: stats.totalContacts || 0,
      subtitle: `${stats.newContacts || 0} new enquiries`,
      icon: Users,
    },
    {
      title: "Demo Requests",
      value: stats.totalDemoRequests || 0,
      subtitle: `${stats.pendingDemoRequests || 0} new requests`,
      icon: CalendarCheck,
    },
    {
      title: "Total Blogs",
      value: stats.totalBlogs || 0,
      subtitle: `${stats.publishedBlogs || 0} published`,
      icon: FileText,
    },
    {
      title: "Newsletter Subscribers",
      value: stats.totalSubscribers || 0,
      subtitle: "Active subscribers",
      icon: Mail,
    },
  ];

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">
            Dashboard
          </h1>

          <p className="text-sm text-[#536B89] mt-1">
            Welcome to your TRAKKO admin dashboard.
          </p>
        </div>

        <button
          onClick={fetchDashboard}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#E5EAF0] bg-white text-sm font-semibold text-[#536B89] hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
        >
          <RefreshCw size={16} />
          Refresh Data
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-white border border-[#E5EAF0] rounded-xl p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#536B89] font-medium">
                  {card.title}
                </p>

                <div className="w-10 h-10 rounded-lg bg-cyan-50 text-[#0CA6B7] flex items-center justify-center">
                  <Icon size={20} />
                </div>
              </div>

              <h2 className="text-3xl font-bold text-[#111827] mt-4">
                {card.value}
              </h2>

              <p className="text-xs text-[#536B89] mt-2">
                {card.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Recent Contacts */}
      <div className="bg-white border border-[#E5EAF0] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5EAF0]">
          <h2 className="font-bold text-[#111827]">
            Recent Contact Enquiries
          </h2>
        </div>

        {dashboard?.recentContacts?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F7FAFC] text-[#536B89]">
                <tr>
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Email</th>
                  <th className="px-5 py-3 font-semibold">Subject</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody>
                {dashboard.recentContacts.map((contact) => (
                  <tr
                    key={contact._id}
                    className="border-t border-[#E5EAF0]"
                  >
                    <td className="px-5 py-4 font-medium text-[#111827]">
                      {contact.name}
                    </td>

                    <td className="px-5 py-4 text-[#536B89]">
                      {contact.email}
                    </td>

                    <td className="px-5 py-4 text-[#536B89]">
                      {contact.subject || "—"}
                    </td>

                    <td className="px-5 py-4">
                      <span className="px-2.5 py-1 rounded-full text-xs bg-cyan-50 text-[#0CA6B7]">
                        {contact.status || "new"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="p-6 text-sm text-[#536B89]">
            No contact enquiries found.
          </p>
        )}
      </div>

      {/* Recent Demo Requests */}
      <div className="bg-white border border-[#E5EAF0] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5EAF0]">
          <h2 className="font-bold text-[#111827]">
            Recent Demo Requests
          </h2>
        </div>

        {dashboard?.recentDemoRequests?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F7FAFC] text-[#536B89]">
                <tr>
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Email</th>
                  <th className="px-5 py-3 font-semibold">Company</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody>
                {dashboard.recentDemoRequests.map((request) => (
                  <tr
                    key={request._id}
                    className="border-t border-[#E5EAF0]"
                  >
                    <td className="px-5 py-4 font-medium text-[#111827]">
                      {request.name}
                    </td>

                    <td className="px-5 py-4 text-[#536B89]">
                      {request.email}
                    </td>

                    <td className="px-5 py-4 text-[#536B89]">
                      {request.company || "—"}
                    </td>

                    <td className="px-5 py-4">
                      <span className="px-2.5 py-1 rounded-full text-xs bg-cyan-50 text-[#0CA6B7]">
                        {request.status || "new"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="p-6 text-sm text-[#536B89]">
            No demo requests found.
          </p>
        )}
      </div>

      <p className="text-xs text-[#8A9BB0]">
        Dashboard statistics are fetched from the TRAKKO database.
      </p>
    </div>
  );
};

export default Dashboard;