import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-9dd62f99/health", (c) => {
  return c.json({ status: "ok" });
});

// ============================================
// AUTHENTICATION ROUTES
// ============================================

// Admin signup
app.post("/make-server-9dd62f99/auth/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    if (!email || !password || !name) {
      return c.json({ error: "Email, password, and name are required" }, 400);
    }

    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role: 'admin' },
      email_confirm: true, // Auto-confirm since email server not configured
    });

    if (error) {
      console.log(`Error creating admin user: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    // Store admin info in KV store
    await kv.set(`admin:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      role: 'admin',
      created_at: new Date().toISOString(),
    });

    return c.json({ 
      message: "Admin user created successfully",
      user: { id: data.user.id, email, name }
    });
  } catch (error) {
    console.log(`Error in signup route: ${error}`);
    return c.json({ error: "Internal server error during signup" }, 500);
  }
});

// Admin login (handled by Supabase client in frontend)
app.post("/make-server-9dd62f99/auth/verify-admin", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "No authorization token provided" }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Invalid or expired token" }, 401);
    }

    // Check if user is admin
    const adminData = await kv.get(`admin:${user.id}`);
    
    if (!adminData || adminData.role !== 'admin') {
      return c.json({ error: "User is not authorized as admin" }, 403);
    }

    return c.json({ 
      user: {
        id: user.id,
        email: user.email,
        name: adminData.name,
        role: adminData.role,
      }
    });
  } catch (error) {
    console.log(`Error verifying admin: ${error}`);
    return c.json({ error: "Internal server error during verification" }, 500);
  }
});

// ============================================
// CLIENT REQUESTS ROUTES
// ============================================

// Get all client requests
app.get("/make-server-9dd62f99/requests", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Unauthorized - Invalid token" }, 401);
    }

    const requests = await kv.getByPrefix('request:');
    const requestsList = requests.map(r => r.value).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return c.json({ requests: requestsList });
  } catch (error) {
    console.log(`Error fetching requests: ${error}`);
    return c.json({ error: "Internal server error while fetching requests" }, 500);
  }
});

// Create new client request
app.post("/make-server-9dd62f99/requests", async (c) => {
  try {
    const { client_name, email, service_type, message, phone } = await c.req.json();
    
    if (!client_name || !email || !service_type || !message) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const requestId = `request:${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const request = {
      id: requestId,
      client_name,
      email,
      phone: phone || '',
      service_type,
      message,
      status: 'pending',
      date: new Date().toISOString(),
      admin_reply: '',
      created_at: new Date().toISOString(),
    };

    await kv.set(requestId, request);

    return c.json({ 
      message: "Request submitted successfully",
      request 
    });
  } catch (error) {
    console.log(`Error creating request: ${error}`);
    return c.json({ error: "Internal server error while creating request" }, 500);
  }
});

// Update request status and reply
app.put("/make-server-9dd62f99/requests/:id", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Unauthorized - Invalid token" }, 401);
    }

    const requestId = c.req.param('id');
    const { status, admin_reply } = await c.req.json();

    const existingRequest = await kv.get(requestId);
    
    if (!existingRequest) {
      return c.json({ error: "Request not found" }, 404);
    }

    const updatedRequest = {
      ...existingRequest,
      status: status || existingRequest.status,
      admin_reply: admin_reply !== undefined ? admin_reply : existingRequest.admin_reply,
      updated_at: new Date().toISOString(),
    };

    await kv.set(requestId, updatedRequest);

    return c.json({ 
      message: "Request updated successfully",
      request: updatedRequest 
    });
  } catch (error) {
    console.log(`Error updating request: ${error}`);
    return c.json({ error: "Internal server error while updating request" }, 500);
  }
});

// Delete request
app.delete("/make-server-9dd62f99/requests/:id", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Unauthorized - Invalid token" }, 401);
    }

    const requestId = c.req.param('id');
    await kv.del(requestId);

    return c.json({ message: "Request deleted successfully" });
  } catch (error) {
    console.log(`Error deleting request: ${error}`);
    return c.json({ error: "Internal server error while deleting request" }, 500);
  }
});

// ============================================
// BOOKINGS ROUTES
// ============================================

// Get all bookings
app.get("/make-server-9dd62f99/bookings", async (c) => {
  try {
    const bookings = await kv.getByPrefix('booking:');
    const bookingsList = bookings.map(b => b.value).sort((a, b) => 
      new Date(a.date + ' ' + a.time).getTime() - new Date(b.date + ' ' + b.time).getTime()
    );

    return c.json({ bookings: bookingsList });
  } catch (error) {
    console.log(`Error fetching bookings: ${error}`);
    return c.json({ error: "Internal server error while fetching bookings" }, 500);
  }
});

// Create new booking
app.post("/make-server-9dd62f99/bookings", async (c) => {
  try {
    const { client_name, client_email, client_phone, service_type, date, time, timezone, notes } = await c.req.json();
    
    if (!client_name || !client_email || !service_type || !date || !time) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const bookingId = `booking:${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const booking = {
      id: bookingId,
      client_name,
      client_email,
      client_phone: client_phone || '',
      service_type,
      date,
      time,
      timezone: timezone || 'UTC',
      status: 'confirmed',
      notes: notes || '',
      created_at: new Date().toISOString(),
    };

    await kv.set(bookingId, booking);

    return c.json({ 
      message: "Booking created successfully",
      booking 
    });
  } catch (error) {
    console.log(`Error creating booking: ${error}`);
    return c.json({ error: "Internal server error while creating booking" }, 500);
  }
});

// Update booking
app.put("/make-server-9dd62f99/bookings/:id", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Unauthorized - Invalid token" }, 401);
    }

    const bookingId = c.req.param('id');
    const updates = await c.req.json();

    const existingBooking = await kv.get(bookingId);
    
    if (!existingBooking) {
      return c.json({ error: "Booking not found" }, 404);
    }

    const updatedBooking = {
      ...existingBooking,
      ...updates,
      updated_at: new Date().toISOString(),
    };

    await kv.set(bookingId, updatedBooking);

    return c.json({ 
      message: "Booking updated successfully",
      booking: updatedBooking 
    });
  } catch (error) {
    console.log(`Error updating booking: ${error}`);
    return c.json({ error: "Internal server error while updating booking" }, 500);
  }
});

