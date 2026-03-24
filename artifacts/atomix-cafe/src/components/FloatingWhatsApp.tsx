import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-2 bg-black/80 backdrop-blur-sm text-white text-sm rounded-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300">
        Chat with us
        <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 border-l-4 border-l-black/80 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
      </div>
      <a
        href="https://wa.me/918876360795"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-transform hover:-translate-y-1 hover:scale-110 hover:shadow-xl hover:shadow-[#25D366]/40 active:scale-95 ring-2 ring-[#25D366]/50 animate-pulse"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-8 w-8" />
      </a>
    </div>
  );
}
