import Image from "next/image";
import lisbonPostcard from "../../../public/lisbon-postcard.webp";

export function AuthShell({
  children,
  heading,
  subheading,
}: {
  children: React.ReactNode;
  heading: string;
  subheading: string;
}) {
  return (
    <main className="page-frame">
      <div className="grid items-start gap-6 md:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        <div>
          <h1 className="page-title">{heading}</h1>
          <p className="page-lead">{subheading}</p>
          <figure className="mt-7 hidden overflow-hidden rounded-sm bg-secondary md:block">
            <Image
              src={lisbonPostcard}
              alt="Illustration of the Alfama rooftops in Lisbon"
              sizes="(min-width: 1152px) 580px, 51vw"
              className="aspect-[1.95] w-full object-cover"
            />
            <figcaption className="px-4 py-2.5 text-sm text-muted-foreground">
              Alfama, Lisbon
            </figcaption>
          </figure>
        </div>
        {children}
      </div>
    </main>
  );
}
