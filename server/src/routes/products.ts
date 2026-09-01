import { Router, Request, Response } from 'express'
import { supabase } from '../lib/supabase'

const router = Router()

// GET /api/products
router.get('/', async (req: Request, res: Response) => {
  try {
    const { category, style, fabric, color, minPrice, maxPrice, sort = 'relevance', page = '1', pageSize = '20', q } = req.query

    let query = supabase
      .from('products')
      .select(`*, vendors!products_vendor_id_fkey(shop_name, logo_url)`, { count: 'exact' })
      .eq('is_active', true)

    if (q && typeof q === 'string') {
      query = query.or(`name.ilike.%${q}%,style.ilike.%${q}%,fabric.ilike.%${q}%`)
    }
    if (category && typeof category === 'string') {
      query = query.eq('category', category)
    }
    if (style && typeof style === 'string') {
      query = query.ilike('style', style)
    }
    if (fabric && typeof fabric === 'string') {
      query = query.ilike('fabric', fabric)
    }
    if (minPrice) query = query.gte('price', parseInt(minPrice as string))
    if (maxPrice) query = query.lte('price', parseInt(maxPrice as string))
    if (color && typeof color === 'string') {
      query = query.contains('colors', [color])
    }

    switch (sort) {
      case 'price-asc':  query = query.order('price', { ascending: true }); break
      case 'price-desc': query = query.order('price', { ascending: false }); break
      case 'rating':     query = query.order('rating', { ascending: false }); break
      case 'newest':     query = query.order('created_at', { ascending: false }); break
      default:           query = query.order('rating', { ascending: false })
    }

    const pageNum = parseInt(page as string) || 1
    const pageSizeNum = parseInt(pageSize as string) || 20
    const from = (pageNum - 1) * pageSizeNum
    query = query.range(from, from + pageSizeNum - 1)

    const { data, error, count } = await query
    if (error) throw error

    res.json({ success: true, data: (data || []).map(formatProduct), total: count || 0, page: pageNum, pageSize: pageSizeNum, totalPages: Math.ceil((count || 0) / pageSizeNum) })
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// GET /api/products/:id
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select(`*, vendors!products_vendor_id_fkey(shop_name, logo_url)`)
      .eq('id', req.params.id)
      .eq('is_active', true)
      .single()

    if (error || !data) {
      res.status(404).json({ success: false, message: 'Product not found' })
      return
    }

    res.json({ success: true, data: formatProduct(data) })
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message })
  }
})

function formatProduct(p: any) {
  return {
    id: p.id,
    name: p.name,
    price: p.price,
    originalPrice: p.original_price,
    images: p.images || [],
    category: p.category,
    style: p.style,
    fabric: p.fabric,
    colors: p.colors || [],
    vendorId: p.vendor_id,
    vendorName: p.vendors?.shop_name || '',
    vendorLogo: p.vendors?.logo_url,
    rating: parseFloat(p.rating) || 0,
    reviewCount: p.review_count || 0,
    deliveryDays: p.delivery_days,
    tags: p.tags || [],
  }
}

export default router
