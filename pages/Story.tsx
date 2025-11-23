import React from 'react';
import { ASSETS } from '../constants';
import { SectionTitle } from '../components/SectionTitle';

export const Story: React.FC = () => {
  return (
    <div className="py-16 bg-paper-white animate-fade-in">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="非遗故事" subtitle="Our Heritage" />
        
        {/* Timeline Section */}
        <div className="relative border-l-4 border-chinese-red/20 ml-6 md:ml-0 space-y-12 md:space-y-24">
          
          {/* Section 1: Origins */}
          <div className="relative pl-12 md:pl-0">
             <div className="md:absolute md:left-[-27px] md:top-0 w-14 h-14 bg-chinese-red rounded-full flex items-center justify-center text-white font-bold border-4 border-paper-white shadow-lg z-10 mb-4 md:mb-0">
               源起
             </div>
             <div className="md:flex md:justify-between items-start group">
                <div className="md:w-5/12 mb-6 md:mb-0 md:text-right md:pr-12">
                   <h3 className="text-2xl font-serif font-bold text-ink-black mb-2">匠心初运</h3>
                   <p className="text-gray-600 leading-relaxed">
                     侯氏布艺的历史可以追溯到清末民初。那时的侯氏先祖便以精湛的针线活闻名乡里。从最初的缝补衣物，到后来制作寓意吉祥的虎头鞋、绣花帽，每一针一线都寄托着对家人的爱与对生活的祈愿。
                   </p>
                </div>
                <div className="md:w-6/12">
                   <div className="rounded-lg overflow-hidden shadow-lg border-8 border-white">
                      <img src={ASSETS.hero} alt="Origins" className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700" />
                   </div>
                   <p className="text-sm text-gray-500 mt-2 text-center italic">老一辈手艺人的专注</p>
                </div>
             </div>
          </div>

           {/* Section 2: Inheritance */}
           <div className="relative pl-12 md:pl-0">
             <div className="md:absolute md:left-[-27px] md:top-0 w-14 h-14 bg-chinese-gold rounded-full flex items-center justify-center text-white font-bold border-4 border-paper-white shadow-lg z-10 mb-4 md:mb-0">
               传承
             </div>
             <div className="md:flex md:flex-row-reverse md:justify-between items-start group">
                <div className="md:w-5/12 mb-6 md:mb-0 md:pl-12">
                   <h3 className="text-2xl font-serif font-bold text-ink-black mb-2">口传心授</h3>
                   <p className="text-gray-600 leading-relaxed">
                     传承人不仅仅是技艺的继承者，更是文化的守护者。在侯氏家族，布艺技艺通过口传心授的方式代代相传。新一代传承人不仅继承了老一辈的技法，更致力于整理和记录这些珍贵的民间艺术档案。
                   </p>
                </div>
                <div className="md:w-6/12">
                   <div className="rounded-lg overflow-hidden shadow-lg border-8 border-white">
                      <img src={ASSETS.crafting} alt="Detail" className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700" />
                   </div>
                </div>
             </div>
          </div>

          {/* Section 3: Global & Future */}
          <div className="relative pl-12 md:pl-0">
             <div className="md:absolute md:left-[-27px] md:top-0 w-14 h-14 bg-chinese-red rounded-full flex items-center justify-center text-white font-bold border-4 border-paper-white shadow-lg z-10 mb-4 md:mb-0">
               远航
             </div>
             <div className="md:flex md:justify-between items-start group">
                <div className="md:w-5/12 mb-6 md:mb-0 md:text-right md:pr-12">
                   <h3 className="text-2xl font-serif font-bold text-ink-black mb-2">走向世界</h3>
                   <p className="text-gray-600 leading-relaxed">
                     如今，侯氏布艺不再局限于乡野。我们积极拓展海外市场，参加国际文化交流展。从传统的虎头元素到结合现代审美的文创产品，侯氏布艺正在向世界展示东方美学的独特魅力。我们建立了非遗工坊，让更多年轻人参与其中。
                   </p>
                </div>
                <div className="md:w-6/12">
                   <div className="rounded-lg overflow-hidden shadow-lg border-8 border-white">
                      <img src={ASSETS.history_wall} alt="Exhibition" className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700" />
                   </div>
                   <p className="text-sm text-gray-500 mt-2 text-center italic">非遗文化馆展览墙</p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};