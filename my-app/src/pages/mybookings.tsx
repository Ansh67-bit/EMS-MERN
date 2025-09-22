import { useState } from 'react';
import { Calendar, MapPin, Clock, Users, Star, Download, RefreshCw, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

const MyBookings = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const bookings = [
    {
      id: 1,
      eventTitle: "Tech Conference 2025: Future of AI",
      eventDate: "March 15, 2025",
      eventTime: "9:00 AM - 6:00 PM",
      location: "Signature Club Resort,Bangalore, India",
      ticketType: "VIP Pass",
      quantity: 1,
      totalPaid: "INR 25,000",
      bookingDate: "January 20, 2025",
      status: "confirmed",
      image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=400",
      ticketNumber: "TC2025-VIP-001234",
      organizer: "TechEvents Inc.",
      hasDigitalTicket: true,
      canCancel: true,
      cancellationDeadline: "March 14, 2025"
    },
    {
      id: 2,
      eventTitle: "Summer Music Festival 2025",
      eventDate: "April 20-22, 2025",
      eventTime: "12:00 PM - 11:00 PM",
      location: "Jawaharlal Nehru Stadium, Delhi, India",
      ticketType: "General Admission",
      quantity: 2,
      totalPaid: "INR 79,000",
      bookingDate: "February 01, 2025",
      status: "confirmed",
      image: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400",
      ticketNumber: "SMF2025-GA-002468",
      organizer: "Austin Music Co.",
      hasDigitalTicket: true,
      canCancel: true,
      cancellationDeadline: "April 18, 2025"
    },
    {
      id: 3,
      eventTitle: "Digital Marketing Workshop",
      eventDate: "January 25, 2025",
      eventTime: "10:00 AM - 4:00 PM",
      location: "DCCIA Premises, Pune, India",
      ticketType: "Standard",
      quantity: 1,
      totalPaid: "INR 6,500",
      bookingDate: "January 10, 2025",
      status: "completed",
      image: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=400",
      ticketNumber: "DMW2025-STD-003691",
      organizer: "Marketing Pro",
      hasDigitalTicket: false,
      canCancel: false,
      rating: 4,
      hasReview: false
    },
    {
      id: 4,
      eventTitle: "Business Networking Summit",
      eventDate: "December 15, 2024",
      eventTime: "6:00 PM - 10:00 PM",
      location: "Grand Hyatt, Mumbai, India",
      ticketType: "Premium",
      quantity: 1,
      totalPaid: "INR 30,500",
      bookingDate: "November 28, 2024",
      status: "cancelled",
      image: "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=400",
      ticketNumber: "BNS2024-PRM-004815",
      organizer: "Bombay Business Network",
      hasDigitalTicket: false,
      canCancel: false,
      refundAmount: "INR 100",
      refundStatus: "processed"
    }
  ];

  const upcomingBookings = bookings.filter(booking => booking.status === 'confirmed');
  const pastBookings = bookings.filter(booking => booking.status === 'completed');
  const cancelledBookings = bookings.filter(booking => booking.status === 'cancelled');

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      confirmed: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
      completed: { color: 'bg-blue-100 text-blue-800', icon: CheckCircle },
      cancelled: { color: 'bg-red-100 text-red-800', icon: XCircle }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    const Icon = config.icon;
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
        <Icon className="h-3 w-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const renderBookings = (bookingList: typeof bookings) => {
    if (bookingList.length === 0) {
      return (
        <div className="text-center py-12">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
          <p className="text-gray-600 mb-4">
            {activeTab === 'upcoming' && "You don't have any upcoming events."}
            {activeTab === 'past' && "You haven't attended any events yet."}
            {activeTab === 'cancelled' && "You don't have any cancelled bookings."}
          </p>
          {activeTab === 'upcoming' && (
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
              Browse Events
            </button>
          )}
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {bookingList.map((booking) => (
          <div key={booking.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6">
              <div className="flex items-start space-x-4">
                {/* Event Image */}
                <img
                  src={booking.image}
                  alt={booking.eventTitle}
                  className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                />

                {/* Event Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {booking.eventTitle}
                      </h3>
                      <p className="text-sm text-gray-600">by {booking.organizer}</p>
                    </div>
                    {getStatusBadge(booking.status)}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span>{booking.eventDate}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span>{booking.eventTime}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span className="truncate">{booking.location}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span>{booking.quantity} × {booking.ticketType}</span>
                    </div>
                  </div>

                  {/* Ticket Information */}
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-gray-700">Ticket Number:</span>
                        <p className="text-gray-600 font-mono">{booking.ticketNumber}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Total Paid:</span>
                        <p className="text-gray-900 font-semibold">{booking.totalPaid}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Booked on:</span>
                        <p className="text-gray-600">{booking.bookingDate}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    {booking.status === 'confirmed' && booking.hasDigitalTicket && (
                      <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium">
                        <Download className="h-4 w-4 mr-2" />
                        Download Ticket
                      </button>
                    )}
                    
                    {booking.status === 'confirmed' && booking.canCancel && (
                      <button className="flex items-center px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm font-medium">
                        <XCircle className="h-4 w-4 mr-2" />
                        Cancel Booking
                      </button>
                    )}

                    {booking.status === 'completed' && !booking.hasReview && (
                      <button className="flex items-center px-4 py-2 border border-yellow-300 text-yellow-600 rounded-lg hover:bg-yellow-50 transition-colors text-sm font-medium">
                        <Star className="h-4 w-4 mr-2" />
                        Write Review
                      </button>
                    )}

                    {booking.status === 'cancelled' && booking.refundStatus === 'processed' && (
                      <div className="flex items-center text-sm text-green-600">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Refunded: {booking.refundAmount}
                      </div>
                    )}

                    <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Book Again
                    </button>
                  </div>

                  {/* Cancellation Notice */}
                  {booking.status === 'confirmed' && booking.canCancel && (
                    <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                      <div className="flex items-start">
                        <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 mr-2 flex-shrink-0" />
                        <div className="text-sm text-yellow-800">
                          <p>Free cancellation until {booking.cancellationDeadline}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Bookings</h1>
          <p className="text-gray-600">Manage your event tickets and bookings</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Upcoming Events</p>
                <p className="text-2xl font-bold text-gray-900">{upcomingBookings.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Events Attended</p>
                <p className="text-2xl font-bold text-gray-900">{pastBookings.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-gray-100 p-3 rounded-lg">
                <Users className="h-6 w-6 text-gray-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Tickets</p>
                <p className="text-2xl font-bold text-gray-900">
                  {bookings.reduce((total, booking) => total + booking.quantity, 0)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'upcoming'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Upcoming ({upcomingBookings.length})
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'past'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Past Events ({pastBookings.length})
              </button>
              <button
                onClick={() => setActiveTab('cancelled')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'cancelled'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Cancelled ({cancelledBookings.length})
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'upcoming' && renderBookings(upcomingBookings)}
            {activeTab === 'past' && renderBookings(pastBookings)}
            {activeTab === 'cancelled' && renderBookings(cancelledBookings)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyBookings;