"use client";

import { createContext } from "react";
import type { Product } from "@/data/products";

export type CartItem = Product & { qty: number };

export const CartContext = createContext<{ cart: CartItem[] }>;
