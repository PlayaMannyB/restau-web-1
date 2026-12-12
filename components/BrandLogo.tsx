export default function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline gap-1 font-lora font-bold text-2xl tracking-tight text-white whitespace-nowrap shrink-0 ${className}`}
    >
      <span className="text-orange-light">Lasa</span>
      <span>Kitchen</span>
    </span>
  );
}
