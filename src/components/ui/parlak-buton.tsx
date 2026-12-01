import type { ComponentProps } from "react";
import "./parlak-buton.css";

/** Kurdele bordosu, parlak, hap şeklinde, ✦ simgeli buton. */
export default function ParlakButon({
  children,
  className = "",
  ...props
}: ComponentProps<"button">) {
  return (
    <button type="button" className={`parlak-buton ${className}`} {...props}>
      <span className="parlak-buton-ic">
        <span className="parlak-buton-yazi">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="parlak-buton-yildiz">
            <path d="M12 0C12.9 7.4 16.6 11.1 24 12 16.6 12.9 12.9 16.6 12 24 11.1 16.6 7.4 12.9 0 12 7.4 11.1 11.1 7.4 12 0Z" />
          </svg>
          <span>{children}</span>
        </span>
      </span>
    </button>
  );
}
