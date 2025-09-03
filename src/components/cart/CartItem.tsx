'use client'

import Image from 'next/image'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'

interface Product {
  id: string
  name: string
  price: number
  image_url: string | null
  description: string | null
  category: string
  stock_quantity: number
}

interface CartItemProps {
  product: Product
  quantity: number
}

export default function CartItem({ product, quantity }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore()

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(product.id)
    } else {
      updateQuantity(product.id, newQuantity)
    }
  }

  return (
    <div className="flex items-center py-6 border-b border-gray-200">
      <div className="flex-shrink-0 w-24 h-24">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            width={96}
            height={96}
            className="w-24 h-24 object-cover rounded-md"
          />
        ) : (
          <div className="w-24 h-24 bg-gray-200 rounded-md flex items-center justify-center">
            <span className="text-gray-400 text-xs">No image</span>
          </div>
        )}
      </div>

      <div className="ml-6 flex-1">
        <div className="flex justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">{product.name}</h3>
            <p className="text-sm text-gray-500">{product.category}</p>
          </div>
          <p className="text-lg font-medium text-gray-900">
            ${(product.price * quantity).toFixed(2)}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              className="p-1 rounded-md border border-gray-300 hover:bg-gray-50"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="font-medium w-8 text-center">{quantity}</span>
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              className="p-1 rounded-md border border-gray-300 hover:bg-gray-50"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={() => removeItem(product.id)}
            className="text-red-600 hover:text-red-800 flex items-center space-x-1"
          >
            <Trash2 className="h-4 w-4" />
            <span className="text-sm">Remove</span>
          </button>
        </div>
      </div>
    </div>
  )
}
