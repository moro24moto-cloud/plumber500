import { MessageCircle, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext.tsx';
import { buildTelHref, buildWhatsappUrl } from '../utils/seo.ts';

export function FloatingActions() {
  const { data } = useSite();

  const waUrl = buildWhatsappUrl(
    data.settings.whatsappNumber,
    'السلام عليكم، أحتاج إلى خدمة سباكة أو كهرباء في الجبيل.'
  );
  const telUrl = buildTelHref(data.settings.internationalPhone);

  return (
    <>
      {/* Desktop floating WhatsApp button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className="hidden md:inline-flex fixed bottom-6 left-6 z-40 items-center gap-2.5 px-4 py-3 rounded-full bg-[#10B981] hover:bg-[#059669] text-white font-bold text-sm shadow-lg transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">واتساب مباشر</span>
      </a>

      {/* Mobile compact sticky bar (48px height, keeping total sticky <= 15% mobile height) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-12 bg-white border-t border-slate-200 grid grid-cols-2 divide-x divide-x-reverse divide-slate-200 shadow-lg">
        <a
          href={telUrl}
          className="flex items-center justify-center gap-2 bg-[#1E3A8A] text-white font-bold text-sm tabular-nums"
        >
          <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
          <span>اتصال {data.settings.phone}</span>
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#10B981] text-white font-bold text-sm"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>واتساب</span>
        </a>
      </div>
    </>
  );
}
