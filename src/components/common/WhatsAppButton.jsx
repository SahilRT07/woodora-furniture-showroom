import { useState } from 'react';
import { MessageCircle, Info } from 'lucide-react';
import { getWhatsAppConfig } from '../../utils/formatters';
import './WhatsAppButton.css';

export default function WhatsAppButton({
  message,
  label = 'Inquire on WhatsApp',
  variant = 'outline',
  size = 'md',
  fullWidth = false,
  className = '',
}) {
  const [showDemoFallback, setShowDemoFallback] = useState(false);
  const { isConfigured, buildUrl } = getWhatsAppConfig();
  const whatsappUrl = buildUrl(message);

  if (isConfigured && whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`wa-btn wa-btn--${variant} wa-btn--${size} ${fullWidth ? 'wa-btn--full' : ''} ${className}`}
      >
        <MessageCircle size={17} strokeWidth={1.75} />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <div className={`wa-demo-wrap ${fullWidth ? 'wa-demo-wrap--full' : ''} ${className}`}>
      <button
        type="button"
        onClick={() => setShowDemoFallback((prev) => !prev)}
        className={`wa-btn wa-btn--${variant} wa-btn--${size} ${fullWidth ? 'wa-btn--full' : ''}`}
        aria-expanded={showDemoFallback}
      >
        <MessageCircle size={17} strokeWidth={1.75} />
        <span>{label}</span>
      </button>

      {showDemoFallback && (
        <div className="wa-demo-fallback" role="status">
          <div className="wa-demo-fallback__head">
            <Info size={15} />
            <strong>WhatsApp Demo Fallback</strong>
          </div>
          <p>
            No live showroom number is set in <code>VITE_WHATSAPP_NUMBER</code>. When configured,
            this button opens WhatsApp with the pre-filled inquiry below:
          </p>
          <blockquote className="wa-demo-fallback__preview">{message}</blockquote>
        </div>
      )}
    </div>
  );
}
