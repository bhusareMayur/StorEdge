import { MessageCircle, Send } from 'lucide-react';
import { buildEnquiryFallbackLinks, type EnquiryPayload } from '../utils/web3forms';

interface Props {
  payload: EnquiryPayload;
  compact?: boolean;
}

export default function EnquiryFallbackActions({ payload, compact = false }: Props) {
  const { whatsappUrl, mailtoUrl } = buildEnquiryFallbackLinks(payload);
  const pad = compact ? 'px-3.5 py-2.5 text-xs' : 'px-4 py-3 text-sm';

  return (
    <div className="flex w-full flex-col gap-2.5 sm:flex-row">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex flex-1 items-center justify-center gap-2 rounded-md bg-emerald-600 font-bold text-white transition-colors hover:bg-emerald-700 ${pad}`}
      >
        <MessageCircle size={16} />
        Send via WhatsApp
      </a>
      <a
        href={mailtoUrl}
        className={`flex flex-1 items-center justify-center gap-2 rounded-md bg-navy font-bold text-white transition-colors hover:bg-navy-dark ${pad}`}
      >
        <Send size={16} />
        Send via Email
      </a>
    </div>
  );
}
