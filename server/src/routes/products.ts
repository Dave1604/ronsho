import { Router, Request, Response } from 'express'
import { mockProducts } from '../lib/mockData'
import { Product } from '../types'

const router = Router()

// GET /api/products
// Query params: category, style, fabric, color, minPrice, maxPrice, sort, page, pageSize
router.get('/', (req: Request, res: Response) => {
  const {
    category,
    style,
    fabric,
    color,
    minPrice,
    maxPrice,
    sort = 'relevance',
    page = '1',
    pageSize = '20',
    q,
  } = req.query

  let results: Product[] = [...mockProducts]

  // Text search
  if (q && typeof q === 'string') {
    const lower = q.toLowerCase()
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.style?.toLowerCase().includes(lower) ||
        p.fabric?.toLowerCase().includes(lower) ||
        p.vendorName.toLowerCase().includes(lower)
    )
  }

  // Category filter
  if (category && typeof category === 'string') {
    results = results.filter((p) => p.category === category)
  }

  // Style filter
  if (style && typeof style === 'string') {
    results = results.filter((p) => p.style?.toLowerCase() === style.toLowerCase())
  }

  // Fabric filter
  if (fabric && typeof fabric === 'string') {
    results = results.filter((p) => p.fabric?.toLowerCase() === fabric.toLowerCase())
  }

  // Color filter (simple: check if any color hex matches or is similar)
  if (color && typeof color === 'string') {
    results = results.filter((p) => p.colors.some((c) => c.toLowerCase().includes(color.toLowerCase())))
  }

  // Price filters
  if (minPrice && typeof minPrice === 'string') {
    const min = parseFloat(minPrice)
    if (!isNaN(min)) results = results.filter((p) => p.price >= min)
  }
  if (maxPrice && typeof maxPrice === 'string') {
    const max = parseFloat(maxPrice)
    if (!isNaN(max)) results = results.filter((p) => p.price <= max)
  }

  // Sort
  switch (sort) {
    case 'price-asc':
      results.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      results.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      results.sort((a, b) => b.rating - a.rating)
      break
    case 'newest':
      results = results.filter((p) => p.tags.includes('New')).concat(results.filter((p) => !p.tags.includes('New')))
      break
    case 'discount':
      results.sort((a, b) => {
        const discA = a.originalPrice ? ((a.originalPrice - a.price) / a.originalPrice) : 0
        const discB = b.originalPrice ? ((b.originalPrice - b.price) / b.originalPrice) : 0
        return discB - discA
      })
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

// GET /api/products/:id
router.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params
  const product = mockProducts.find((p) => p.id === id)

  if (!product) {
    res.status(404).json({ success: false, message: 'Product not found' })
    return
  }

  res.json({ success: true, data: product })
})

export default router
