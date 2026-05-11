import { Router, Request, Response } from 'express'
import { mockTailors } from '../lib/mockData'
import { Tailor } from '../types'

const router = Router()

// GET /api/tailors
// Query params: specialty, location, minRating, sort, featured, page, pageSize
router.get('/', (req: Request, res: Response) => {
  const {
    specialty,
    location,
    minRating,
    sort = 'rating',
    featured,
    page = '1',
    pageSize = '20',
    q,
  } = req.query

  let results: Tailor[] = [...mockTailors]

  // Text search
  if (q && typeof q === 'string') {
    const lower = q.toLowerCase()
    results = results.filter(
      (t) =>
        t.name.toLowerCase().includes(lower) ||
        t.location.toLowerCase().includes(lower) ||
        t.specialties.some((s) => s.toLowerCase().includes(lower)) ||
        t.bio.toLowerCase().includes(lower)
    )
  }

  // Specialty filter
  if (specialty && typeof specialty === 'string') {
    const lower = specialty.toLowerCase()
    results = results.filter((t) =>
      t.specialties.some((s) => s.toLowerCase().includes(lower))
    )
  }

  // Location filter
  if (location && typeof location === 'string') {
    const lower = location.toLowerCase()
    results = results.filter((t) => t.location.toLowerCase().includes(lower))
  }

  // Min rating filter
  if (minRating && typeof minRating === 'string') {
    const min = parseFloat(minRating)
    if (!isNaN(min)) results = results.filter((t) => t.rating >= min)
  }

  // Featured filter
  if (featured === 'true') {
    results = results.filter((t) => t.featured === true)
  }

  // Sort
  switch (sort) {
    case 'rating':
      results.sort((a, b) => b.rating - a.rating)
      break
    case 'price-asc':
      results.sort((a, b) => a.priceFrom - b.priceFrom)
      break
    case 'price-desc':
      results.sort((a, b) => b.priceFrom - a.priceFrom)
      break
    case 'orders':
      results.sort((a, b) => b.ordersCompleted - a.ordersCompleted)
      break
    case 'newest':
      results.sort((a, b) => parseInt(b.memberSince) - parseInt(a.memberSince))
      break
  }

  // Pagination
  const pageNum = parseInt(page as string) || 1
  const pageSizeNum = parseInt(pageSize as string) || 20
  const start = (pageNum - 1) * pageSizeNum
  const paginated = results.slice(start, start + pageSizeNum)

  res.json({
    success: true,
    data: paginated,
    total: results.length,
    page: pageNum,
    pageSize: pageSizeNum,
    totalPages: Math.ceil(results.length / pageSizeNum),
  })
})

// GET /api/tailors/:id
router.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params
  const tailor = mockTailors.find((t) => t.id === id)

  if (!tailor) {
    res.status(404).json({ success: false, message: 'Tailor not found' })
    return
  }

  res.json({ success: true, data: tailor })
})

export default router
