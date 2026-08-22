import { WhatsAppIcon } from "./icons";

export default function WhatsAppFloat({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#22b45b] text-white shadow-[0_16px_40px_-8px_rgba(23,130,65,0.6)] transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}