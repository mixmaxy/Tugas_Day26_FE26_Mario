interface Features {
  title: string;
  description: string;
}

interface Product {
  name: string;
  description: string;
  price: number;
}

export const features: Features[] = [
  {
    title: "Fresh Roasted",
    description: "Small-batch roasted weekly for the best flavor.",
  },
  {
    title: "Fast Felivery",
    description: "Free shipping on orders over Rp 135.000.",
  },
  {
    title: "Satisfaction Guaranteed",
    description: "Not satisfied? Contact us within 30 days for a full refund.",
  },
];

export const products: Product[] = [
  {
    name: "Iced Latte",
    description: "Creamy, balanced, fresh.",
    price: 40000,
  },
  {
    name: "Americano",
    description: "Bold, clean, nutty",
    price: 35000,
  },
  {
    name: "Affogato",
    description: "Smooth, rich, toasty",
    price: 50000,
  },
  {
    name: "Espresso",
    description: "Concentrated, robust, vibrant.",
    price: 25000,
  },
];