import { Router, Request, Response } from 'express'
import { supabase } from '../lib/supabase'

const router = Router()

// GET /api/tailors
router.get('/', async (req: Request, res: Response) => {
  try {
    const { specialty, location, minRating, sort = 'rating', featured, page = '1', pageSize = '20', q } = req.query

    let query = supabase
      .from('vendors')
      .select(`*, packages(*)`, { count: 'exact' })
      .eq('is_active', true)
      .not('packages', 'is', null)

    if (q && typeof q === 'string') {
      query = query.or(`shop_name.ilike.%${q}%,description.ilike.%${q}%,location.ilike.%${q}%`)
    }
    if (location && typeof location === 'string') {
      query = query.ilike('location', `%${location}%`)
    }
    if (minRating && typeof minRating === 'string') {
      query = query.gte('rating', parseFloat(minRating))
    }
    if (featured === 'true') {
      query = query.eq('featured', true)
    }
    if (specialty && typeof specialty === 'string') {
      query = query.contains('specialties', [specialty])
    }

    switch (sort) {
      case 'price-asc':  query = query.order('price_from', { ascending: true }); break
      case 'price-desc': query = query.order('price_from', { ascending: false }); break
      case 'orders':     query = query.order('orders_completed', { ascending: false }); break
      case 'newest':     query = query.order('created_at', { ascending: false }); break
      default:           query = query.order('rating', { ascending: false })
    }

    const pageNum = parseInt(page as string) || 1
    const pageSizeNum = parseInt(pageSize as string) || 20
    const from = (pageNum - 1) * pageSizeNum
    query = query.range(from, from + pageSizeNum - 1)

    const { data, error, count } = await query
    if (error) throw error

    const formatted = (data || []).filter((v: any) => v.packages && v.packages.length > 0).map(formatTailor)
    res.json({ success: true, data: formatted, total: count || formatted.length, page: pageNum, pageSize: pageSizeNum, totalPages: Math.ceil((count || formatted.length) / pageSizeNum) })
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// GET /api/tailors/:id
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from('vendors')
      .select(`*, packages(*)`)
      .eq('id', req.params.id)
      .eq('is_active', true)
      .single()

    if (error || !data) {
      res.status(404).json({ success: false, message: 'Tailor not found' })
      return
    }

    res.json({ success: true, data: formatTailor(data) })
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message })
  }
})

function formatTailor(v: any) {
  return {
    id: v.id,
    name: v.shop_name,
    location: v.location,
    bio: v.description || '',
    specialties: v.specialties || [],
    portfolioImages: v.portfolio_images || [],
    logoUrl: v.logo_url,
    rating: parseFloat(v.rating) || 0,
    reviewCount: v.review_count || 0,
    ordersCompleted: v.orders_completed || 0,
    responseTime: v.response_time,
    deliveryDays: v.delivery_days_range,
    languages: v.languages || ['English'],
    memberSince: v.member_since || '',
    verified: v.verified,
    featured: v.featured,
    priceFrom: v.price_from || 0,
    packages: (v.packages || []).map((p: any) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      deliveryDays: p.delivery_days,
      features: p.features || [],
    })),
  }
}

export default router
