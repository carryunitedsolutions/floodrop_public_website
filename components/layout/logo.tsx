import Image from 'next/image';
import Link from 'next/link';

export function Logo({light = false}: {light?: boolean}) {
  return (
    <Link className={`inline-flex overflow-hidden rounded-xl ${light ? 'ring-1 ring-white/15' : ''}`} href="/" aria-label="Floodrop home">
      <Image
        alt="Floodrop"
        className="h-11 w-auto object-contain"
        height={61}
        priority={!light}
        src="/branding/floodrop-logo.png"
        width={180}
      />
    </Link>
  );
}
