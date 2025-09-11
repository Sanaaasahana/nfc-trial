// For now, we'll use mock data since no integration is set up
// This can be easily switched to real database when Neon is connected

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

// Mock data for development
const mockStores: Store[] = [
  {
    id: 1,
    store_id: "DEMO001",
    email: "demo@store.com",
    status: "approved",
    created_at: "2024-01-15T10:00:00Z",
  },
]

const mockProducts: Product[] = [
  { id: 1, store_id: "DEMO001", name: "Wireless Headphones", stock: 25, price: 99.99 },
  { id: 2, store_id: "DEMO001", name: "Smartphone Case", stock: 50, price: 19.99 },
  { id: 3, store_id: "DEMO001", name: "Bluetooth Speaker", stock: 15, price: 79.99 },
  { id: 4, store_id: "DEMO001", name: "USB Cable", stock: 100, price: 9.99 },
  { id: 5, store_id: "DEMO001", name: "Power Bank", stock: 30, price: 49.99 },
]

const mockCustomers: Customer[] = [
  { id: 1, store_id: "DEMO001", name: "John Smith", phone: "+1-555-0123" },
  { id: 2, store_id: "DEMO001", name: "Sarah Johnson", phone: "+1-555-0456" },
  { id: 3, store_id: "DEMO001", name: "Mike Davis", phone: "+1-555-0789" },
]

const mockPurchases: Purchase[] = [
  {
    id: 1,
    store_id: "DEMO001",
    customer_id: 1,
    customer_name: "John Smith",
    product_name: "Wireless Headphones",
    quantity: 2,
    total_amount: 199.98,
    purchase_date: "2024-01-20T14:30:00Z",
  },
  {
    id: 2,
    store_id: "DEMO001",
    customer_id: 2,
    customer_name: "Sarah Johnson",
    product_name: "Bluetooth Speaker",
    quantity: 1,
    total_amount: 79.99,
    purchase_date: "2024-01-21T09:15:00Z",
  },
  {
    id: 3,
    store_id: "DEMO001",
    customer_id: 3,
    customer_name: "Mike Davis",
    product_name: "Smartphone Case",
    quantity: 3,
    total_amount: 59.97,
    purchase_date: "2024-01-22T16:45:00Z",
  },
]

// Database functions (using mock data for now)
export async function getStoreByStoreId(storeId: string): Promise<Store | null> {
  return mockStores.find((store) => store.store_id === storeId) || null
}

export async function getProductsByStoreId(storeId: string): Promise<Product[]> {
  return mockProducts.filter((product) => product.store_id === storeId)
}

export async function getCustomersByStoreId(storeId: string): Promise<Customer[]> {
  return mockCustomers.filter((customer) => customer.store_id === storeId)
}

export async function getPurchasesByStoreId(storeId: string): Promise<Purchase[]> {
  return mockPurchases.filter((purchase) => purchase.store_id === storeId)
}

export async function getPendingStores(): Promise<Store[]> {
  return mockStores.filter((store) => store.status === "pending")
}

export async function getAllStores(): Promise<Store[]> {
  return mockStores
}

// Authentication helpers
export async function verifyStoreCredentials(storeId: string, password: string): Promise<boolean> {
  // Mock authentication - in real app, compare with hashed password
  const store = await getStoreByStoreId(storeId)
  return store?.status === "approved" && password === "demo123"
}

export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  return email === "sahanapradeep2207@gmail.com" && password === "Sm2226#"
}
