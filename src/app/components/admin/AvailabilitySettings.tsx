import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '@/app/contexts/AuthContext';
import { API_BASE_URL } from '@/app/utils/supabase-client';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import { Switch } from '@/app/components/ui/switch';
import { Badge } from '@/app/components/ui/badge';
import { Clock, Plus, Trash2, Calendar } from 'lucide-react';
import { toast } from 'sonner';

interface AvailabilitySlot {
  id: string;
  day_of_week?: number;
  date?: string;
  start_time: string;
  end_time: string;
  is_blocked: boolean;
}

const daysOfWeek = [
  { value: 0, label: 'Sunday' },
  { value: 1, label: 'Monday' },
  { value: 2, label: 'Tuesday' },
  { value: 3, label: 'Wednesday' },
  { value: 4, label: 'Thursday' },
  { value: 5, label: 'Friday' },
  { value: 6, label: 'Saturday' },
];

export function AvailabilitySettings() {
  const { accessToken } = useAuth();
  const [availability, setAvailability] = useState<AvailabilitySlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Form state for adding new availability
  const [newSlot, setNewSlot] = useState({
    type: 'weekly' as 'weekly' | 'specific',
    day_of_week: 1,
    date: '',
    start_time: '09:00',
    end_time: '17:00',
    is_blocked: false,
  });

  useEffect(() => {
    fetchAvailability();
  }, []);

  const fetchAvailability = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/availability`, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setAvailability(data.availability);
      }
    } catch (error) {
      console.error('Error fetching availability:', error);
      toast.error('Failed to fetch availability');
    } finally {
      setLoading(false);
    }
  };

  const addAvailabilitySlot = async () => {
    setIsSaving(true);
    try {
      const payload = newSlot.type === 'weekly'
        ? {
            day_of_week: newSlot.day_of_week,
            start_time: newSlot.start_time,
            end_time: newSlot.end_time,
            is_blocked: newSlot.is_blocked,
          }
        : {
            date: newSlot.date,
            start_time: newSlot.start_time,
            end_time: newSlot.end_time,
            is_blocked: newSlot.is_blocked,
          };

      const response = await fetch(`${API_BASE_URL}/availability`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        toast.success('Availability slot added successfully');
        await fetchAvailability();
        // Reset form
        setNewSlot({
          type: 'weekly',
          day_of_week: 1,
          date: '',
          start_time: '09:00',
          end_time: '17:00',
          is_blocked: false,
        });
      } else {
        toast.error('Failed to add availability slot');
      }
    } catch (error) {
      console.error('Error adding availability:', error);
      toast.error('Failed to add availability slot');
    } finally {
      setIsSaving(false);
    }
  };

  const deleteAvailabilitySlot = async (slotId: string) => {
    if (!confirm('Are you sure you want to delete this availability slot?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/availability/${slotId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        toast.success('Availability slot deleted');
        await fetchAvailability();
      } else {
        toast.error('Failed to delete availability slot');
      }
    } catch (error) {
      console.error('Error deleting availability:', error);
      toast.error('Failed to delete availability slot');
    }
  };

  const weeklySlots = availability.filter(slot => slot.day_of_week !== null && slot.day_of_week !== undefined);
  const specificDateSlots = availability.filter(slot => slot.date);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <h2 className="text-3xl font-bold text-white mb-6">Availability Settings</h2>

      {/* Add New Availability */}
      <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white">Add Availability</CardTitle>
          <CardDescription className="text-gray-400">
            Set your weekly availability or block specific dates
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Type Selection */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant={newSlot.type === 'weekly' ? 'default' : 'outline'}
              onClick={() => setNewSlot({ ...newSlot, type: 'weekly' })}
              className={newSlot.type === 'weekly' 
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600' 
                : 'border-gray-700 text-gray-300 hover:bg-gray-800'
              }
            >
              <Clock className="w-4 h-4 mr-2" />
              Weekly Schedule
            </Button>
            <Button
              type="button"
              variant={newSlot.type === 'specific' ? 'default' : 'outline'}
              onClick={() => setNewSlot({ ...newSlot, type: 'specific' })}
              className={newSlot.type === 'specific' 
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600' 
                : 'border-gray-700 text-gray-300 hover:bg-gray-800'
              }
            >
              <Calendar className="w-4 h-4 mr-2" />
              Specific Date
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Day/Date Selection */}
            {newSlot.type === 'weekly' ? (
              <div>
                <Label htmlFor="day-of-week" className="text-gray-200">Day of Week</Label>
                <Select
                  value={newSlot.day_of_week.toString()}
                  onValueChange={(value) => setNewSlot({ ...newSlot, day_of_week: parseInt(value) })}
                >
                  <SelectTrigger className="bg-gray-800/50 border-gray-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {daysOfWeek.map(day => (
                      <SelectItem key={day.value} value={day.value.toString()}>
                        {day.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ) : (
              <div>
                <Label htmlFor="date" className="text-gray-200">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={newSlot.date}
                  onChange={(e) => setNewSlot({ ...newSlot, date: e.target.value })}
                  className="bg-gray-800/50 border-gray-700 text-white"
                />
              </div>
            )}

            {/* Time Range */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="start-time" className="text-gray-200">Start Time</Label>
                <Input
                  id="start-time"
                  type="time"
                  value={newSlot.start_time}
                  onChange={(e) => setNewSlot({ ...newSlot, start_time: e.target.value })}
                  className="bg-gray-800/50 border-gray-700 text-white"
                />
              </div>
              <div>
                <Label htmlFor="end-time" className="text-gray-200">End Time</Label>
                <Input
                  id="end-time"
                  type="time"
                  value={newSlot.end_time}
                  onChange={(e) => setNewSlot({ ...newSlot, end_time: e.target.value })}
                  className="bg-gray-800/50 border-gray-700 text-white"
                />
              </div>
            </div>
          </div>

          {/* Blocked Toggle */}
          <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
            <div>
              <Label className="text-gray-200">Block this time slot</Label>
              <p className="text-sm text-gray-400">Mark this slot as unavailable</p>
            </div>
            <Switch
              checked={newSlot.is_blocked}
              onCheckedChange={(checked) => setNewSlot({ ...newSlot, is_blocked: checked })}
            />
          </div>

          <Button
            onClick={addAvailabilitySlot}
            disabled={isSaving || (newSlot.type === 'specific' && !newSlot.date)}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            {isSaving ? 'Adding...' : 'Add Availability Slot'}
          </Button>
        </CardContent>
      </Card>

      {/* Weekly Availability */}
      <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white">Weekly Schedule</CardTitle>
          <CardDescription className="text-gray-400">
            Your recurring weekly availability
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : weeklySlots.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No weekly schedule set</p>
          ) : (
            <div className="space-y-3">
              {weeklySlots
                .sort((a, b) => (a.day_of_week || 0) - (b.day_of_week || 0))
                .map(slot => (
                  <motion.div
                    key={slot.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-24">
                        <p className="text-white font-medium">
                          {daysOfWeek.find(d => d.value === slot.day_of_week)?.label}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300">
                        <Clock className="w-4 h-4" />
                        <span>{slot.start_time} - {slot.end_time}</span>
                      </div>
                      {slot.is_blocked && (
                        <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                          Blocked
                        </Badge>
                      )}
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => deleteAvailabilitySlot(slot.id)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </motion.div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Specific Date Blocks */}
      <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white">Specific Date Overrides</CardTitle>
          <CardDescription className="text-gray-400">
            Block or set availability for specific dates
          </CardDescription>
        </CardHeader>
        <CardContent>
          {specificDateSlots.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No specific date overrides</p>
          ) : (
            <div className="space-y-3">
              {specificDateSlots
                .sort((a, b) => new Date(a.date!).getTime() - new Date(b.date!).getTime())
                .map(slot => (
                  <motion.div
                    key={slot.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-32">
                        <p className="text-white font-medium">{slot.date}</p>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300">
                        <Clock className="w-4 h-4" />
                        <span>{slot.start_time} - {slot.end_time}</span>
                      </div>
                      {slot.is_blocked && (
                        <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                          Blocked
                        </Badge>
                      )}
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => deleteAvailabilitySlot(slot.id)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </motion.div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
