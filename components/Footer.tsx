import React from 'react';
import { PageState } from '../types';

interface FooterProps {
  onNavigate: (page: PageState) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-ink-black text-chinese-gold py-12 border-t-4 border-chinese-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
             <div className="flex items-center">
                <div className="w-8 h-8 bg-chinese-red rounded-full flex items-center justify-center text-chinese-gold font-serif font-bold border border-chinese-gold mr-2">
                  侯
                </div>
                <span className="font-serif text-2xl font-bold tracking-wider">侯氏布艺</span>
             </div>
             <p className="text-gray-400 text-sm leading-relaxed">
               传承非遗文化，针线之间见真情。源自河南省南阳市镇平县，致力于将传统布艺融入现代生活。
             </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-serif border-b border-gray-700 pb-2 inline-block">快速导航</h3>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate(PageState.PRODUCTS)} className="text-gray-400 hover:text-chinese-red transition-colors">产品中心</button></li>
              <li><button onClick={() => onNavigate(PageState.STORY)} className="text-gray-400 hover:text-chinese-red transition-colors">非遗故事</button></li>
              <li><button onClick={() => onNavigate(PageState.COOPERATION)} className="text-gray-400 hover:text-chinese-red transition-colors">合作方案</button></li>
              <li><button onClick={() => onNavigate(PageState.CONTACT)} className="text-gray-400 hover:text-chinese-red transition-colors">联系我们</button></li>
            </ul>
          </div>

          {/* Contact Brief */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-serif border-b border-gray-700 pb-2 inline-block">联系方式</h3>
            <p className="text-gray-400 text-sm mb-2">地址：河南省南阳市镇平县</p>
            <p className="text-gray-400 text-sm mb-2">电话：0377-XXXX-XXXX</p>
            <p className="text-gray-400 text-sm mb-2">邮箱：contact@housfabric.com</p>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} 侯氏布艺 (Hou's Fabric Art). All rights reserved.
        </div>
      </div>
    </footer>
  );
};