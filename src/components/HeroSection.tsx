import Image from 'next/image';
import HeroTrackForm from '@/components/HeroTrackForm';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#012255] pt-28 pb-12 sm:pb-14 lg:pb-16"
    >
      <Image
        src="/images/hero-port.jpg"
        alt="Rainy international container port with red semi-truck and gantry cranes"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#011B44]/70 via-[#012255]/25 to-[#011B44]/90"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#011B44]/85 via-[#011B44]/30 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-14">
        <h1 className="max-w-5xl font-display text-[clamp(3.4rem,8.4vw,7.8rem)] uppercase leading-[0.89] tracking-[-0.015em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.35)]">
          BRINGING THE WORLD
          <br />
          CLOSER, ONE DELIVERY
          <br />
          AT A TIME
        </h1>

        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/15 pt-7 lg:flex-row lg:items-end">
          <p className="max-w-md text-base leading-relaxed text-white/90 sm:text-lg">
            <strong className="font-bold text-white">Fast, dependable,</strong> and{' '}
            <strong className="font-bold text-white">most secure</strong> international freight
            shipping across air, ocean, rail, and bonded customs corridors.
          </p>
          <HeroTrackForm />
        </div>
      </div>
    </section>
  );
}
