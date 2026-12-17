import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";
import { TextLink } from "@/components/shared/text-link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DriveClass Privacy Policy | Set2Pass",
  description:
    "How DriveClass for iPhone and Android handles location, motion, student records, maps, sharing, device backups and support enquiries.",
  alternates: {
    canonical: "https://www.set2pass.co.uk/apps/driveclass/privacy-policy",
  },
};

const DriveClassPrivacyPolicy = () => (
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
          { href: "/apps/driveclass", label: "DriveClass" },
          { href: "/apps/driveclass/privacy-policy", label: "Privacy Policy" },
        ]}
      />
    </Container>
    <Container
      size="reading"
      className="max-w-[820px] [&_h1]:text-[clamp(3rem,7vw,4.5rem)] [&_h2]:mt-11 [&_h2]:text-[28px] [&_p]:[overflow-wrap:anywhere]"
    >
      <h1>Privacy Policy</h1>
      <p className="mt-[22px]">
        This policy explains how DriveClass for iPhone and Android handles
        information. Your lesson records are processed on your device. We do not
        receive your recordings, but map providers, device backups, services you
        choose for sharing and support enquiries have the roles described below.
      </p>
      <p className="mt-3.5 text-[15px] text-muted-foreground">
        Last updated: <time dateTime="2026-11-28">28 November 2026</time>.
        Applies to iOS version 4 and Android version 6 and later, until
        replaced.
      </p>

      <section aria-labelledby="policy-section-1">
        <h2 id="policy-section-1">Who we are</h2>
        <p className="mt-5">
          DriveClass is published by Michael Brown (Set2Pass). Michael Brown is
          responsible for this policy and for personal information received
          through support enquiries. Privacy questions and requests:{" "}
          <TextLink href="mailto:drivegenics@gmail.com">
            drivegenics@gmail.com
          </TextLink>
          . We aim to reply within one month.
        </p>
      </section>

      <section aria-labelledby="policy-section-2">
        <h2 id="policy-section-2">What DriveClass accesses and why</h2>
        <p className="mt-5">
          Location: with your permission, the app uses precise GPS location,
          timestamps, speed, direction and accuracy readings to check GPS
          readiness, record your route and calculate distance and driving
          feedback. It checks GPS readiness before recording; saved drive data
          is created when you record.
        </p>
        <p className="mt-5">
          Motion: the app uses accelerometer readings to check the phone’s
          mounting position and automatically account for its orientation when
          assessing acceleration, braking and cornering. It also uses GPS and
          sensor timing to check recording quality.
        </p>
        <p className="mt-5">
          Student records: the names you enter, lesson dates, drive duration,
          distance and calculated scores are used to organise drives and display
          student history and progress. You can leave a drive unassigned. Use an
          initial or nickname if you prefer.
        </p>
        <p className="mt-5">
          The app also saves your sensitivity, distance-unit and other app
          settings. It does not access your contacts, camera or microphone, or
          record audio or video.
        </p>
      </section>

      <section aria-labelledby="policy-section-3">
        <h2 id="policy-section-3">What we receive</h2>
        <p className="mt-5">
          We do not operate a server that receives your student records, routes,
          sensor recordings or scores. The app processes and stores these on
          your device. We cannot view or retrieve them remotely.
        </p>
        <p className="mt-5">
          DriveClass has no account or sign-in, advertising, subscriptions or
          in-app purchases. We do not sell your information or use your
          recordings for advertising or tracking. There is no developer-run
          analytics service. The map services and optional support enquiries
          described below are separate.
        </p>
      </section>

      <section aria-labelledby="policy-section-4">
        <h2 id="policy-section-4">Maps and internet access</h2>
        <p className="mt-5">
          On iPhone, maps are supplied by Apple Maps through MapKit. Apple
          processes map requests and associated technical information, such as
          the map area requested, IP address, device model and software version,
          under Apple’s own privacy notices. See Apple Maps &amp; Privacy:{" "}
          <TextLink href="https://www.apple.com/legal/privacy/data/en/apple-maps/">
            https://www.apple.com/legal/privacy/data/en/apple-maps/
          </TextLink>{" "}
          and Apple’s Privacy Policy:{" "}
          <TextLink href="https://www.apple.com/legal/privacy/">
            https://www.apple.com/legal/privacy/
          </TextLink>
          .
        </p>
        <p className="mt-5">
          On Android, maps are supplied by the Google Maps SDK. Google’s
          published SDK disclosures describe collection of request and device
          metadata, IP address, SDK crash information and a Maps SDK-specific
          pseudonymous identifier. Map interactions, such as panning and
          zooming, can also be collected. Google uses this to provide, measure,
          maintain and improve its services. See Google’s Privacy Policy:{" "}
          <TextLink href="https://policies.google.com/privacy">
            https://policies.google.com/privacy
          </TextLink>{" "}
          and the SDK disclosure:{" "}
          <TextLink href="https://developers.google.com/maps/documentation/android-sdk/play-data-disclosure">
            https://developers.google.com/maps/documentation/android-sdk/play-data-disclosure
          </TextLink>
          .
        </p>
        <p className="mt-5">
          Map providers therefore receive information when their services are
          used. The statement that we do not receive your recordings does not
          mean that the app never connects to the internet. DriveClass draws
          your saved route and scores on the map locally; we do not upload your
          student database or a drive report to a developer service.
        </p>
      </section>

      <section aria-labelledby="policy-section-5">
        <h2 id="policy-section-5">Sharing that you choose</h2>
        <p className="mt-5">
          If you choose Share, DriveClass passes the selected PDF report, CSV
          statistics or route file to the app, service or recipient you select.
          Reports can include the student’s name, date, route, distance,
          duration and scores. Only share this information with people who
          should receive it.
        </p>
        <p className="mt-5">
          Exported PDF, CSV and KML/KMZ files are not password-protected by
          DriveClass. The receiving service’s privacy and security practices
          apply. Copies you export, email, save elsewhere or give to someone
          else are outside the app’s control and are not removed when you delete
          a drive.
        </p>
      </section>

      <section aria-labelledby="policy-section-6">
        <h2 id="policy-section-6">Storage, security and device backups</h2>
        <p className="mt-5">
          Records are held in the app’s private device storage and benefit from
          the operating system’s access controls and device protection.
          DriveClass does not add a separate password or its own encryption to
          exported files. Keep your device secure and use an appropriate screen
          lock.
        </p>
        <p className="mt-5">
          Some temporary or generated recording files are excluded from iPhone
          backups. Other app data may be included in your Apple device backups.
          On Android, the student database, saved drives and settings are
          eligible for system backup and device transfer. Whether this happens
          depends on your device, account and backup settings. Backups are
          handled by Apple, Google or your device provider under their own
          terms, not by a DriveClass server.
        </p>
        <p className="mt-5">
          Deleting data from the app does not necessarily remove an older device
          backup or a copy saved elsewhere. Manage those copies through the
          relevant backup or storage service.
        </p>
      </section>

      <section aria-labelledby="policy-section-7">
        <h2 id="policy-section-7">How long information is kept</h2>
        <p className="mt-5">
          Saved drives and student records stay in the app until you delete them
          or remove the app’s data. The latest raw sensor capture is working
          data: it is replaced when you start another recording, and can also be
          removed when its drive is deleted. Saved lessons keep processed
          results rather than a separate raw capture for every lesson.
        </p>
        <p className="mt-5">
          Map providers retain information under their own privacy policies. We
          do not control their retention periods. Support messages are handled
          as described below.
        </p>
      </section>

      <section aria-labelledby="policy-section-8">
        <h2 id="policy-section-8">Deleting records and changing permissions</h2>
        <p className="mt-5">
          Delete an individual drive from Lessons. Delete a student from
          Students to remove that student and their associated drives. To remove
          all local app data on iPhone, choose Delete App, rather than Offload
          App. On Android, clear the app’s storage or uninstall it. System
          backups and exported copies are separate.
        </p>
        <p className="mt-5">
          You can withdraw location or motion permission in your device’s
          Settings. Without the necessary permissions and a usable precise GPS
          fix, recording cannot work properly; previously saved records can
          still be reviewed. Keep the app open during recording: recording is
          interrupted if the app becomes inactive.
        </p>
        <p className="mt-5">
          There is no DriveClass account to delete. Because we do not hold your
          lesson records, requests to access or delete them must be addressed to
          the person or instructor who controls the device and any shared
          copies.
        </p>
      </section>

      <section aria-labelledby="policy-section-9">
        <h2 id="policy-section-9">If you contact us</h2>
        <p className="mt-5">
          If you email{" "}
          <TextLink href="mailto:drivegenics@gmail.com">
            drivegenics@gmail.com
          </TextLink>
          , we receive your email address and the information or attachments you
          send. We use them to answer the enquiry and investigate the issue, on
          the basis of our legitimate interest in supporting users. Our email
          provider, Google, stores and processes the messages on our behalf and
          may process them internationally under its published privacy and
          transfer safeguards:{" "}
          <TextLink href="https://policies.google.com/privacy">
            https://policies.google.com/privacy
          </TextLink>
          .
        </p>
        <p className="mt-5">
          We keep support messages only as long as necessary and delete them
          within 12 months unless a legal requirement means we must keep them
          longer. To request deletion, email us. Do not send passwords, payment
          details, student names or identifiable drive files unless they are
          necessary for your enquiry; remove personal details first where
          possible.
        </p>
      </section>

      <section aria-labelledby="policy-section-10">
        <h2 id="policy-section-10">App stores, diagnostics and web links</h2>
        <p className="mt-5">
          Apple and Google handle app downloads and any platform diagnostics
          under their own policies. If your device settings allow sharing crash
          reports with developers, we may receive diagnostic reports through
          their developer tools and use them to fix faults. DriveClass does not
          include a separate crash-reporting or advertising SDK.
        </p>
        <p className="mt-5">
          Links open in your browser. Websites receive normal connection
          information, such as an IP address, under their own policies.
          DriveClass does not append your student names or recordings to these
          links. The Set2Pass website has its own privacy policy:{" "}
          <TextLink href="https://www.set2pass.co.uk/privacy-policy">
            https://www.set2pass.co.uk/privacy-policy
          </TextLink>
          .
        </p>
      </section>

      <section aria-labelledby="policy-section-11">
        <h2 id="policy-section-11">For instructors and learners</h2>
        <p className="mt-5">
          Instructors should explain to learners what they record, obtain any
          permission required, keep appropriate records and decide how long to
          retain and with whom to share them. Student names are optional. This
          policy describes the app; an instructor or driving school may also
          need to provide its own privacy information.
        </p>
        <p className="mt-5">
          DriveClass is intended for learner drivers and instructors and is not
          directed at children under 13. We do not knowingly receive children’s
          personal information through the app. If a support message raises a
          concern about a child’s information, contact us so we can address it.
        </p>
      </section>

      <section aria-labelledby="policy-section-12">
        <h2 id="policy-section-12">Your rights</h2>
        <p className="mt-5">
          Where UK data protection law applies, you may ask for access to,
          correction or deletion of personal information we hold about you, and
          may have rights to restriction, objection and portability. Where
          processing relies on consent, you may withdraw it without affecting
          earlier lawful processing. Contact{" "}
          <TextLink href="mailto:drivegenics@gmail.com">
            drivegenics@gmail.com
          </TextLink>
          . For lesson records held by an instructor, contact that instructor.
        </p>
        <p className="mt-5">
          You can complain to the UK Information Commissioner’s Office:{" "}
          <TextLink href="https://ico.org.uk/make-a-complaint/">
            https://ico.org.uk/make-a-complaint/
          </TextLink>
          . If you live elsewhere, you may also have rights under local law and
          may contact your local data protection authority.
        </p>
      </section>

      <section aria-labelledby="policy-section-13">
        <h2 id="policy-section-13">Changes to this policy</h2>
        <p className="mt-5">
          We will update this policy and its date when the app’s information
          handling changes. The current policy is available in the app and at{" "}
          <TextLink href="https://www.set2pass.co.uk/apps/driveclass/privacy-policy">
            https://www.set2pass.co.uk/apps/driveclass/privacy-policy
          </TextLink>
          .
        </p>
      </section>
    </Container>
  </main>
);

export default DriveClassPrivacyPolicy;
