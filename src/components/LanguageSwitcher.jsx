import { Globe } from "lucide-react";

export default function LanguageSwitcher({ t, lang, onToggle }) {
  const isHindi = lang === "hi";
  const ariaLabel =
    t?.langSwitch?.aria ||
    (isHindi ? "Switch website language to English" : "Switch website language to Hindi");

  return (
    <button
      type="button"
      className="lang-switch-compact"
      onClick={onToggle}
      aria-label={ariaLabel}
      aria-pressed={isHindi}
      title={isHindi ? "Switch to English" : "हिंदी में बदलें"}
    >
      <Globe
        size={15}
        aria-hidden="true"
        style={{
          color: "#D4AF37",
          transition: "transform 0.35s ease",
          transform: isHindi ? "rotate(180deg)" : "rotate(0deg)",
        }}
      />
      <span>{isHindi ? "EN" : "हिं"}</span>
    </button>
  );
}