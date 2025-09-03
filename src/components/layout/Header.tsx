'use client'

import Link from 'next/link'
import { ShoppingCart, User, LogOut, Search } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useCartStore } from '@/store/cartStore'
import { useEffect } from 'react'

export default function Header() {
  const { user, signOut, initializeAuth, loading } = useAuthStore()
  const { getTotalItems } = useCartStore()

  useEffect(() => {
    initializeAuth()
  }, [initializeAuth])

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">ShopApp</h1>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search products..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center space-x-4">
            {!loading && (
              <>
                {user ? (
                  <div className="flex items-center space-x-4">
                    <Link
                      href="/account"
                      className="text-gray-700 hover:text-gray-900 flex items-center"
                    >
                      <User className="h-5 w-5" />
                      <span className="ml-1 hidden sm:block">Account</span>
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="text-gray-700 hover:text-gray-900 flex items-center"
                    >
                      <LogOut className="h-5 w-5" />
                      <span className="ml-1 hidden sm:block">Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center space-x-4">
                    <Link
                      href="/auth/signin"
                      className="text-gray-700 hover:text-gray-900"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/auth/signup"
                      className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}

                {/* Cart */}
                <Link
                  href="/cart"
                  className="text-gray-700 hover:text-gray-900 flex items-center relative"
                >
                  <ShoppingCart className="h-6 w-6" />
                  {getTotalItems() > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {getTotalItems()}
                    </span>
                  )}
                  <span className="ml-1 hidden sm:block">Cart</span>
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
