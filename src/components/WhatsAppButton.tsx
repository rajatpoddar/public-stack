import { whatsappUrl } from '../lib/contact'

/** Floating WhatsApp bubble — the primary contact channel for Indian clients. */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/30 transition-transform duration-200 hover:scale-105 active:scale-95 sm:bottom-6 sm:right-6"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-white" aria-hidden="true">
        <path d="M16.004 3C8.832 3 3 8.832 3 16.004c0 2.292.6 4.532 1.74 6.502L3 29l6.633-1.707A12.94 12.94 0 0 0 16.004 29C23.176 29 29 23.168 29 16.004S23.176 3 16.004 3zm0 23.66c-2.146 0-4.252-.58-6.088-1.675l-.437-.26-3.93 1.012 1.05-3.83-.285-.455a10.6 10.6 0 0 1-1.636-5.65c0-5.86 4.77-10.63 10.632-10.63 2.84 0 5.508 1.107 7.514 3.117a10.56 10.56 0 0 1 3.112 7.523c0 5.86-4.77 10.63-10.63 10.63zm5.826-7.954c-.32-.16-1.89-.933-2.183-1.04-.293-.106-.506-.16-.72.16-.213.32-.825 1.04-1.012 1.253-.186.213-.373.24-.693.08-.32-.16-1.35-.498-2.572-1.587-.95-.847-1.592-1.893-1.779-2.213-.187-.32-.02-.493.14-.653.144-.143.32-.373.48-.56.16-.186.213-.32.32-.533.106-.213.053-.4-.027-.56-.08-.16-.72-1.734-.987-2.375-.26-.625-.524-.54-.72-.55h-.613c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667 0 1.573 1.146 3.093 1.306 3.307.16.213 2.255 3.443 5.463 4.827.763.33 1.359.526 1.823.674.767.243 1.465.209 2.017.126.615-.092 1.893-.774 2.16-1.52.267-.747.267-1.387.187-1.52-.08-.134-.294-.214-.614-.374z" />
      </svg>
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-white/10 bg-ink-900 px-3 py-1.5 text-xs font-medium text-cream opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </a>
  )
}
