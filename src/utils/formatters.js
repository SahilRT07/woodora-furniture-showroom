export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getWhatsAppConfig() {
  const raw = import.meta.env.VITE_WHATSAPP_NUMBER || '';
  const cleaned = String(raw).replace(/[^\d]/g, '');
  const isConfigured = cleaned.length >= 8;

  return {
    isConfigured,
    number: cleaned,
    buildUrl(message) {
      if (!isConfigured) return null;
      const encoded = encodeURIComponent(message);
      return `https://wa.me/${cleaned}?text=${encoded}`;
    },
  };
}

export function buildProductInquiryMessage(product, selectedColor, quantity = 1) {
  const priceText = formatINR(product.price);
  const colorPart = selectedColor ? ` in ${selectedColor}` : '';
  return `Hello WOODORA Showroom, I would like to inquire about "${product.name}"${colorPart} (Qty: ${quantity}, Listed at ${priceText}). Could you share availability, lead time, and customization options?`;
}
