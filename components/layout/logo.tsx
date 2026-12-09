import Image from 'next/image';
import Link from 'next/link';

export function Logo({light = false}: {light?: boolean}) {
  return (
    <Link className="flex items-center gap-2.5" href="/" aria-label="Floodrop home">
      <span className="grid size-10 place-items-center overflow-hidden rounded-xl bg-floodrop-amber">
        <Image src="/branding/floodrop-icon.png" alt="" width={40} height={40} className="size-full object-cover" />
      </span>
      <span className={`text-[1.45rem] font-black tracking-[-0.055em] ${light ? 'text-white' : 'text-floodrop-navy'}`}>floodrop</span>
    </Link>
  );
}
