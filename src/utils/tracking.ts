import { SITE_CONFIG } from '../config/siteConfig';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

export function buildCheckoutUrl(baseUrl: string): string {
  if (typeof window === 'undefined') return baseUrl;

  try {
    const currentParams = new URLSearchParams(window.location.search);
    const target = new URL(baseUrl);
    const utmKeys = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_content',
      'utm_term',
      'fbclid',
      'gclid',
      'sck',
      'src',
    ];

    utmKeys.forEach((key) => {
      const value = currentParams.get(key);
      if (value && !target.searchParams.has(key)) {
        target.searchParams.set(key, value);
      }
    });

    // Preserva quaisquer outros parâmetros utm_* adicionais
    currentParams.forEach((value, key) => {
      if (key.startsWith('utm_') && !target.searchParams.has(key)) {
        target.searchParams.set(key, value);
      }
    });

    return target.toString();
  } catch {
    return baseUrl;
  }
}

export function initMetaPixel(hasConsent = true): void {
  const { metaPixelId, requireConsentForPageView } = SITE_CONFIG.tracking;
  if (!metaPixelId || typeof window === 'undefined') return;
  if (requireConsentForPageView && !hasConsent) return;
  if (window.fbq) return;

  interface FbqFunction {
    (...args: unknown[]): void;
    queue?: unknown[][];
    loaded?: boolean;
    version?: string;
    push?: FbqFunction;
  }
  const fbqStub: FbqFunction = (...args: unknown[]) => {
    if (!fbqStub.queue) fbqStub.queue = [];
    fbqStub.queue.push(args);
  };
  fbqStub.push = fbqStub;
  fbqStub.loaded = true;
  fbqStub.version = '2.0';
  fbqStub.queue = [];
  window.fbq = fbqStub;
  window._fbq = fbqStub;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  window.fbq('init', metaPixelId);
  window.fbq('track', 'PageView');
}

export function trackInitiateCheckout(planName: 'Plano Básico' | 'Plano Completo', value: number): void {
  const { metaPixelId, trackInitiateCheckoutOnClick } = SITE_CONFIG.tracking;
  if (!metaPixelId || !trackInitiateCheckoutOnClick || typeof window === 'undefined') return;
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'InitiateCheckout', {
      content_name: `${SITE_CONFIG.productName} - ${planName}`,
      currency: 'BRL',
      value,
    });
  }
}

export function scrollToSection(sectionId: string): void {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
}
