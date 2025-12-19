'use client';

import { useEffect, useState } from 'react';

type RecordType = {
  id: number;
  user: string;
  type: 'Message' | 'Call';
  status: 'Sent' | 'Received' | 'Connected' | 'Missed';
  time: string;
};

const ITEMS_PER_PAGE = 5;

export default function DashboardPage() {
  const [data, setData] = useState<RecordType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');
  const [page, setPage] = useState(1);

  // Fetch API data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          'https://jsonplaceholder.typicode.com/posts?_limit=20'
        );
        const posts = await res.json();

        // Transform API data to dashboard format
        const mappedData: RecordType[] = posts.map((post: any) => ({
          id: post.id,
          user: `User ${post.userId}`,
          type: post.id % 2 === 0 ? 'Call' : 'Message',
          status:
            post.id % 4 === 0
              ? 'Missed'
              : post.id % 3 === 0
              ? 'Connected'
              : post.id % 2 === 0
              ? 'Sent'
              : 'Received',
          time: 'Just now',
        }));

        setData(mappedData);
      } catch {
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredData =
    filter === 'All'
      ? data
      : data.filter((item) => item.status === filter);

  const start = (page - 1) * ITEMS_PER_PAGE;
  const paginatedData = filteredData.slice(start, start + ITEMS_PER_PAGE);

  if (loading) {
    return <p className="p-6">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total Users</p>
          <p className="text-2xl font-bold">120</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Active Calls</p>
          <p className="text-2xl font-bold">8</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Messages Today</p>
          <p className="text-2xl font-bold">342</p>
        </div>
      </div>

      {/* Filter */}
      <div className="mb-4">
        <select
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setPage(1);
          }}
          className="border rounded px-3 py-2"
        >
          <option value="All">All</option>
          <option value="Sent">Sent</option>
          <option value="Received">Received</option>
          <option value="Connected">Connected</option>
          <option value="Missed">Missed</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left">User</th>
              <th className="p-4 text-left">Type</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Time</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row) => (
              <tr key={row.id} className="border-t hover:bg-gray-50">
                <td className="p-4">{row.user}</td>
                <td className="p-4">{row.type}</td>
                <td className="p-4">{row.status}</td>
                <td className="p-4">{row.time}</td>
                <td className="p-4 text-blue-600 hover:underline cursor-pointer">
                  View Details
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-end gap-2 p-4">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          <button
            onClick={() => setPage(page + 1)}
            disabled={start + ITEMS_PER_PAGE >= filteredData.length}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
