import { SiCodechef, SiLeetcode } from "react-icons/si";
import { profiles } from "@/data/portfolio";
import { Icon } from "./icon";

const highlights = [
  ["700+", "Problems solved"],
  ["80+", "Contests entered"],
  ["Top 7%", "LeetCode ranking"],
];

export function CodingProfiles() {
  return (
    <section id="profiles" className="section band" aria-labelledby="profiles-title">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow section-kicker"><span/>Problem solving</p>
            <h2 id="profiles-title">Coding profiles<span className="period">.</span></h2>
          </div>
        </div>
        <dl className="highlights">
          {highlights.map(([value, label]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <div className="profile-grid">
          {profiles.map(profile => {
            const Logo = profile.name === "LeetCode" ? SiLeetcode : SiCodechef;
            return (
              <a className="profile-card" key={profile.name} href={profile.url} target="_blank" rel="noreferrer">
                <Logo aria-hidden="true" className="platform-logo"/>
                <div><h3>{profile.name}</h3><span>{profile.detail}</span></div>
                <strong>{profile.value}</strong>
                <Icon name="arrow"/>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
