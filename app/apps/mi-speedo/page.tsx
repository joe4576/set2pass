import { appLinks } from "@/lib/constants";
import { AppCtaSection } from "@/components/apps/app-cta-section";
import {
  AppFeaturesSection,
  type Feature,
} from "@/components/apps/app-features-section";
import { AppHeaderSection } from "@/components/apps/app-header-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MiSpeedo | Set2Pass",
  description:
    "MiSpeedo is a free speedometer app from Set2Pass Driving School for iPhone and Android: speed, course, distance, altitude and the road you’re on.",
  alternates: { canonical: "/apps/mi-speedo" },
};

const features: Feature[] = [
  {
    title: "Introducing MiSpeedo",
    description:
      "MiSpeedo shows your speed in mph, kph or knots while you drive. Tap the unit to switch. It also shows the direction you’re heading (your course), the distance you’ve covered on your journey, and your altitude in feet or metres.",
  },
  {
    title: "Know where you are",
    description:
      "The name of the road you’re on is updated every 10 seconds. A GPS indicator shows the strength of your signal: green for a good fix, amber when it’s weak, and red when it’s lost. If the signal is lost, MiSpeedo blanks the speed rather than showing an old reading.",
  },
  {
    title: "Calibrate",
    description:
      "Fine-tune the displayed speed to match your vehicle’s speedometer. Most speedometers read slightly faster than your true speed, so with calibration MiSpeedo agrees with what you see on your dashboard.",
  },
  {
    title: "Make it yours",
    description:
      "Choose the display colour you like. MiSpeedo keeps every colour readable on its black screen, lightening a colour that would be too dark. Choose what to show, and use it upright or turned sideways in landscape.",
  },
  {
    title: "Drive safely",
    description:
      "Set MiSpeedo up before you set off, keep your eyes on the road, and always obey the speed limit. There’s no account to create and no adverts to get in the way.",
  },
];

const MiSpeedoPage = () => {
  return (
    <main id="main-content" tabIndex={-1}>
      <AppHeaderSection
        title="MiSpeedo"
        href="/apps/mi-speedo"
        description={
          "A clear, easy-to-read speedometer from Set2Pass Driving School. See your speed, direction, distance, altitude and the road you’re on, all in one place. Free, with no adverts."
        }
        appStoreLink={appLinks.mispeedo}
        img="/images/mispeedo.webp"
        imageWidth={1280}
        imageHeight={853}
        altText="MiSpeedo app showing a digital speedometer"
      />
      <AppFeaturesSection
        title={"Your easy-to-use driving companion"}
        features={features}
      />
      <AppCtaSection
        title={"Track your speed with confidence"}
        description={"Download MiSpeedo free for iPhone from the App Store."}
        appStoreLink={appLinks.mispeedo}
        buttonText="Get MiSpeedo"
        privacyPolicyLink="/apps/mi-speedo/privacy-policy"
      />
    </main>
  );
};

export default MiSpeedoPage;
