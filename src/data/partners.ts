export interface Partner {
  id: string;
  name: string;
  category: string;
  logo: string | null;
}

export const partners: Partner[] = [
  {
    id: "goyal-protein",
    name: "Goyal Protein",
    category: "Industrial Buyer",
    logo: null,
  },
  {
    id: "mahesh-edible",
    name: "Mahesh Edible",
    category: "Industrial Buyer",
    logo: null,
  },
  {
    id: "godrej",
    name: "Godrej",
    category: "Industrial Buyer",
    logo: null,
  },
];
