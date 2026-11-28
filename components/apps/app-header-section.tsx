import { AppDownloadButtons } from "@/components/apps/app-download-buttons";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type AppHeaderSectionProps = {
  altText: string;
  appStoreLink: string;
  children?: ReactNode;
  description: string;
  googlePlayLink?: string;
  imageHeight: number;
  imageCaption?: string;
  imageClassName?: string;
  imageWidth: number;
  img: string;
  title: string;
};

export const AppHeaderSection = ({
  altText,
  appStoreLink,
  children,
  description,
  googlePlayLink,
  imageHeight,
  imageCaption,
  imageClassName,
  imageWidth,
  img,
  title,
}: AppHeaderSectionProps) => (
  <section className="py-10 min-[700px]:py-[60px]">
    <Container className="min-[700px]:grid min-[700px]:grid-cols-2 min-[700px]:items-center min-[700px]:gap-[50px]">
      <div>
        <h1 className="text-[clamp(4rem,8vw,6rem)]">{title}</h1>
        <p className="my-6 max-w-[530px]">{description}</p>
        <AppDownloadButtons
          appStoreLink={appStoreLink}
          googlePlayLink={googlePlayLink}
        />
        {children}
      </div>
      <figure className="mt-8 bg-secondary p-6 min-[700px]:m-0 min-[700px]:p-7">
        <img
          className={cn("max-h-[430px] w-full object-contain", imageClassName)}
          src={img}
          alt={altText}
          width={imageWidth}
          height={imageHeight}
          fetchPriority="high"
        />
        {imageCaption && (
          <figcaption className="mt-3 text-center text-[13px] text-muted-foreground">
            {imageCaption}
          </figcaption>
        )}
      </figure>
    </Container>
  </section>
);
