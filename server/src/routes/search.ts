import { Router, Request, Response } from 'express'
import { mockProducts, mockTailors, mockFabrics } from '../lib/mockData'

const router = Router()

// GET /api/search
// Query params: q, date, color, type (products|tailors|fabrics|all)
router.get('/', (req: Request, res: Response) => {
  const { q, date, color, type = 'all' } = req.query

  if (!q || typeof q !== 'string' || q.trim() === '') {
    res.status(400).json({
      success: false,
      message: 'Search query parameter "q" is required',
    })
    return
  }

  const lower = q.toLowerCase()

  const results: {
    products?: typeof mockProducts
    tailors?: typeof mockTailors
    fabrics?: typeof mockFabrics
    total: number
  } = { total: 0 }

  // Search products
  if (type === 'all' || type === 'products') {
    let productResults = mockProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.style?.toLowerCase().includes(lower) ||
        p.fabric?.toLowerCase().includes(lower) ||
        p.category.toLowerCase().includes(lower) ||
        p.vendorName.toLowerCase().includes(lower)
    )

    // Color filter for products
    if (color && typeof color === 'string') {
      productResults = productResults.filter((p) =>
        p.colors.some((c) => c.toLowerCase().includes(color.toLowerCase()))
      )
    }

    results.products = productResults
    results.total += productResults.length
  }

  // Search tailors
  if (type === 'all' || type === 'tailors') {
    const tailorResults = mockTailors.filter(
      (t) =>
        t.name.toLowerCase().includes(lower) ||
        t.location.toLowerCase().includes(lower) ||
        t.specialties.some((s) => s.toLowerCase().includes(lower)) ||
        t.bio.toLowerCase().includes(lower)
    )
    results.tailors = tailorResults
    results.total += tailorResults.length
  }

  // Search fabrics
  if (type === 'all' || type === 'fabrics') {
    const fabricResults = mockFabrics.filter(
      (f) =>
        f.name.toLowerCase().includes(lower) ||
        f.material.toLowerCase().includes(lower) ||
        f.vendorName.toLowerCase().includes(lower)
    )
    results.fabrics = fabricResults
    results.total += fabricResults.length
  }

  // Include search metadata
  const searchMeta = {
    query: q,
    date: date || null,
    color: color || null,
    type,
    timestamp: new Date().toISOString(),
  }

  res.json({
    success: true,
    data: results,
    meta: searchMeta,
  })
})

export default router
