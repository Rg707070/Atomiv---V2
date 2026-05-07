'use client';

export default function TradingWidget() {
  return (
    <div className="flex flex-col h-[600px] w-full gap-4">
      <div className="flex items-center justify-between bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
        <div>
          <h3 className="text-xl font-black text-slate-900">מעקב מניות Large-Cap</h3>
          <p className="text-sm text-slate-500 font-bold mt-1">אסטרטגיה: טרנד עולה | שווי {'>'} $10B</p>
        </div>
        <div className="px-4 py-2 bg-green-50 text-green-600 rounded-xl font-black text-sm">
          Market Open
        </div>
      </div>
      
      <div className="flex-1 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl bg-white">
        <iframe 
          src="https://s.tradingview.com/widgetembed/?symbol=NASDAQ%3ANVDA&theme=light&interval=D&hidesidetoolbar=1" 
          className="w-full h-full border-none"
        />
      </div>
    </div>
  );
}