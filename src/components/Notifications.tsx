import Image from "next/image";
import { hero } from "@/content/home";

/** Pila de notificaciones de WhatsApp sin contestar: el problema, en la pantalla del cliente. */
export function Notifications() {
  return (
    <ul aria-label={hero.notificationsLabel} className="grid gap-3">
      {hero.notifications.map((n, i) => (
        <li
          key={n.time}
          data-enter
          data-delay={700 + i * 260}
          className={`shadow-hard border-2 border-carbon-black px-4 py-3 ${
            n.unread ? "bg-warm-paper" : "on-dark bg-carbon-black text-warm-paper"
          } ${i === 1 ? "lg:ml-4" : i === 2 ? "lg:ml-8" : ""}`}
        >
          <div className="flex items-center gap-2.5">
            <Image src="/icons/whatsapp.svg" alt="" width={20} height={20} className="size-5 shrink-0" />
            <span className="type-label">WhatsApp</span>
            <span className="ml-auto type-label tabular-nums">{n.time}</span>
            {n.unread && (
              <span className="size-2.5 shrink-0 bg-signal-orange" aria-label="sin leer" role="img" />
            )}
          </div>
          <p className="mt-1.5 text-[0.98rem] font-medium leading-snug">{n.text}</p>
        </li>
      ))}
    </ul>
  );
}
