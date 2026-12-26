import type { SVGProps } from 'react';

export function BrandSymbol(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="20 -720 890 720" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="#0b0d12"
        d="M650-361C650-651 480-720 327-720L53-720C35-720 20-706 20-688C20-675 29-664 41-659C60-652 83-637 83-605L83-115C83-83 60-69 41-61C29-56 20-45 20-32C20-14 35 0 53 0L327 0C480 0 650-71 650-361ZM500-361C500-141 428-44 285-44C257-44 227-48 227-101L227-619C227-672 257-676 285-676C429-676 500-587 500-361Z"
      />
      <path fill="#ffb547" d="M802 -108L910 -108A108 108 0 0 1 802 0Z" />
      <path fill="#7ed957" d="M802 -108L802 0A108 108 0 0 1 694 -108Z" />
      <path fill="#4c8df6" d="M802 -108L694 -108A108 108 0 0 1 802 -216Z" />
      <path fill="#f0629a" d="M802 -108L802 -216A108 108 0 0 1 910 -108Z" />
    </svg>
  );
}

export const WHATSAPP_PATH =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z';

export function WhatsAppIcon({ className = 'btn-icon' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d={WHATSAPP_PATH}
      />
    </svg>
  );
}

export type LineIconName =
  | 'target'
  | 'chart'
  | 'megaphone'
  | 'window'
  | 'phone'
  | 'tablet'
  | 'monitor'
  | 'chat'
  | 'search'
  | 'spark'
  | 'pin'
  | 'check';

export function LineIcon({ name, className }: { name: LineIconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {name === 'target' && (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="0.8" />
        </>
      )}
      {name === 'chart' && <path d="M4 20h16M7 16v-4M12 16V8M17 16V5" />}
      {name === 'megaphone' && (
        <>
          <path d="M4 10v4a1 1 0 0 0 1 1h2l9 4V5l-9 4H5a1 1 0 0 0-1 1z" />
          <path d="M19.5 9.5a4 4 0 0 1 0 5" />
        </>
      )}
      {name === 'window' && (
        <>
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M3 9h18" />
        </>
      )}
      {name === 'phone' && (
        <>
          <rect x="6.5" y="2.5" width="11" height="19" rx="3" />
          <path d="M11 18h2" />
        </>
      )}
      {name === 'tablet' && (
        <>
          <rect x="4.5" y="2.5" width="15" height="19" rx="3" />
          <path d="M11 18h2" />
        </>
      )}
      {name === 'monitor' && (
        <>
          <rect x="2.5" y="4" width="19" height="13" rx="2.5" />
          <path d="M9 21h6M12 17v4" />
        </>
      )}
      {name === 'chat' && <path d="M4 20l1.4-4.2A8 8 0 1 1 8.5 18.7z" />}
      {name === 'search' && (
        <>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </>
      )}
      {name === 'spark' && <path d="M12 3l2.1 6.9L21 12l-6.9 2.1L12 21l-2.1-6.9L3 12l6.9-2.1z" />}
      {name === 'pin' && (
        <>
          <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      )}
      {name === 'check' && <path d="m5 12.5 4.5 4.5L19 7.5" />}
    </svg>
  );
}
