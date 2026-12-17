import { Contact } from "@/components/home/contact";
import { ActionGroup } from "@/components/shared/action-group";
import { CheckList, CheckListItem } from "@/components/shared/check-list";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";
import { PageHeading } from "@/components/shared/page-heading";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { TextLink } from "@/components/shared/text-link";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Adapted driving lessons | Set2Pass",
  description:
    "Adapted driving lessons in Locks Heath for people with physical disabilities and additional needs, in a VW ID.3 with push/pull hand controls, a left-foot accelerator, a steering ball and a steering wheel keypad.",
  alternates: { canonical: "/adapted-lessons" },
};

type Photo = {
  alt: string;
  caption: string;
  height: number;
  src: string;
  width: number;
};

type Adaptation = {
  description: string;
  photos: Photo[];
  title: string;
};

const adaptations: Adaptation[] = [
  {
    title: "Push/pull hand controls",
    description:
      "Accelerate and brake by hand instead of using the pedals. The control sits beside the steering column: pull it to accelerate and push it to brake.",
    photos: [
      {
        src: "/images/adapted/push-pull-hand-control.webp",
        width: 1600,
        height: 1200,
        alt: "A push/pull hand control lever fitted beside the steering column, next to the steering wheel",
        caption: "The push/pull hand control, within easy reach of the wheel",
      },
    ],
  },
  {
    title: "Left-foot accelerator",
    description:
      "For drivers who can't use their right leg, the accelerator pedal can be set up to the left of the brake. It can be switched back to the standard position when it isn't needed.",
    photos: [
      {
        src: "/images/adapted/pedals-left-foot.webp",
        width: 1600,
        height: 1052,
        alt: "The car's footwell with the accelerator pedal moved to the left of the brake",
        caption: "Accelerator in the left-foot position, left of the brake",
      },
      {
        src: "/images/adapted/pedals-right-foot.webp",
        width: 1600,
        height: 1091,
        alt: "The car's footwell with the accelerator pedal in the standard position, to the right of the brake",
        caption: "Accelerator in the standard position, right of the brake",
      },
    ],
  },
  {
    title: "Steering ball and steering aid",
    description:
      "A steering ball fixed to the wheel lets you steer smoothly and safely with one hand, so your other hand is free for the hand controls.",
    photos: [
      {
        src: "/images/adapted/steering-ball.webp",
        width: 1454,
        height: 1600,
        alt: "The steering wheel with a steering ball fitted at the top left, and the push/pull hand control below on the right",
        caption: "Steering ball on the wheel, with the hand control below it",
      },
    ],
  },
  {
    title: "Integral keypad",
    description:
      "A keypad fixed to the steering wheel puts secondary controls such as the indicators, lights, horn and wipers under your thumb, so you can use them without letting go of the wheel.",
    photos: [
      {
        src: "/images/adapted/steering-keypad.webp",
        width: 1600,
        height: 1415,
        alt: "The steering wheel with a keypad fitted at the top right, with buttons for the indicators, lights, horn and wipers",
        caption: "The keypad for the indicators, lights, horn and wipers",
      },
    ],
  },
];

const needs = [
  "Neurological disabilities",
  "Physical disabilities",
  "Visual disabilities",
  "Cognitive disabilities",
  "Limb absence",
  "Hemiplegia",
  "Muscle weakness or paralysis affecting the legs",
];

