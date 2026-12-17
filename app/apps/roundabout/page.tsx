import { AppCtaSection } from "@/components/apps/app-cta-section";
import { AppFeature } from "@/components/apps/app-feature";
import {
  AppFeaturesSection,
  type Feature,
} from "@/components/apps/app-features-section";
import { AppHeaderSection } from "@/components/apps/app-header-section";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { appLinks } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Roundabout Simulator | Set2Pass",
  description:
    "Roundabout Simulator: practise judging traffic at real UK roundabouts and junctions. Watch, choose your moment, then replay your drive. Two scenarios free.",
  alternates: { canonical: "/apps/roundabout" },
};

const features: Feature[] = [
  {
    title: "Developed by driving instructors",
    description:
      "Built by professional driving instructors around the junctions learners find hardest. Every scenario follows the Highway Code and links to the rules behind it.",
  },
  {
    title: "Watch, practise, replay",
    description: (
      <>
        <p>
          Watch how traffic flows through each junction from in-car, overhead
          and roadside views. In Practice, pick your route and tap GO when you
          judge it’s safe to move off. The car drives itself, so you can
          concentrate on the decision.
        </p>
        <p>
          Then replay your attempt from any view and try again against the same
          traffic.
        </p>
      </>
    ),
  },
  {
    title: "11 real UK road situations",
    description:
      "Single-lane, two-lane, mini and double mini roundabouts, linked two-lane roundabouts at Brockhurst in Gosport, a T-junction, crossroads, a box junction with traffic lights, a meeting situation, a dual carriageway overtake and merge in turn.",
  },
  {
    title: "Day and night",
    description:
      "Switch between day and night at any time, even mid-run, and see how headlights and street lighting change what you can judge.",
  },
  {
    title: "Free to try",
    description:
      "The single-lane roundabout and T-junction are free. One purchase unlocks the other nine scenarios. There is no subscription, no adverts and no sign-in.",
  },
  {
    title: "For learners and instructors",
    description:
      "Use it between lessons to sharpen your judgement of gaps and closing speeds, or in a lesson to talk through a junction before driving it. Roundabout Simulator is a practice aid and doesn’t replace lessons with a qualified instructor.",
  },
];

const RoundaboutPage = () => (
  <main id="main-content" tabIndex={-1}>
    <AppHeaderSection
      title="Roundabout Simulator"
      href="/apps/roundabout"
      description="Roundabout Simulator lets you practise the decisions that matter at real UK roundabouts and junctions. Watch the traffic, tap GO when you judge it’s safe, then replay your drive from any angle to see how close it was."
      appStoreLink={appLinks.roundabout}
      googlePlayLink={appLinks.roundaboutGooglePlay}
      img="/images/roundabout-simulator.jpg"
      imageWidth={1400}
      imageHeight={644}
      altText="Roundabout Simulator in-car view at a roundabout, looking right at oncoming traffic with the GO button showing"
    />
    <AppFeaturesSection
      title="Practise your judgement between lessons"
      features={features}
    />
    <Section id="support" aria-labelledby="support-title">
      <SectionHeader id="support-title" title="Help and support" />
      <AppFeature
        title="Restore your purchase"
        description={
          <>
            <p>
              If you bought the full version and the scenarios show as locked,
              for example on a new device:
            </p>
            <ol className="mt-2.5 mb-3 list-decimal pl-5">
              <li>
                Sign in to the App Store or Google Play with the account you
                bought it with.
              </li>
              <li>Connect to the internet and open the app.</li>
              <li>
                Tap <b>Restore purchases</b> on the scenario list or in{" "}
                <b>Info</b>.
              </li>
            </ol>
            <p>
              Restoring never charges you again. Purchases on Apple and Google
              are separate: buying on an iPhone doesn’t unlock the app on an
              Android phone.
            </p>
          </>
        }
      />
      <AppFeature
        title="Refunds"
        description={
          <>
            <p>
              Purchases are handled by Apple or Google, so refund requests go to
              them: use{" "}
              <a
                className="text-blue underline decoration-1 underline-offset-[5px] hover:decoration-2"
                href="https://reportaproblem.apple.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                reportaproblem.apple.com
              </a>{" "}
              for the App Store, or your Google Play order history for Google
              Play.
            </p>
          </>
        }
      />
      <AppFeature
        title="Something not working?"
        description={
          <>
            <p>
              Close and reopen the app, and check your app store for updates. If
              that doesn’t help, email us at{" "}
              <a
                className="text-blue underline decoration-1 underline-offset-[5px] hover:decoration-2"
                href="mailto:drivegenics@gmail.com"
              >
                drivegenics@gmail.com
              </a>{" "}
              and tell us what happened and which device you use.
            </p>
          </>
        }
      />
    </Section>
    <AppCtaSection
      title="Ready to practise your timing?"
      description="Download Roundabout Simulator from the App Store or Google Play. Two scenarios are free to try."
      appStoreLink={appLinks.roundabout}
      googlePlayLink={appLinks.roundaboutGooglePlay}
      buttonText="Download on the App Store"
      privacyPolicyLink="/apps/roundabout/privacy-policy"
      topSpacing="none"
    />
  </main>
);

export default RoundaboutPage;
