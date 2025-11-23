import React from 'react';
import { SectionTitle } from '../components/SectionTitle';

export const Contact: React.FC = () => {
  return (
    <div className="py-16 bg-paper-white animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="联系我们" subtitle="Get in Touch" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="bg-chinese-red text-white rounded-2xl p-10 shadow-xl relative overflow-hidden">
             <div className="relative z-10">
                <h3 className="text-2xl font-serif font-bold mb-8 border-b border-white/20 pb-4">联系方式</h3>
                <div className="space-y-6">
                   <div className="flex items-start">
                      <svg className="w-6 h-6 mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                      <div>
                        <p className="font-bold opacity-80 uppercase text-sm mb-1">地址</p>
                        <p className="text-lg">河南省南阳市镇平县侯氏布艺文化馆</p>
                      </div>
                   </div>
                   <div className="flex items-start">
                      <svg className="w-6 h-6 mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                      <div>
                        <p className="font-bold opacity-80 uppercase text-sm mb-1">邮箱</p>
                        <p className="text-lg">contact@housfabric.com</p>
                      </div>
                   </div>
                   <div className="flex items-start">
                      <svg className="w-6 h-6 mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                      <div>
                        <p className="font-bold opacity-80 uppercase text-sm mb-1">电话</p>
                        <p className="text-lg">0377-6666-8888</p>
                      </div>
                   </div>
                </div>
                
                <div className="mt-10 pt-8 border-t border-white/20">
                   <p className="mb-4 font-bold">关注我们</p>
                   <div className="w-32 h-32 bg-white p-2 rounded-lg">
                      {/* QR Code Placeholder */}
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs text-center">
                        微信公众号<br/>二维码
                      </div>
                   </div>
                </div>
             </div>
             {/* Decorative Circle */}
             <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-chinese-gold/20 rounded-full blur-3xl"></div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl p-10 shadow-lg border border-gray-100">
             <h3 className="text-2xl font-serif font-bold text-ink-black mb-6">在线留言</h3>
             <form className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">您的姓名</label>
                   <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-chinese-red focus:border-transparent transition outline-none" placeholder="请输入姓名" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">联系电话</label>
                   <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-chinese-red focus:border-transparent transition outline-none" placeholder="请输入手机号码" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">合作意向 / 留言内容</label>
                   <textarea rows={5} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-chinese-red focus:border-transparent transition outline-none" placeholder="请描述您的需求（如：产品订购、商务合作、研学预约等）"></textarea>
                </div>
                <button type="button" className="w-full bg-ink-black text-white font-bold py-4 rounded-lg hover:bg-chinese-red transition-colors duration-300 shadow-lg">
                  提交信息
                </button>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
};