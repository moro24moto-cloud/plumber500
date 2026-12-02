import { useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { useSite } from '../context/SiteContext.tsx';
import { buildWhatsappUrl } from '../utils/seo.ts';

interface ContactFormSectionProps {
  defaultService?: string;
  compact?: boolean;
}

export function ContactFormSection({
  defaultService = '',
  compact = false,
}: ContactFormSectionProps) {
  const { data } = useSite();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState(
    defaultService || data.services[0]?.shortTitle || 'إصلاح أعطال السباكة'
  );
  const [problemDetails, setProblemDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    phone: string;
    serviceType: string;
    problemDetails: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, serviceType, problemDetails }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setError(json.error || 'تعذر إرسال الطلب، يرجى التحقق من البيانات والمحاولة مجدداً.');
        return;
      }
      setSubmittedPayload({ name, phone, serviceType, problemDetails });
      setName('');
      setPhone('');
      setProblemDetails('');
    } catch {
      setError('حدث خطأ في الاتصال بالخادم، يمكنك التواصل مباشرة عبر الهاتف أو الواتساب.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedPayload) {
    const waHref = buildWhatsappUrl(
      data.settings.whatsappNumber,
      `طلب خدمة جديد من الموقع:\nالاسم: ${submittedPayload.name}\nالجوال: ${submittedPayload.phone}\nالخدمة: ${submittedPayload.serviceType}\nالتفاصيل: ${submittedPayload.problemDetails}`
    );

    return (
      <div className="bg-white border border-emerald-200 rounded-xl p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-7 h-7 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-xl font-bold text-[#102554]">
              تم استلام طلبك بنجاح
            </h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              شكراً لتواصلك مع {data.settings.siteName}. تم تسجيل طلبك بنجاح وسيتواصل معك المختص
              عبر الرقم المسجل في أقرب وقت ممكن.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white font-bold text-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>إرسال نسخة سريعة عبر واتساب</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmittedPayload(null)}
            className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-[#102554] hover:bg-slate-50 transition-colors"
          >
            إرسال طلب آخر
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white border border-slate-200 rounded-xl ${
        compact ? 'p-6' : 'p-6 sm:p-8'
      } space-y-5`}
      noValidate
    >
      <div>
        <h3 className="font-display text-xl font-bold text-[#102554]">اطلب خدمة أو معاينة</h3>
        <p className="text-sm text-slate-600 mt-1">
          املأ البيانات التالية وسنتواصل معك لتحديد تفاصيل الخدمة والموعد المناسب.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 font-medium"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-bold text-[#102554] mb-1.5">
            الاسم الكريم
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="أدخل اسمك"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-[#F7F9FC] text-sm text-[#102554] focus:bg-white focus:border-[#1E3A8A] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-bold text-[#102554] mb-1.5">
            رقم الجوال
          </label>
          <input
            id="contact-phone"
            type="tel"
            dir="ltr"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="05XXXXXXXX"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-[#F7F9FC] text-sm text-[#102554] text-right focus:bg-white focus:border-[#1E3A8A] focus:outline-none transition-colors tabular-nums"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-service" className="block text-sm font-bold text-[#102554] mb-1.5">
          نوع الخدمة المطلوبة
        </label>
        <select
          id="contact-service"
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-[#F7F9FC] text-sm text-[#102554] focus:bg-white focus:border-[#1E3A8A] focus:outline-none transition-colors"
        >
          {data.services.map((srv) => (
            <option key={srv.id} value={srv.shortTitle}>
              {srv.shortTitle}
            </option>
          ))}
          <option value="صيانة شاملة سباكة وكهرباء">صيانة شاملة سباكة وكهرباء</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-details" className="block text-sm font-bold text-[#102554] mb-1.5">
          طبيعة المشكلة أو العمل المطلوب
        </label>
        <textarea
          id="contact-details"
          rows={3}
          required
          value={problemDetails}
          onChange={(e) => setProblemDetails(e.target.value)}
          placeholder="اشرح باختصار العطل أو الخدمة المطلوبة..."
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-[#F7F9FC] text-sm text-[#102554] focus:bg-white focus:border-[#1E3A8A] focus:outline-none transition-colors"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1E3A8A] hover:bg-[#102554] disabled:opacity-60 text-white font-bold text-sm transition-colors"
        >
          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{submitting ? 'جاري الإرسال...' : 'إرسال الطلب الآن'}</span>
        </button>

        <a
          href={buildWhatsappUrl(
            data.settings.whatsappNumber,
            `السلام عليكم، أحتاج خدمة (${serviceType}) في الجبيل.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#10B981] text-[#047857] hover:bg-emerald-50 font-bold text-sm transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>إرسال عبر واتساب</span>
        </a>
      </div>
    </form>
  );
}
