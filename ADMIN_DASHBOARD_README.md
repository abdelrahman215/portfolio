# Admin Dashboard System - Documentation

## Overview

A comprehensive admin dashboard for managing client requests and booking consultations. This system includes:

- **Secure Authentication**: Admin-only access with Supabase Auth
- **Client Request Management**: View, filter, respond to, and manage client inquiries
- **Calendar & Booking System**: Manage client call bookings with availability settings
- **Real-time Dashboard**: Metrics and analytics overview
- **Responsive Design**: Fully functional on desktop, tablet, and mobile

---

## Features

### 1. **Admin Authentication**
- Secure login/signup with role-based access control
- Admin users are verified through Supabase Auth
- Session management with persistent login

### 2. **Dashboard Overview**
- Total requests (pending, approved, rejected)
- Total bookings (upcoming, completed)
- Quick metrics at a glance

### 3. **Client Requests Management**
- View all client requests in a sortable table
- Search by name, email, or service type
- Filter by status (pending, approved, rejected)
- Detailed request view with:
  - Client contact information
  - Service type and message
  - Reply functionality
  - Status management (approve/reject/pending)
- Delete unwanted requests

### 4. **Calendar & Bookings**
- Visual calendar interface showing bookings
- View bookings by date
- Upcoming bookings overview
- Booking details with client information
- Delete bookings
- Time-zone aware scheduling

### 5. **Availability Settings**
- Set weekly recurring availability
- Block specific dates
- Configure working hours
- Manage time slots

---

## How to Access

### Admin Portal
1. Scroll to the bottom of any page
2. Click "Admin Portal" in the footer
3. Or navigate directly to the admin section

### First Time Setup
1. Click on "Sign Up" tab in the admin login page
2. Create your admin account with:
   - Full Name
   - Email
   - Password (min 6 characters)
3. Your account will be created and you'll be automatically logged in

### Subsequent Logins
1. Navigate to the Admin Portal
2. Enter your email and password
3. Click "Sign In"

---

## Client-Facing Features

### 1. **Contact Form** (Contact Page)
Clients can submit requests through the contact page:
- Name, Email, Phone (optional)
- Company (optional)
- Service type selection
- Project details/message
- Automatically creates a request in the admin dashboard

### 2. **Book a Call Page**
Clients can book consultation calls:
- 3-step booking process:
  1. **Personal Information**: Name, email, phone, service type
  2. **Date & Time Selection**: Choose from available slots
  3. **Review & Confirm**: Review details and add notes
- Real-time availability checking
- Prevents double-booking
- Timezone-aware scheduling
- Confirmation message after booking

---

## Admin Dashboard Navigation

### Sidebar Menu
- **Overview**: Dashboard metrics and statistics
- **Client Requests**: Manage all client inquiries
- **Calendar**: View and manage bookings
- **Availability**: Set your working hours and blocked dates

### Request Management Workflow
1. Navigate to "Client Requests"
2. Use search/filter to find specific requests
3. Click the eye icon to view request details
4. Review client information and message
5. Add your reply (optional)
6. Choose action: Approve, Reject, or Mark Pending
7. Request is updated and client is notified

### Booking Management Workflow
1. Navigate to "Calendar"
2. Click on a date to view bookings for that day
3. Click on a booking to view full details
4. View client contact information
5. Delete booking if needed (e.g., cancellation)

### Setting Availability
1. Navigate to "Availability"
2. **Weekly Schedule**: Set recurring availability for each day of the week
   - Select day (Monday - Sunday)
   - Set start and end time
   - Optionally mark as blocked
3. **Specific Dates**: Override availability for specific dates
   - Select specific date
   - Set time range or mark as blocked
4. Changes are immediately reflected in the booking system

---

## API Endpoints

All endpoints are prefixed with `/make-server-9dd62f99`

### Authentication
- `POST /auth/signup` - Create admin account
- `POST /auth/verify-admin` - Verify admin session

