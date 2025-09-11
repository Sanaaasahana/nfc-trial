import { neon } from "@neondatabase/serverless"

export interface Store {
  id: number
  store_id: string
  email: string
  status: "pending" | "approved" | "denied"
  created_at: string
  approved_at?: string
}

export interface Product {
  id: number
  store_id: string
  name: string
  stock: number
  price: number
}

export interface Customer {
  id: number
  store_id: string
  name: string
  phone: string
}

export interface Purchase {
  id: number
  store_id: string
  customer_id: number
  customer_name: string
  product_name: string
  quantity: number
  total_amount: number
  purchase_date: string
}

function getSql() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error("DATABASE_URL is not set")
  return neon(url)
}

// Stores
export async function createPendingStore(storeId: string, email: string, passwordHash: string): Promise<void> {
  const sql = getSql()
  await sql`insert into stores (store_id, email, password_hash, status)
            values (${storeId}, ${email}, ${passwordHash}, 'pending')
            on conflict (store_id) do nothing`
}

export async function listStores(): Promise<Store[]> {
  const sql = getSql()
  const rows = await sql<Store>`select id, store_id, email, status, created_at, approved_at from stores order by created_at desc`
  return rows
}

export async function approveOrDenyStore(storeId: string, action: "approve" | "deny"): Promise<void> {
  const sql = getSql()
  if (action === "approve") {
    await sql`update stores set status = 'approved', approved_at = now() where store_id = ${storeId}`
  } else {
    await sql`update stores set status = 'denied' where store_id = ${storeId}`
  }
}

// Authentication helpers (demo)
export async function getStoreByStoreId(storeId: string): Promise<Store | null> {
  const sql = getSql()
  const rows = await sql<Store>`select id, store_id, email, status, created_at, approved_at from stores where store_id = ${storeId} limit 1`
  return rows[0] || null
}

export async function verifyStoreCredentials(storeId: string, password: string): Promise<boolean> {
  // For demo: allow login if status is approved; password check is skipped
  const store = await getStoreByStoreId(storeId)
  return !!store && store.status === "approved"
}

export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  return email === "sahanapradeep2207@gmail.com" && password === "Sm2226#"
}
