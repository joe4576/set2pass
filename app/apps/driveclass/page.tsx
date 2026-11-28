import { appLinks } from "@/lib/constants";
import { AppCtaSection } from "@/components/apps/app-cta-section";
import {
  AppFeaturesSection,
  type Feature,
} from "@/components/apps/app-features-section";
import { AppHeaderSection } from "@/components/apps/app-header-section";
import { Disclosure } from "@/components/shared/disclosure";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { TextLink } from "@/components/shared/text-link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DriveClass | Set2Pass",
  description:
    "Record lessons, review a colour-coded driving route, follow student progress and share PDF reports. Free, with no ads or in-app purchases.",
  alternates: { canonical: "https://www.set2pass.co.uk/apps/driveclass" },
};

const features: Feature[] = [
  {
    title: "Review the route",
    description:
      "Explore a colour-coded route map and discuss where braking, acceleration or cornering could be smoother. Scores give a starting point for a useful post-drive conversation.",
  },
  {
    title: "Built around driving lessons",
    description:
      "Designed by driving instructors for learners and the people who teach them. Use the phone’s GPS and motion sensors, with no additional hardware or account.",
  },
  {
    title: "Keep student history",
    description:
      "Save a drive against a student, leave it unassigned until later and follow progress across lessons. Delete individual drives or a student and their drives when no longer needed.",
  },
  {
    title: "Share useful feedback",
    description:
      "Create a PDF report, or share CSV statistics and a KMZ route file with compatible software. You choose the recipient. Shared reports may contain student names and route information.",
  },
  {
    title: "Recording that fits your phone",
    description:
      "Record for up to two hours when memory allows. If less time is available, the app shows the available minutes before you start and stops automatically at the limit.",
  },
  {
    title: "Free to use",
    description:
      "No advertising, subscription or in-app purchases. We do not run a service that receives your lesson recordings. Map services and device backups have their own privacy practices.",
  },
];

const supportQuestions = [
  {
    question: "Getting ready to record",
    answer:
      "Secure the phone in a stable holder, roughly upright. DriveClass works out its mounting angle automatically, so exact alignment is not needed. Allow precise location when asked. Wait for the GPS readiness message to clear. Choose a student, or leave the drive unassigned. Start while safely parked, keep DriveClass open during the drive and stop when safely parked again. Switching apps or locking the phone interrupts recording.",
  },
  {
    question: "The app is waiting for GPS",
    answer:
      "Check that location services and precise location are enabled for DriveClass. A clear view of the sky helps the phone obtain an accurate GPS fix. Wait until the phone has an accurate GPS fix before starting.",
  },
  {
    question: "A shorter recording time is available",
    answer:
      "The app checks memory for capture and processing before starting. If two hours will not fit, it tells you how many minutes are available and lets you start with that limit. Close any running apps to recover memory, then try again if you need more time. A recording stops automatically at its limit.",
  },
  {
    question: "Sharing a lesson",
    answer:
      "Use the share control on the key-fob screen to choose a PDF report or data files (KMZ and CSV). PDF reports are convenient to read; compatible mapping and spreadsheet software can open the data files. Files can include a student’s name, route and date, so check the recipient before sharing. They are not password-protected by DriveClass.",
  },
  {
    question: "Managing or deleting records",
    answer:
      "Lessons lists saved drives. Students shows each student’s drives and progress charts. Delete a drive from Lessons, or delete a student to remove their associated drives. Backups and exported copies are separate. There is no DriveClass account or server copy from which we can restore a deleted lesson.",
  },
  {
    question: "Understanding the scores",
    answer:
      "Scores are estimates based on the phone’s sensors, mounting, GPS quality and sensitivity settings. Use them alongside your own observations. They do not measure every aspect of safe driving, replace professional instruction or provide an insurance rating. Keep mounting and sensitivity consistent when comparing lessons.",
  },
  {
    question: "Something is not working",
    answer:
      "Close and reopen DriveClass and check the App Store for updates. Keep the latest unsaved drive if processing failed, so it can be recovered or retried where available. If the problem continues, contact us with the details above. Do not delete the app to troubleshoot unless you accept losing its local records.",
  },
];

const DriveClassPage = () => {
  return (
    <main id="main-content" tabIndex={-1}>
      <AppHeaderSection
        title="DriveClass"
        description="Turn a drive into clear, visual feedback. Record a lesson, review braking, acceleration and cornering on a colour-coded route, then talk through the results together. Keep student history, follow progress and share a useful report, all from your phone."
        appStoreLink={appLinks.driveclass}
        img="/images/driveclass-route.webp"
        imageWidth={1320}
        imageHeight={2868}
        imageClassName="max-h-[540px] min-[700px]:max-h-[640px]"
        altText="DriveClass's current iPhone route map, showing a demonstration drive with colour-coded feedback"
        imageCaption="Current iPhone app. Screenshots show fictional lesson data."
      >
        <TextLink
          href="#support"
          className="mt-5 inline-flex min-h-11 items-center"
        >
          Help and support
        </TextLink>
        <p className="mt-2 text-[15px] text-muted-foreground">
          Free. No adverts, sign-in or in-app purchases.
        </p>
      </AppHeaderSection>
      <AppFeaturesSection
        title="Enhance your driving lessons"
        features={features}
      />
      <Section id="support" aria-labelledby="support-title">
        <SectionHeader id="support-title" title="Help and support" />
        <p className="mb-8 max-w-[780px]">
          Need help with DriveClass? Email{" "}
          <TextLink href="mailto:drivegenics@gmail.com?subject=DriveClass%20support">
            drivegenics@gmail.com
          </TextLink>{" "}
          and tell us your phone model, operating system, app version and what
          happened. Please remove student names and other personal details from
          any screenshots or files you send.
        </p>
        <div className="border-t border-border">
          {supportQuestions.map(({ question, answer }, index) => (
            <Disclosure
              key={question}
              summary={question}
              open={index === 0}
              summaryClassName="py-[21px]"
            >
              <p className="max-w-[900px] pb-[22px] text-muted-foreground">
                {answer}
              </p>
            </Disclosure>
          ))}
        </div>
      </Section>
      <AppCtaSection
        title="Make the next conversation count"
        description="Use clear route feedback and lesson history to discuss what went well and what to practise next. Operate the app only when safely parked."
        appStoreLink={appLinks.driveclass}
        privacyPolicyLink="/apps/driveclass/privacy-policy"
        buttonText="Get DriveClass"
        topSpacing="none"
      />
    </main>
  );
};

export default DriveClassPage;
