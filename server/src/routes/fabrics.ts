import { Router, Request, Response } from 'express'
import { supabase } from '../lib/supabase'

const router = Router()

// GET /api/fabrics
router.get('/', async (req: Request, res: Response) => {
  try {
    const { material, gender, occasion, sort = 'featured', inStock, featured, page = '1', pageSize = '20', q } = req.query

    let query = supabase
      .from('fabrics')
      .select(`*, vendors!fabrics_vendor_id_fkey(shop_name)`, { count: 'exact' })
      .eq('is_active', true)

    if (q && typeof q === 'string') {
      query = query.or(`name.ilike.%${q}%,material.ilike.%${q}%`)
    }
    if (material && typeof material === 'string') {
      query = query.ilike('material', material)
    }
    if (gender && typeof gender === 'string') {
      query = query.or(`gender.eq.${gender},gender.eq.unisex`)
    }
    if (occasion && typeof occasion === 'string') {
      query = query.contains('occasions', [occasion])
    }
    if (inStock === 'true') {
      query = query.eq('in_stock', true)
    }
    if (featured === 'true') {
      query = query.eq('featured', true)
    }

    switch (sort) {
      case 'price-asc':  query = query.order('price_per_yard', { ascending: true }); break
      case 'price-desc': query = query.order('price_per_yard', { ascending: false }); break
      case 'name':       query = query.order('name', { ascending: true }); break
      default:           query = query.order('featured', { ascending: false }).order('name', { ascending: true })
    }

    const pageNum = parseInt(page as string) || 1
    const pageSizeNum = parseInt(pageSize as string) || 20
    const from = (pageNum - 1) * pageSizeNum
    query = query.range(from, from + pageSizeNum - 1)

    const { data, error, count } = await query
    if (error) throw error

    const formatted = (data || []).map(formatFabric)
    res.json({ success: true, data: formatted, total: count || 0, page: pageNum, pageSize: pageSizeNum, totalPages: Math.ceil((count || 0) / pageSizeNum) })
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// GET /api/fabrics/:id
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from('fabrics')
      .select(`*, vendors!fabrics_vendor_id_fkey(shop_name)`)
      .eq('id', req.params.id)
      .eq('is_active', true)
      .single()

    if (error || !data) {
      res.status(404).json({ success: false, message: 'Fabric not found' })
      return
    }

    res.json({ success: true, data: formatFabric(data) })
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message })
  }
})

function formatFabric(f: any) {
  return {
    id: f.id,
    name: f.name,
    material: f.material,
    pricePerYard: f.price_per_yard,
    vendorId: f.vendor_id,
    vendorName: f.vendors?.shop_name || '',
    colors: f.colors || [],
    images: f.images || [],
    gender: f.gender,
    occasions: f.occasions || [],
    inStock: f.in_stock,
    tags: f.tags || [],
    featured: f.featured,
  }
}

export default router
