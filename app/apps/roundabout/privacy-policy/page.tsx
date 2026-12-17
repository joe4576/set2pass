import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Roundabout Simulator Privacy Policy | Set2Pass",
  description:
    "Privacy policy for the Roundabout Simulator app on the App Store and Google Play.",
  alternates: { canonical: "/apps/roundabout/privacy-policy" },
};

const RoundaboutPrivacyPolicy = () => (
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
          { href: "/apps/roundabout", label: "Roundabout Simulator" },
          { href: "/apps/roundabout/privacy-policy", label: "Privacy Policy" },
        ]}
      />
    </Container>
    <Container
      size="reading"
      className="max-w-[820px] [&_h1]:text-[clamp(3rem,7vw,4.5rem)] [&_h2]:mt-11 [&_h2]:text-[28px] [&_ul]:mt-5 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2.5 [&_ul]:pl-5 [&_li]:pl-1 [&_li]:[overflow-wrap:anywhere]"
    >
      <h1>Privacy Policy</h1>
      <p className="mt-[22px]">
        This privacy policy explains how the <b>Roundabout Simulator</b> app
        (“the app”) for iPhone, iPad and Android handles information. In short:
        the app does not collect any personal information, and nothing you do in
        it is sent to us.
      </p>
      <p className="mt-3.5 text-[15px] text-muted-foreground">
        Effective from 27 November 2026. Applies to Roundabout Simulator version
        2.0 and later on the App Store and Google Play.
      </p>

      <h2>Who we are</h2>
      <ul>
        <li>
          Roundabout Simulator is published by Michael Brown, who is responsible
          for this policy and for any personal information described in it (the
          “data controller” under UK data protection law).
        </li>
        <li>
          Privacy questions and requests:{" "}
          <a
            className="text-blue underline decoration-1 underline-offset-[5px] hover:decoration-2"
            href="mailto:drivegenics@gmail.com"
          >
            drivegenics@gmail.com
          </a>
          . We aim to reply within one month.
        </li>
      </ul>

      <h2>Information the app collects</h2>
      <ul>
        <li>
          None. The app has no account or sign-in, and it does not collect or
          send us your name, email address, location, contacts, device
          identifiers, usage data, practice results or diagnostics.
        </li>
        <li>
          There is no advertising, no analytics and no tracking, and the app
          does not use cookies.
        </li>
        <li>
          The app asks for no permissions such as location, camera, microphone,
          photos or contacts. It uses the internet only to talk to the App Store
          or Google Play for purchases, and to open web pages you choose.
        </li>
      </ul>

      <h2>Information kept on your device</h2>
      <ul>
        <li>
          Your graphics setting, and whether you own the full version, are saved
          on your device so the app works the next time you open it.
        </li>
        <li>
          Your practice decisions, results and replays are kept in the device’s
          memory only while you use them, and are not saved after you leave the
          scenario or close the app.
        </li>
        <li>
          This information stays on your device. We cannot see it and do not
          receive it.
        </li>
      </ul>

      <h2>Purchases</h2>
      <ul>
        <li>
          The full version is bought through the Apple App Store or Google Play.
          Apple or Google processes the payment and holds your purchase record
          under their own privacy policies:{" "}
          <a
            className="text-blue underline decoration-1 underline-offset-[5px] hover:decoration-2"
            href="https://www.apple.com/legal/privacy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Apple Privacy Policy
          </a>{" "}
          and{" "}
          <a
            className="text-blue underline decoration-1 underline-offset-[5px] hover:decoration-2"
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Privacy Policy
          </a>
          .
        </li>
        <li>
          The app checks with the store on your device to unlock or restore the
          full version. We never receive your payment card details, your name or
          your email address from Apple or Google, and we do not keep purchase
          receipts on any server.
        </li>
        <li>
          The app uses Unity In-App Purchasing, a software library from Unity
          Technologies, only to talk to the store on your device. It is set up
          so that it does not collect or send analytics or personal information.
        </li>
        <li>
          Apple and Google give developers sales and refund reports that do not
          identify you. If you have chosen in your device settings to share
          crash or diagnostic reports with app developers, Apple or Google may
          also show us anonymous crash information, which we use only to fix
          problems.
        </li>
      </ul>

      <h2>Web links</h2>
      <ul>
        <li>
          Links in the app open in your web browser: the Highway Code on GOV.UK,
          and our support and privacy pages on set2pass.co.uk. Those websites
          receive the usual information any website receives, such as your IP
          address, under their own privacy policies. The app does not add any
          information about you or your use of the app to these links.
        </li>
        <li>
          The set2pass.co.uk website is covered by the{" "}
          <a
            className="text-blue underline decoration-1 underline-offset-[5px] hover:decoration-2"
            href="https://www.set2pass.co.uk/privacy-policy"
          >
            Set2Pass privacy policy
          </a>
          .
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
          to keep them longer. Our email provider stores messages on our behalf.
        </li>
        <li>Please don’t send us passwords or payment card details.</li>
      </ul>

      <h2>Sharing your information</h2>
      <ul>
        <li>
          We do not sell, rent or share any information about you. Because the
          app collects no personal information, there is nothing for us to share
          with other companies.
        </li>
        <li>
          The services mentioned above (Apple, Google and Unity) are used only
          for the purposes described here, and each must protect information at
          least as well as this policy does.
        </li>
      </ul>

      <h2>Keeping and deleting information</h2>
      <ul>
        <li>
          We hold no information about you from the app, so there is nothing for
          us to delete.
        </li>
        <li>
          To remove everything the app keeps on your device, delete the app, or
          on Android clear its storage in Settings. Your purchase stays linked
          to your Apple or Google account, so you can restore it later.
        </li>
        <li>
          You can stop the app using any information at any time by deleting it.
          To ask us to delete any emails you have sent us, contact us at the
          address above.
        </li>
      </ul>

      <h2>Children</h2>
      <ul>
        <li>
          Roundabout Simulator is designed for learner drivers and the
          instructors who teach them, and is not aimed at children under 13. It
          collects no personal information from anyone, including children.
        </li>
      </ul>

      <h2>Security</h2>
      <ul>
        <li>
          The app does not send your information to us. Purchases and restores
          travel directly between your device and Apple or Google over their
          encrypted connections.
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
          If you are unhappy with how we have handled your information, you can
          complain to the Information Commissioner’s Office at{" "}
          <a
            className="text-blue underline decoration-1 underline-offset-[5px] hover:decoration-2"
            href="https://ico.org.uk/make-a-complaint/"
            target="_blank"
            rel="noopener noreferrer"
          >
            ico.org.uk
          </a>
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

export default RoundaboutPrivacyPolicy;
