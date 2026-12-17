import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";
import { TextLink } from "@/components/shared/text-link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MiSpeedo Privacy Policy | Set2Pass",
  description:
    "How the MiSpeedo app for iPhone and Android handles your information.",
  alternates: { canonical: "/apps/mi-speedo/privacy-policy" },
};

const MiSpeedoPrivacyPolicy = () => {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="pt-4 pb-20 min-[700px]:pt-6 min-[700px]:pb-[100px]"
    >
      <Container size="reading" className="max-w-[820px]">
        <Breadcrumbs
          className="mb-4 min-[700px]:mb-8"
          items={[
            { href: "/", label: "Home" },
            { href: "/apps", label: "Our apps" },
            { href: "/apps/mi-speedo", label: "MiSpeedo" },
            { href: "/apps/mi-speedo/privacy-policy", label: "Privacy Policy" },
          ]}
        />
      </Container>
      <Container
        size="reading"
        className="max-w-[820px] [&_h1]:text-[clamp(3rem,7vw,4.5rem)] [&_h2]:mt-11 [&_h2]:text-[28px] [&_ul]:mt-5 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2.5 [&_ul]:pl-5 [&_li]:pl-1 [&_li]:[overflow-wrap:anywhere]"
      >
        <h1>Privacy Policy</h1>
        <p className="mt-[22px]">
          This privacy policy explains how the <b>MiSpeedo</b> app (“the app”)
          for iPhone and Android handles information. In short: the app uses
          your location on your device to show your speed, it has no account,
          adverts or analytics, and nothing about you is sent to us.
        </p>
        <p className="mt-3.5 text-[15px] text-muted-foreground">
          Effective from 28 November 2026. Applies to MiSpeedo version 3.0 and
          later on the App Store and Google Play. Earlier versions are covered
          under “Older versions” below.
        </p>
        <h2>Who we are</h2>
        <ul>
          <li>
            MiSpeedo is published by Michael Brown, trading as Set2Pass Driving
            School, who is responsible for this policy and for any personal
            information described in it (the “data controller” under UK data
            protection law).
          </li>
          <li>
            Privacy questions and requests:{" "}
            <TextLink href="mailto:drivegenics@gmail.com">
              drivegenics@gmail.com
            </TextLink>
            . We aim to reply within one month.
          </li>
        </ul>
        <h2>Your location</h2>
        <ul>
          <li>
            MiSpeedo is a speedometer, so it asks for permission to use your
            precise location while the app is open. It uses your location to
            work out your speed, course, altitude and the distance you have
            travelled, and to find the name of the road you are on.
          </li>
          <li>
            The app never uses your location in the background, and it stops as
            soon as you leave it. You can turn location access off at any time
            in your device’s settings; the app then cannot show your speed.
          </li>
          <li>
            Your speed, course, altitude and trip distance are worked out on
            your device and kept only in its memory while the app is open. They
            are not saved, and they are not sent to us.
          </li>
          <li>
            To show the road name, the app uses your device’s built-in address
            lookup, at most once every 10 seconds. This sends your current
            position to Apple (on iPhone) or Google (on Android), which return
            the name of the road. Apple and Google handle this under their own
            privacy policies:{" "}
            <TextLink
              href="https://www.apple.com/legal/privacy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Apple Privacy Policy
            </TextLink>{" "}
            and{" "}
            <TextLink
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Privacy Policy
            </TextLink>
            . We never receive your location or the road name.
          </li>
        </ul>
        <h2>Information kept on your device</h2>
        <ul>
          <li>
            Your settings (speed, distance and altitude units, speed
            calibration, which readouts to show, and your display colour) are
            saved on your device so the app works the same way next time.
          </li>
          <li>
            On Android, if you have turned on backup in your device settings,
            these settings are included in your device backup to your Google
            account so they can be restored on a new phone. Nothing else from
            the app is backed up.
          </li>
          <li>The app does not save your journeys, routes or locations.</li>
        </ul>
        <h2>What the app does not do</h2>
        <ul>
          <li>
            There is no account or sign-in, and the app does not collect or send
            us your name, email address, location, contacts, device identifiers,
            usage data or diagnostics.
          </li>
          <li>
            There are no adverts, no analytics and no tracking, and the app does
            not use cookies.
          </li>
          <li>The app asks for no permissions other than location.</li>
        </ul>
        <h2>Crash reports</h2>
        <ul>
          <li>
            If you have chosen in your device settings to share crash or
            diagnostic reports with app developers, Apple or Google may show us
            anonymous crash information, which we use only to fix problems. It
            does not identify you.
          </li>
        </ul>
        <h2>Older versions</h2>
        <ul>
          <li>
            Versions of MiSpeedo before 3.0 showed adverts from Google AdMob. In
            those versions, Google may have used your device’s advertising
            identifier, information about how you used the app, and crash data
            to show and measure adverts, under the{" "}
            <TextLink
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google advertising policies
            </TextLink>
            . Version 3.0 removes AdMob completely; updating the app stops this.
          </li>
        </ul>
        <h2>If you contact us</h2>
        <ul>
          <li>
            If you email us, we use your email address and what you tell us only
            to answer you. We do this because we have a legitimate interest in
            helping our users.
          </li>
          <li>
            We keep your messages only as long as needed to deal with your
            enquiry, and delete them within 12 months unless the law requires us
            to keep them longer. Our email provider stores messages on our
            behalf.
          </li>
          <li>Please don’t send us passwords or payment card details.</li>
        </ul>
        <h2>Sharing your information</h2>
        <ul>
          <li>
            We do not sell, rent or share any information about you. Because the
            app sends us no personal information, there is nothing for us to
            share with other companies.
          </li>
        </ul>
        <h2>Keeping and deleting information</h2>
        <ul>
          <li>
            We hold no information about you from the app, so there is nothing
            for us to delete.
          </li>
          <li>
            To remove everything the app keeps on your device, delete the app,
            or on Android clear its storage in Settings.
          </li>
          <li>
            To ask us to delete any emails you have sent us, contact us at the
            address above.
          </li>
        </ul>
        <h2>Children</h2>
        <ul>
          <li>
            MiSpeedo is designed for drivers and is not aimed at children under
            13. It collects no personal information from anyone, including
            children.
          </li>
        </ul>
        <h2>Your rights</h2>
        <ul>
          <li>
            Under UK data protection law you can ask to see, correct or delete
            personal information we hold about you, object to how we use it, or
            ask us to restrict it. Contact us at the address above.
          </li>
          <li>
            If you are unhappy with how we have handled your information, you
            can complain to the Information Commissioner’s Office at{" "}
            <TextLink
              href="https://ico.org.uk/make-a-complaint/"
              target="_blank"
              rel="noopener noreferrer"
            >
              ico.org.uk
            </TextLink>
            .
          </li>
        </ul>
        <h2>Changes to this policy</h2>
        <ul>
          <li>
            If the app ever starts handling information differently, we will
            update this policy and its effective date before that version is
            released.
          </li>
        </ul>
      </Container>
    </main>
  );
};

export default MiSpeedoPrivacyPolicy;