const AdaptedLessonsPage = () => (
  <main id="main-content" tabIndex={-1}>
    <section
      className="pt-4 pb-10 min-[700px]:pt-6 min-[700px]:pb-[60px]"
      aria-labelledby="adapted-lessons-title"
    >
      <Container>
        <Breadcrumbs
          className="mb-4 min-[700px]:mb-8"
          items={[
            { href: "/", label: "Home" },
            { href: "/adapted-lessons", label: "Adapted lessons" },
          ]}
        />
        <PageHeading id="adapted-lessons-title" variant="compact">
          Adapted driving lessons
        </PageHeading>
        <div className="mt-6 max-w-[660px]">
          <p className="text-[19px] leading-[1.55] min-[700px]:text-[21px]">
            Set2Pass now offers adapted driving lessons for people with physical
            disabilities and additional needs.
          </p>
          <p className="mt-[18px]">
            Our VW ID.3 is fitted with a range of specialist adaptations,
            including push/pull hand controls, a left-foot accelerator, a
            steering ball and a steering wheel keypad. It's a fully automatic
            electric car, so there's no clutch or gears to think about either.
          </p>
        </div>
        <ActionGroup className="mt-[26px] gap-x-6 gap-y-[18px]">
          <Button
            asChild
            size="cta"
            variant="cta"
            className="[@media(max-width:699px)]:w-full"
          >
            <a href="#contact">Talk to us about adapted lessons</a>
          </Button>
          <TextLink
            href="#adaptations"
            className="inline-flex min-h-11 items-center text-[16px] font-semibold [@media(max-width:699px)]:w-full [@media(max-width:699px)]:justify-center"
          >
            See the adaptations
          </TextLink>
        </ActionGroup>
      </Container>
    </section>

    <Section id="adaptations" muted aria-labelledby="adaptations-title">
      <SectionHeader
        id="adaptations-title"
        title="The adaptations in our car"
      />
      <div>
        {adaptations.map((adaptation) => (
          <article
            key={adaptation.title}
            className="border-t border-[#bdcfdc] py-8 min-[800px]:grid min-[800px]:grid-cols-[1fr_1.4fr] min-[800px]:gap-[60px] min-[800px]:py-10"
          >
            <div>
              <h3 className="text-[27px]">{adaptation.title}</h3>
              <p className="mt-3.5 max-w-[46ch]">{adaptation.description}</p>
            </div>
            <div
              className={
                adaptation.photos.length > 1
                  ? "mt-6 grid gap-5 min-[560px]:grid-cols-2 min-[800px]:mt-0"
                  : "mt-6 min-[800px]:mt-0"
              }
            >
              {adaptation.photos.map((photo) => (
                <figure key={photo.src} className="m-0">
                  <img
                    className={
                      adaptation.photos.length > 1
                        ? "aspect-[3/2] w-full rounded-xl object-cover"
                        : "w-full rounded-xl"
                    }
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                  />
                  <figcaption className="mt-2.5 text-[14px] text-muted-foreground">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>

    <Section id="who-we-help" spacing="spacious" aria-labelledby="who-title">
      <div className="min-[800px]:grid min-[800px]:grid-cols-[1.2fr_1fr] min-[800px]:gap-12 min-[1000px]:gap-[100px]">
        <div className="max-w-[620px]">
          <SectionHeader id="who-title" title="Who adapted lessons can help" />
          <p>
            These adaptations allow us to support people with a wide range of
            needs. Every lesson is tailored to you, and we'll work out together
            which adaptations suit you best.
          </p>
          <p className="mt-[18px]">
            Lessons are with Nikki, the owner of Set2Pass, who has completed The
            Disability Driving Instructors Disabilities and Medical Conditions
            Course.
          </p>
          <p className="mt-[18px]">
            If your needs aren't listed here, please still get in touch. We're
            happy to talk through what's possible.
          </p>
        </div>
        <CheckList
          className="mt-8 min-[800px]:mt-0 min-[800px]:self-center"
          aria-label="Needs we can support"
        >
          {needs.map((need) => (
            <CheckListItem key={need}>{need}</CheckListItem>
          ))}
        </CheckList>
      </div>
    </Section>

    <Contact
      title="Talk to us about adapted lessons"
      description="Tell us a little about your needs and we'll talk through how we can help. Call, email or message us on Facebook."
    />
  </main>
);

export default AdaptedLessonsPage;
