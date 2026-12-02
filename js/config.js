const CONFIG = {
  // Replace with your deployed Google Apps Script Web App URL
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzTH0rdUV-ax3QYE_i42-T6uFALEOAHJUcb_ncgt-UdeXCPKwR_lmxRTR9w5nHU4PuG3w/exec',
  
  // GCash Merchant Details
  GCASH_ACCOUNT_NAME: 'JIBRIEL BARRIOS',
  GCASH_NUMBER: '09923670914',
  
  // Dynamic QR Code URL encoding your GCash Payment Details (or replace with your static GCash QR image path)
  GCASH_QR_IMAGE: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=GCash:09171234567|LuxeSteps',
  
  // Fallback catalog used only if Google Apps Script URL is not yet configured
  FALLBACK_PRODUCTS: [
    {
      id: 'LS-001',
      name: 'Aether Runner Pro',
      category: 'Running',
      price: 4500,
      sizes: [7, 8, 9, 10, 11],
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
      description: 'Ultra-lightweight carbon-plated running shoe engineered for daily speed.',
      stock: 25
    },
    {
      id: 'LS-002',
      name: 'Velvet Court Classic',
      category: 'Lifestyle',
      price: 3800,
      sizes: [6, 7, 8, 9, 10],
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80',
      description: 'Full-grain leather minimalist sneaker crafted for all-day urban comfort.',
      stock: 18
    },
    {
      id: 'LS-003',
      name: 'Apex Trail GTX',
      category: 'Outdoor',
      price: 5900,
      sizes: [8, 9, 10, 11, 12],
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80',
      description: 'Waterproof high-traction trail runner built for rugged mountain terrain.',
      stock: 12
    },
    {
      id: 'LS-004',
      name: 'Sovereign Chelsea Boot',
      category: 'Formal',
      price: 6400,
      sizes: [7, 8, 9, 10, 11],
      image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=600&q=80',
      description: 'Hand-stitched suede Chelsea boot with Goodyear welt construction.',
      stock: 10
    }
  ]
};
