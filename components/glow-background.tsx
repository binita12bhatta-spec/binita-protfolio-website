export function GlowBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan/20 blur-3xl" />
      <div className="absolute -right-20 top-24 h-[28rem] w-[28rem] rounded-full bg-violet/10 blur-3xl" />
      <div className="absolute -left-24 bottom-8 h-80 w-80 rounded-full bg-[#d9bda8]/35 blur-3xl" />
      <div className="grid-texture absolute inset-x-0 top-0 h-[36rem] opacity-35" />
    </div>
  );
}
