import { useState, useEffect } from 'react'
import { categories, suppliers } from '../data/products'
import './ProductFilters.css'

interface ProductFiltersProps {
  selectedCategory: string
  searchQuery: string
  sortBy: string
  selectedSuppliers: string[]
  priceRange: { min: number; max: number }
  onCategoryChange: (category: string) => void
  onSearchChange: (search: string) => void
  onSortChange: (sort: string) => void
  onSupplierChange: (suppliers: string[]) => void
  onPriceRangeChange: (range: { min: number; max: number }) => void
  onClearFilters: () => void
}

const ProductFilters = ({
  selectedCategory,
  searchQuery,
  sortBy,
  selectedSuppliers,
  priceRange,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onSupplierChange,
  onPriceRangeChange,
  onClearFilters
}: ProductFiltersProps) => {
  const [localMinPrice, setLocalMinPrice] = useState(priceRange.min)
  const [localMaxPrice, setLocalMaxPrice] = useState(priceRange.max)

  useEffect(() => {
    setLocalMinPrice(priceRange.min)
    setLocalMaxPrice(priceRange.max)
  }, [priceRange])

  const toggleSupplier = (id: string) => {
    if (selectedSuppliers.includes(id)) {
      onSupplierChange(selectedSuppliers.filter(s => s !== id))
    } else {
      onSupplierChange([...selectedSuppliers, id])
    }
  }

  return (
    <div className="product-filters">
      <div className="filters-card">
        {/* Search */}
        <div className="search-section">
          <div className="search-box">
            <span className="material-icons">search</span>
            <input
              type="text"
              placeholder="Buscar productos, SKU..."
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              className="search-input p1"
            />
            {searchQuery && (
              <button className="clear-search" onClick={() => onSearchChange('')}>
                <span className="material-icons">close</span>
              </button>
            )}
          </div>
        </div>

        {/* Categories */}
        <div className="filter-section">
          <h3 className="filter-title p1-medium">Categorías</h3>
          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => onCategoryChange(cat.id)}
              >
                <span className="material-icons">{cat.icon}</span>
                <span className="category-name l1">{cat.name}</span>
                <span className="category-count l1">({cat.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Suppliers */}
        <div className="filter-section">
          <h3 className="filter-title p1-medium">Proveedores</h3>
          <div className="supplier-list">
            {suppliers.map(s => (
              <button
                key={s.id}
                className={`supplier-item ${selectedSuppliers.includes(s.id) ? 'active' : ''}`}
                onClick={() => toggleSupplier(s.id)}
              >
                <span className="supplier-name l1">{s.name}</span>
                <span className="supplier-count l1">({s.products})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="filter-section">
          <h3 className="filter-title p1-medium">Rango de Precio</h3>
          <div className="price-range">
            <input
              type="number"
              value={localMinPrice}
              min={0}
              onChange={e => setLocalMinPrice(parseInt(e.target.value) || 0)}
              onBlur={() => onPriceRangeChange({ min: localMinPrice, max: localMaxPrice })}
              className="price-input"
            />
            <span>-</span>
            <input
              type="number"
              value={localMaxPrice}
              min={0}
              onChange={e => setLocalMaxPrice(parseInt(e.target.value) || 0)}
              onBlur={() => onPriceRangeChange({ min: localMinPrice, max: localMaxPrice })}
              className="price-input"
            />
          </div>
        </div>

        {/* Sort */}
        <div className="filter-section">
          <h3 className="filter-title p1-medium">Ordenar por</h3>
          <select
            value={sortBy}
            onChange={e => onSortChange(e.target.value)}
            className="sort-select p1"
          >
            <option value="name">Nombre A-Z</option>
            <option value="price">Precio</option>
            <option value="stock">Stock disponible</option>
          </select>
        </div>

        {/* Clear Filters */}
        <div className="filter-section">
          <button className="btn btn-secondary cta1" onClick={onClearFilters}>
            Limpiar todos los filtros
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductFilters
