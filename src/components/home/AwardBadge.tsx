import Image from "next/image";
import { Container } from "@/components/ui/Container";

export function AwardBadge() {
  return (
    <section className="bg-brand-white py-16 sm:py-20">
      <Container className="flex justify-center">
        <Image
          src="/award-canadian-choice-2027.png"
          alt="Canadian Choice Award Finalist 2027"
          width={1048}
          height={995}
          className="h-56 w-auto sm:h-72"
        />
      </Container>
    </section>
  );
}
