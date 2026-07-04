// Nigerian (Rivers State) specific mock data for the Chowlet prototype

export const restaurants = [
  {
    id: 1,
    name: "Iya Eba (GRA Phase 2)",
    rating: 4.8,
    deliveryFee: 1500,
    deliveryTime: "30-45 min",
    category: "Local Cuisine",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=600&auto=format&fit=crop",
    menu: [
      { id: 101, name: "Amala & Ewedu with Assorted Meat", price: 4500, description: "Hot Amala with ewedu, gbegiri, and 3 pieces of assorted meat." },
      { id: 102, name: "Pounded Yam & Egusi Soup", price: 5000, description: "Smooth pounded yam with rich egusi soup and goat meat." },
      { id: 103, name: "Jollof Rice Combo", price: 3500, description: "Party jollof rice with fried plantain and a quarter chicken." },
    ]
  },
  {
    id: 2,
    name: "Chicken Republic Mock",
    rating: 4.5,
    deliveryFee: 1000,
    deliveryTime: "20-30 min",
    category: "Fast Food",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop",
    menu: [
      { id: 201, name: "Refuel Max Meal", price: 3200, description: "Fried rice, spicy fried chicken, and a pet drink." },
      { id: 202, name: "Spicy Fried Chicken (3pcs)", price: 4000, description: "Three pieces of our signature spicy fried chicken." },
    ]
  },
  {
    id: 3,
    name: "The Place Restaurant",
    rating: 4.7,
    deliveryFee: 1200,
    deliveryTime: "35-50 min",
    category: "African/Continental",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop",
    menu: [
      { id: 301, name: "Special Fried Rice", price: 2800, description: "Special fried rice loaded with veggies and liver chunks." },
      { id: 302, name: "Asun (Spicy Grilled Goat Meat)", price: 5500, description: "Very spicy grilled goat meat tossed in peppers." },
    ]
  }
];

export const riderJobs = [
  {
    id: "JOB-9021",
    restaurantName: "Iya Eba (GRA Phase 2)",
    pickupAddress: "14 Peter Odili Road, Trans Amadi",
    dropoffAddress: "Block 10, RSU Campus",
    distanceStr: "4.2 km",
    estTime: "18 mins",
    // Full Pay Breakdown (The transparency feature)
    payBreakdown: {
      baseFare: 1200,
      distancePay: 800,
      timePay: 400,
      surge: 500, // Peak hour or rain surge
      totalPayout: 2900,
    },
    safetyAreaStatus: "Safe Zone", // Green, Yellow, Red
  },
  {
    id: "JOB-9022",
    restaurantName: "Chicken Republic Mock",
    pickupAddress: "Ada George Road",
    dropoffAddress: "Aba Road",
    distanceStr: "1.5 km",
    estTime: "8 mins",
    payBreakdown: {
      baseFare: 1000,
      distancePay: 300,
      timePay: 200,
      surge: 0,
      totalPayout: 1500,
    },
    safetyAreaStatus: "Safe Zone",
  }
];

export const riderEarnings = {
  today: 18500,
  thisWeek: 94000,
  guaranteedMinimum: 15000, // Show riders they have a safety net
  completedTrips: 8,
  rating: 4.9,
};

export const restaurantOrders = [
  {
    id: "ORD-5501",
    customerName: "Toluwani A.",
    items: [
      { name: "Amala & Ewedu with Assorted Meat", qty: 2 },
      { name: "Extra Plantain", qty: 1 }
    ],
    total: 9500,
    status: "New", // New, Preparing, Ready
    time: "2 mins ago"
  },
  {
    id: "ORD-5502",
    customerName: "Chinedu M.",
    items: [
      { name: "Pounded Yam & Egusi Soup", qty: 1 }
    ],
    total: 5000,
    status: "Preparing",
    time: "15 mins ago"
  }
];

// Admin Platform Data
export const adminStats = {
  totalGMV: 4500000, // Total value of food sold (₦)
  platformRevenue: 675000, // Chowlet's cut (15% commission)
  activeRiders: 142,
  activeCustomers: 890,
  liveOrders: 34,
  weeklyGrowth: "+12.5%",
};

export const adminRiders = [
  { id: "R-001", name: "Samuel O.", status: "Active", rating: 4.9, earnings: 94000, issues: 0 },
  { id: "R-002", name: "Kazeem A.", status: "Pending", rating: 0, earnings: 0, issues: 0 },
  { id: "R-003", name: "Chuks I.", status: "Suspended", rating: 3.2, earnings: 15000, issues: 3 },
];

export const adminRecentActivity = [
  { id: 1, action: "Payout Processed", detail: "₦1.2M sent to 45 riders", time: "10 mins ago", type: "financial" },
  { id: 2, action: "New Rider Applied", detail: "Kazeem A. submitted documents", time: "1 hour ago", type: "user" },
  { id: 3, action: "Dispute Raised", detail: "Order ORD-5501 marked as missing", time: "2 hours ago", type: "alert" },
];

export const adminVendors = [
  { id: "V-01", name: "Iya Eba (Port Harcourt)", status: "Active", commission: "15%", totalOrders: 1420 },
  { id: "V-02", name: "Chicken Republic Mock", status: "Active", commission: "12%", totalOrders: 3500 },
  { id: "V-03", name: "The Place Restaurant", status: "Inactive", commission: "15%", totalOrders: 890 },
];

export const adminDisputes = [
  { id: "D-991", orderId: "ORD-5501", customer: "Toluwani A.", rider: "Samuel O.", reason: "Missing Item", status: "Open", date: "Today, 1:45 PM" },
  { id: "D-992", orderId: "ORD-5322", customer: "Chinedu M.", rider: "Chuks I.", reason: "Never Delivered", status: "Resolved", date: "Yesterday" },
];

export const adminCustomers = [
  { id: "C-001", name: "Toluwani A.", email: "toluwani@example.com", totalOrders: 42, ltv: 350000, status: "Active" },
  { id: "C-002", name: "Amaka J.", email: "amaka.j@example.com", totalOrders: 18, ltv: 125000, status: "Active" },
  { id: "C-003", name: "Chinedu M.", email: "chinedum99@example.com", totalOrders: 5, ltv: 22000, status: "Active" },
  { id: "C-004", name: "David E.", email: "davide@example.com", totalOrders: 0, ltv: 0, status: "Suspended" },
];
