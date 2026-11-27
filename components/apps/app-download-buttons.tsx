import { AppStoreButton } from "@/components/apps/app-store-button";
import { Button } from "@/components/ui/button";

type AppDownloadButtonsProps = {
  appStoreLink: string;
  appStoreText?: string;
  googlePlayLink?: string;
};

export const AppDownloadButtons = ({
  appStoreLink,
  appStoreText,
  googlePlayLink,
}: AppDownloadButtonsProps) => (
  <div className="flex w-full flex-wrap gap-3 min-[700px]:w-auto">
    <AppStoreButton href={appStoreLink}>{appStoreText}</AppStoreButton>
    {googlePlayLink && (
      <Button
        asChild
        size="cta"
        variant="cta"
        className="w-full min-[700px]:w-auto"
      >
        <a href={googlePlayLink} target="_blank" rel="noopener noreferrer">
          <svg
            className="size-[21px] shrink-0"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M4 2.6c-.3.3-.4.7-.4 1.2v16.4c0 .5.1.9.4 1.2l9.3-9.4L4 2.6zm10.4 10.5 2.6 2.6-11.3 6.5 8.7-9.1zm0-2.2L5.7 1.8 17 8.3l-2.6 2.6zm3.9-1.8 3 1.7c.9.5.9 1.9 0 2.4l-3 1.7-2.8-2.9 2.8-2.9z" />
          </svg>
          Get it on Google Play
        </a>
      </Button>
    )}
  </div>
);
