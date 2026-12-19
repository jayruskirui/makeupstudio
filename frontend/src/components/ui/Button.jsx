const variants = {
  primary: "bg-rose text-white hover:bg-wine",
  outline: "border border-white/70 text-white hover:bg-white hover:text-cocoa",
  dark: "bg-wine text-white hover:bg-plum",
  whatsapp: "bg-[#1f6b4a] text-white hover:bg-[#17543a]",
};

export default function Button({ as: Tag = "a", variant = "primary", className = "", children, ...props }) {
  return <Tag className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${variants[variant]} ${className}`} {...props}>{children}</Tag>;
}
