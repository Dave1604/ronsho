// Replace stock imagery with authentic Nigerian fashion — DISTINCT per item so
// no two vendors/tailors/products look alike. Sources: Pexels + Unsplash (both
// free commercial license). Run from server/:  node scripts/update-images.mjs
import 'dotenv/config'
import { createClient } from '@supabase/supabase-js'
import ws from 'ws'

const url = process.env.SUPABASE_URL
const key = process.env.SUPABASE_SERVICE_ROLE_KEY
if (!url || !key) { console.error('Missing SUPABASE env'); process.exit(1) }
const supabase = createClient(url, key, { realtime: { transport: ws } })

// --- Verified authentic pools (Pexels photo IDs), reviewed visually ---
const MEN = [37227513,27898171,33624748,29278276,38702757,31485660,20455702,30402282,37810843,34550152,36445251,33624749,36783604,34821105,37283602,36690235,37340989,37331114,35677043,32453023,34698083,6109557,34974189,37283607,35100573,35043795,9310866,8526759,37340988,34821107,37335113,35100570]
const WOMEN = [34214461,29997421,28375903,34747815,37036207,34417794,7616577,15972856,37550056,37616472,32853982,32289598,32093800,37616473,27789249,36986334,32945568,34249446,37550214,38171942,34323418,32200980,34328277,32132064,18250133,35259733,36455561,38600560,20423009,36467265,38051715,25907202,12477588,32853971,34249461,37514997,36455560]
// Face-forward shots for avatars (23 distinct → one per vendor).
const PORTRAIT = [27898171,33624748,31485660,30402282,37810843,34550152,32453023,34974189,37335113,38395864,37616472,32853982,37616473,36986334,38171942,32132064,38600560,20419138,12477588,32853971,34249461,37514997,36455560]
const FABRIC_US = ['1655682614757-a9a33fa45c93','1552710307-537199cd41c0','1655682597128-2b10c079cf83','1578509566163-068acd11b8e7','1655682604476-96976c1917fb','1612353375223-e6acfa31ae71','1731595759642-4c9aa070955d']
const FABRIC_PX = [37011948,18330808]

const px = (id, w = 800, h) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}${h ? `&h=${h}&fit=crop` : ''}`
const us = (id, w = 800) => `https://images.unsplash.com/photo-${id}?w=${w}&auto=format&fit=crop`

// Interleave men/women so portfolios feel mixed.
const PEOPLE = []
for (let i = 0; i < Math.max(MEN.length, WOMEN.length); i++) {
  if (MEN[i] !== undefined) PEOPLE.push(MEN[i])
  if (WOMEN[i] !== undefined) PEOPLE.push(WOMEN[i])
}
const N = PEOPLE.length
const FABRIC = [...FABRIC_US.map((id) => us(id)), ...FABRIC_PX.map((id) => px(id))]
const at = (arr, i) => arr[((i % arr.length) + arr.length) % arr.length]

async function run() {
  // ---- Vendors: unique avatar + unique 3 hero portfolio images each ----
  const { data: vendors } = await supabase.from('vendors').select('id').order('created_at')
  let i = 0
  for (const v of vendors || []) {
    const hero = [PEOPLE[(i * 3) % N], PEOPLE[(i * 3 + 1) % N], PEOPLE[(i * 3 + 2) % N]]
    const extra = [PEOPLE[(i * 3 + 35) % N], PEOPLE[(i * 3 + 36) % N], PEOPLE[(i * 3 + 37) % N]]
    const folio = [...hero, ...extra].map((id) => px(id, 600))
    await supabase.from('vendors').update({
      logo_url: px(at(PORTRAIT, i), 400, 400),
      portfolio_images: folio,
      banner_url: px(hero[0], 1200),
    }).eq('id', v.id)
    i++
  }
  console.log(`Updated ${vendors?.length || 0} vendors (distinct)`)

  // ---- Products: category-matched, distinct within category ----
  const { data: products } = await supabase.from('products').select('id, category').order('created_at')
  const cnt = {}
  for (const p of products || []) {
    const cat = p.category
    const pool = (cat === 'women' || cat === 'kids') ? WOMEN
      : (cat === 'couple') ? PEOPLE
      : (cat === 'men' || cat === 'corporate') ? MEN
      : PEOPLE // discounted / new
    cnt[cat] = (cnt[cat] || 0)
    const k = cnt[cat]
    const imgs = [px(at(pool, k * 2), 800), px(at(pool, k * 2 + 1), 800)]
    cnt[cat] += 1
    await supabase.from('products').update({ images: imgs }).eq('id', p.id)
  }
  console.log(`Updated ${products?.length || 0} products (category-matched)`)

  // ---- Fabrics: texture shots ----
  const { data: fabrics } = await supabase.from('fabrics').select('id').order('created_at')
  let f = 0
  for (const fab of fabrics || []) {
    await supabase.from('fabrics').update({ images: [at(FABRIC, f), at(FABRIC, f + 1)] }).eq('id', fab.id)
    f++
  }
  console.log(`Updated ${fabrics?.length || 0} fabrics`)
  console.log(`Pool: ${N} people, ${PORTRAIT.length} portraits, ${FABRIC.length} fabric.`)
}
run().catch((e) => { console.error(e); process.exit(1) })
