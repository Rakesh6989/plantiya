import React, { useState } from 'react';
import { Heart, Star, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';

const DetailedProductCard = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Sample product data - you can replace this with your API response
  const product = {
    id: 1,
    name: "boAt Rockerz 518",
    subtitle: "On-Ear Wireless Headphones",
    brand: "boAt",
    model: "boAt Rockerz 518",
    genericName: "Headphones",
    headphoneType: "On Ear",
    connectivity: "Wireless",
    microphone: "Yes",
    rating: 4,
    totalRatings: 1321,
    currentPrice: 1299,
    originalPrice: 3990,
    discount: 67,
    savings: 2691,
    inStock: true,
    images: [
      "/api/placeholder/400/400",
      "/api/placeholder/400/400",
      "/api/placeholder/400/400",
      "/api/placeholder/400/400"
    ],
    features: [
      "40mm Dynamic Drivers",
      "Bluetooth v5.0",
      "20 Hours Playback",
      "Super Extra Bass",
      "IPX4 Water Resistance",
      "Built-in Mic with Voice Assistant"
    ],
    specifications: {
      brand: "boAt",
      model: "boAt Rockerz 518",
      genericName: "Headphones",
      headphoneType: "On Ear",
      connectivity: "Wireless",
      microphone: "Yes",
      batteryLife: "20 Hours",
      chargingTime: "2 Hours",
      bluetooth: "v5.0",
      drivers: "40mm",
      frequency: "20Hz - 20KHz",
      impedance: "32 Ohm",
      weight: "220g"
    },
    reviews: [
      {
        id: 1,
        user: "Rahul S.",
        rating: 5,
        comment: "Excellent sound quality and battery life. Worth every penny!",
        date: "2 days ago"
      },
      {
        id: 2,
        user: "Priya M.",
        rating: 4,
        comment: "Good bass and comfortable to wear for long hours.",
        date: "1 week ago"
      }
    ]
  };

  const renderStars = (rating, size = "w-4 h-4") => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`${size} ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}`}
      />
    ));
  };

  const TabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Key Features</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-300">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Description</h3>
              <p className="text-gray-300 leading-relaxed">
                Experience superior audio quality with the boAt Rockerz 518. These wireless on-ear headphones 
                deliver powerful bass and crystal-clear sound with 40mm dynamic drivers. With Bluetooth v5.0 
                connectivity and up to 20 hours of playback time, they're perfect for music lovers on the go.
              </p>
            </div>
          </div>
        );
      
      case 'specifications':
        return (
          <div className="space-y-4">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex justify-between py-3 border-b border-gray-700">
                <span className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                <span className="text-white font-medium">{value}</span>
              </div>
            ))}
          </div>
        );
      
      case 'reviews':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-3xl font-bold text-white">{product.rating}.0</div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {renderStars(product.rating)}
                </div>
                <div className="text-gray-400 text-sm">{product.totalRatings} reviews</div>
              </div>
            </div>
            
            <div className="space-y-4">
              {product.reviews.map((review) => (
                <div key={review.id} className="border border-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {review.user.charAt(0)}
                      </div>
                      <span className="text-white font-medium">{review.user}</span>
                    </div>
                    <span className="text-gray-400 text-sm">{review.date}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {renderStars(review.rating, "w-3 h-3")}
                  </div>
                  <p className="text-gray-300">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Button */}
        <button className="flex items-center text-gray-400 hover:text-white mb-6 transition-colors">
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back to Products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Image Section */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative bg-gray-900 rounded-lg overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 lg:h-[500px] object-contain"
              />
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black bg-opacity-50 hover:bg-opacity-70 transition-colors"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-white'}`} />
              </button>
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? 'border-red-500' : 'border-gray-700'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-contain bg-gray-900"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info Section */}
          <div className="space-y-6">
            {/* Title and Rating */}
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">{product.name}</h1>
              <p className="text-gray-400 text-lg mb-4">{product.subtitle}</p>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-gray-400">| {product.totalRatings} Ratings</span>
              </div>
            </div>

            {/* Price Section */}
            <div className="space-y-2">
              <div className="flex items-center gap-4">
                <span className="text-3xl lg:text-4xl font-bold text-white">₹{product.currentPrice.toLocaleString()}</span>
                <span className="text-xl text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
              </div>
              <p className="text-green-400 font-medium">
                You save ₹{product.savings.toLocaleString()} ({product.discount}%)
              </p>
              <p className="text-gray-400 text-sm">(Inclusive of all taxes)</p>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className={`font-medium ${product.inStock ? 'text-green-400' : 'text-red-400'}`}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Offers */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-white">Offers and Discounts</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="border border-gray-700 rounded-lg p-3 text-center text-sm">
                  No Cost EMI on Credit Card
                </div>
                <div className="border border-gray-700 rounded-lg p-3 text-center text-sm">
                  Pay Later & Avail Cashback
                </div>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 rounded-lg transition-colors flex items-center justify-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="border-t border-gray-700 pt-8">
          {/* Tab Headers */}
          <div className="flex gap-8 mb-6 border-b border-gray-700">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'specifications', label: 'Specifications' },
              { id: 'reviews', label: 'Reviews' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 px-1 font-medium transition-colors relative ${
                  activeTab === tab.id ? 'text-red-500' : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"></div>
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[300px]">
            <TabContent />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedProductCard;