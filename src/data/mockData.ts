/* =====================================================
   Mock Data — ข้อมูลจำลองสำหรับทดสอบระบบ POS
   ===================================================== */

import { Category, Product, RestaurantTable, Order } from '../types';

export const mockCategories: Category[] = [
  { id: 'c1', name: 'Signature Dishes', icon: '⭐' },
  { id: 'c2', name: 'Appetizers', icon: '🥗' },
  { id: 'c3', name: 'Main Courses', icon: '🍖' },
  { id: 'c4', name: 'Beverages', icon: '🥤' },
  { id: 'c5', name: 'Desserts', icon: '🍰' },
];

export const mockProducts: Product[] = [
  /* ── Signature Dishes ── */
  {
    id: 'p1', categoryId: 'c1', name: 'Wagyu Ribeye Truffle', price: 1250,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Premium A5 wagyu with black truffle sauce'
  },
  {
    id: 'p2', categoryId: 'c1', name: 'Lobster Thermidor', price: 1850,
    image: 'https://images.unsplash.com/photo-1553659971-f01207815844?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Classic French lobster dish with creamy cheese crust'
  },
  {
    id: 'p14', categoryId: 'c1', name: 'Foie Gras Seared', price: 950,
    image: 'https://images.unsplash.com/photo-1432139509613-5c4255a1d197?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Pan-seared duck foie gras with berry reduction'
  },
  {
    id: 'p17', categoryId: 'c1', name: 'Alaskan King Crab Legs', price: 2200,
    image: 'https://images.unsplash.com/photo-1559742811-09b9eb228724?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Steamed jumbo legs with garlic lemon butter'
  },
  {
    id: 'p18', categoryId: 'c1', name: 'Oysters Half Dozen', price: 850,
    image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Fresh Fin de Claire oysters on ice'
  },

  /* ── Appetizers ── */
  {
    id: 'p3', categoryId: 'c2', name: 'Tuna Tartare', price: 450,
    image: 'https://images.unsplash.com/photo-1533658514587-5c54c303108c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Fresh yellowfin tuna with avocado and citrus ponzu'
  },
  {
    id: 'p7', categoryId: 'c2', name: 'Crispy Calamari', price: 320,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Golden fried squid rings with spicy aioli'
  },
  {
    id: 'p13', categoryId: 'c2', name: 'Tom Yum Soup', price: 350,
    image: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Spicy and sour soup with premium shrimp'
  },
  {
    id: 'p19', categoryId: 'c2', name: 'Caesar Salad', price: 280,
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Romaine lettuce with parmesan and garlic croutons'
  },
  {
    id: 'p20', categoryId: 'c2', name: 'Bruschetta Trio', price: 240,
    image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Toasted baguette with tomato, mushroom, and cheese'
  },

  /* ── Main Courses ── */
  {
    id: 'p4', categoryId: 'c3', name: 'Truffle Mushroom Risotto', price: 580,
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Creamy arborio rice with wild mushrooms and truffle oil'
  },
  {
    id: 'p8', categoryId: 'c3', name: 'Grilled Salmon Teriyaki', price: 680,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Norwegian salmon with homemade teriyaki glaze'
  },
  {
    id: 'p9', categoryId: 'c3', name: 'Pad Thai Premium', price: 280,
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Traditional pad thai with jumbo river prawns'
  },
  {
    id: 'p15', categoryId: 'c3', name: 'Green Curry Chicken', price: 320,
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Aromatic green curry with tender chicken and Thai basil'
  },
  {
    id: 'p21', categoryId: 'c3', name: 'Spaghetti Carbonara', price: 350,
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Authentic Italian style with guanciale and pecorino'
  },
  {
    id: 'p22', categoryId: 'c3', name: 'Ribeye Steak', price: 1100,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: '300g Australian grain-fed ribeye with red wine jus'
  },

  /* ── Beverages ── */
  {
    id: 'p5', categoryId: 'c4', name: 'Matcha Yuzu Sparkler', price: 180,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Refreshing blend of premium matcha and yuzu juice'
  },
  {
    id: 'p10', categoryId: 'c4', name: 'Fresh Coconut Smoothie', price: 150,
    image: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Blended young coconut with a touch of honey'
  },
  {
    id: 'p11', categoryId: 'c4', name: 'Thai Iced Tea', price: 120,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Classic cha-yen with sweetened condensed milk'
  },
  {
    id: 'p23', categoryId: 'c4', name: 'Espresso Martini', price: 320,
    image: 'https://images.unsplash.com/photo-1517724219195-2aa97bb01cd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Vodka, espresso, and coffee liqueur'
  },

  /* ── Desserts ── */
  {
    id: 'p6', categoryId: 'c5', name: 'Gold Leaf Chocolate Dome', price: 320,
    image: 'https://images.unsplash.com/photo-1574085733277-851d9d856a3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Dark chocolate mousse hidden under a gold leaf shell'
  },
  {
    id: 'p12', categoryId: 'c5', name: 'Mango Sticky Rice', price: 220,
    image: 'https://images.unsplash.com/photo-1621293954908-907159247fc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Sweet glutinous rice with ripe mango and coconut cream'
  },
  {
    id: 'p16', categoryId: 'c5', name: 'Crème Brûlée', price: 280,
    image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'Classic French vanilla custard with caramelized sugar'
  },
  {
    id: 'p24', categoryId: 'c5', name: 'Strawberry Cheesecake', price: 260,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'New York style cheesecake with fresh strawberries'
  },
];

