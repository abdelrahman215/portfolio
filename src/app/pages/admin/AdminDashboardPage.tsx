import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '@/app/contexts/AuthContext';
import { API_BASE_URL } from '@/app/utils/supabase-client';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Settings,
  LogOut,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { RequestsManagement } from '@/app/components/admin/RequestsManagement';
import { CalendarManagement } from '@/app/components/admin/CalendarManagement';
import { AvailabilitySettings } from '@/app/components/admin/AvailabilitySettings';

interface Metrics {
  total_requests: number;
  pending_requests: number;
  approved_requests: number;
  rejected_requests: number;
  total_bookings: number;
  upcoming_bookings: number;
  completed_bookings: number;
}

export function AdminDashboardPage() {
  const { user, signOut, accessToken } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!accessToken) return;

    const verifyAndLoad = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/auth/verify-admin`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (!res.ok) {
          await signOut();
          window.location.href = '/admin';
          return;
        }

        await fetchMetrics();
      } catch (err) {
        console.error('Admin verification failed', err);
        await signOut();
        window.location.href = '/admin';
      }
    };

    verifyAndLoad();
  }, [accessToken]);

  const fetchMetrics = async () => {
    if (!userReady) {
      return null;
    }
    try {
      const response = await fetch(`${API_BASE_URL}/metrics`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setMetrics(data.metrics);
      }
    } catch (error) {
      console.error('Error fetching metrics:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-gray-900/50 backdrop-blur-xl border-r border-gray-800 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Playfair Display' }}>
            Abdelrahman
          </h1>
          <p className="text-sm text-gray-400 mt-1">Admin Dashboard</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'overview'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('requests')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'requests'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>Client Requests</span>
          </button>

          <button
            onClick={() => setActiveTab('calendar')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'calendar'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <Calendar className="w-5 h-5" />
            <span>Calendar</span>
          </button>

          <button
            onClick={() => setActiveTab('availability')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'availability'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span>Availability</span>
          </button>
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-gray-800 space-y-3">
          <div className="px-4 py-3 bg-gray-800/50 rounded-lg">
            <p className="text-sm font-medium text-white">{user?.name}</p>
            <p className="text-xs text-gray-400">{user?.email}</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full border-gray-700 text-gray-400 hover:bg-gray-800 hover:text-white"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-white mb-8">Dashboard Overview</h2>

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <>
                {/* Metrics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-xl">
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-400">
                          Total Requests
                        </CardTitle>
                        <TrendingUp className="w-4 h-4 text-indigo-500" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-white">
                          {metrics?.total_requests || 0}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-xl">
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-400">
                          Pending
                        </CardTitle>
                        <Clock className="w-4 h-4 text-yellow-500" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-white">
                          {metrics?.pending_requests || 0}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-xl">
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-400">
                          Approved
                        </CardTitle>
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-white">
                          {metrics?.approved_requests || 0}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-xl">
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-400">
                          Rejected
                        </CardTitle>
                        <XCircle className="w-4 h-4 text-red-500" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-white">
                          {metrics?.rejected_requests || 0}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

                {/* Bookings Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-xl">
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-400">
                          Total Bookings
                        </CardTitle>
                        <Calendar className="w-4 h-4 text-purple-500" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-white">
                          {metrics?.total_bookings || 0}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-xl">
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-400">
                          Upcoming
                        </CardTitle>
                        <AlertCircle className="w-4 h-4 text-blue-500" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-white">
                          {metrics?.upcoming_bookings || 0}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-xl">
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-400">
                          Completed
                        </CardTitle>
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-white">
                          {metrics?.completed_bookings || 0}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </>
            )}
          </motion.div>
        )}

        {activeTab === 'requests' && (
          <RequestsManagement onMetricsUpdate={fetchMetrics} />
        )}

        {activeTab === 'calendar' && (
          <CalendarManagement />
        )}

        {activeTab === 'availability' && (
          <AvailabilitySettings />
        )}
      </main>
    </div>
  );
}
