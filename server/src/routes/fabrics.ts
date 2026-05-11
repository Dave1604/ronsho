import { Router, Request, Response } from 'express'
import { mockFabrics } from '../lib/mockData'
import { Fabric } from '../types'

const router = Router()

// GET /api/fabrics
// Query params: material, gender, occasion, sort, inStock, page, pageSize
router.get('/', (req: Request, res: Response) => {
  const {
    material,
    gender,
    occasion,
    sort = 'featured',
    inStock,
    featured,
    page = '1',
    pageSize = '20',
    q,
  } = req.query

  let results: Fabric[] = [...mockFabrics]

  // Text search
  if (q && typeof q === 'string') {
    const lower = q.toLowerCase()
    results = results.filter(
      (f) =>
        f.name.toLowerCase().includes(lower) ||
        f.material.toLowerCase().includes(lower) ||
        f.vendorName.toLowerCase().includes(lower)
    )
  }

  // Material filter
  if (material && typeof material === 'string') {
    results = results.filter((f) => f.material.toLowerCase() === material.toLowerCase())
  }

  // Gender filter
  if (gender && typeof gender === 'string') {
    results = results.filter((f) => f.gender === gender || f.gender === 'unisex')
  }

  // Occasion filter
  if (occasion && typeof occasion === 'string') {
    const lower = occasion.toLowerCase()
    results = results.filter((f) =>
      f.occasions.some((o) => o.toLowerCase().includes(lower))
    )
  }

  // In stock filter
  if (inStock === 'true') {
    results = results.filter((f) => f.inStock === true)
  }

  // Featured filter
  if (featured === 'true') {
    results = results.filter((f) => f.featured === true)
  }

  // Sort
  switch (sort) {
    case 'price-asc':
      results.sort((a, b) => a.pricePerYard - b.pricePerYard)
      break
    case 'price-desc':
      results.sort((a, b) => b.pricePerYard - a.pricePerYard)
      break
    case 'featured':
      results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
      break
    case 'name':
      results.sort((a, b) => a.name.localeCompare(b.name))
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

// GET /api/fabrics/:id
router.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params
  const fabric = mockFabrics.find((f) => f.id === id)

  if (!fabric) {
    res.status(404).json({ success: false, message: 'Fabric not found' })
    return
  }

  res.json({ success: true, data: fabric })
})

export default router