// ── โต๊ะร้านอาหาร ──────────────────────────────────────
export const mockTables: RestaurantTable[] = [
  { id: 't1', number: 1, seats: 2, status: 'occupied', zone: 'Indoor' },
  { id: 't2', number: 2, seats: 2, status: 'occupied', zone: 'Indoor' },
  { id: 't3', number: 3, seats: 4, status: 'occupied', zone: 'Indoor' },
  { id: 't4', number: 4, seats: 4, status: 'reserved', zone: 'Indoor' },
  { id: 't5', number: 5, seats: 6, status: 'occupied', zone: 'Indoor' },
  { id: 't6', number: 6, seats: 4, status: 'available', zone: 'Indoor' },
  { id: 't7', number: 7, seats: 2, status: 'cleaning', zone: 'Indoor' },
  { id: 't8', number: 8, seats: 8, status: 'occupied', zone: 'Indoor' },
  { id: 't9', number: 9, seats: 4, status: 'available', zone: 'Outdoor' },
  { id: 't10', number: 10, seats: 4, status: 'occupied', zone: 'Outdoor' },
  { id: 't11', number: 11, seats: 2, status: 'available', zone: 'Outdoor' },
  { id: 't12', number: 12, seats: 6, status: 'reserved', zone: 'Outdoor' },
  { id: 't13', number: 13, seats: 4, status: 'occupied', zone: 'VIP' },
  { id: 't14', number: 14, seats: 6, status: 'available', zone: 'VIP' },
  { id: 't15', number: 15, seats: 8, status: 'occupied', zone: 'VIP' },
  { id: 't16', number: 16, seats: 10, status: 'available', zone: 'VIP' },
];

