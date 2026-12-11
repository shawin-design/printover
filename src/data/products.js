// All products and prices live here. Change a price by editing "base" (the starting price in KES)
// or an option's "add" (extra KES per item). qty: start = default quantity, min = smallest order, step = + / - button.
export const products = [
 {
  "slug": "business-cards",
  "name": "Business cards",
  "cat": 0,
  "base": 10,
  "qty": {
   "start": 100,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Finish",
    "options": [
     {
      "label": "Matte",
      "add": 0
     },
     {
      "label": "Gloss",
      "add": 0
     },
     {
      "label": "Spot UV",
      "add": 45
     }
    ]
   },
   {
    "label": "Paper",
    "options": [
     {
      "label": "350gsm",
      "add": 0
     },
     {
      "label": "400gsm",
      "add": 8
     }
    ]
   }
  ],
  "images": [
   "/images/products/business-cards-1.jpg"
  ]
 },
 {
  "slug": "postcards",
  "name": "Postcards",
  "cat": 0,
  "base": 25,
  "qty": {
   "start": 100,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Finish",
    "options": [
     {
      "label": "Matte",
      "add": 0
     },
     {
      "label": "Gloss",
      "add": 0
     }
    ]
   }
  ],
  "images": [
   "/images/products/postcards-1.jpg"
  ]
 },
 {
  "slug": "gift-vouchers",
  "name": "Gift vouchers",
  "cat": 0,
  "base": 60,
  "qty": {
   "start": 50,
   "min": 25,
   "step": 25
  },
  "groups": [
   {
    "label": "Finish",
    "options": [
     {
      "label": "Matte",
      "add": 0
     },
     {
      "label": "Gloss",
      "add": 0
     }
    ]
   }
  ],
  "images": [
   "/images/products/gift-vouchers-1.jpg"
  ]
 },
 {
  "slug": "flyers",
  "name": "Flyers",
  "cat": 1,
  "base": 24,
  "qty": {
   "start": 200,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "A5",
      "add": 0
     },
     {
      "label": "A4",
      "add": 14
     },
     {
      "label": "DL",
      "add": -4
     }
    ]
   },
   {
    "label": "Paper",
    "options": [
     {
      "label": "130gsm gloss",
      "add": 0
     },
     {
      "label": "170gsm silk",
      "add": 7
     }
    ]
   }
  ],
  "images": [
   "/images/products/flyers-1.jpg"
  ]
 },
 {
  "slug": "brochures",
  "name": "Brochures",
  "cat": 1,
  "base": 60,
  "qty": {
   "start": 100,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Fold",
    "options": [
     {
      "label": "Bi-fold",
      "add": 0
     },
     {
      "label": "Tri-fold",
      "add": 15
     }
    ]
   },
   {
    "label": "Paper",
    "options": [
     {
      "label": "130gsm gloss",
      "add": 0
     },
     {
      "label": "170gsm silk",
      "add": 8
     }
    ]
   }
  ],
  "images": [
   "/images/products/brochures-1.jpg"
  ]
 },
 {
  "slug": "posters",
  "name": "Posters",
  "cat": 1,
  "base": 150,
  "qty": {
   "start": 10,
   "min": 5,
   "step": 5
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "A3",
      "add": 0
     },
     {
      "label": "A2",
      "add": 450
     }
    ]
   }
  ],
  "images": [
   "/images/products/posters-1.jpg"
  ]
 },
 {
  "slug": "roll-up-banners",
  "name": "Roll-up banners",
  "cat": 2,
  "base": 4500,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "85 × 200 cm",
      "add": 0
     },
     {
      "label": "100 × 200 cm",
      "add": 1500
     }
    ]
   }
  ],
  "images": [
   "/images/products/roll-up-banners-1.jpg"
  ]
 },
 {
  "slug": "x-banners",
  "name": "X-banners",
  "cat": 2,
  "base": 4500,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "60 × 160 cm",
      "add": 0
     },
     {
      "label": "80 × 180 cm",
      "add": 800
     }
    ]
   }
  ],
  "images": [
   "/images/products/x-banners-1.jpg"
  ]
 },
 {
  "slug": "vinyl-banners",
  "name": "Vinyl banners",
  "cat": 2,
  "base": 1200,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "1 × 2 m",
      "add": 0
     },
     {
      "label": "2 × 3 m",
      "add": 2400
     }
    ]
   }
  ],
  "images": [
   "/images/products/vinyl-banners-1.jpg"
  ]
 },
 {
  "slug": "branded-t-shirts",
  "name": "Branded T-shirts",
  "cat": 4,
  "base": 1150,
  "qty": {
   "start": 12,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Print method",
    "options": [
     {
      "label": "DTF",
      "add": 0
     },
     {
      "label": "Screen print",
      "add": -150
     },
     {
      "label": "Embroidery",
      "add": 450
     }
    ]
   },
   {
    "label": "Print position",
    "options": [
     {
      "label": "Front",
      "add": 0
     },
     {
      "label": "Front and back",
      "add": 350
     }
    ]
   }
  ],
  "images": [
   "/images/products/branded-t-shirts-1.jpg",
   "/images/products/branded-t-shirts-2.jpg"
  ]
 },
 {
  "slug": "polo-shirts",
  "name": "Polo shirts",
  "cat": 4,
  "base": 1050,
  "qty": {
   "start": 12,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Branding",
    "options": [
     {
      "label": "Print",
      "add": 0
     },
     {
      "label": "Embroidery",
      "add": 350
     }
    ]
   }
  ],
  "images": [
   "/images/products/polo-shirts-1.jpg"
  ]
 },
 {
  "slug": "hoodies",
  "name": "Hoodies",
  "cat": 4,
  "base": 2700,
  "qty": {
   "start": 6,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Branding",
    "options": [
     {
      "label": "Print",
      "add": 0
     },
     {
      "label": "Embroidery",
      "add": 500
     }
    ]
   }
  ],
  "images": [
   "/images/products/hoodies-1.jpg"
  ]
 },
 {
  "slug": "aprons",
  "name": "Aprons",
  "cat": 4,
  "base": 900,
  "qty": {
   "start": 12,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Branding",
    "options": [
     {
      "label": "Print",
      "add": 0
     },
     {
      "label": "Embroidery",
      "add": 350
     }
    ]
   }
  ],
  "images": [
   "/images/products/aprons-1.jpg"
  ]
 },
 {
  "slug": "branded-mugs",
  "name": "Branded mugs",
  "cat": 5,
  "base": 420,
  "qty": {
   "start": 12,
   "min": 6,
   "step": 6
  },
  "groups": [
   {
    "label": "Type",
    "options": [
     {
      "label": "Ceramic",
      "add": 0
     },
     {
      "label": "Enamel",
      "add": 420
     },
     {
      "label": "Thermal",
      "add": 850
     }
    ]
   }
  ],
  "images": [
   "/images/products/branded-mugs-1.jpg"
  ]
 },
 {
  "slug": "water-bottles",
  "name": "Water bottles",
  "cat": 5,
  "base": 850,
  "qty": {
   "start": 12,
   "min": 6,
   "step": 6
  },
  "groups": [
   {
    "label": "Print",
    "options": [
     {
      "label": "One side",
      "add": 0
     },
     {
      "label": "Wrap-around",
      "add": 150
     }
    ]
   }
  ],
  "images": [
   "/images/products/water-bottles-1.jpg"
  ]
 },
 {
  "slug": "notebooks",
  "name": "Notebooks",
  "cat": 7,
  "base": 950,
  "qty": {
   "start": 20,
   "min": 10,
   "step": 10
  },
  "groups": [
   {
    "label": "Cover",
    "options": [
     {
      "label": "Soft",
      "add": 0
     },
     {
      "label": "Hardback",
      "add": 350
     }
    ]
   }
  ],
  "images": [
   "/images/products/notebooks-1.jpg"
  ]
 },
 {
  "slug": "stickers-and-labels",
  "name": "Stickers and labels",
  "cat": 6,
  "base": 4,
  "qty": {
   "start": 500,
   "min": 100,
   "step": 100
  },
  "groups": [
   {
    "label": "Material",
    "options": [
     {
      "label": "Paper",
      "add": 0
     },
     {
      "label": "Waterproof vinyl",
      "add": 6
     }
    ]
   },
   {
    "label": "Size",
    "options": [
     {
      "label": "Small",
      "add": 0
     },
     {
      "label": "Medium",
      "add": 4
     },
     {
      "label": "Large",
      "add": 10
     }
    ]
   }
  ],
  "images": [
   "/images/products/stickers-and-labels-1.jpg"
  ]
 },
 {
  "slug": "car-decals",
  "name": "Car decals",
  "cat": 6,
  "base": 350,
  "qty": {
   "start": 2,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Small",
      "add": 0
     },
     {
      "label": "Medium",
      "add": 250
     },
     {
      "label": "Large",
      "add": 600
     }
    ]
   }
  ],
  "images": [
   "/images/products/car-decals-1.jpg"
  ]
 },
 {
  "slug": "kraft-paper-bags",
  "name": "Kraft paper bags",
  "cat": 8,
  "base": 150,
  "qty": {
   "start": 50,
   "min": 25,
   "step": 25
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Small",
      "add": 0
     },
     {
      "label": "Large",
      "add": 55
     }
    ]
   }
  ],
  "images": [
   "/images/products/kraft-paper-bags-1.jpg"
  ]
 },
 {
  "slug": "packaging-boxes",
  "name": "Packaging boxes",
  "cat": 8,
  "base": 45,
  "qty": {
   "start": 100,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Small",
      "add": 0
     },
     {
      "label": "Medium",
      "add": 30
     },
     {
      "label": "Large",
      "add": 75
     }
    ]
   }
  ],
  "images": [
   "/images/products/packaging-boxes-1.jpg"
  ]
 },
 {
  "slug": "booklets",
  "name": "Booklets",
  "cat": 7,
  "base": 200,
  "qty": {
   "start": 50,
   "min": 25,
   "step": 25
  },
  "groups": [
   {
    "label": "Pages",
    "options": [
     {
      "label": "12 pages",
      "add": 0
     },
     {
      "label": "24 pages",
      "add": 150
     }
    ]
   }
  ],
  "images": [
   "/images/products/booklets-1.jpg"
  ]
 },
 {
  "slug": "funeral-programmes",
  "name": "Funeral programmes",
  "cat": 7,
  "base": 150,
  "qty": {
   "start": 100,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Pages",
    "options": [
     {
      "label": "4 pages",
      "add": 0
     },
     {
      "label": "8 pages",
      "add": 90
     }
    ]
   }
  ],
  "images": [
   "/images/products/funeral-programmes-1.jpg"
  ]
 },
 {
  "slug": "menus",
  "name": "Menus",
  "cat": 7,
  "base": 600,
  "qty": {
   "start": 10,
   "min": 5,
   "step": 5
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "A4",
      "add": 0
     },
     {
      "label": "A3",
      "add": 400
     }
    ]
   }
  ],
  "images": [
   "/images/products/menus-1.jpg"
  ]
 },
 {
  "slug": "spot-uv-business-cards",
  "name": "Spot UV business cards",
  "cat": 0,
  "base": 65,
  "qty": {
   "start": 100,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Paper",
    "options": [
     {
      "label": "350gsm",
      "add": 0
     },
     {
      "label": "400gsm",
      "add": 8
     }
    ]
   }
  ],
  "images": [
   "/images/products/spot-uv-business-cards-1.jpg"
  ]
 },
 {
  "slug": "bookmarks",
  "name": "Bookmarks",
  "cat": 0,
  "base": 19,
  "qty": {
   "start": 100,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Finish",
    "options": [
     {
      "label": "Matte",
      "add": 0
     },
     {
      "label": "Gloss",
      "add": 0
     },
     {
      "label": "Soft-touch",
      "add": 12
     }
    ]
   }
  ],
  "images": [
   "/images/products/bookmarks-1.jpg"
  ]
 },
 {
  "slug": "wheel-cover-printing",
  "name": "Wheel cover printing",
  "cat": 2,
  "base": 5500,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Standard",
      "add": 0
     },
     {
      "label": "Large",
      "add": 1200
     }
    ]
   }
  ],
  "images": [
   "/images/products/wheel-cover-printing-1.jpg"
  ]
 },
 {
  "slug": "door-frame-banners",
  "name": "Door frame banners",
  "cat": 3,
  "base": 8500,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Standard",
      "add": 0
     },
     {
      "label": "Large",
      "add": 1500
     }
    ]
   }
  ],
  "images": [
   "/images/products/door-frame-banners-1.jpg"
  ]
 },
 {
  "slug": "media-wall-banners",
  "name": "Media wall banners",
  "cat": 3,
  "base": 9500,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "2 × 2.4 m",
      "add": 0
     },
     {
      "label": "3 × 2.4 m",
      "add": 3500
     },
     {
      "label": "4 × 2.4 m",
      "add": 6500
     }
    ]
   }
  ],
  "images": [
   "/images/products/media-wall-banners-1.jpg"
  ]
 },
 {
  "slug": "brochure-stands",
  "name": "Brochure stands",
  "cat": 3,
  "base": 15500,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Type",
    "options": [
     {
      "label": "Zigzag",
      "add": 0
     },
     {
      "label": "Pop-up",
      "add": 6500
     }
    ]
   }
  ],
  "images": [
   "/images/products/brochure-stands-1.jpg"
  ]
 },
 {
  "slug": "feather-flags",
  "name": "Feather flags",
  "cat": 3,
  "base": 12500,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Height",
    "options": [
     {
      "label": "2.5 m",
      "add": 0
     },
     {
      "label": "3.5 m",
      "add": 1500
     }
    ]
   }
  ],
  "images": [
   "/images/products/feather-flags-1.jpg"
  ]
 },
 {
  "slug": "v-neck-t-shirts",
  "name": "V-neck T-shirts",
  "cat": 4,
  "base": 1450,
  "qty": {
   "start": 12,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Print method",
    "options": [
     {
      "label": "DTF",
      "add": 0
     },
     {
      "label": "Screen print",
      "add": -150
     },
     {
      "label": "Embroidery",
      "add": 450
     }
    ]
   }
  ],
  "images": [
   "/images/products/v-neck-t-shirts-1.jpg"
  ]
 },
 {
  "slug": "branded-caps",
  "name": "Branded caps",
  "cat": 4,
  "base": 550,
  "qty": {
   "start": 12,
   "min": 6,
   "step": 6
  },
  "groups": [
   {
    "label": "Branding",
    "options": [
     {
      "label": "Print",
      "add": 0
     },
     {
      "label": "Embroidery",
      "add": 250
     }
    ]
   }
  ],
  "images": [
   "/images/products/branded-caps-1.jpg"
  ]
 },
 {
  "slug": "reflector-jackets",
  "name": "Reflector jackets",
  "cat": 4,
  "base": 350,
  "qty": {
   "start": 10,
   "min": 5,
   "step": 5
  },
  "groups": [
   {
    "label": "Branding",
    "options": [
     {
      "label": "Print",
      "add": 0
     },
     {
      "label": "Embroidery",
      "add": 220
     }
    ]
   }
  ],
  "images": [
   "/images/products/reflector-jackets-1.jpg"
  ]
 },
 {
  "slug": "enamel-mugs",
  "name": "Enamel mugs",
  "cat": 5,
  "base": 850,
  "qty": {
   "start": 12,
   "min": 6,
   "step": 6
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Standard",
      "add": 0
     },
     {
      "label": "Large",
      "add": 150
     }
    ]
   }
  ],
  "images": [
   "/images/products/enamel-mugs-1.jpg"
  ]
 },
 {
  "slug": "thermal-travel-mugs",
  "name": "Thermal travel mugs",
  "cat": 5,
  "base": 1300,
  "qty": {
   "start": 12,
   "min": 6,
   "step": 6
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "350 ml",
      "add": 0
     },
     {
      "label": "500 ml",
      "add": 250
     }
    ]
   }
  ],
  "images": [
   "/images/products/thermal-travel-mugs-1.jpg"
  ]
 },
 {
  "slug": "rigid-sign-boards",
  "name": "Rigid sign boards",
  "cat": 6,
  "base": 1150,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "A3",
      "add": 0
     },
     {
      "label": "A2",
      "add": 900
     },
     {
      "label": "A1",
      "add": 2200
     }
    ]
   }
  ],
  "images": [
   "/images/products/rigid-sign-boards-1.jpg"
  ]
 },
 {
  "slug": "receipt-and-invoice-books",
  "name": "Receipt and invoice books",
  "cat": 7,
  "base": 850,
  "qty": {
   "start": 5,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Copies",
    "options": [
     {
      "label": "Duplicate",
      "add": 0
     },
     {
      "label": "Triplicate",
      "add": 120
     }
    ]
   }
  ],
  "images": [
   "/images/products/receipt-and-invoice-books-1.jpg"
  ]
 },
 {
  "slug": "letterheads",
  "name": "Letterheads",
  "cat": 7,
  "base": 12,
  "qty": {
   "start": 100,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Paper",
    "options": [
     {
      "label": "100gsm",
      "add": 0
     },
     {
      "label": "120gsm",
      "add": 5
     }
    ]
   }
  ],
  "images": [
   "/images/products/letterheads-1.jpg"
  ]
 },
 {
  "slug": "certificates",
  "name": "Certificates",
  "cat": 7,
  "base": 80,
  "qty": {
   "start": 10,
   "min": 5,
   "step": 5
  },
  "groups": [
   {
    "label": "Paper",
    "options": [
     {
      "label": "250gsm",
      "add": 0
     },
     {
      "label": "300gsm",
      "add": 20
     }
    ]
   }
  ],
  "images": [
   "/images/products/certificates-1.jpg"
  ]
 },
 {
  "slug": "books",
  "name": "Books",
  "cat": 7,
  "base": 300,
  "qty": {
   "start": 20,
   "min": 10,
   "step": 10
  },
  "groups": [
   {
    "label": "Binding",
    "options": [
     {
      "label": "Perfect bound",
      "add": 0
     },
     {
      "label": "Hardback",
      "add": 500
     }
    ]
   }
  ],
  "images": [
   "/images/products/books-1.jpg"
  ]
 },
 {
  "slug": "branded-jute-bags",
  "name": "Branded jute bags",
  "cat": 8,
  "base": 1250,
  "qty": {
   "start": 10,
   "min": 5,
   "step": 5
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Medium",
      "add": 0
     },
     {
      "label": "Large",
      "add": 350
     }
    ]
   }
  ],
  "images": [
   "/images/products/branded-jute-bags-1.jpg"
  ]
 },
 {
  "slug": "shopper-and-tote-bags",
  "name": "Shopper and tote bags",
  "cat": 8,
  "base": 600,
  "qty": {
   "start": 20,
   "min": 10,
   "step": 10
  },
  "groups": [
   {
    "label": "Material",
    "options": [
     {
      "label": "Cotton",
      "add": 0
     },
     {
      "label": "Canvas",
      "add": 250
     }
    ]
   }
  ],
  "images": [
   "/images/products/shopper-and-tote-bags-1.jpg"
  ]
 },
 {
  "slug": "presentation-folders",
  "name": "Presentation folders",
  "cat": 8,
  "base": 150,
  "qty": {
   "start": 50,
   "min": 25,
   "step": 25
  },
  "groups": [
   {
    "label": "Finish",
    "options": [
     {
      "label": "Matte",
      "add": 0
     },
     {
      "label": "Gloss",
      "add": 0
     },
     {
      "label": "Spot UV",
      "add": 60
     }
    ]
   }
  ],
  "images": [
   "/images/products/presentation-folders-1.jpg"
  ]
 },
 {
  "slug": "mounted-photos",
  "name": "Mounted photos",
  "cat": 9,
  "base": 796,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "A4",
      "add": 0
     },
     {
      "label": "A3",
      "add": 700
     },
     {
      "label": "A2",
      "add": 1800
     }
    ]
   }
  ],
  "images": [
   "/images/products/mounted-photos-1.jpg"
  ]
 },
 {
  "slug": "photo-framing",
  "name": "Photo framing",
  "cat": 9,
  "base": 1600,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "A4",
      "add": 0
     },
     {
      "label": "A3",
      "add": 900
     },
     {
      "label": "A2",
      "add": 2400
     }
    ]
   }
  ],
  "images": [
   "/images/products/photo-framing-1.jpg"
  ]
 },
 {
  "slug": "canvas-printing",
  "name": "Canvas printing",
  "cat": 9,
  "base": 5500,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "A3",
      "add": 0
     },
     {
      "label": "A2",
      "add": 2000
     },
     {
      "label": "A1",
      "add": 4500
     }
    ]
   }
  ],
  "images": [
   "/images/products/canvas-printing-1.jpg"
  ]
 },
 {
  "slug": "photo-printing",
  "name": "Photo printing",
  "cat": 9,
  "base": 25,
  "qty": {
   "start": 10,
   "min": 5,
   "step": 5
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "4 × 6 in",
      "add": 0
     },
     {
      "label": "A4",
      "add": 75
     },
     {
      "label": "A3",
      "add": 250
     }
    ]
   }
  ],
  "images": [
   "/images/products/photo-printing-1.jpg"
  ]
 },
 {
  "slug": "document-printing",
  "name": "Document printing",
  "cat": 10,
  "base": 50,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Print",
    "options": [
     {
      "label": "Black and white",
      "add": 0
     },
     {
      "label": "Colour",
      "add": 50
     }
    ]
   },
   {
    "label": "Size",
    "options": [
     {
      "label": "A4",
      "add": 0
     },
     {
      "label": "A3",
      "add": 30
     }
    ]
   }
  ],
  "images": [
   "/images/products/document-printing-1.jpg"
  ]
 },
 {
  "slug": "graphic-design-service",
  "name": "Graphic design service",
  "cat": 10,
  "base": 500,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Service",
    "options": [
     {
      "label": "Flyer or poster design",
      "add": 0
     },
     {
      "label": "Logo design",
      "add": 4500
     },
     {
      "label": "Brand pack",
      "add": 9500
     }
    ]
   }
  ],
  "images": [
   "/images/products/graphic-design-service-1.jpg"
  ]
 },
 {
  "slug": "lanyards",
  "name": "Lanyards",
  "cat": 11,
  "base": 120,
  "qty": {
   "start": 50,
   "min": 25,
   "step": 25
  },
  "groups": [
   {
    "label": "Print",
    "options": [
     {
      "label": "One colour",
      "add": 0
     },
     {
      "label": "Full colour",
      "add": 60
     }
    ]
   }
  ],
  "images": [
   "/images/products/lanyards-1.jpg"
  ]
 },
 {
  "slug": "branded-pens",
  "name": "Branded pens",
  "cat": 11,
  "base": 45,
  "qty": {
   "start": 50,
   "min": 25,
   "step": 25
  },
  "groups": [
   {
    "label": "Type",
    "options": [
     {
      "label": "Plastic",
      "add": 0
     },
     {
      "label": "Metal",
      "add": 90
     }
    ]
   }
  ],
  "images": [
   "/images/products/branded-pens-1.jpg"
  ]
 },
 {
  "slug": "keyholders",
  "name": "Keyholders",
  "cat": 11,
  "base": 90,
  "qty": {
   "start": 50,
   "min": 25,
   "step": 25
  },
  "groups": [
   {
    "label": "Type",
    "options": [
     {
      "label": "Acrylic",
      "add": 0
     },
     {
      "label": "Metal",
      "add": 80
     }
    ]
   }
  ],
  "images": [
   "/images/products/keyholders-1.jpg"
  ]
 },
 {
  "slug": "branded-umbrellas",
  "name": "Branded umbrellas",
  "cat": 11,
  "base": 1100,
  "qty": {
   "start": 10,
   "min": 5,
   "step": 5
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Compact",
      "add": 0
     },
     {
      "label": "Golf",
      "add": 900
     }
    ]
   }
  ],
  "images": [
   "/images/products/branded-umbrellas-1.jpg"
  ]
 },
 {
  "slug": "branded-diaries-and-planners",
  "name": "Branded diaries and planners",
  "cat": 11,
  "base": 950,
  "qty": {
   "start": 20,
   "min": 10,
   "step": 10
  },
  "groups": [
   {
    "label": "Cover",
    "options": [
     {
      "label": "Soft",
      "add": 0
     },
     {
      "label": "Hardback",
      "add": 400
     }
    ]
   },
   {
    "label": "Type",
    "options": [
     {
      "label": "Diary",
      "add": 0
     },
     {
      "label": "Planner",
      "add": 150
     }
    ]
   }
  ],
  "images": [
   "/images/products/branded-diaries-and-planners-1.jpg"
  ]
 },
 {
  "slug": "corporate-calendars",
  "name": "Corporate calendars",
  "cat": 11,
  "base": 280,
  "qty": {
   "start": 50,
   "min": 25,
   "step": 25
  },
  "groups": [
   {
    "label": "Type",
    "options": [
     {
      "label": "Desk calendar",
      "add": 0
     },
     {
      "label": "Wall calendar",
      "add": 150
     }
    ]
   }
  ],
  "images": [
   "/images/products/corporate-calendars-1.jpg"
  ]
 },
 {
  "slug": "branded-gift-sets",
  "name": "Branded gift sets",
  "cat": 11,
  "base": 2500,
  "qty": {
   "start": 10,
   "min": 5,
   "step": 5
  },
  "groups": [
   {
    "label": "Set",
    "options": [
     {
      "label": "Mug and flask",
      "add": 0
     },
     {
      "label": "Mug, flask and notebook",
      "add": 900
     }
    ]
   }
  ],
  "images": [
   "/images/products/branded-gift-sets-1.jpg"
  ]
 },
 {
  "slug": "adjustable-backdrop-banners",
  "name": "Adjustable backdrop banners",
  "cat": 3,
  "base": 27000,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Standard",
      "add": 0
     },
     {
      "label": "Large",
      "add": 6000
     }
    ]
   }
  ],
  "images": [
   "/images/products/adjustable-backdrop-banners-1.jpg"
  ]
 },
 {
  "slug": "branded-jerseys",
  "name": "Branded jerseys",
  "cat": 4,
  "base": 1492,
  "qty": {
   "start": 12,
   "min": 6,
   "step": 6
  },
  "groups": [
   {
    "label": "Print method",
    "options": [
     {
      "label": "Heat transfer",
      "add": 0
     },
     {
      "label": "Sublimation",
      "add": 300
     }
    ]
   }
  ],
  "images": [
   "/images/products/branded-jerseys-1.jpg"
  ]
 },
 {
  "slug": "telescopic-banners",
  "name": "Telescopic banners",
  "cat": 2,
  "base": 4500,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Standard",
      "add": 0
     },
     {
      "label": "Large",
      "add": 1200
     }
    ]
   }
  ],
  "images": [
   "/images/products/telescopic-banners-1.jpg"
  ]
 },
 {
  "slug": "thank-you-cards",
  "name": "Thank you cards",
  "cat": 0,
  "base": 15,
  "qty": {
   "start": 50,
   "min": 25,
   "step": 25
  },
  "groups": [
   {
    "label": "Finish",
    "options": [
     {
      "label": "Matte",
      "add": 0
     },
     {
      "label": "Gloss",
      "add": 0
     }
    ]
   }
  ],
  "images": [
   "/images/products/thank-you-cards-1.jpg"
  ]
 },
 {
  "slug": "campaign-t-shirts",
  "name": "Campaign T-shirts",
  "cat": 12,
  "base": 450,
  "qty": {
   "start": 20,
   "min": 10,
   "step": 10
  },
  "groups": [
   {
    "label": "Print",
    "options": [
     {
      "label": "Front print",
      "add": 0
     },
     {
      "label": "Front and back",
      "add": 150
     }
    ]
   }
  ],
  "images": [
   "/images/products/campaign-t-shirts-1.jpg"
  ]
 },
 {
  "slug": "campaign-caps",
  "name": "Campaign caps",
  "cat": 12,
  "base": 300,
  "qty": {
   "start": 50,
   "min": 10,
   "step": 10
  },
  "groups": [
   {
    "label": "Branding",
    "options": [
     {
      "label": "Print",
      "add": 0
     },
     {
      "label": "Embroidery",
      "add": 150
     }
    ]
   }
  ],
  "images": [
   "/images/products/campaign-caps-1.jpg"
  ]
 },
 {
  "slug": "campaign-flyers",
  "name": "Campaign flyers",
  "cat": 12,
  "base": 6,
  "qty": {
   "start": 1000,
   "min": 500,
   "step": 500
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "A5",
      "add": 0
     },
     {
      "label": "A4",
      "add": 6
     }
    ]
   },
   {
    "label": "Paper",
    "options": [
     {
      "label": "130gsm",
      "add": 0
     },
     {
      "label": "170gsm",
      "add": 3
     }
    ]
   }
  ],
  "images": [
   "/images/products/campaign-flyers-1.jpg"
  ]
 },
 {
  "slug": "campaign-posters",
  "name": "Campaign posters",
  "cat": 12,
  "base": 18,
  "qty": {
   "start": 100,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "A3",
      "add": 0
     },
     {
      "label": "A2",
      "add": 60
     }
    ]
   }
  ],
  "images": [
   "/images/products/campaign-posters-1.jpg"
  ]
 },
 {
  "slug": "conference-badges-and-programs",
  "name": "Conference badges and programs",
  "cat": 3,
  "base": 180,
  "qty": {
   "start": 50,
   "min": 25,
   "step": 25
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Standard",
      "add": 0
     },
     {
      "label": "Large",
      "add": 40
     }
    ]
   }
  ],
  "images": [
   "/images/products/conference-badges-and-programs-1.jpg"
  ]
 },
 {
  "slug": "id-cards-and-badges",
  "name": "ID cards and badges",
  "cat": 0,
  "base": 300,
  "qty": {
   "start": 10,
   "min": 5,
   "step": 5
  },
  "groups": [
   {
    "label": "Type",
    "options": [
     {
      "label": "PVC card",
      "add": 0
     },
     {
      "label": "Card with lanyard",
      "add": 120
     }
    ]
   }
  ],
  "images": [
   "/images/products/id-cards-and-badges-1.jpg"
  ]
 },
 {
  "slug": "overalls-and-dust-coats",
  "name": "Overalls and dust coats",
  "cat": 4,
  "base": 2500,
  "qty": {
   "start": 5,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Branding",
    "options": [
     {
      "label": "Print",
      "add": 0
     },
     {
      "label": "Embroidery",
      "add": 300
     }
    ]
   }
  ],
  "images": [
   "/images/products/overalls-and-dust-coats-1.jpg"
  ]
 },
 {
  "slug": "corporate-uniforms",
  "name": "Corporate uniforms",
  "cat": 4,
  "base": 2200,
  "qty": {
   "start": 5,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Branding",
    "options": [
     {
      "label": "Print",
      "add": 0
     },
     {
      "label": "Embroidery",
      "add": 350
     }
    ]
   }
  ],
  "images": [
   "/images/products/corporate-uniforms-1.jpg"
  ]
 },
 {
  "slug": "school-uniform-branding",
  "name": "School uniform branding",
  "cat": 4,
  "base": 100,
  "qty": {
   "start": 20,
   "min": 10,
   "step": 10
  },
  "groups": [
   {
    "label": "Branding",
    "options": [
     {
      "label": "Print",
      "add": 0
     },
     {
      "label": "Embroidery",
      "add": 150
     }
    ]
   }
  ],
  "images": [
   "/images/products/school-uniform-branding-1.jpg"
  ]
 },
 {
  "slug": "non-woven-bags",
  "name": "Non-woven bags",
  "cat": 8,
  "base": 35,
  "qty": {
   "start": 100,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Small",
      "add": 0
     },
     {
      "label": "Large",
      "add": 25
     }
    ]
   }
  ],
  "images": [
   "/images/products/non-woven-bags-1.jpg"
  ]
 },
 {
  "slug": "mailer-and-gift-boxes",
  "name": "Mailer and gift boxes",
  "cat": 8,
  "base": 180,
  "qty": {
   "start": 20,
   "min": 10,
   "step": 10
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Small",
      "add": 0
     },
     {
      "label": "Large",
      "add": 120
     }
    ]
   }
  ],
  "images": [
   "/images/products/mailer-and-gift-boxes-1.jpg"
  ]
 },
 {
  "slug": "tickets-and-coupons",
  "name": "Tickets and coupons",
  "cat": 7,
  "base": 12,
  "qty": {
   "start": 100,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Finish",
    "options": [
     {
      "label": "Plain",
      "add": 0
     },
     {
      "label": "Numbered",
      "add": 8
     }
    ]
   }
  ],
  "images": [
   "/images/products/tickets-and-coupons-1.jpg"
  ]
 },
 {
  "slug": "envelopes",
  "name": "Envelopes",
  "cat": 7,
  "base": 35,
  "qty": {
   "start": 100,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "DL",
      "add": 0
     },
     {
      "label": "C5",
      "add": 15
     },
     {
      "label": "C4",
      "add": 30
     }
    ]
   }
  ],
  "images": [
   "/images/products/envelopes-1.jpg"
  ]
 },
 {
  "slug": "delivery-note-and-order-books",
  "name": "Delivery note and order books",
  "cat": 7,
  "base": 900,
  "qty": {
   "start": 5,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Copies",
    "options": [
     {
      "label": "Duplicate",
      "add": 0
     },
     {
      "label": "Triplicate",
      "add": 150
     }
    ]
   }
  ],
  "images": [
   "/images/products/delivery-note-and-order-books-1.jpg"
  ]
 },
 {
  "slug": "rubber-stamps",
  "name": "Rubber stamps",
  "cat": 7,
  "base": 1300,
  "qty": {
   "start": 1,
   "min": 1,
   "step": 1
  },
  "groups": [
   {
    "label": "Size",
    "options": [
     {
      "label": "Small",
      "add": 0
     },
     {
      "label": "Medium",
      "add": 250
     },
     {
      "label": "Large",
      "add": 600
     }
    ]
   }
  ],
  "images": [
   "/images/products/rubber-stamps-1.jpg"
  ]
 },
 {
  "slug": "appointment-and-loyalty-cards",
  "name": "Appointment and loyalty cards",
  "cat": 0,
  "base": 15,
  "qty": {
   "start": 100,
   "min": 50,
   "step": 50
  },
  "groups": [
   {
    "label": "Finish",
    "options": [
     {
      "label": "Matte",
      "add": 0
     },
     {
      "label": "Gloss",
      "add": 0
     }
    ]
   }
  ],
  "images": [
   "/images/products/appointment-and-loyalty-cards-1.jpg"
  ]
 }
];
