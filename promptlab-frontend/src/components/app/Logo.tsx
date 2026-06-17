import logoMark from '../../assets/logo-mark.svg';

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <img src={logoMark} width={size} height={size} alt="" />
      <span className="font-sans text-[19px] font-bold tracking-[-0.02em] text-(--text-strong)">
        Prompt<span className="text-(--accent)">Lab</span>
      </span>
    </div>
  );
}
