export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl?: string;
}

/**
 * Populate with verified Finackle team members when available.
 * Section stays hidden while empty so no placeholder or invented names are rendered.
 */
export const TEAM_MEMBERS: TeamMember[] = [];

export function TeamSection() {
  if (TEAM_MEMBERS.length === 0) return null;

  return (
    <section
      className="s"
      id="team"
      style={{ backgroundColor: 'var(--bg)', borderTop: '1px solid var(--line)', paddingBlock: '80px' }}
    >
      <div className="wrap">
        <div className="sh">
          <div>
            <span className="lbl">Our Team</span>
            <h2>Meet the team behind Finackle.</h2>
          </div>
          <p>Dedicated finance professionals supporting growing UAE businesses.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.name} className="card p-7 flex flex-col gap-3">
              <div className="text-[19px] font-bold text-[var(--ink)]">{member.name}</div>
              <div className="text-[13.5px] font-bold text-[var(--green)]">{member.role}</div>
              <p className="text-[15px] text-[var(--muted)] leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
