import { useState } from 'react';
import { Search, Filter, MapPin, Calendar, Star, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const EventListings = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const events = [
    {
      id: 1,
      title: "Tech Conference 2025: Future of AI",
      date: "March 15, 2025",
      time: "9:00 AM - 6:00 PM",
      location: "Thane,Maharashtra",
      venue: "Tech Convention Center",
  price: 499,
  originalPrice: 699,
      image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800",
      attendees: 250,
      category: "Technology",
      rating: 4.9,
      tags: ["AI", "Technology", "Networking"],
      organizer: "TechEvents Inc.",
      description: "Join industry leaders for a day of insights into the future of artificial intelligence..."
    },
    {
      id: 2,
      title: "Summer Music Festival 2025",
      date: "April 20-22, 2025",
      time: "12:00 PM - 11:00 PM",
      location: "Delhi, India",
      venue: "Jawaharlal Nehru Stadium",
  price: 699,
  originalPrice: 999,
      image: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800",
      attendees: 5000,
      category: "Music",
      rating: 4.8,
      tags: ["Music", "Festival", "Outdoor"],
      organizer: "Austin Music Co.",
      description: "Three days of incredible music featuring top artists from around the world..."
    },
    {
      id: 3,
      title: "Digital Marketing Workshop",
      date: "March 12, 2025",
      time: "10:00 AM - 4:00 PM",
      location: "Bangalore, Karnataka",
      venue: "Digital Hub Auditorium",
  price: 399,
  originalPrice: 499,
      image: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800",
      attendees: 100,
      category: "Education",
      rating: 4.6,
      tags: ["Marketing", "Digital", "Workshop"],
      organizer: "Marketing Pro",
  description: "Master digital marketing with hands-on sessions on SEO, social media, content marketing, and analytics. Get practical tips from top industry professionals and boost your career!"
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Technology', label: 'Technology' },
    { value: 'Music', label: 'Music' },
    { value: 'Business', label: 'Business' },
    { value: 'Food & Drink', label: 'Food & Drink' },
    { value: 'Education', label: 'Education' },
    { value: 'Art & Culture', label: 'Art & Culture' }
  ];

  const locations = [
    { value: 'all', label: 'All Locations' },
    { value: 'Thane,Maharashtra', label: 'Thane, Maharashtra' },
    { value: 'Mumbai,Maharashtra', label: 'Mumbai, Maharashtra' },
    { value: 'Pune,Maharashtra', label: 'Pune, Maharashtra' },
    { value: 'Delhi', label: 'Delhi' },
    { value: 'Bengaluru,Karnataka', label: 'Bengaluru, Karnataka' },
    { value: 'Hyderabad,Telangana', label: 'Hyderabad, Telangana' },
    { value: 'Chennai,Tamil Nadu', label: 'Chennai, Tamil Nadu' },
    { value: 'Kolkata,West Bengal', label: 'Kolkata, West Bengal' },
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    const matchesLocation = selectedLocation === 'all' || event.location === selectedLocation;
    
    let matchesPrice = true;
    if (priceRange !== 'all') {
      if (priceRange === 'free') {
        matchesPrice = Number(event.price) === 0;
      } else if (priceRange === 'below100') {
        matchesPrice = Number(event.price) > 0 && Number(event.price) < 100;
      } else if (priceRange === 'below200') {
        matchesPrice = Number(event.price) >= 100 && Number(event.price) < 200;
      } else if (priceRange === 'below300') {
        matchesPrice = Number(event.price) >= 200 && Number(event.price) < 300;
      } else if (priceRange === 'below400') {
        matchesPrice = Number(event.price) >= 300 && Number(event.price) < 400;
      } else if (priceRange === 'below500') {
        matchesPrice = Number(event.price) >= 400 && Number(event.price) < 500;
      } else if (priceRange === 'above500') {
        matchesPrice = Number(event.price) >= 500;
      }
    }
    
    return matchesSearch && matchesCategory && matchesLocation && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Discover Events</h1>
          <p className="text-gray-600">Find your next amazing experience</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <select
              aria-label="Filter by category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>

            {/* Location Filter */}
            <select
              aria-label="Filter by location"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              {locations.map(location => (
                <option key={location.value} value={location.value}>
                  {location.label}
                </option>
              ))}
            </select>

            {/* Price Filter */}
            <select
              aria-label="Filter by price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="all">All Prices</option>
              <option value="free">Free</option>
              <option value="below100">Below 100</option>
              <option value="below200">Below 200</option>
              <option value="below300">Below 300</option>
              <option value="below400">Below 400</option>
              <option value="below500">Below 500</option>
              <option value="above500">Above 500</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing {filteredEvents.length} of {events.length} events
          </p>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select
              aria-label="Sort events"
              className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>Relevance</option>
              <option>Date</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Most Popular</option>
            </select>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <div key={event.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="relative">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 flex space-x-2">
                  <button
                    className="bg-white p-2 rounded-full shadow-sm hover:bg-gray-50 transition-colors"
                    title="Add to favorites"
                    aria-label="Add to favorites"
                  >
                    <Heart className="h-4 w-4 text-gray-600" />
                  </button>
                  {Number(event.originalPrice) > Number(event.price) && (
                    <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      {Math.round((1 - Number(event.price) / Number(event.originalPrice)) * 100)}% OFF
                    </div>
                  )}
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-white bg-opacity-90 text-gray-900 px-2 py-1 rounded-full text-xs font-medium">
                    {event.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-1 mb-2">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600">{event.rating}</span>
                  <span className="text-sm text-gray-400">•</span>
                  <span className="text-sm text-gray-600">{event.attendees} attending</span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {event.title}
                </h3>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {event.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span>{event.date} • {event.time}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span>{event.venue}, {event.location}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {event.tags.slice(0, 3).map((tag, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-indigo-600">
                      INR {event.price}
                    </span>
                    {Number(event.originalPrice) > Number(event.price) && (
                      <span className="text-sm text-gray-500 line-through">
                        INR {event.originalPrice}
                      </span>
                    )}
                  </div>
                  <Link
                    to={`/events/${event.id}`}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <Filter className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search criteria or browse all events
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedLocation('all');
                setPriceRange('all');
              }}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventListings;