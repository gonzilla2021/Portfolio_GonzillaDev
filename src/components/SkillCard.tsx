import type { Skill } from "../data/skills";

interface SkillCardProps {
  skill: Skill;
}

function SkillCard({ skill }: SkillCardProps) {

  const { name, icon: Icon, color } = skill;

  return (
    <div className="group flex flex-col items-center
                    justify-center gap-3 p-5
                    bg-white/5 border border-white/10
                    rounded-xl transition-all duration-300
                    hover:border-secondary/60
                    hover:bg-white/10 hover:-translate-y-1">

      <Icon
        size={40}
        color={color}
        className="transition-transform duration-300
                   group-hover:scale-110"
      />

      <span className="text-sm font-medium text-gray-200">
        {name}
      </span>

    </div>
  );
}

export default SkillCard;