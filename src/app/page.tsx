import { Hero } from "@/components/hero";
import { Booking, ClinicTour, ContactBand, Departments, Doctors, Faq, Matcher, Vip } from "@/components/home";

export default function Home() {
  return (
    <>
      <Hero />
      <Departments />
      <Matcher />
      <ClinicTour />
      <Vip />
      <Doctors />
      <Booking />
      <Faq />
      <ContactBand />
    </>
  );
}
