export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  images: string[]
  category: 'men' | 'women' | 'kids' | 'couple' | 'corporate' | 'discounted' | 'new'
  style?: string
  fabric?: string
  colors: string[]
  vendorId: string
  vendorName: string
  vendorLogo?: string
  rating: number
  reviewCount: number
  deliveryDays: string
  tags: ('New' | 'Sale' | 'Top Rated' | 'Featured')[]
}

export interface Tailor {
  id: string
  name: string
  location: string
  bio: string
  specialties: string[]
  portfolioImages: string[]
  logoUrl?: string
  rating: number
  reviewCount: number
  ordersCompleted: number
  responseTime: string
  deliveryDays: string
  languages: string[]
  memberSince: string
  verified: boolean
  packages: Package[]
  priceFrom: number
  featured?: boolean
}

export interface Package {
  id: string
  name: 'Basic' | 'Premium' | 'Luxury'
  price: number
  deliveryDays: number
  features: string[]
}

export interface Fabric {
  id: string
  name: string
  material: string
  pricePerYard: number
  vendorId: string
  vendorName: string
  colors: string[]
  images: string[]
  gender: 'men' | 'women' | 'unisex'
  occasions: string[]
  inStock: boolean
  tags: string[]
  featured?: boolean
}

export interface Review {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  comment: string
  images?: string[]
  createdAt: string
}

export interface Booking {
  id: string
  userId: string
  tailorId: string
  style: string
  fabricPreference: string
  deliveryDate: string
  notes: string
  packageId: string
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
  totalAmount: number
  createdAt: string
}

// API Request/Response types
export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number
  page: number
  pageSize: number
}

export interface CreateBookingRequest {
  userId: string
  tailorId: string
  style: string
  fabricPreference: string
  deliveryDate: string
  notes: string
  packageId: string
}

export interface CreateOrderRequest {
  userId?: string
  items: { productId: string; quantity: number }[]
  deliveryMethod: string
  paymentMethod: string
  customer: {
    fullName: string
    phone: string
    email: string
    address: string
    city: string
    state: string
  }
}
