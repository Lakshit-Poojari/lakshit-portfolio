export type Profile = {
  readonly name: string;
  readonly wordmark: string;
  readonly identity: string;
  readonly role: string;
  readonly location: string;
  readonly heroHeading: string;
  readonly introduction: string;
  readonly philosophy: string;
  readonly currentFocus: {
    readonly primary: string;
    readonly technologies: readonly string[];
    readonly exploring: readonly string[];
  };
};

export type SocialPlatform = "github" | "linkedin" | "email";

export type SocialLink = {
  readonly id: SocialPlatform;
  readonly label: string;
  readonly href: string;
};

export type ApproachStep = {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
};