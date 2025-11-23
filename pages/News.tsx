import React from 'react';
import { ASSETS } from '../constants';
import { SectionTitle } from '../components/SectionTitle';

export const News: React.FC = () => {
  const newsItems = [
    {
      id: 1,
      title: "非遗传承，妙手生花——南阳新闻联播报道",
      date: "2023-06-15",
      summary: "南阳新闻联播专题报道侯氏布艺，关注非遗传承人如何带领乡村妇女就业增收。",
      image: ASSETS.teaching, // Using teaching context for news
      type: "媒体报道"
    },
    {
      id: 2,
      title: "镇平县文化馆省级非遗《侯氏布艺》教研活动圆满举行",
      date: "2022-05-04",
      summary: "各界专家齐聚一堂，共同探讨布艺文化的保护与创新发展之路。",
      image: ASSETS.coop_meeting,
      type: "活动回顾"
    },
    {
      id: 3,
      title: "非遗进校园，文化共传承",
      date: "2022-04-20",
      summary: "侯氏布艺传承人走进小学课堂，手把手教孩子们制作虎头鞋。",
      image: ASSETS.news_group,
      type: "活动回顾"
    }
  ];

  return (
    <div className="py-16 bg-gray-50 min-h-screen animate-fade-in">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="新闻动态" subtitle="News & Events" />

        <div className="space-y-8">
          {newsItems.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col md:flex-row border border-gray-100">
              <div className="md:w-1/3 h-48 md:h-auto relative">
                 <img src={item.image} alt={item.title} className="w-full h-full object-cover absolute inset-0" />
                 <div className="absolute top-4 left-4 bg-chinese-red text-white text-xs px-2 py-1 rounded">
                   {item.type}
                 </div>
              </div>
              <div className="p-6 md:w-2/3 flex flex-col justify-center">
                 <div className="text-gray-400 text-sm mb-2">{item.date}</div>
                 <h3 className="text-xl font-bold text-ink-black mb-3 hover:text-chinese-red cursor-pointer transition-colors">{item.title}</h3>
                 <p className="text-gray-600 line-clamp-2">{item.summary}</p>
                 <button className="mt-4 text-chinese-gold font-medium self-start hover:underline">阅读更多</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};