### Client Requests
- `GET /requests` - Get all requests (admin only)
- `POST /requests` - Create new request (public)
- `PUT /requests/:id` - Update request status/reply (admin only)
- `DELETE /requests/:id` - Delete request (admin only)

### Bookings
- `GET /bookings` - Get all bookings
- `POST /bookings` - Create booking (public)
- `PUT /bookings/:id` - Update booking (admin only)
- `DELETE /bookings/:id` - Delete booking (admin only)

### Availability
- `GET /availability` - Get availability slots
- `POST /availability` - Create/update availability (admin only)
- `DELETE /availability/:id` - Delete availability slot (admin only)

### Metrics
- `GET /metrics` - Get dashboard metrics (admin only)

---

## Data Storage

All data is stored in Supabase using the KV (Key-Value) store:

### Data Models

**Admin Users**
- Key: `admin:{user_id}`
- Fields: id, email, name, role, created_at

**Client Requests**
- Key: `request:{timestamp}-{random}`
- Fields: id, client_name, email, phone, service_type, message, status, date, admin_reply

**Bookings**
- Key: `booking:{timestamp}-{random}`
- Fields: id, client_name, client_email, client_phone, service_type, date, time, timezone, status, notes

**Availability Slots**
- Key: `availability:day:{day_of_week}` or `availability:date:{date}`
- Fields: id, day_of_week, date, start_time, end_time, is_blocked

---

## Security Notes

⚠️ **Important Security Considerations**:

1. **Not for Production PII**: While functional, this system is built for prototyping. For production use with real client data, implement additional security measures:
   - GDPR compliance
   - Data encryption at rest
   - Enhanced access controls
   - Audit logging
   - SSL/TLS enforcement

2. **Email Confirmation**: Admin accounts are auto-confirmed since no email server is configured. In production, implement proper email verification.

3. **Authentication**: Uses Supabase Auth with role-based access control. Only users created through the admin signup are granted admin access.

4. **API Security**: All admin endpoints require valid authentication tokens. Public endpoints (for client submissions) use the public anon key.

---

## Customization

### Modifying Services List
Update the services array in:
- `/src/app/pages/BookCallPage.tsx` (line ~20)
- `/src/app/pages/ContactPage.tsx` (form select options)

### Changing Time Slots
Edit the `timeSlots` array in `/src/app/pages/BookCallPage.tsx`

### Styling
The system uses Tailwind CSS with a dark theme matching your existing website design. Colors and styling can be customized through Tailwind classes.

---

## Troubleshooting

### Cannot Login
- Ensure you created an account through the Sign Up form
- Check that email and password are correct
- Clear browser cache and try again

### Bookings Not Showing
- Verify availability is set for the selected dates
- Check that time slots haven't been double-booked
- Ensure date is in the future (past dates are not shown)

### Requests Not Appearing
- Confirm the form was submitted successfully (check for success toast)
- Refresh the admin dashboard
- Check browser console for errors

---

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Motion (Framer Motion)
- **Backend**: Hono (Edge Function), Deno
- **Database**: Supabase KV Store
- **Authentication**: Supabase Auth
- **UI Components**: Radix UI, Shadcn/ui

---

## Future Enhancements

Potential improvements for production use:

1. **Email Notifications**: Send emails when requests are received/responded to
2. **Calendar Integration**: Integrate with Google Calendar, Outlook
3. **Advanced Filtering**: More filter options, saved filters
4. **Export Data**: Export requests/bookings as CSV/PDF
5. **Analytics**: Detailed analytics and reporting
6. **Multi-admin Support**: Team collaboration features
7. **Client Portal**: Allow clients to track their requests
8. **Automated Reminders**: Email reminders before scheduled calls
9. **Video Call Integration**: Direct links to Zoom/Meet calls
10. **Payment Integration**: Accept deposits for consultations

---

## Support

For questions or issues, please contact:
- Email: abdelrahmanmohamedmokhtar1@outlook.com
- Phone: +201000798227

---

**Last Updated**: February 2026
