/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-[#0D0D0D]/60 backdrop-blur-xl border-b border-white/5">
      <div className="flex items-center gap-8">
        <span className="text-2xl font-black tracking-tighter text-[#00FF41] drop-shadow-[0_0_8px_rgba(0,255,65,0.5)] font-headline">DEVZERO</span>
        <div className="hidden md:flex gap-6 items-center">
          <a className="text-[#00FF41]/60 font-medium font-headline uppercase tracking-widest text-sm hover:text-[#00FF41] transition-all duration-200" href="#roadmap">LỘ TRÌNH</a>
          <a className="text-[#00FF41]/60 font-medium font-headline uppercase tracking-widest text-sm hover:text-[#00FF41] transition-all duration-200" href="#ai-pi">TRỢ LÝ PI</a>
          <a className="text-[#00FF41]/60 font-medium font-headline uppercase tracking-widest text-sm hover:text-[#00FF41] transition-all duration-200" href="#community">CỘNG ĐỒNG</a>
          <a className="text-[#00FF41]/60 font-medium font-headline uppercase tracking-widest text-sm hover:text-[#00FF41] transition-all duration-200" href="#metrics">HỆ THỐNG</a>
        </div>
      </div>
      <button className="bg-primary-container text-on-primary-container px-5 py-2 font-label text-sm uppercase font-bold tracking-tighter hover:shadow-[0_0_20px_rgba(0,255,65,0.5)] transition-all duration-200">
        BẮT ĐẦU
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 lg:px-24 overflow-hidden pt-20">
      <div className="absolute inset-0 z-0 opacity-20">
        <img className="w-full h-full object-cover grayscale brightness-50" alt="abstract data" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGQNXxLioNfsuzUvz7BdZc3oXKNRufZldqF3RsKDih6aMtj7WShG9s32aTqpXf4ptD--EOqhjyUcfUsxRFtDWP0-8anOppkZQnacB4HUueurNuhIZ_e9ANW9DhRia2-NpYCB4Q-HEsLxjg2QTVm5duyqYtaOJp364rItQkd2QPYniEtc_LzTsRUlu96GUN3ZhCVjsynOJLNeFKAkSOh33TWQPF50SHrpROjwpgaJYg5XDRLc6l_nRX9Yuoioi4rhEA82fm9dW7qBHb"/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]"></div>
      </div>
      <div className="relative z-10 max-w-5xl">
        <div className="mb-4 inline-block px-3 py-1 border border-primary-container/30 bg-primary-container/5">
          <p className="font-mono text-primary-container text-xs tracking-tighter uppercase glow-text">HỆ THỐNG: SẴN SÀNG // PROTOCOL_V1.0</p>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-9xl font-black font-headline tracking-tighter text-on-surface leading-[0.95] mb-6 glow-text">
          THOÁT KHỎI <br/>
          <span className="text-primary-container"><span className="glitch-text glitch-jitter" data-text="VÒNG LẶP.">VÒNG LẶP.</span></span> <br/>
          HỌC CODE NGAY.
        </h1>
        <p className="text-lg md:text-xl text-on-surface-variant font-body max-w-xl mb-10 leading-relaxed border-l-2 border-primary-container/20 pl-6">
          Vượt qua giới hạn cơ bản. Làm chủ tư duy kiến trúc qua các giả lập thực tế và kỹ thuật logic chuyên sâu.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-10 py-5 bg-primary-container text-on-primary-container font-label text-xl font-black uppercase tracking-tighter transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,65,0.6)] hard-shadow group">
            THAM GIA NGAY
            <span className="ml-2 group-hover:translate-x-2 transition-transform inline-block font-mono">_&gt;</span>
          </button>
          <a className="px-10 py-5 border border-outline-variant/40 text-on-surface font-label text-xl font-bold uppercase tracking-tighter hover:bg-surface-container-highest/50 transition-all flex items-center justify-center" href="#roadmap">
            LỘ TRÌNH
          </a>
        </div>
      </div>
      <div className="absolute bottom-10 right-10 hidden xl:block w-80 p-4 bg-surface-container-lowest/80 backdrop-blur-md border border-outline-variant/10 font-mono text-[10px] text-primary-container/60">
        <p>&gt; ĐANG TẢI TÀI NGUYÊN...</p>
        <p>&gt; BIÊN DỊCH MODULES...</p>
        <p>&gt; CHƯƠNG TRÌNH 90 NGÀY</p>
        <p className="text-primary-container">&gt; [ ██████████████ ] 100%</p>
      </div>
    </section>
  );
}

