import { Link } from "@tanstack/react-router";
// import logoAsset from "../../../src/assets/circuit-logo.png.asset.json";
import logo from "../../../src/assets/image/circuit-logo.png";

export function Logo({ className = "" }: { className?: string; showText?: boolean }) {
  return (
    <Link
      to="/"
      aria-label="Circuit Travels & Holidays LLC"
      className={`inline-block shrink-0 min-w-0 ${className}`}
    >
      <span className="inline-block shrink-0 ]">
        <img
          src={logo}
          alt="Circuit Travels & Holidays LLC"
          width={320}
          height={120}
          className="h-10 xs:h-11 sm:h-12 md:h-14 w-auto object-contain"
          style={{ imageRendering: "auto" }}
        />
      </span>
    </Link>
  );
}
