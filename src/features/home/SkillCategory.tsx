import TechnologyBadge from "@/components/shared/TechnologyBadge";
import type { SkillCategory as SkillCategoryData } from "@/types/content";

type SkillCategoryProps = {
  category: SkillCategoryData;
};

export default function SkillCategory({ category }: SkillCategoryProps) {
  return (
    <li className="border-t border-border pt-4">
      <h3 className="text-card font-semibold">{category.title}</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {category.technologyIds.map((id) => (
          <li key={id}>
            <TechnologyBadge id={id} />
          </li>
        ))}
      </ul>
    </li>
  );
}