// ── ประวัติออเดอร์ (Demo) ───────────────────────────────
export const mockOrders: Order[] = [
  {
    id: 'ord-demo-1',
    orderNumber: 'ORD-00101',
    items: [
      { ...mockProducts[0], cartItemId: 'ci1', quantity: 2, isSent: true, orderId: 'ord-demo-1', orderStatus: 'cooking' },
      { ...mockProducts[4], cartItemId: 'ci2', quantity: 1, isSent: true, orderId: 'ord-demo-1', orderStatus: 'cooking' },
    ],
    subtotal: 2680,
    tax: 187.6,
    totalAmount: 2867.6,
    status: 'cooking',
    timestamp: new Date(Date.now() - 15 * 60000),
    tableId: 't2',
  },
  {
    id: 'ord-demo-2',
    orderNumber: 'ORD-00102',
    items: [
      { ...mockProducts[10], cartItemId: 'ci3', quantity: 1, isSent: true, orderId: 'ord-demo-2', orderStatus: 'cooking' },
      { ...mockProducts[7], cartItemId: 'ci4', quantity: 2, isSent: true, orderId: 'ord-demo-2', orderStatus: 'cooking' },
    ],
    subtotal: 1940,
    tax: 135.8,
    totalAmount: 2075.8,
    status: 'cooking',
    timestamp: new Date(Date.now() - 25 * 60000),
    tableId: 't5',
  },
  {
    id: 'ord-demo-3',
    orderNumber: 'ORD-00103',
    items: [
      { ...mockProducts[8], cartItemId: 'ci6', quantity: 3, isSent: true, orderId: 'ord-demo-3', orderStatus: 'pending' },
      { ...mockProducts[11], cartItemId: 'ci7', quantity: 2, isSent: true, orderId: 'ord-demo-3', orderStatus: 'pending' },
    ],
    subtotal: 1280,
    tax: 89.6,
    totalAmount: 1369.6,
    status: 'pending',
    timestamp: new Date(Date.now() - 5 * 60000),
    tableId: 't10',
  },
  {
    id: 'ord-demo-4',
    orderNumber: 'ORD-00104',
    items: [
      { ...mockProducts[1], cartItemId: 'ci8', quantity: 1, isSent: true, orderId: 'ord-demo-4', orderStatus: 'pending' },
      { ...mockProducts[13], cartItemId: 'ci9', quantity: 2, isSent: true, orderId: 'ord-demo-4', orderStatus: 'pending' },
      { ...mockProducts[5], cartItemId: 'ci10', quantity: 3, isSent: true, orderId: 'ord-demo-4', orderStatus: 'pending' },
    ],
    subtotal: 4710,
    tax: 329.7,
    totalAmount: 5039.7,
    status: 'pending',
    timestamp: new Date(Date.now() - 3 * 60000),
    tableId: 't15',
  },
  /* ── New Active Demos for Served/Ready ── */
  {
    id: 'ord-demo-8',
    orderNumber: 'ORD-00108',
    items: [
      { ...mockProducts[0], cartItemId: 'ci16', quantity: 1, isSent: true, orderId: 'ord-demo-8', orderStatus: 'served' },
      { ...mockProducts[11], cartItemId: 'ci17', quantity: 2, isSent: true, orderId: 'ord-demo-8', orderStatus: 'served' },
    ],
    subtotal: 1490,
    tax: 104.3,
    totalAmount: 1594.3,
    status: 'served',
    timestamp: new Date(Date.now() - 40 * 60000),
    tableId: 't1',
  },
  {
    id: 'ord-demo-9',
    orderNumber: 'ORD-00109',
    items: [
      { ...mockProducts[2], cartItemId: 'ci18', quantity: 1, isSent: true, orderId: 'ord-demo-9', orderStatus: 'ready' },
    ],
    subtotal: 950,
    tax: 66.5,
    totalAmount: 1016.5,
    status: 'ready',
    timestamp: new Date(Date.now() - 10 * 60000),
    tableId: 't13',
  },
  {
    id: 'ord-demo-10',
    orderNumber: 'ORD-00110',
    items: [
      { ...mockProducts[12], cartItemId: 'ci19', quantity: 2, isSent: true, orderId: 'ord-demo-10', orderStatus: 'served' },
    ],
    subtotal: 440,
    tax: 30.8,
    totalAmount: 470.8,
    status: 'served',
    timestamp: new Date(Date.now() - 30 * 60000),
    tableId: 't3',
  },
  {
    id: 'ord-demo-11',
    orderNumber: 'ORD-00111',
    items: [
      { ...mockProducts[5], cartItemId: 'ci20', quantity: 1, isSent: true, orderId: 'ord-demo-11', orderStatus: 'cooking' },
    ],
    subtotal: 320,
    tax: 22.4,
    totalAmount: 342.4,
    status: 'cooking',
    timestamp: new Date(Date.now() - 5 * 60000),
    tableId: 't3',
  },

  /* ── History ── */
  {
    id: 'ord-demo-5',
    orderNumber: 'ORD-00098',
    items: [
      { ...mockProducts[2], cartItemId: 'ci11', quantity: 2, isSent: true, orderStatus: 'completed' },
      { ...mockProducts[9], cartItemId: 'ci12', quantity: 2, isSent: true, orderStatus: 'completed' },
    ],
    subtotal: 1200,
    tax: 84,
    totalAmount: 1284,
    status: 'completed',
    timestamp: new Date(Date.now() - 90 * 60000),
    paymentMethod: 'qrcode',
  },
  {
    id: 'ord-demo-6',
    orderNumber: 'ORD-00097',
    items: [
      { ...mockProducts[14], cartItemId: 'ci13', quantity: 2, isSent: true, orderStatus: 'completed' },
      { ...mockProducts[4], cartItemId: 'ci14', quantity: 3, isSent: true, orderStatus: 'completed' },
    ],
    subtotal: 1190,
    tax: 83.3,
    totalAmount: 1273.3,
    status: 'completed',
    timestamp: new Date(Date.now() - 120 * 60000),
    paymentMethod: 'cash',
    cashReceived: 1300,
    change: 26.7,
  },
  {
    id: 'ord-demo-7',
    orderNumber: 'ORD-00095',
    items: [
      { ...mockProducts[11], cartItemId: 'ci15', quantity: 1, isSent: true, orderStatus: 'cancelled' },
    ],
    subtotal: 220,
    tax: 15.4,
    totalAmount: 235.4,
    status: 'cancelled',
    timestamp: new Date(Date.now() - 180 * 60000),
  },
];
