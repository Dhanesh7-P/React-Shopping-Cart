import React, { useState } from 'react'
import SearchFilter from '../components/SearchFilter'
import CategoryFilter from '../components/CategoryFilter'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'

const ProductList = () => {
  const {products} = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Below is we are setting the filter as per products search and category and passed it to the below mapping where we are displaying products
  const filterProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm) || product.description.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory == "All" || product.category == selectedCategory;

    return matchesCategory && matchesSearch;
  })
  return (
    <>
      <div className='container mx-auto px-4 md:px-8 pt-8'>
        <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <CategoryFilter selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} /> 
        <h2 className="text-2xl font-extrabold mx-auto px-4 md:px-4 pt-4">Featured Gear {products.length}</h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-center items-center">
          {
            filterProducts.map((product,index)=> 
              <ProductCard key={index} product={product}/>
          )}
        </div>
      </div>
    </>
  )
}

export default ProductList