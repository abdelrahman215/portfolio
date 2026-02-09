import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { API_BASE_URL } from '@/app/utils/supabase-client';
import { publicAnonKey } from '/utils/supabase/info';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import { Calendar, Clock, User, Mail, Phone, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { format, addDays, startOfDay, isToday, isTomorrow } from 'date-fns';

interface AvailabilitySlot {
  id: string;
  day_of_week?: number;
  date?: string;
  start_time: string;
  end_time: string;
  is_blocked: boolean;
}

const services = [
  'Web Development',
  'Mobile App Development',
  'UI/UX Design',
  'Digital Marketing',
  'Cloud Solutions',
  'Consulting',
  'Other',
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
];

export function BookCallPage() {
  const [step, setStep] = useState(1);
  const [availability, setAvailability] = useState<AvailabilitySlot[]>([]);
  const [existingBookings, setExistingBookings] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form data
  const [formData, setFormData] = useState({
    client_name: '',
    client_email: '',
    client_phone: '',
    service_type: '',
    date: '',
    time: '',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    notes: '',
  });

  useEffect(() => {
    fetchAvailability();
    fetchBookings();
  }, []);

  const fetchAvailability = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/availability`);
      if (response.ok) {
        const data = await response.json();
        setAvailability(data.availability);
      }
    } catch (error) {
      console.error('Error fetching availability:', error);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings`);
      if (response.ok) {
        const data = await response.json();
        setExistingBookings(data.bookings);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const getAvailableDates = () => {
    const dates = [];
    const today = startOfDay(new Date());
    
    for (let i = 0; i < 30; i++) {
      const date = addDays(today, i);
      const dayOfWeek = date.getDay();
      
      // Check if this day is in weekly availability
      const hasAvailability = availability.some(slot => 
        slot.day_of_week === dayOfWeek && !slot.is_blocked
      );

      // Check if this specific date is blocked
      const dateString = format(date, 'yyyy-MM-dd');
      const isBlocked = availability.some(slot => 
        slot.date === dateString && slot.is_blocked
      );

      if (hasAvailability && !isBlocked) {
        dates.push(date);
      }
    }
    
    return dates;
  };

  const getAvailableTimeSlotsForDate = (dateString: string) => {
    const selectedDate = new Date(dateString);
    const dayOfWeek = selectedDate.getDay();

    // Get availability for this day
    const dayAvailability = availability.filter(slot => 
      slot.day_of_week === dayOfWeek && !slot.is_blocked
    );

    if (dayAvailability.length === 0) return [];

    // Get all time slots within availability hours
    const availableSlots: string[] = [];
    
    dayAvailability.forEach(slot => {
      const startHour = parseInt(slot.start_time.split(':')[0]);
      const endHour = parseInt(slot.end_time.split(':')[0]);

      timeSlots.forEach(time => {
        const hour = parseInt(time.split(':')[0]);
        if (hour >= startHour && hour < endHour) {
          // Check if this time is already booked
          const isBooked = existingBookings.some(booking => 
            booking.date === dateString && booking.time === time
          );
          
          if (!isBooked) {
            availableSlots.push(time);
          }
        }
      });
    });

    return [...new Set(availableSlots)].sort();
  };

  const handleSubmit = async () => {
    if (!formData.client_name || !formData.client_email || !formData.service_type || !formData.date || !formData.time) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSuccess(true);
        toast.success('Your call has been booked successfully!');
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to book call');
      }
    } catch (error) {
      console.error('Error booking call:', error);
      toast.error('Failed to book call');
    } finally {
      setIsSubmitting(false);
    }
  };

  const availableDates = getAvailableDates();
  const availableTimes = formData.date ? getAvailableTimeSlotsForDate(formData.date) : [];

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 mb-6"
          >
            <CheckCircle className="w-10 h-10 text-white" />
          </motion.div>
          
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display' }}>
            Booking Confirmed!
          </h2>
          
          <p className="text-gray-400 mb-8">
            Thank you for booking a call. You will receive a confirmation email shortly with all the details.
          </p>

          <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 mb-8 text-left">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <Calendar className="w-5 h-5 text-indigo-400" />
                <span>{format(new Date(formData.date), 'MMMM dd, yyyy')}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Clock className="w-5 h-5 text-indigo-400" />
                <span>{formData.time} {formData.timezone}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <User className="w-5 h-5 text-indigo-400" />
                <span>{formData.service_type}</span>
              </div>
            </div>
          </div>

          <Button
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
          >
            Book Another Call
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] py-20 px-4">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display' }}>
            Book a Call
          </h1>
          <p className="text-gray-400 text-lg">
            Schedule a consultation to discuss your project
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center gap-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step >= s 
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white' 
                    : 'bg-gray-800 text-gray-500'
                }`}>
                  {s}
                </div>
                {s < 3 && <div className={`w-16 h-1 ${step > s ? 'bg-indigo-500' : 'bg-gray-800'}`} />}
              </div>
            ))}
          </div>
        </div>

        <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-xl">
          <CardContent className="p-8">
            {/* Step 1: Personal Information */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-semibold text-white mb-6">Your Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-gray-200">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.client_name}
                      onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                      placeholder="John Doe"
                      className="bg-gray-800/50 border-gray-700 text-white"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-gray-200">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.client_email}
                      onChange={(e) => setFormData({ ...formData, client_email: e.target.value })}
                      placeholder="john@example.com"
                      className="bg-gray-800/50 border-gray-700 text-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone" className="text-gray-200">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.client_phone}
                    onChange={(e) => setFormData({ ...formData, client_phone: e.target.value })}
                    placeholder="+1 (555) 123-4567"
                    className="bg-gray-800/50 border-gray-700 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="service" className="text-gray-200">Service Type *</Label>
                  <Select
                    value={formData.service_type}
                    onValueChange={(value) => setFormData({ ...formData, service_type: value })}
                  >
                    <SelectTrigger className="bg-gray-800/50 border-gray-700 text-white">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map(service => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={() => setStep(2)}
                  disabled={!formData.client_name || !formData.client_email || !formData.service_type}
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                >
                  Next: Select Date & Time
                </Button>
              </motion.div>
            )}

            {/* Step 2: Date & Time Selection */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-semibold text-white mb-6">Select Date & Time</h3>
                
                <div>
                  <Label htmlFor="date" className="text-gray-200">Date *</Label>
                  <Select
                    value={formData.date}
                    onValueChange={(value) => setFormData({ ...formData, date: value, time: '' })}
                  >
                    <SelectTrigger className="bg-gray-800/50 border-gray-700 text-white">
                      <SelectValue placeholder="Select a date" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableDates.map(date => {
                        const dateString = format(date, 'yyyy-MM-dd');
                        return (
                          <SelectItem key={dateString} value={dateString}>
                            {format(date, 'EEEE, MMMM dd, yyyy')}
                            {isToday(date) && ' (Today)'}
                            {isTomorrow(date) && ' (Tomorrow)'}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>

                {formData.date && (
                  <div>
                    <Label htmlFor="time" className="text-gray-200">Time *</Label>
                    {availableTimes.length === 0 ? (
                      <p className="text-gray-400 p-4 bg-gray-800/30 rounded-lg">
                        No available time slots for this date
                      </p>
                    ) : (
                      <div className="grid grid-cols-3 md:grid-cols-4 gap-2 mt-2">
                        {availableTimes.map(time => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setFormData({ ...formData, time })}
                            className={`p-3 rounded-lg border transition-all ${
                              formData.time === time
                                ? 'bg-indigo-500 border-indigo-400 text-white'
                                : 'bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-800 hover:border-gray-600'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex gap-3">
                  <Button
                    onClick={() => setStep(1)}
                    variant="outline"
                    className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(3)}
                    disabled={!formData.date || !formData.time}
                    className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                  >
                    Next: Review & Confirm
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review & Confirm */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-semibold text-white mb-6">Review & Confirm</h3>
                
                <div className="bg-gray-800/30 rounded-lg p-6 space-y-4">
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Name</p>
                    <p className="text-white font-medium">{formData.client_name}</p>
                  </div>
                  
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Email</p>
                    <p className="text-white">{formData.client_email}</p>
                  </div>
                  
                  {formData.client_phone && (
                    <div>
                      <p className="text-gray-400 text-sm mb-1">Phone</p>
                      <p className="text-white">{formData.client_phone}</p>
                    </div>
                  )}
                  
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Service</p>
                    <p className="text-white">{formData.service_type}</p>
                  </div>
                  
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Date & Time</p>
                    <p className="text-white">
                      {format(new Date(formData.date), 'EEEE, MMMM dd, yyyy')} at {formData.time}
                    </p>
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes" className="text-gray-200">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Any specific topics you'd like to discuss..."
                    className="bg-gray-800/50 border-gray-700 text-white min-h-[100px]"
                  />
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => setStep(2)}
                    variant="outline"
                    className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                  >
                    {isSubmitting ? 'Booking...' : 'Confirm Booking'}
                  </Button>
                </div>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
