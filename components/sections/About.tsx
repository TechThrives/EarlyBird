import { aboutDetails } from "@/lib/constants";
import { IconSparkles } from "@tabler/icons-react";

export default function About() {
  return (
    <section id={aboutDetails.sectionId} className="flex flex-col py-24">
      {/* Badge */}
      <div className="flex bg-card items-center gap-2 self-start rounded-full border px-3 py-2">
        <IconSparkles className="text-primary size-4" />
        <p className="text-muted-foreground text-xs font-medium">{aboutDetails.sectionLabel}</p>
      </div>

      {/* Title */}
      <div className="mt-5 flex flex-col">
        <h2 className="text-foreground text-xl font-semibold md:text-2xl max-w-2xl">{aboutDetails.description}</h2>
      </div>

      {/* Features */}
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {aboutDetails.features.map((item, idx) => {
          const Icon = item.icon;

          return (
            <div
              key={idx}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border bg-card p-6 text-center"
            >
              <Icon className="text-primary size-6" />
              <p className="text-sm font-semibold text-muted-foreground">{item.label}</p>
            </div>
          );
        })}
      </div>

      {/* Video */}
      <div className="mt-16 w-full overflow-hidden rounded-3xl border-4 shadow-lg">
        <video
          src={aboutDetails.videoSrc}
          className="h-auto w-full object-cover"
          loop
          autoPlay
          playsInline
          muted
          aria-label="About section product demo video"
        />
      </div>
    </section>
  );
}
