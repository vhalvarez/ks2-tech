export type HouseStatus = "available" | "sold";

export type House = {
  id: string;
  address: string;
  price: number;
  status: HouseStatus;
  sellerId: string;
  seller?: {
    id: string;
    name: string;
    email: string;
  };
  createdAt: Date;
  updatedAt: Date;
};
