import React from 'react';
import { ASSETS } from '../constants';
import { SectionTitle } from '../components/SectionTitle';

export const Cooperation: React.FC = () => {
  const cases = [
    {
      title: "文旅合作",
      desc: "与景区、博物馆联合开发专属文创产品，提升景区文化内涵。",
      img: ASSETS.history_wall,
      tags: ["景区IP", "文创店"]
    },
    {
      title: "企业礼赠",
      desc: "为企业定制带有品牌标识的非遗手工艺品，展现企业文化品位。",
      img: ASSETS.coop_meeting,
      tags: ["高端定制", "年会伴手礼"]
    },
    {
      title: "学校研学",
      desc: "开设非遗手工课程，让学生近距离接触传统文化，培养动手能力。",
      img: ASSETS.teaching,
      tags: ["手工课", "文化讲座"]
    }
  ];

  return (
    <div className="py-16 bg-paper-white animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="合作方案" subtitle="Cooperation Proposals" />

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
          {cases.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden group border border-gray-100">
              <div className="h-56 overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif font-bold text-ink-black mb-4">{item.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {item.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                   {item.tags.map(tag => (
                     <span key={tag} className="px-3 py-1 bg-chinese-gold/10 text-chinese-gold text-sm rounded-full font-medium">
                       #{tag}
                     </span>
                   ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Case Study Layout */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl">
           <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                 <h3 className="text-2xl font-serif font-bold text-ink-black mb-6">典型案例：镇平县文化馆教研活动</h3>
                 <p className="text-gray-600 mb-4">
                   2022年，侯氏布艺与镇平县文化馆深入合作，举办了省级非遗《侯氏布艺》教研活动。
                 </p>
                 <p className="text-gray-600 mb-6">
                   活动邀请了多位非遗传承人现场展示技艺，并与青年设计师探讨如何将传统布艺与现代审美结合。此次活动不仅推广了非遗文化，还促成了多个文创产品的落地。
                 </p>
                 <div className="border-l-4 border-chinese-red pl-4 italic text-gray-500">
                   “非遗不应只在博物馆里，更应在生活中。”
                 </div>
              </div>
              <div className="md:w-1/2 rounded-xl overflow-hidden shadow-lg">
                 <img src={ASSETS.coop_meeting} alt="Meeting" className="w-full h-auto" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};