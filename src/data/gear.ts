// Edit the gear list here. Sections and items appear in the order below.
// Dates are last-updated dates (YYYYMMDD), not purchase dates.
// Each item has its own date. Change that row's date directly.
// Add an item by copying { date: '20260114', name: 'item name', use: 'use case' }.

type GearItem = { date: string; name: string; use: string; note?: string };
type GearSection = { title: string; items: GearItem[] };

export const gearSections: GearSection[] = [
  {
    title: "Electronics",
    items: [
      { date: "20261208", name: "M5 Macbook Pro; 48GB/2TB", use: "Laptop 1" },
      { date: "20261208", name: "x210AI; 64GB/1TB", use: "Laptop 2" },
      { date: "20261208", name: "Apple Earpods", use: "Earbud 1" },
      { date: "20261208", name: "Beyerdynamic DT30 IE", use: "Earbud 2" },
      {
        date: "20261208",
        name: "Geon W1AT; Type R/Handarbeit",
        use: "Keyboard 1",
      },
      { date: "20261208", name: "HHKB Hybrid Type S", use: "Keyboard 2" },
      { date: "20261208", name: "XTEINK Prototype", use: "Reader 1" },
      { date: "20261208", name: "Hisense Touch", use: "Reader 2" },
      { date: "20261208", name: "iPhone SE 3", use: "Phone" },
    ],
  },
  {
    title: "Camera",
    items: [
      { date: "20260114", name: "Fujifilm XH2S", use: "Camera A" },
      { date: "20260114", name: "XF 16-55 MK1", use: "Lens 1" },
      {
        date: "20260114",
        name: "XF 10-24",
        use: "Lens 2",
      },
      { date: "20261208", name: "Sirui Anamorphic 20mm", use: "Lens 3" },
    ],
  },
  {
    title: "Stationery",
    items: [
      {
        date: "20260114",
        name: "Rotring 600 Loft 0.5mm",
        use: "Pencil 1",
      },
      {
        date: "20261208",
        name: "Rotring 600 Green 0.5mm",
        use: "Pencil 2",
      },
      {
        date: "20261208",
        name: "Kakimori TSUKI no IRO Frost Rollerball",
        use: "Pen",
      },
    ],
  },
];
