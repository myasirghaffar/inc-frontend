import React, { useState } from 'react'
import Banner from '../../components/banner'
import CategoryTabs from './features/CategoryTabs'
import BookGrid from './features/BookGrid'
import { categories, books } from './features/booksData'

const Books = () => {
    const [activeCategory, setActiveCategory] = useState(1)

    const handleCategoryChange = (categoryId) => {
        setActiveCategory(categoryId)
    }

    return (
        <div>
            <Banner tagLine={`Books`} title={`Beer Industry Digital Library`} pageName={`Books`} parentPage={`Resources`} />
            
            {/* Books Content Section */}
            <div className="bg-white min-h-screen py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Centered Heading */}
                    <div className="text-center mb-6 md:mb-8">
                        <h1 className="text-[1.75rem] md:text-[2.5rem] font-semibold text-primary">Explore by Category</h1>
                    </div>
                    
                    <div className="flex flex-col md:flex-row gap-4 md:gap-0">
                        <CategoryTabs 
                            categories={categories}
                            activeCategory={activeCategory}
                            onCategoryChange={handleCategoryChange}
                        />
                        <BookGrid 
                            books={books}
                            activeCategory={activeCategory}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
} 

export default Books
