import TestimonialsCarousel from '@/components/TestimonialsCarousel';

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="w-full border-t border-[#012255]/8 bg-[#EEF6FC] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        <TestimonialsCarousel />
      </div>
    </section>
  );
}
