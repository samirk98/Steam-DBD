export default function SteamFooter() {
  return (
    <footer className="bg-[#171a21] border-t border-[#2a475e]/30 mt-12">
      <div className="max-w-[940px] mx-auto py-[30px] px-1">
        {/* Top section */}
        <div className="flex items-start gap-4 mb-6">
          <svg viewBox="0 0 30 30" className="w-[32px] h-[32px] fill-[#8f98a0]/40 shrink-0">
            <path d="M15 0C6.716 0 0 6.716 0 15c0 7.384 5.344 13.52 12.377 14.77l3.573-4.52a6.5 6.5 0 0 1-1.95-.3l-2.846 2.062a4.5 4.5 0 0 1-5.73-6.125l-4.73-1.93A13.004 13.004 0 0 0 15 28c7.18 0 13-5.82 13-13S22.18 2 15 2V0z"/>
          </svg>
          <div>
            <div className="text-[11px] text-[#8f98a0]/50 leading-[1.6]">
              © Valve Corporation. All rights reserved. All trademarks are property of their respective owners in the US and other countries.
            </div>
            <div className="text-[11px] text-[#8f98a0]/50 leading-[1.6]">
              VAT included in all prices where applicable.
            </div>
          </div>
        </div>

        {/* Bottom links */}
        <div className="flex items-center gap-3 text-[11px] text-[#8f98a0]/40 border-t border-[#2a475e]/20 pt-4">
          <a href="#" className="hover:text-[#c6d4df] transition-colors duration-200">Privacy Policy</a>
          <span>|</span>
          <a href="#" className="hover:text-[#c6d4df] transition-colors duration-200">Legal</a>
          <span>|</span>
          <a href="#" className="hover:text-[#c6d4df] transition-colors duration-200">Steam Subscriber Agreement</a>
          <span>|</span>
          <a href="#" className="hover:text-[#c6d4df] transition-colors duration-200">Refunds</a>
          <span>|</span>
          <a href="#" className="hover:text-[#c6d4df] transition-colors duration-200">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