function Roadmap() {
  return (
    <section className="py-32 px-6 lg:px-24 bg-surface-container-lowest relative border-y border-white/5" id="roadmap">
      <div className="scanline-overlay absolute inset-0 opacity-10"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <div>
            <h2 className="text-5xl md:text-6xl font-black font-headline text-on-surface uppercase tracking-tight mb-2">HÀNH_TRÌNH</h2>
            <p className="font-mono text-primary-container text-sm">GIAI ĐOẠN KIẾN TRÚC // 90 NGÀY ĐÀO TẠO</p>
          </div>
          <p className="font-body text-on-surface-variant max-w-md text-right uppercase tracking-widest text-xs leading-loose opacity-60">Từ cấu trúc cơ bản đến điều phối hệ thống phức tạp thông qua 3 module protocol cốt lõi.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel border-l-4 border-primary-container p-8 group relative overflow-hidden transition-all hover:bg-surface-container-high/60">
            <span className="font-label text-[10px] text-primary-container opacity-60 block mb-6">PROTOCOL_01 // VISUAL CORE</span>
            <h3 className="text-3xl font-black font-headline text-on-surface mb-4 uppercase tracking-tighter">THÁNG 01: KIẾN TRÚC GIAO DIỆN</h3>
            <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">Làm chủ HTML5/CSS3 qua tư duy cấu trúc hiện đại và phản hồi linh hoạt. Xây dựng nền tảng thị giác vững chắc.</p>
            <div className="space-y-3 mt-auto">
              <div className="flex items-center justify-between text-[10px] font-label uppercase text-primary-container">
                <span>HTML5 &amp; SEO</span>
                <span className="material-symbols-outlined text-sm">check_circle</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-label uppercase text-white/40">
                <span>FLEXBOX &amp; GRID</span>
                <span className="material-symbols-outlined text-sm">circle</span>
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-9xl">architecture</span>
            </div>
          </div>
          <div className="glass-panel border-l-4 border-primary-container/30 p-8 group relative overflow-hidden transition-all hover:bg-surface-container-high/60">
            <span className="font-label text-[10px] text-primary-container/40 block mb-6">PROTOCOL_02 // ACTION LOGIC</span>
            <h3 className="text-3xl font-black font-headline text-on-surface mb-4 uppercase tracking-tighter">THÁNG 02: KỸ THUẬT LOGIC</h3>
            <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">Xây dựng logic bậc cao. Lập trình hàm, xử lý bất đồng bộ và JavaScript chuyên sâu để vận hành hệ thống.</p>
            <div className="space-y-3 mt-auto">
              <div className="flex items-center justify-between text-[10px] font-label uppercase text-white/40">
                <span>DOM MANIPULATION</span>
                <span className="material-symbols-outlined text-sm">circle</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-label uppercase text-white/40">
                <span>ASYNC PROTOCOLS</span>
                <span className="material-symbols-outlined text-sm">lock</span>
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-9xl">terminal</span>
            </div>
          </div>
          <div className="glass-panel border-l-4 border-primary-container/10 p-8 group relative overflow-hidden transition-all hover:bg-surface-container-high/60">
            <span className="font-label text-[10px] text-primary-container/20 block mb-6">PROTOCOL_03 // POWER ENGINE</span>
            <h3 className="text-3xl font-black font-headline text-on-surface mb-4 uppercase tracking-tighter">THÁNG 03: TỔNG HỢP HỆ THỐNG</h3>
            <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">Kết nối Backend. Dùng Python để tự động hóa và đồng bộ hóa dữ liệu hệ thống phức tạp.</p>
            <div className="space-y-3 mt-auto">
              <div className="flex items-center justify-between text-[10px] font-label uppercase text-white/40">
                <span>PYTHON AUTOMATION</span>
                <span className="material-symbols-outlined text-sm">lock</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-label uppercase text-white/40">
                <span>SYSTEM SYNTHESIS</span>
                <span className="material-symbols-outlined text-sm">lock</span>
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-9xl">hub</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AISection() {
  return (
    <section className="py-32 px-6 lg:px-24 bg-background relative overflow-hidden" id="ai-pi">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        <div className="w-full lg:w-1/2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 bg-primary-container animate-pulse"></div>
            <span className="text-primary-container font-bold font-mono text-sm tracking-widest uppercase">PROTOCOL_AI // TRỢ LÝ PI</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black font-headline text-on-surface uppercase tracking-tighter leading-none mb-8">CODE CÙNG <span className="text-primary-container">SIÊU TRÍ TUỆ</span></h2>
          <p className="text-on-surface-variant font-body text-lg mb-12 leading-relaxed max-w-xl">PI không chỉ là chatbot. Đó là một hệ thống phân tích logic thời gian thực, cung cấp gợi ý kiến trúc và gỡ lỗi ngay lập tức trong quá trình bạn thực thi thử thách.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="p-6 bg-surface-container-low border border-primary-container/10 group hover:border-primary-container/40 transition-all">
              <div className="flex items-center gap-4 mb-4">
                <span className="material-symbols-outlined text-primary-container">psychology</span>
                <h4 className="font-bold text-on-surface uppercase text-sm tracking-widest">HỆ THỐNG GỢI Ý</h4>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed">Phân tích context bài tập để đưa ra các Hint thông minh thay vì đáp án thô.</p>
            </div>
            <div className="p-6 bg-surface-container-low border border-primary-container/10 group hover:border-primary-container/40 transition-all">
              <div className="flex items-center gap-4 mb-4">
                <span className="material-symbols-outlined text-primary-container">bug_report</span>
                <h4 className="font-bold text-on-surface uppercase text-sm tracking-widest">GỠ LỖI TRỰC TIẾP</h4>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed">Review code ngay khi bạn commit, chỉ ra lỗi logic và cách tối ưu kiến trúc.</p>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-primary-container/10 rounded-full blur-3xl animate-orb"></div>
            <div className="absolute inset-0 border border-primary-container/20 rounded-full scale-110"></div>
            <div className="absolute inset-0 border border-primary-container/40 rounded-full scale-125 opacity-20"></div>
            <div className="relative w-full h-full bg-[#131313] rounded-full border-4 border-primary-container flex items-center justify-center overflow-hidden shadow-[0_0_60px_rgba(0,255,65,0.2)]">
              <div className="font-headline font-black text-primary-container text-8xl md:text-[160px] tracking-tighter glow-text">PI</div>
              <div className="scanline-overlay absolute inset-0 opacity-40"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section className="py-32 px-6 lg:px-24 bg-surface-container-lowest relative" id="community">
      <div className="scanline-overlay absolute inset-0 opacity-10"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-5xl font-black font-headline text-on-surface uppercase tracking-tighter mb-2">CỘNG ĐỒNG <span className="text-primary-container">ARCHIT3CT</span></h2>
            <p className="font-mono text-white/40 text-sm">// TRƯỜNG THỰC THI GIAO THỨC</p>
          </div>
          <a className="text-xs font-label text-primary-container hover:underline uppercase tracking-widest" href="#">Khám phá toàn bộ [VIEW_ALL]</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 group relative bg-surface-container-low border-l-4 border-primary-container overflow-hidden">
            <div className="aspect-video relative overflow-hidden">
              <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100" alt="Bio-Link Project" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCupG1Rzr16MfLEwgb1uCMfSdnEQPdI0f6TTr8yA7rDrQ2kRIm1_h2o02HwvM_tgF1OWrjJfvg1IKxlQtlyer_LaUUsUlBaKyyiqtinXcsMK1LQtJ_OTEpmzjaWCc0yZUqn7Vjewn1U3QzyPZqfnMbWxbQcV92uUp4kzjSI4z_Yll5u9buUrrwO_hYoGjkZE-NfW8qTfyebIxijiXLENIGSGHDvD9-yKfTFTAWTFAjYjBYTOuRkyBl8CSsWqbaDaN7oeqIti1clzM5o"/>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] to-transparent"></div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-2 py-0.5 bg-primary-container text-on-primary-container font-label text-[10px] font-black uppercase">DỰ ÁN NỔI BẬT</span>
                <span className="text-primary-container font-label text-xs">@null_pointer</span>
              </div>
              <h4 className="text-4xl font-headline font-black uppercase text-on-surface mb-2">BIO-LINK PROTOCOL</h4>
              <div className="flex gap-6 text-on-surface-variant font-label text-[10px] tracking-widest">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">favorite</span> 1.2K LIKES</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">bolt</span> +450 XP</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-4 flex flex-col gap-8">
            <div className="bg-surface-container-high/40 p-6 border-l-2 border-primary-container/30">
              <h5 className="text-primary-container font-label text-[10px] uppercase tracking-widest mb-6">Thảo luận sôi nổi</h5>
              <div className="space-y-6">
                <div className="group cursor-pointer">
                  <p className="text-on-surface font-bold text-sm mb-1 group-hover:text-primary-container transition-colors">Tối ưu Docker images cho Node.js?</p>
                  <p className="text-on-surface-variant text-[10px] uppercase opacity-50">18 trả lời // 2h trước</p>
                </div>
                <div className="group cursor-pointer">
                  <p className="text-on-surface font-bold text-sm mb-1 group-hover:text-primary-container transition-colors">5 lệnh Terminal tăng tốc x2</p>
                  <p className="text-on-surface-variant text-[10px] uppercase opacity-50">45 trả lời // 5h trước</p>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 border border-white/5 flex flex-col items-center justify-center text-center">
              <span className="font-label text-[10px] text-primary-container uppercase tracking-[0.3em] mb-2">Top Contributor</span>
              <div className="w-12 h-12 bg-surface-container-highest border border-primary-container/20 mb-3">
                <img className="w-full h-full object-cover grayscale" alt="avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeivRNt5OY9dRXE9yvwQNRdTRVvyMpHVUFcS-tgbyjw2we1lHaTIDFR2xqSiDbymSLj0EhvuV6OTGcm43czfNkrJrRK-IUKdWbrDJ0YK35KEBSael1ikq4Lw8oCfjF0qxtPSM3ZQt6X1_1mqi6ladrOwAeNv7MkVwVS2dtbbKADOyAsD8T45ppZ_666zWCikGI6VZEfZ4FcwPUKa7KmOONLtskh5zv7YAaLxRdQNMImRoE16Os02h8BdArOPyI0oAJP5Dol0pSVypN"/>
              </div>
              <p className="font-headline font-black text-on-surface text-xl">C0D3_M4ST3R</p>
              <p className="font-label text-[10px] text-primary-container mt-1">12.5K XP</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metrics() {
  return (
    <section className="py-32 px-6 lg:px-24 bg-background border-t border-white/5" id="metrics">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="p-8 bg-surface-container-low border-b-2 border-primary-container text-center">
            <p className="font-label text-xs text-primary-container uppercase tracking-widest mb-2">Người dùng Online</p>
            <h3 className="text-5xl font-black font-headline text-on-surface glow-text">1,240</h3>
            <div className="mt-4 h-1 bg-surface-container-highest w-full"><div className="h-full bg-primary-container w-[75%]"></div></div>
          </div>
          <div className="p-8 bg-surface-container-low border-b-2 border-primary-container/40 text-center">
            <p className="font-label text-xs text-primary-container/60 uppercase tracking-widest mb-2">Tổng số dự án</p>
            <h3 className="text-5xl font-black font-headline text-on-surface">8,492</h3>
            <div className="mt-4 h-1 bg-surface-container-highest w-full"><div className="h-full bg-primary-container/40 w-[60%]"></div></div>
          </div>
          <div className="p-8 bg-surface-container-low border-b-2 border-primary-container/20 text-center">
            <p className="font-label text-xs text-primary-container/60 uppercase tracking-widest mb-2">Thành viên Community</p>
            <h3 className="text-5xl font-black font-headline text-on-surface">15.2K</h3>
            <div className="mt-4 h-1 bg-surface-container-highest w-full"><div className="h-full bg-primary-container/20 w-[40%]"></div></div>
          </div>
          <div className="p-8 bg-surface-container-low border-b-2 border-primary-container text-center">
            <p className="font-label text-xs text-primary-container uppercase tracking-widest mb-2">Lưu lượng Node</p>
            <h3 className="text-5xl font-black font-headline text-primary-container glow-text">HIGH</h3>
            <div className="mt-4 h-1 bg-surface-container-highest w-full"><div className="h-full bg-primary-container w-full animate-pulse"></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-48 px-6 lg:px-24 relative overflow-hidden">
      <div className="scanline-overlay absolute inset-0 opacity-20"></div>
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <h2 className="text-6xl md:text-8xl lg:text-9xl font-black font-headline text-on-surface uppercase tracking-tightest mb-8 leading-none">SẴN SÀNG CHƯA?</h2>
        <p className="text-on-surface-variant text-xl font-mono mb-16 tracking-widest uppercase opacity-60">ĐANG TUYỂN CHỌN THÀNH VIÊN. CÒN LẠI: 12 CHỖ</p>
        <div className="flex justify-center">
          <button className="px-20 py-10 bg-primary-container text-on-primary-container font-label text-3xl font-black uppercase tracking-widest hover:scale-105 hover:shadow-[0_0_60px_rgba(0,255,65,0.7)] transition-all hard-shadow">
            BẮT ĐẦU HÀNH TRÌNH
          </button>
        </div>
        <div className="mt-12 font-mono text-[10px] text-primary-container/40 animate-pulse">
          &gt; ĐANG CHỜ KHỞI TẠO KẾT NỐI... _
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="w-full py-12 px-10 flex flex-col md:flex-row justify-between items-center bg-[#0D0D0D] border-t border-white/5 relative z-10">
      <div className="text-[#00FF41] font-mono text-[10px] tracking-tighter opacity-50 mb-6 md:mb-0">
        © 2024 DEVZERO // KIẾN TRÚC SƯ SỐ // PHIÊN BẢN 2.4.0
      </div>
      <div className="flex gap-12">
        <a className="text-[#00FF41] font-mono text-[10px] tracking-tighter opacity-40 hover:opacity-100 hover:underline transition-all" href="#">BẢO MẬT</a>
        <a className="text-[#00FF41] font-mono text-[10px] tracking-tighter opacity-40 hover:opacity-100 hover:underline transition-all" href="#">QUY TRÌNH</a>
        <a className="text-[#00FF41] font-mono text-[10px] tracking-tighter opacity-40 hover:opacity-100 hover:underline transition-all" href="#">MÃ NGUỒN</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="bg-[#0D0D0D] text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden min-h-screen">
      <Navbar />
      <Hero />
      <Roadmap />
      <AISection />
      <Community />
      <Metrics />
      <CTA />
      <Footer />
      <div className="fixed inset-0 pointer-events-none z-[100] scanline-overlay opacity-10"></div>
    </div>
  );
}
