import type { ComponentProps, ReactNode } from "react";
import "./parlak-buton.css";

function Icerik({ children }: { children: ReactNode }) {
  return (
    <span className="parlak-buton-ic">
      <span className="parlak-buton-yazi">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="parlak-buton-yildiz">
          <path d="M12 0C12.9 7.4 16.6 11.1 24 12 16.6 12.9 12.9 16.6 12 24 11.1 16.6 7.4 12.9 0 12 7.4 11.1 11.1 7.4 12 0Z" />
        </svg>
        <span>{children}</span>
      </span>
    </span>
  );
}

/** Kurdele bordosu, parlak, hap şeklinde, ✦ simgeli buton. */
export default function ParlakButon({
  children,
  className = "",
  ...props
}: ComponentProps<"button">) {
  return (
    <button type="button" className={`parlak-buton ${className}`} {...props}>
      <Icerik>{children}</Icerik>
    </button>
  );
}

/** Aynı görünümde, başka sayfaya giden bağlantı. */
export function ParlakLink({
  children,
  className = "",
  ...props
}: ComponentProps<"a">) {
  return (
    <a className={`parlak-buton ${className}`} {...props}>
      <Icerik>{children}</Icerik>
    </a>
  );
}
