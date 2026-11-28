import { AppCard } from "@/components/apps/app-card";
import { Container } from "@/components/shared/container";
import { PageHeading } from "@/components/shared/page-heading";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our apps | Set2Pass",
  description:
    "Explore Roundabout Simulator, DriveClass and MiSpeedo, driving apps from Set2Pass for junction practice, route feedback and tracking your journeys.",
};

const apps = [
  {
    name: "Roundabout Simulator",
    href: "/apps/roundabout",
    image: "/images/roundabout-simulator.jpg",
    imageWidth: 1400,
    imageHeight: 644,
    imageAlt:
      "Roundabout Simulator in-car view at a roundabout, looking right at oncoming traffic with the GO button showing",
    description:
      "Roundabout Simulator lets you practise the decisions that matter at real UK roundabouts and junctions. Watch the traffic, tap GO when you judge it’s safe, then replay your drive from any angle to see how close it was.",
  },
  {
    name: "DriveClass",
    href: "/apps/driveclass",
    image: "/images/driveclass-route.webp",
    imageWidth: 1320,
    imageHeight: 2868,
    imageAlt:
      "DriveClass iPhone route map showing a demonstration drive with colour-coded feedback",
    description:
      "Record lessons, review a colour-coded route, follow student history and progress, and share PDF reports with DriveClass.",
  },
  {
    name: "MiSpeedo",
    href: "/apps/mi-speedo",
    image: "/images/mispeedo.webp",
    imageWidth: 1280,
    imageHeight: 853,
    imageAlt: "MiSpeedo app showing a digital speedometer on an iPhone",
    description:
      "Track your speed, direction and distance in one place. Choose your display colours and calibrate the GPS speed to match your vehicle's speedometer.",
  },
];

const AppsPage = () => (
  <main id="main-content" tabIndex={-1}>
    <section
      className="py-10 min-[700px]:py-[60px]"
      aria-labelledby="apps-title"
    >
      <Container>
        <PageHeading id="apps-title" variant="compact">
          Our apps
        </PageHeading>
        <p className="mt-6 max-w-[620px]">
          Driving apps from Set2Pass, built to help you practise between
          lessons, review your driving and keep track of your journeys.
        </p>
        <div className="mt-10 grid gap-8 min-[700px]:grid-cols-2">
          {apps.map((app) => (
            <AppCard key={app.href} {...app} />
          ))}
        </div>
      </Container>
    </section>
  </main>
);

export default AppsPage;
