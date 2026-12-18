import Section from './Section.jsx';
import SkillNetwork from './SkillNetwork.jsx';
import { skills } from '../data.js';

export default function Skills() {
  return (
    <Section id="skills" num="04" eyebrow="Toolbox" title="Technical skills">
      <SkillNetwork />

      <h3 className="skills-subhead">Full stack, by category</h3>
      <div className="skills">
        {skills.map((s) => (
          <div key={s.group} className="skill-group">
            <h3>{s.group}</h3>
            <ul className="chips">
              {s.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
