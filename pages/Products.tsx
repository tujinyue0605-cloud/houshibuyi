import React, { useState } from 'react';
import { PRODUCTS, ASSETS } from '../constants';
import { ProductCategory, Product } from '../types';
import { SectionTitle } from '../components/SectionTitle';

export const Products: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const filteredProducts = activeCategory === 'ALL' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const categories = ['ALL', ...Object.values(ProductCategory)];

  // Placeholder function for "Experience Course" visual since it's not in the product array but requested as a category
  const isExperience = activeCategory === ProductCategory.EXPERIENCE;

  return (
    <div className="py-16 bg-gray-50 min-h-screen animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="产品中心" subtitle="Product Center" />

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300 border border-chinese-red/30
                ${activeCategory === cat 
                  ? 'bg-chinese-red text-white shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-red-50'
                }
              `}
            >
              {cat === 'ALL' ? '全部' : cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {!isExperience ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                <div className="aspect-square overflow-hidden bg-gray-100 relative">
                    <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-white text-sm">{product.description}</p>
                    </div>
                </div>
                <div className="p-5">
                    <div className="text-xs text-chinese-gold font-bold tracking-wider mb-1 border border-chinese-gold/30 inline-block px-2 py-0.5 rounded-full">
                        {product.category}
                    </div>
                    <h3 className="text-lg font-bold text-ink-black mb-2 line-clamp-1" title={product.name}>{product.name}</h3>
                    <div className="flex justify-between items-center mt-3">
                        <span className="text-xl font-bold text-chinese-red">¥{product.price}</span>
                        <button className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-chinese-red hover:text-white transition-colors">
                            +
                        </button>
                    </div>
                </div>
                </div>
            ))}
            </div>
        ) : (
            // Experience Course View
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl overflow-hidden shadow-lg flex flex-col">
                    <img src={ASSETS.teaching} alt="Teaching" className="w-full h-64 object-cover" />
                    <div className="p-6">
                        <h3 className="text-2xl font-bold text-ink-black mb-2">非遗进校园研学课</h3>
                        <p className="text-gray-500 mb-4">适合中小学生，了解侯氏布艺历史，亲手制作简单香囊或挂件。</p>
                        <span className="text-chinese-red font-bold text-xl">¥ 60 / 人 (10人起)</span>
                    </div>
                </div>
                <div className="bg-white rounded-xl overflow-hidden shadow-lg flex flex-col">
                    <img src={ASSETS.crafting} alt="Crafting" className="w-full h-64 object-cover" />
                    <div className="p-6">
                        <h3 className="text-2xl font-bold text-ink-black mb-2">成人刺绣体验沙龙</h3>
                        <p className="text-gray-500 mb-4">适合企业团建或爱好者，深度体验传统刺绣技法，制作专属作品。</p>
                        <span className="text-chinese-red font-bold text-xl">¥ 120 / 人</span>
                    </div>
                </div>
            </div>
        )}

        {filteredProducts.length === 0 && !isExperience && (
          <div className="text-center py-20 text-gray-400">
            该分类下暂无产品。
          </div>
        )}
      </div>
    </div>
  );
};