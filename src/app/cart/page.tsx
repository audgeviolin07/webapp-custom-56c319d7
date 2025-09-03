'use client'

import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import CartItem from '@/components/cart/CartItem'

export default function CartPage() {
  const { items, getTotalPrice, clearCart } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <ShoppingBag className="mx-auto h-24 w-24 text-gray-400" />
          <h1 className="mt-6 text-3xl font-bold text-gray-900">Your cart is empty</h1>
          <p className="mt-4 text-lg text-gray-600">
            Looks like you haven't added anything to your cart yet.
          </p>
          <div className="mt-8">
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Cart Items ({items.length})
              </h2>
              <button
                onClick={clearCart}
                className="text-sm text-red-600 hover:text-red-800"
              >
                Clear Cart
              </button>
            </div>

            <div className="space-y-0">
              {items.map((item) => (
                <CartItem
                  key={item.product.id}
                  product={item.product}
                  quantity={item.quantity}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">$5.99</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">${(getTotalPrice() * 0.08).toFixed(2)}</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-lg font-semibold">
                    ${(getTotalPrice() + 5.99 + getTotalPrice() * 0.08).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <Link
                href="/checkout"
                className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md text-center font-medium hover:bg-indigo-700 block"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/products"
                className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-md text-center font-medium hover:bg-gray-50 block"
              >
                Continue Shopping
              </Link>
            </div>

            {/* Security Badges */}
            <div className="mt-8 text-center">
              <p className="text-xs text-gray-500 mb-2">Secured by</p>
              <div className="flex justify-center space-x-4">
                <div className="bg-gray-100 px-3 py-1 rounded text-xs font-medium">SSL</div>
                <div className="bg-gray-100 px-3 py-1 rounded text-xs font-medium">256-bit</div>
                <div className="bg-gray-100 px-3 py-1 rounded text-xs font-medium">Encrypted</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
