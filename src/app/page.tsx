import Link from 'next/link'
import { ArrowRight, Star, Shield, Truck } from 'lucide-react'
import ProductGrid from '@/components/products/ProductGrid'

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
              Welcome to ShopApp
            </h1>
            <p className="mt-6 text-xl max-w-3xl mx-auto">
              Discover amazing products at unbeatable prices. Your one-stop destination for quality shopping.
            </p>
            <div className="mt-10">
              <Link
                href="/products"
                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-gray-50 transition-colors"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">Why Choose ShopApp?</h2>
          <p className="mt-4 text-lg text-gray-600">
            We provide the best shopping experience with these amazing features
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-indigo-100 rounded-full flex items-center justify-center">
              <Star className="h-8 w-8 text-indigo-600" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-gray-900">Quality Products</h3>
            <p className="mt-4 text-gray-600">
              Carefully curated selection of high-quality products from trusted brands.
            </p>
          </div>

          <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-indigo-100 rounded-full flex items-center justify-center">
              <Shield className="h-8 w-8 text-indigo-600" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-gray-900">Secure Shopping</h3>
            <p className="mt-4 text-gray-600">
              Your data and payments are protected with industry-leading security measures.
            </p>
          </div>

          <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-indigo-100 rounded-full flex items-center justify-center">
              <Truck className="h-8 w-8 text-indigo-600" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-gray-900">Fast Delivery</h3>
            <p className="mt-4 text-gray-600">
              Quick and reliable delivery to your doorstep with tracking included.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Featured Products</h2>
            <p className="mt-4 text-lg text-gray-600">
              Check out our most popular items
            </p>
          </div>

          <ProductGrid limit={8} />

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
            >
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-white">
              Stay updated with our latest offers
            </h2>
            <p className="mt-4 text-lg text-indigo-200">
              Subscribe to our newsletter and never miss a deal
            </p>
            <div className="mt-8 max-w-md mx-auto">
              <div className="flex gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-md border border-transparent focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button className="px-6 py-3 bg-white text-indigo-600 font-medium rounded-md hover:bg-gray-50 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}