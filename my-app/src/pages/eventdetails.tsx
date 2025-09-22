import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, MapPin, Users, Star, Clock, Heart, Share2,  CheckCircle, AlertCircle } from 'lucide-react';

const EventDetails = () => {
  useParams();
  const [selectedTickets, setSelectedTickets] = useState({ general: 0, vip: 0 });
  // const [isBookingOpen, setIsBookingOpen] = useState(false);

  const { id } = useParams<{ id: string }>();

  // Mock event data for both events
  const events = [
    {
      id: 1,
      title: "Tech Conference 2025: Future of AI",
      date: "March 15, 2025",
      time: "9:00 AM - 6:00 PM",
      location: "Thane,Maharashtra",
      venue: "Tech Convention Center",
      address: "7th Floor, Tech Park, Thane, Maharashtra, India",
      image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200",
      images: [
        "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800",
        "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800",
        "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
      ],
      attendees: 250,
      capacity: 500,
      category: "Technology",
      rating: 4.9,
      reviews: 127,
      tags: ["AI", "Technology", "Networking", "Innovation"],
      organizer: {
        name: "TechEvents Inc.",
        avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200",
        verified: true,
        events: 45
      },
      description: `Join industry leaders for a comprehensive day of insights into the future of artificial intelligence. This conference brings together thought leaders, researchers, and practitioners to explore the latest developments in AI technology and its impact on various industries.

Our carefully curated program features keynote presentations, interactive workshops, and networking opportunities designed to provide actionable insights for professionals at all levels. Whether you're a seasoned AI practitioner or just beginning your journey, this event offers valuable learning opportunities and connections.`,
      highlights: [
        "Keynote speakers from leading tech companies",
        "Interactive workshops and hands-on sessions",
        "Networking lunch with industry professionals",
        "Latest AI product demonstrations",
        "Q&A sessions with AI researchers"
      ],
      schedule: [
        { time: "9:00 AM", activity: "Registration & Welcome Coffee" },
        { time: "10:00 AM", activity: "Opening Keynote: The Future of AI" },
        { time: "11:30 AM", activity: "Panel Discussion: AI Ethics" },
        { time: "1:00 PM", activity: "Networking Lunch" },
        { time: "2:30 PM", activity: "Workshop: Building AI Applications" },
        { time: "4:00 PM", activity: "Product Demonstrations" },
        { time: "5:30 PM", activity: "Closing Remarks & Networking" }
      ],
      speakers: [
        {
          name: "Dr. Sarah Thompson",
          title: "AI Research Director",
          company: "Google",
          image: "https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=200"
        },
        {
          name: "Mr. Sekhar Gupta",
          title: "CTO",
          company: "OpenAI",
          image: "https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=200"
        },
        {
          name: "Ms. R M Sharma",
          title: "AI Ethics Researcher",
          company: "MIT",
          image: "https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=200"
        }
      ],
      tickets: [
        {
          type: "General Admission",
          price: 299,
          originalPrice: 399,
          features: [
            "Access to all sessions",
            "Welcome coffee & lunch",
            "Networking opportunities",
            "Conference materials"
          ],
          available: 150
        },
        {
          type: "VIP Pass",
          price: 499,
          originalPrice: 599,
          features: [
            "Everything in General Admission",
            "Premium seating",
            "VIP networking reception",
            "One-on-one speaker meetings",
            "Exclusive swag bag"
          ],
          available: 25
        }
      ]
    },
    {
      id: 2,
      title: "India Music Festival 2025: Rhythms of the Nation",
      date: "March 15, 2025",
      time: "5:00 PM - 11:00 PM",
      location: "Delhi, India",
      venue: "Jawaharlal Nehru Stadium",
      address: "Dr. S. P. Mukherjee Marg, New Delhi, Delhi 110003, India",
      image: "https://www.jonesaroundtheworld.com/wp-content/uploads/2018/03/15002421_1716184512042360_5606391409304558652_o-1.jpg",
      images: [
        "https://www.holidify.com/images/cmsuploads/compressed/1nDHLNb_20181106133530.jpg",
        "https://rollingstoneindia.com/wp-content/uploads/2018/01/VH1SS2017_1102_205513_740A9145_AG-e1515503440717.jpg",
        "https://assets.cntraveller.in/photos/63121532d0e70c83010bf6f0/master/pass/Jodhpur%20RIFF.jpeg"
      ],
      attendees: 3000,
      capacity: 50000,
      category: "Music",
      rating: 8.7,
      reviews: 569,
      tags: ["Music", "Concert", "Bollywood", "Folk", "Live Music", "India"],
      organizer: {
        name: "Incredible India Events",
        avatar: "https://www.ticketfairy.com/word/wp-content/uploads/2023/09/Impending-Music-Festivals-in-India-You-Need-to-Attend-2023-2024.jpg",
        verified: true,
        events: 25
      },
      description: `Celebrate the vibrant musical heritage of India at the India Music Festival 2025! Enjoy electrifying live performances from top Bollywood singers, folk artists, indie bands, and classical maestros. Savor delicious Indian street food, explore colorful art installations, and shop for unique festival merchandise.

From energetic bhangra beats to soulful Sufi melodies, this festival brings together the best of Indian music and culture. Dance the night away, discover new sounds, and create unforgettable memories with friends and music lovers from across the country!`,
      highlights: [
        "Live performances by Bollywood and indie artists",
        "Traditional folk and classical music acts",
        "Indian street food stalls",
        "Art installations and cultural workshops",
        "Merchandise booths with festival exclusives"
      ],
      schedule: [
        { time: "5:00 PM", activity: "Gates Open & Registration" },
        { time: "5:30 PM", activity: "Opening Folk Dance & Music" },
        { time: "6:30 PM", activity: "Bollywood Star Performance" },
        { time: "8:00 PM", activity: "Fusion Band Live" },
        { time: "9:30 PM", activity: "DJ Set: Bollywood & EDM" },
        { time: "10:45 PM", activity: "Grand Finale: All Artists Jam" },
        { time: "11:00 PM", activity: "Event Ends" }
      ],
      speakers: [
        {
          name: "Shreya Ghoshal",
          title: "Playback Singer",
          company: "Bollywood",
          image: "https://lh4.googleusercontent.com/Y1ATTHoMq13Hpm4676fPf5CESJqHKqA-CZErS64bjjKytXa6yChrhtP6aCc3T_6XzsTXS-_N7PQn8BlhtI3XkvpjcwPLzqSn_QwHCkCjxUT_r2h5cHbWXItSQ0e7PMAikZz8-mD4"
        },
        {
          name: "Raghu Dixit",
          title: "Folk Fusion Artist",
          company: "The Raghu Dixit Project",
          image: "https://bandonthewall.org/cms/wp-content/uploads/2017/09/raghudixit-02.jpg"
        },
        {
          name: "Ustad Zakir Hussain",
          title: "Tabla Maestro",
          company: "Indian Classical",
          image: "https://curlytales.com/wp-content/uploads/2022/11/Ustad-Zakir-Hussain-4-1-1.jpg"
        }
      ],
      tickets: [
        {
          type: "General Admission",
          price: 499,
          originalPrice: 699,
          features: [
            "Access to all performances",
            "Evening snacks (Indian street food)",
            "Festival activities & workshops",
            "Festival merchandise"
          ],
          available: 1500
        },
        {
          type: "VIP Pass",
          price: 999,
          originalPrice: 1299,
          features: [
            "Everything in General Admission",
            "Premium seating near stage",
            "VIP lounge with exclusive food",
            "Meet & greet with artists",
            "Exclusive festival swag bag"
          ],
          available: 100
        }
      ]
    },
    {
      id: 3,
      title: "Digital Marketing Workshop 2025: Mastering Online Growth",
      date: "April 10, 2025",
      time: "10:00 AM - 4:00 PM",
      location: "Bangalore, Karnataka",
      venue: "Digital Hub Auditorium",
      address: "2nd Floor, Digital Hub, MG Road, Bangalore, Karnataka, India",
      image: "https://theglobalbrandacademy.com/wp-content/uploads/2020/02/New-Project.jpg",
      images: [
        "https://theglobalbrandacademy.com/wp-content/uploads/2020/02/New-Project.jpg",
        "https://theglobalbrandacademy.com/wp-content/uploads/2020/02/New-Project.jpg",
        "https://theglobalbrandacademy.com/wp-content/uploads/2020/02/New-Project.jpg"
      ],
      attendees: 120,
      capacity: 200,
      category: "Workshop",
      rating: 4.7,
      reviews: 89,
      tags: ["Digital Marketing", "SEO", "Social Media", "Workshop", "Growth"],
      organizer: {
        name: "Growth Gurus",
        avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200",
        verified: true,
        events: 18
      },
      description: `Unlock the secrets to online business growth at our hands-on Digital Marketing Workshop! Learn the latest strategies in SEO, social media, content marketing, and paid advertising from industry experts. Perfect for entrepreneurs, marketers, and business owners looking to boost their digital presence.

This interactive workshop features live demos, group activities, and actionable takeaways to help you create winning campaigns and measure your success. No prior experience required—just bring your curiosity and a willingness to learn!`,
      highlights: [
        "Live SEO audit and optimization session",
        "Social media campaign planning",
        "Content marketing best practices",
        "Hands-on Google Ads setup",
        "Q&A with digital marketing experts"
      ],
      schedule: [
        { time: "10:00 AM", activity: "Registration & Networking" },
        { time: "10:30 AM", activity: "Workshop Kickoff & Introduction" },
        { time: "11:00 AM", activity: "SEO Fundamentals & Live Audit" },
        { time: "12:30 PM", activity: "Lunch Break & Networking" },
        { time: "1:30 PM", activity: "Social Media Strategy Workshop" },
        { time: "2:30 PM", activity: "Content Marketing Deep Dive" },
        { time: "3:30 PM", activity: "Google Ads Hands-on Session" },
        { time: "4:00 PM", activity: "Closing & Certificate Distribution" }
      ],
      speakers: [
        {
          name: "Anjali Mehra",
          title: "Digital Marketing Strategist",
          company: "Growth Gurus",
          image: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200"
        },
        {
          name: "Rahul Verma",
          title: "SEO Specialist",
          company: "SEO Wizards",
          image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200"
        },
        {
          name: "Priya Singh",
          title: "Social Media Expert",
          company: "Socially",
          image: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200"
        }
      ],
      tickets: [
        {
          type: "General Admission",
          price: 799,
          originalPrice: 999,
          features: [
            "Access to all workshop sessions",
            "Workshop materials & templates",
            "Networking lunch",
            "Certificate of participation"
          ],
          available: 100
        },
        {
          type: "VIP Pass",
          price: 999,
          originalPrice: 1299,
          features: [
            "Everything in General Admission",
            "1-on-1 session with a speaker",
            "Priority Q&A",
            "Exclusive digital marketing toolkit"
          ],
          available: 20
        }
      ]
    }
  ];

  // Find event by id from params, fallback to event 2 if not found
  const event = events.find(e => String(e.id) === id) || events[1];

  function calculateTotal() {
    return (selectedTickets.general * event.tickets[0].price) +
      (selectedTickets.vip * event.tickets[1].price);
  }

  const handleTicketChange = (type: string, change: number) => {
    setSelectedTickets(prev => ({
      ...prev,
      [type]: Math.max(0, prev[type as keyof typeof prev] + change)
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Image */}
      <div className="relative h-96 bg-gray-900">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Action Buttons */}
        <div className="absolute top-6 right-6 flex space-x-3">
          <button
            className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors"
            title="Add to favorites"
          >
            <Heart className="h-5 w-5" />
          </button>
          <button
            className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors"
            title="Share event"
          >
            <Share2 className="h-5 w-5" />
          </button>
        </div>

        {/* Event Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-white">
              <div className="flex items-center space-x-2 mb-2">
                <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                  {event.category}
                </span>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm">{event.rating}</span>
                  <span className="text-sm text-white/80">({event.reviews} reviews)</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{event.title}</h1>
              <div className="flex flex-wrap items-center gap-6 text-white/90">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  <span>{event.venue}, {event.location}</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  <span>{event.attendees} attending</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Event</h2>
              <div className="prose text-gray-600 whitespace-pre-line">
                {event.description}
              </div>
            </div>

            {/* Highlights */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Event Highlights</h2>
              <ul className="space-y-3">
                {event.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Schedule */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Event Schedule</h2>
              <div className="space-y-4">
                {event.schedule.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="text-indigo-600 font-semibold min-w-[80px]">
                      {item.time}
                    </div>
                    <div className="text-gray-900 font-medium">
                      {item.activity}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Speakers */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Featured Speakers</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {event.speakers.map((speaker, index) => (
                  <div key={index} className="text-center">
                    <img
                      src={speaker.image}
                      alt={speaker.name}
                      className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                    />
                    <h3 className="font-semibold text-gray-900">{speaker.name}</h3>
                    <p className="text-sm text-gray-600">{speaker.title}</p>
                    <p className="text-sm text-indigo-600">{speaker.company}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Location</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900">{event.venue}</h3>
                  <p className="text-gray-600">{event.address}</p>
                </div>
                <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500">Interactive Map (Integration needed)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Organizer */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Event Organizer</h3>
                <div className="flex items-center space-x-3">
                  <img
                    src={event.organizer.avatar}
                    alt={event.organizer.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-gray-900">{event.organizer.name}</h4>
                      {event.organizer.verified && (
                        <CheckCircle className="h-4 w-4 text-blue-500" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{event.organizer.events} events organized</p>
                  </div>
                </div>
              </div>

              {/* Tickets */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Get Your Tickets</h3>
                
                <div className="space-y-4 mb-6">
                  {event.tickets.map((ticket, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900">{ticket.type}</h4>
                          <p className="text-sm text-gray-600">{ticket.available} available</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl font-bold text-indigo-600">
                              INR {ticket.price}
                            </span>
                            {ticket.originalPrice > ticket.price && (
                              <span className="text-sm text-gray-500 line-through">
                                INR {ticket.originalPrice}
                              </span>
                            )}
                          </div>
                          {ticket.originalPrice > ticket.price && (
                            <span className="text-xs text-red-500 font-medium">
                              Save INR {ticket.originalPrice - ticket.price}
                            </span>
                          )}
                        </div>
                      </div>

                      <ul className="space-y-1 text-sm text-gray-600 mb-4">
                        {ticket.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center">
                            <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">Quantity:</span>
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => handleTicketChange(index === 0 ? 'general' : 'vip', -1)}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                          >
                            -
                          </button>
                          <span className="font-medium">
                            {index === 0 ? selectedTickets.general : selectedTickets.vip}
                          </span>
                          <button
                            onClick={() => handleTicketChange(index === 0 ? 'general' : 'vip', 1)}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {(selectedTickets.general > 0 || selectedTickets.vip > 0) && (
                  <div className="border-t border-gray-200 pt-4 mb-4">
                    <div className="flex justify-between items-center text-lg font-semibold">
                      <span>Total:</span>
                      <span className="text-indigo-600">INR {calculateTotal()}</span>
                    </div>
                  </div>
                )}

                <button
                  // onClick={() => setIsBookingOpen(true)}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
                  disabled={selectedTickets.general === 0 && selectedTickets.vip === 0}
                >
                  {selectedTickets.general === 0 && selectedTickets.vip === 0 
                    ? 'Select Tickets' 
                    : `Book Now - INR{calculateTotal()}`
                  }
                </button>

                <div className="mt-4 text-center">
                  <div className="flex items-center justify-center text-sm text-gray-600">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    <span>Free cancellation until 24 hours before event</span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag, index) => (
                    <span key={index} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;