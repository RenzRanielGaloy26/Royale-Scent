import { useEffect, useState } from 'react';
import axios from 'axios';

const UserReportsPage = () => {
  const [report, setReport] = useState({
    totalVerifiedUsers: 0,
    verifiedUsersThisMonth: 0,
    verifiedUsersToday: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const token = localStorage.getItem('token'); // Admin JWT
        const res = await axios.get('http://localhost:5000/api/users/reports', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setReport(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch reports');
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  if (loading) return <p className="text-center mt-10 text-gray-600">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">User Reports Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <ReportCard title="Total Verified Users" value={report.totalVerifiedUsers} />
        <ReportCard title="Verified Users This Month" value={report.verifiedUsersThisMonth} />
        <ReportCard title="Verified Users Today" value={report.verifiedUsersToday} />
      </div>
    </div>
  );
};

const ReportCard = ({ title, value }) => (
  <div className="bg-white shadow-lg rounded-lg p-6 text-center hover:shadow-xl transition">
    <h3 className="text-gray-500 font-medium mb-2">{title}</h3>
    <p className="text-3xl font-bold text-gray-800">{value}</p>
  </div>
);

export default UserReportsPage;
