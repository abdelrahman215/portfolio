import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '@/app/contexts/AuthContext';
import { API_BASE_URL } from '@/app/utils/supabase-client';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import { Calendar as CalendarIcon, Clock, User, Mail, Phone, Trash2, Edit } from 'lucide-react';
import { toast } from 'sonner';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, addMonths, subMonths } from 'date-fns';

interface Booking {
  id: string;
  client_name: string;
  client_email: string;
  client_phone?: string;
  service_type: string;
  date: string;
  time: string;
  timezone: string;
  status: string;
  notes?: string;
}

export function CalendarManagement() {
  const { accessToken } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setBookings(data.bookings);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const deleteBooking = async (bookingId: string) => {
    if (!confirm('Are you sure you want to delete this booking?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        toast.success('Booking deleted successfully');
        await fetchBookings();
        setSelectedBooking(null);
      } else {
        toast.error('Failed to delete booking');
      }
    } catch (error) {
      console.error('Error deleting booking:', error);
      toast.error('Failed to delete booking');
    }
  };

  const getBookingsForDate = (date: Date) => {
    return bookings.filter(booking => 
      isSameDay(new Date(booking.date), date)
    );
  };

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Get bookings for selected date
  const selectedDateBookings = selectedDate ? getBookingsForDate(selectedDate) : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-white">Calendar & Bookings</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-2 border-gray-800 bg-gray-900/50 backdrop-blur-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white">
                {format(currentMonth, 'MMMM yyyy')}
              </CardTitle>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                  className="border-gray-700 text-gray-300 hover:bg-gray-800"
                >
                  Previous
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setCurrentMonth(new Date())}
                  className="border-gray-700 text-gray-300 hover:bg-gray-800"
                >
                  Today
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                  className="border-gray-700 text-gray-300 hover:bg-gray-800"
                >
                  Next
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Weekday headers */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-sm font-medium text-gray-400 py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar days */}
            <div className="grid grid-cols-7 gap-2">
              {/* Empty cells for days before month starts */}
              {Array.from({ length: monthStart.getDay() }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}

              {/* Days of the month */}
              {daysInMonth.map(day => {
                const dayBookings = getBookingsForDate(day);
                const isSelected = selectedDate && isSameDay(day, selectedDate);
                const isCurrentDay = isToday(day);

                return (
                  <button
                    key={day.toISOString()}
                    onClick={() => setSelectedDate(day)}
                    className={`
                      aspect-square p-2 rounded-lg border transition-all
                      ${isSelected 
                        ? 'bg-indigo-500 border-indigo-400 text-white' 
                        : isCurrentDay
                        ? 'bg-gray-800 border-indigo-500/50 text-white'
                        : 'bg-gray-800/30 border-gray-700 text-gray-300 hover:bg-gray-800 hover:border-gray-600'
                      }
                    `}
                  >
                    <div className="text-sm font-medium">{format(day, 'd')}</div>
                    {dayBookings.length > 0 && (
                      <div className="mt-1 flex justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Bookings for selected date */}
        <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">
              {selectedDate ? format(selectedDate, 'MMM dd, yyyy') : 'Select a date'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!selectedDate ? (
              <p className="text-gray-400 text-center py-8">
                Click on a date to view bookings
              </p>
            ) : selectedDateBookings.length === 0 ? (
              <p className="text-gray-400 text-center py-8">
                No bookings for this date
              </p>
            ) : (
              <div className="space-y-3">
                {selectedDateBookings.map(booking => (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-indigo-500/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedBooking(booking)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-indigo-400" />
                        <span className="text-white font-medium">{booking.time}</span>
                      </div>
                      <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                        {booking.service_type}
                      </Badge>
                    </div>
                    <p className="text-gray-300 text-sm">{booking.client_name}</p>
                    <p className="text-gray-400 text-xs mt-1">{booking.client_email}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* All Upcoming Bookings */}
      <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white">Upcoming Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : bookings.filter(b => new Date(b.date + ' ' + b.time) > new Date()).length === 0 ? (
            <p className="text-gray-400 text-center py-8">No upcoming bookings</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {bookings
                .filter(booking => new Date(booking.date + ' ' + booking.time) > new Date())
                .slice(0, 6)
                .map(booking => (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-indigo-500/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedBooking(booking)}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <CalendarIcon className="w-4 h-4 text-indigo-400" />
                      <span className="text-white font-medium">
                        {format(new Date(booking.date), 'MMM dd, yyyy')}
                      </span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-300">
                        <Clock className="w-3 h-3" />
                        <span>{booking.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300">
                        <User className="w-3 h-3" />
                        <span>{booking.client_name}</span>
                      </div>
                      <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                        {booking.service_type}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Booking Detail Dialog */}
      <Dialog open={selectedBooking !== null} onOpenChange={() => setSelectedBooking(null)}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
            <DialogDescription className="text-gray-400">
              View and manage booking information
            </DialogDescription>
          </DialogHeader>

          {selectedBooking && (
            <div className="space-y-6">
              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Date</p>
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-indigo-400" />
                    <p className="text-white">{format(new Date(selectedBooking.date), 'MMMM dd, yyyy')}</p>
                  </div>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Time</p>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-indigo-400" />
                    <p className="text-white">{selectedBooking.time} {selectedBooking.timezone}</p>
                  </div>
                </div>
              </div>

              {/* Client Information */}
              <div className="space-y-3">
                <h4 className="font-semibold text-white">Client Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Name</p>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <p className="text-white">{selectedBooking.client_name}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Email</p>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <p className="text-white">{selectedBooking.client_email}</p>
                    </div>
                  </div>
                </div>
                {selectedBooking.client_phone && (
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Phone</p>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <p className="text-white">{selectedBooking.client_phone}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Service Type */}
              <div>
                <p className="text-gray-400 text-sm mb-1">Service Type</p>
                <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                  {selectedBooking.service_type}
                </Badge>
              </div>

              {/* Notes */}
              {selectedBooking.notes && (
                <div>
                  <p className="text-gray-400 text-sm mb-1">Notes</p>
                  <p className="text-white p-4 bg-gray-800/50 rounded-lg">{selectedBooking.notes}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <Button
                  onClick={() => deleteBooking(selectedBooking.id)}
                  className="flex-1 bg-red-500 hover:bg-red-600"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Booking
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
