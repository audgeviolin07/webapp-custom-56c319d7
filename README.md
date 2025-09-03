# ShopApp - E-commerce Shopping Application

A modern, full-stack e-commerce application built with Next.js, Supabase, and Tailwind CSS.

## Features

- 🛍️ **Product Catalog** - Browse and search products with categories
- 🛒 **Shopping Cart** - Add, update, and remove items from cart
- 👤 **User Authentication** - Secure sign up and sign in with Supabase Auth
- 💳 **Checkout Process** - Complete order placement (Stripe integration ready)
- 📱 **Responsive Design** - Works perfectly on desktop and mobile
- 🔒 **Security** - Row Level Security (RLS) with Supabase

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **State Management**: Zustand
- **Form Handling**: React Hook Form + Zod
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd webapp-custom-56c319d7
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your URL and anon key
   - Copy `.env.local.example` to `.env.local`
   - Fill in your Supabase credentials

4. **Set up the database**
   - In your Supabase dashboard, go to SQL Editor
   - Run the SQL script from `database-setup.sql`
   - This will create all tables, RLS policies, and sample data

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Environment Variables

Create a `.env.local` file with the following variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe Configuration (optional)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Database Schema

The application uses the following main tables:

- **users** - User profiles (extends Supabase auth.users)
- **products** - Product catalog with categories and inventory
- **cart_items** - Shopping cart items for each user
- **orders** - Order history and details
- **order_items** - Individual items within each order

## API Endpoints

### Products
- `GET /api/products` - Get all products with optional filtering
- `GET /api/products/[id]` - Get single product
- `POST /api/products` - Create new product (admin)
- `PUT /api/products/[id]` - Update product (admin)
- `DELETE /api/products/[id]` - Soft delete product (admin)

### Cart
- `GET /api/cart` - Get user's cart items
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/[id]` - Update cart item quantity
- `DELETE /api/cart/[id]` - Remove item from cart

## Project Structure

```
src/
├── app/                    # Next.js 14 app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── cart/              # Shopping cart page
│   ├── products/          # Product pages
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── auth/              # Authentication components
│   ├── cart/              # Cart components
│   ├── layout/            # Layout components
│   └── products/          # Product components
├── lib/                   # Utility libraries
│   ├── supabase.ts        # Supabase client
│   └── database.types.ts  # TypeScript types
└── store/                 # Zustand stores
    ├── authStore.ts       # Authentication state
    └── cartStore.ts       # Shopping cart state
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

If you have any questions or issues, please open an issue on GitHub.

---

Built with ❤️ using Next.js and Supabase