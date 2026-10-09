import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export function GlowButton({ href, children, icon, variant = "primary", download, type, disabled, className = "" }) {
  const Component = type ? motion.button : motion.a;
  return (
    <Component {...(type ? { type, disabled } : { href, download })} className={`button ${variant === "primary" ? "button-primary" : "button-outline"} ${className}`} whileHover={disabled ? undefined : { y: -2 }} whileTap={disabled ? undefined : { scale: 0.98 }}>
      {children}{icon && <FontAwesomeIcon icon={icon} aria-hidden="true" />}
    </Component>
  );
}
