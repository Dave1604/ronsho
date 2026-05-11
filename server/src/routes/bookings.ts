import { Router, Request, Response } from 'express'
import { Booking, CreateBookingRequest } from '../types'
import { mockTailors } from '../lib/mockData'

const router = Router()

// In-memory bookings store (replace with Supabase in production)
const bookingsStore: Booking[] = []

// POST /api/bookings
router.post('/', (req: Request, res: Response) => {
  const body = req.body as CreateBookingRequest

  // Validate required fields
  const requiredFields: (keyof CreateBookingRequest)[] = [
    'userId',
    'tailorId',
    'style',
    'deliveryDate',
    'packageId',
  ]

  const missingFields = requiredFields.filter((field) => !body[field])
  if (missingFields.length > 0) {
    res.status(400).json({
      success: false,
      message: `Missing required fields: ${missingFields.join(', ')}`,
    })
    return
  }

  // Validate tailor exists
  const tailor = mockTailors.find((t) => t.id === body.tailorId)
  if (!tailor) {
    res.status(404).json({ success: false, message: 'Tailor not found' })
    return
  }

  // Find package
  const pkg = tailor.packages.find((p) => p.id === body.packageId)
  if (!pkg) {
    res.status(404).json({ success: false, message: 'Package not found for this tailor' })
    return
  }

  // Validate delivery date
  const deliveryDate = new Date(body.deliveryDate)
  const minDeliveryDate = new Date()
  minDeliveryDate.setDate(minDeliveryDate.getDate() + pkg.deliveryDays)

  if (deliveryDate < minDeliveryDate) {
    res.status(400).json({
      success: false,
      message: `Delivery date must be at least ${pkg.deliveryDays} days from now for the ${pkg.name} package`,
    })
    return
  }

  // Create booking
  const booking: Booking = {
    id: `booking_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    userId: body.userId,
    tailorId: body.tailorId,
    style: body.style,
    fabricPreference: body.fabricPreference || '',
    deliveryDate: body.deliveryDate,
    notes: body.notes || '',
    packageId: body.packageId,
    status: 'pending',
    totalAmount: pkg.price,
    createdAt: new Date().toISOString(),
  }

  bookingsStore.push(booking)

  res.status(201).json({
    success: true,
    data: booking,
    message: 'Booking created successfully',
  })
})

// GET /api/bookings/:userId
router.get('/:userId', (req: Request, res: Response) => {
  const { userId } = req.params
  const {
    status,
    page = '1',
    pageSize = '10',
  } = req.query

  let userBookings = bookingsStore.filter((b) => b.userId === userId)

  // Filter by status
  if (status && typeof status === 'string') {
    userBookings = userBookings.filter((b) => b.status === status)
  }

  // Sort by most recent
  userBookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  // Pagination
  const pageNum = parseInt(page as string) || 1
  const pageSizeNum = parseInt(pageSize as string) || 10
  const start = (pageNum - 1) * pageSizeNum
  const paginated = userBookings.slice(start, start + pageSizeNum)

  // Enrich with tailor info
  const enriched = paginated.map((booking) => {
    const tailor = mockTailors.find((t) => t.id === booking.tailorId)
    const pkg = tailor?.packages.find((p) => p.id === booking.packageId)
    return {
      ...booking,
      tailorName: tailor?.name || 'Unknown',
      tailorLogo: tailor?.logoUrl,
      packageName: pkg?.name || 'Unknown',
    }
  })

  res.json({
    success: true,
    data: enriched,
    total: userBookings.length,
    page: pageNum,
    pageSize: pageSizeNum,
    totalPages: Math.ceil(userBookings.length / pageSizeNum),
  })
})

// PATCH /api/bookings/:bookingId/status
router.patch('/:bookingId/status', (req: Request, res: Response) => {
  const { bookingId } = req.params
  const { status } = req.body

  const validStatuses = ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled']
  if (!validStatuses.includes(status)) {
    res.status(400).json({
      success: false,
      message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
    })
    return
  }

  const bookingIndex = bookingsStore.findIndex((b) => b.id === bookingId)
  if (bookingIndex === -1) {
    res.status(404).json({ success: false, message: 'Booking not found' })
    return
  }

  bookingsStore[bookingIndex].status = status as Booking['status']

  res.json({
    success: true,
    data: bookingsStore[bookingIndex],
    message: 'Booking status updated',
  })
})

export default router
