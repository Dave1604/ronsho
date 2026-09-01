import { Router, Request, Response } from 'express'
import { supabase } from '../lib/supabase'

const router = Router()

// GET /api/search?q=...&type=all|products|tailors|fabrics
router.get('/', async (req: Request, res: Response) => {
  try {
    const { q, color, type = 'all' } = req.query

    if (!q || typeof q !== 'string' || q.trim() === '') {
      res.status(400).json({ success: false, message: 'Search query parameter "q" is required' })
      return
    }

    const results: Record<string, any[]> = {}
    let total = 0

    if (type === 'all' || type === 'products') {
      let query = supabase
        .from('products')
        .select(`*, vendors!products_vendor_id_fkey(shop_name, logo_url)`)
        .eq('is_active', true)
        .or(`name.ilike.%${q}%,style.ilike.%${q}%,fabric.ilike.%${q}%`)
        .limit(20)

      if (color && typeof color === 'string') {
        query = query.contains('colors', [color])
      }

      const { data } = await query
      results.products = (data || []).map((p: any) => ({
        id: p.id, name: p.name, price: p.price, originalPrice: p.original_price,
        images: p.images || [], category: p.category, style: p.style, fabric: p.fabric,
        colors: p.colors || [], vendorId: p.vendor_id, vendorName: p.vendors?.shop_name || '',
        vendorLogo: p.vendors?.logo_url, rating: parseFloat(p.rating) || 0,
        reviewCount: p.review_count || 0, deliveryDays: p.delivery_days, tags: p.tags || [],
      }))
      total += results.products.length
    }

    if (type === 'all' || type === 'tailors') {
      const { data } = await supabase
        .from('vendors')
        .select(`*, packages(*)`)
        .eq('is_active', true)
        .or(`shop_name.ilike.%${q}%,description.ilike.%${q}%,location.ilike.%${q}%`)
        .limit(20)

      results.tailors = (data || [])
        .filter((v: any) => v.packages && v.packages.length > 0)
        .map((v: any) => ({
          id: v.id, name: v.shop_name, location: v.location, bio: v.description || '',
          specialties: v.specialties || [], portfolioImages: v.portfolio_images || [],
          logoUrl: v.logo_url, rating: parseFloat(v.rating) || 0, reviewCount: v.review_count || 0,
          ordersCompleted: v.orders_completed || 0, responseTime: v.response_time,
          deliveryDays: v.delivery_days_range, languages: v.languages || ['English'],
          memberSince: v.member_since || '', verified: v.verified, featured: v.featured,
          priceFrom: v.price_from || 0,
          packages: (v.packages || []).map((p: any) => ({ id: p.id, name: p.name, price: p.price, deliveryDays: p.delivery_days, features: p.features || [] })),
        }))
      total += results.tailors.length
    }

    if (type === 'all' || type === 'fabrics') {
      const { data } = await supabase
        .from('fabrics')
        .select(`*, vendors!fabrics_vendor_id_fkey(shop_name)`)
        .eq('is_active', true)
        .or(`name.ilike.%${q}%,material.ilike.%${q}%`)
        .limit(20)

      results.fabrics = (data || []).map((f: any) => ({
        id: f.id, name: f.name, material: f.material, pricePerYard: f.price_per_yard,
        vendorId: f.vendor_id, vendorName: f.vendors?.shop_name || '',
        colors: f.colors || [], images: f.images || [], gender: f.gender,
        occasions: f.occasions || [], inStock: f.in_stock, tags: f.tags || [], featured: f.featured,
      }))
      total += results.fabrics.length
    }

    res.json({ success: true, data: { ...results, total }, meta: { query: q, color: color || null, type, timestamp: new Date().toISOString() } })
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message })
  }
})

export default router