// Delete booking
app.delete("/make-server-9dd62f99/bookings/:id", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Unauthorized - Invalid token" }, 401);
    }

    const bookingId = c.req.param('id');
    await kv.del(bookingId);

    return c.json({ message: "Booking deleted successfully" });
  } catch (error) {
    console.log(`Error deleting booking: ${error}`);
    return c.json({ error: "Internal server error while deleting booking" }, 500);
  }
});

// ============================================
// AVAILABILITY ROUTES
// ============================================

// Get availability
app.get("/make-server-9dd62f99/availability", async (c) => {
  try {
    const availability = await kv.getByPrefix('availability:');
    const availabilityList = availability.map(a => a.value);

    return c.json({ availability: availabilityList });
  } catch (error) {
    console.log(`Error fetching availability: ${error}`);
    return c.json({ error: "Internal server error while fetching availability" }, 500);
  }
});

// Create/update availability
app.post("/make-server-9dd62f99/availability", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Unauthorized - Invalid token" }, 401);
    }

    const { day_of_week, start_time, end_time, is_blocked, date } = await c.req.json();
    
    const availabilityId = date 
      ? `availability:date:${date}`
      : `availability:day:${day_of_week}`;
    
    const availabilitySlot = {
      id: availabilityId,
      day_of_week: day_of_week || null,
      date: date || null,
      start_time,
      end_time,
      is_blocked: is_blocked || false,
      created_at: new Date().toISOString(),
    };

    await kv.set(availabilityId, availabilitySlot);

    return c.json({ 
      message: "Availability updated successfully",
      availability: availabilitySlot 
    });
  } catch (error) {
    console.log(`Error updating availability: ${error}`);
    return c.json({ error: "Internal server error while updating availability" }, 500);
  }
});

// Delete availability slot
app.delete("/make-server-9dd62f99/availability/:id", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Unauthorized - Invalid token" }, 401);
    }

    const availabilityId = c.req.param('id');
    await kv.del(availabilityId);

    return c.json({ message: "Availability slot deleted successfully" });
  } catch (error) {
    console.log(`Error deleting availability: ${error}`);
    return c.json({ error: "Internal server error while deleting availability" }, 500);
  }
});

// ============================================
// DASHBOARD METRICS
// ============================================

app.get("/make-server-9dd62f99/metrics", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const adminData = await kv.get(`admin:${user.id}`);
    if (!adminData) {
      return c.json({ error: "Forbidden" }, 403);
    }

    const requests = await kv.getByPrefix('request:');
    const bookings = await kv.getByPrefix('booking:');

    const requestsList = requests.map(r => r.value);
    const bookingsList = bookings.map(b => b.value);

    const metrics = {
      total_requests: requestsList.length,
      pending_requests: requestsList.filter(r => r.status === 'pending').length,
      approved_requests: requestsList.filter(r => r.status === 'approved').length,
      rejected_requests: requestsList.filter(r => r.status === 'rejected').length,
      total_bookings: bookingsList.length,
      upcoming_bookings: bookingsList.filter(b => 
        new Date(b.date + ' ' + b.time) > new Date()
      ).length,
      completed_bookings: bookingsList.filter(b => 
        new Date(b.date + ' ' + b.time) <= new Date()
      ).length,
    };

    return c.json({ metrics });
  } catch (error) {
    console.log(`Error fetching metrics: ${error}`);
    return c.json({ error: "Internal server error while fetching metrics" }, 500);
  }
});

Deno.serve(app.fetch);