import React from 'react';
import { ASSETS, PRODUCTS } from '../constants';
import { SectionTitle } from '../components/SectionTitle';
import { PageState, ProductCategory } from '../types';

interface HomeProps {
  onNavigate: (page: PageState) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const featuredProducts = PRODUCTS.slice(0, 4); // Show first 4 as featured

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="relative h-[600px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={ASSETS.hero} 
            alt="Grandma crafting" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl text-white space-y-6">
            <h1 className="text-5xl md:text-6xl font-serif font-bold leading-tight">
              指尖上的<span className="text-chinese-red">非遗</span>传奇
            </h1>
            <p className="text-xl md:text-2xl font-light tracking-wide text-gray-200">
              侯氏布艺 —— 传承百年的温暖与匠心
            </p>
            <div className="pt-6 flex space-x-4">
               <button onClick={() => onNavigate(PageState.PRODUCTS)} className="bg-chinese-red text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition duration-300 shadow-lg hover:shadow-red-900/50">
                 探索产品
               </button>
               <button onClick={() => onNavigate(PageState.STORY)} className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-ink-black transition duration-300">
                 了解故事
               </button>
            </div>
          </div>
        </div>
      </div>

      {/* Core IP Section */}
      <section className="py-20 bg-paper-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <SectionTitle title="核心IP与传承" subtitle="Heritage & Innovation" />
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                  <h3 className="text-2xl font-serif font-bold text-ink-black">百年坚守，一针一线</h3>
                  <p className="text-gray-600 leading-relaxed">
                    侯氏布艺起源于河南省南阳市镇平县，是中原地区民间艺术的瑰宝。它不仅是一种技艺，更是一代代人对美好生活的期盼与祝福。从虎头鞋到刺绣马甲，每一件作品都凝聚着手艺人的心血。
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                     <div className="bg-white p-4 shadow-sm rounded-lg border border-gray-100 text-center">
                        <span className="block text-3xl font-bold text-chinese-red font-serif">100+</span>
                        <span className="text-sm text-gray-500">年传承历史</span>
                     </div>
                     <div className="bg-white p-4 shadow-sm rounded-lg border border-gray-100 text-center">
                        <span className="block text-3xl font-bold text-chinese-red font-serif">50+</span>
                        <span className="text-sm text-gray-500">原创IP设计</span>
                     </div>
                  </div>
              </div>
              <div className="rounded-xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                 <img src={ASSETS.story_1} alt="Inheritor" className="w-full h-auto" />
              </div>
           </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle title="热门推荐" subtitle="Featured Products" />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
               {featuredProducts.map(product => (
                 <div key={product.id} className="group cursor-pointer" onClick={() => onNavigate(PageState.PRODUCTS)}>
                    <div className="aspect-square overflow-hidden rounded-lg bg-gray-100 relative">
                       <img 
                         src={product.image} 
                         alt={product.name} 
                         className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                       />
                       <div className="absolute top-2 right-2 bg-chinese-red text-white text-xs px-2 py-1 rounded">
                          Hot
                       </div>
                    </div>
                    <div className="mt-4 text-center">
                       <h3 className="text-lg font-medium text-ink-black group-hover:text-chinese-red transition-colors">{product.name}</h3>
                       <p className="mt-1 text-xl font-bold text-chinese-red">¥ {product.price}</p>
                    </div>
                 </div>
               ))}
            </div>

            <div className="mt-12 text-center">
               <button onClick={() => onNavigate(PageState.PRODUCTS)} className="inline-flex items-center text-chinese-red border-b-2 border-chinese-red pb-1 hover:opacity-80 transition">
                 查看所有产品 <span className="ml-2">→</span>
               </button>
            </div>
         </div>
      </section>

       {/* Activity Banner */}
      <section className="py-16 bg-chinese-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-chinese-red rounded-2xl overflow-hidden shadow-xl flex flex-col md:flex-row">
              <div className="md:w-1/2 relative min-h-[300px]">
                 <img src={ASSETS.teaching} alt="Workshop" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="md:w-1/2 p-10 md:p-16 text-white flex flex-col justify-center">
                 <h3 className="text-3xl font-serif font-bold mb-4">非遗体验课程</h3>
                 <p className="text-white/90 mb-8 leading-relaxed">
                   亲手制作一个虎头鞋或香囊，感受传统文化的温度。我们要做的不仅仅是展示，更是传承。欢迎学校、企业团体预约体验。
                 </p>
                 <button onClick={() => onNavigate(PageState.COOPERATION)} className="self-start bg-white text-chinese-red px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
                   预约体验
                 </button>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};