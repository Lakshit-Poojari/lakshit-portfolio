import { TechnologyId } from "@/content/technologies";

export type Profile = {
  readonly name: string;
  readonly wordmark: string;
  readonly identity: string;
  readonly role: string;
  readonly location: string;
  readonly beyondWork: string;
  readonly heroHeading: string;
  readonly introduction: string;
  readonly philosophy: string;
  readonly currentFocus: {
    readonly primary: string;
    readonly technologies: readonly TechnologyId[];
    readonly exploring: readonly string[];
  };
  readonly editorialIntro: {
    readonly title: string;
    readonly body: string;
  };

  readonly about: {
    readonly heading: string;
    readonly introduction: string;
    readonly philosophySupport: string;
    readonly ctaHeading: string;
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

export type Technology = {
  readonly id: string;
  readonly name: string;
};

export type SkillCategory = {
  readonly id: string;
  readonly title: string;
  readonly technologyIds: readonly TechnologyId[];
};

export type LearningStatus = "learning" | "planned" | "explored";

export type Exploration = {
  readonly id: string;
  readonly title: string;
  readonly status: LearningStatus;
  readonly visible: boolean;
  readonly description?: string;
};

export type YearMonth = `${number}-${number}`;
export type IsoDate = `${number}-${number}-${number}`;

export type EmploymentType =
  | "full-time"
  | "part-time"
  | "internship"
  | "contract";
export type WorkArrangement = "on-site" | "hybrid" | "remote";

export type Experience = {
  readonly id: string;
  readonly company: string;
  readonly title: string;
  readonly employmentType?: EmploymentType;
  readonly workArrangement?: WorkArrangement;
  readonly location?: string;
  readonly startDate: YearMonth;
  readonly endDate?: YearMonth;
  readonly responsibilities: readonly string[];
  readonly technologyIds: readonly TechnologyId[];
  readonly projectIds?: readonly string[];
  readonly visible: boolean;
};

export type Education = {
  readonly id: string;
  readonly degree: string;
  readonly field: string;
  readonly institution: string;
  readonly university: string;
  readonly startYear?: number;
  readonly endYear: number;
};

export type Certification = {
  readonly id: string;
  readonly name: string;
  readonly issuer: string;
  readonly issuedOn?: IsoDate;
};

export type ProjectCategory = "professional" | "personal";

export type Project = {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly summary: string;
  readonly role: string;
  readonly organization?: string;
  readonly technologyIds: readonly TechnologyId[];
  readonly liveUrl?: string;
  readonly githubUrl?: string;
  readonly coverImage?: {
    readonly src: string;
    readonly alt: string;
  };
  readonly published: boolean;
  readonly featured: boolean;
};

export type MindsetPrinciple = {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
};
