
import { ProductI } from "./productI"; 

export interface WishListResponse {
  status: string;
  count: number;
  data: ProductI[]; 
}

export interface UpdateWishListResponse {
  status: string;
  message?: string;
  data?: any;
}   