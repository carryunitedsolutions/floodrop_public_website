import Image from 'next/image';

// Keep this list aligned with the visible traveller modes in Journey Service.
const transportModes = [
  {name: 'Train', image: '/images/transport/train.webp', alt: 'Train beside a station platform'},
  {name: 'Bus', image: '/images/transport/bus.webp', alt: 'Intercity bus outside a terminal'},
  {name: 'Car', image: '/images/transport/car.webp', alt: 'Car travelling along a city road'},
  {name: 'Flight', image: '/images/transport/flight.webp', alt: 'Passenger plane at an airport'},
] as const;

export function TransportModeCards() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {transportModes.map(mode => (
        <li className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm" key={mode.name}>
          <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
            <Image alt={mode.alt} className="object-cover" fill sizes="(min-width: 1024px) 25vw, 50vw" src={mode.image} />
          </div>
          <p className="px-4 py-3 text-center text-base font-black text-floodrop-navy sm:py-4 sm:text-lg">{mode.name}</p>
        </li>
      ))}
    </ul>
  );
}
