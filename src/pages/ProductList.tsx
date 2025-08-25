import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import ProductFilters from '../components/ProductFilters'
import { products as allProducts } from '../data/products'
import { Product } from '../types/Product'
import './ProductList.css'

const ProductList = () => {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(allProducts)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState({ min: 0, max: 200000 })

  const filterProducts = () => {
    let filtered = [...allProducts]

    // Category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }

    // Search
    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Supplier
    if (selectedSuppliers.length > 0) {
      filtered = filtered.filter(p => selectedSuppliers.includes(p.supplier))
    }

    // Price range
    filtered = filtered.filter(p => p.basePrice >= priceRange.min && p.basePrice <= priceRange.max)

    // Sorting
    switch (sortBy) {
      case 'name': filtered.sort((a, b) => a.name.localeCompare(b.name)); break
      case 'price': filtered.sort((a, b) => a.basePrice - b.basePrice); break
      case 'stock': filtered.sort((a, b) => b.stock - a.stock); break
    }

    setFilteredProducts(filtered)
  }

  useEffect(() => {
    filterProducts()
  }, [selectedCategory, searchQuery, sortBy, selectedSuppliers, priceRange])

  const handleClearFilters = () => {
    setSelectedCategory('all')
    setSearchQuery('')
    setSortBy('name')
    setSelectedSuppliers([])
    setPriceRange({ min: 0, max: 200000 })
  }

  return (
    <div className="product-list-page">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1 className="page-title h2">Catálogo de Productos</h1>
        </div>

        {/* Filters */}
        <ProductFilters
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          selectedSuppliers={selectedSuppliers}
          priceRange={priceRange}
          onCategoryChange={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onSupplierChange={setSelectedSuppliers}
          onPriceRangeChange={setPriceRange}
          onClearFilters={handleClearFilters}
        />

        {/* Products Grid */}
        <div className="products-grid">
          {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
          {filteredProducts.length === 0 && <p>No se encontraron productos.</p>}
        </div>
      </div>
    </div>
  )
}

export default ProductList
