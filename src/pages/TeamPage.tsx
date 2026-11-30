import { Github, Globe, Linkedin, Users } from 'lucide-react';
import { ClipCurtain, DirectionalGlide, PerspectiveFlipCard } from '../components/EurekaAnimations';
import { KineticHeadline, Reveal, SpotlightCard } from '../components/MotionPrimitives';
import { TEAM_MEMBERS } from '../data/mindlyftData';
import type { TeamMember } from '../types';

interface TeamPageProps {
  onOpenCollab: (topic?: string) => void;
}

const GROUPS: TeamMember['group'][] = [
  'Founder & MD',
  'Co-Founder & Directors',
  'Advisors',
  'Research Team',
  'Technical Team',
  'Development Team',
];

export function TeamPage({ onOpenCollab }: TeamPageProps) {
  return (
    <div className="bg-white text-[#0B0F26] pt-24">
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#F7F8FC] to-white border-b border-[#0B0F26]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold text-[#5F37D7] mb-3">MindLyft AI Leadership &amp; Teams</p>
            <KineticHeadline
              as="h1"
              text="Meet the Minds"
              highlightText="Behind Innovation"
              darkSurface={false}
              className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.08] tracking-tight text-[#0B0F26] max-w-3xl mb-5"
            />
            <p className="text-lg text-[#525B7A] max-w-3xl leading-relaxed">
              Our multidisciplinary organisation unites executive leadership, strategic advisors,
              AI &amp; robotics researchers, systems engineers, and software product builders.
            </p>
            <p className="text-xs text-[#525B7A] mt-4">
              Note: Approved individual portraits and verified biographies from the MindLyft AI
              leadership directory can be dropped directly into these structured slots without
              fabricating unverified names.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          {GROUPS.map((groupName) => {
            const members = TEAM_MEMBERS.filter((m) => m.group === groupName);
            if (members.length === 0) return null;

            return (
              <div key={groupName}>
                <DirectionalGlide from="left">
                  <div className="flex items-center justify-between border-b border-[#0B0F26]/10 pb-3 mb-8 relative">
                    <h2 className="font-display font-bold text-2xl text-[#0B0F26]">
                      {groupName}
                    </h2>
                    <span className="text-xs font-medium text-[#5F37D7]">MindLyft AI</span>
                    <ClipCurtain
                      direction="left"
                      delay={0.15}
                      className="absolute bottom-0 left-0 w-24 h-[2px]"
                    >
                      <span className="block w-full h-full bg-gradient-to-r from-[#5F37D7] to-[#447FE7]" />
                    </ClipCurtain>
                  </div>
                </DirectionalGlide>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {members.map((member, idx) => (
                    <PerspectiveFlipCard
                      key={member.id}
                      delay={idx * 0.05}
                      tiltDirection={idx % 2 === 0 ? 'left' : 'right'}
                    >
                      <SpotlightCard className="group relative h-full rounded-2xl bg-[#F7F8FC] border border-[#0B0F26]/10 p-7 transition-all duration-300 hover:bg-white hover:border-[#5F37D7]/45 hover:shadow-xl">
                        <div>
                          <div className="flex items-center gap-4 mb-5">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5F37D7] to-[#447FE7] text-white flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                              <Users className="w-7 h-7" />
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-[#5F37D7]">
                                {member.group}
                              </div>
                              <h3 className="font-display font-bold text-lg text-[#0B0F26]">
                                {member.name}
                              </h3>
                              <div className="text-xs text-[#525B7A]">{member.role}</div>
                            </div>
                          </div>

                          <p className="text-sm text-[#525B7A] leading-relaxed mb-5">
                            {member.bio}
                          </p>

                          <div className="pt-4 border-t border-[#0B0F26]/8">
                            <div className="text-[11px] font-semibold text-[#0B0F26] mb-1.5">
                              Core Focus Areas
                            </div>
                            <div className="text-xs text-[#525B7A]">
                              {member.expertise.join(' · ')}
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#0B0F26]/8 flex items-center justify-between">
                          <span className="text-[11px] font-medium text-[#525B7A]">
                            {member.isPlaceholder ? 'Approved Profile Slot' : 'Executive Leadership'}
                          </span>
                          <div className="flex items-center gap-2 transition-transform duration-300 group-hover:-translate-y-0.5">
                            {member.socials.linkedin && (
                              <a
                                href={member.socials.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${member.role} LinkedIn`}
                                className="w-8 h-8 rounded-lg bg-white border border-[#0B0F26]/10 flex items-center justify-center text-[#525B7A] hover:text-[#5F37D7] hover:border-[#5F37D7]/40 transition-colors"
                              >
                                <Linkedin className="w-4 h-4" />
                              </a>
                            )}
                            {member.socials.github && (
                              <a
                                href={member.socials.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${member.role} GitHub`}
                                className="w-8 h-8 rounded-lg bg-white border border-[#0B0F26]/10 flex items-center justify-center text-[#525B7A] hover:text-[#447FE7] hover:border-[#447FE7]/40 transition-colors"
                              >
                                <Github className="w-4 h-4" />
                              </a>
                            )}
                            {member.socials.website && (
                              <a
                                href={member.socials.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${member.role} Website`}
                                className="w-8 h-8 rounded-lg bg-white border border-[#0B0F26]/10 flex items-center justify-center text-[#525B7A] hover:text-[#5F37D7] hover:border-[#5F37D7]/40 transition-colors"
                              >
                                <Globe className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </div>
                      </SpotlightCard>
                    </PerspectiveFlipCard>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-16 bg-[#F7F8FC] border-t border-[#0B0F26]/8">
        <DirectionalGlide from="bottom" className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0B0F26] mb-3">
            Want to Collaborate or Join Our Engineering &amp; Research Teams?
          </h2>
          <p className="text-sm sm:text-base text-[#525B7A] mb-6">
            Connect with MindLyft AI leadership to discuss strategic projects, advisory roles, or
            R&amp;D opportunities.
          </p>
          <button
            type="button"
            onClick={() => onOpenCollab('Team & Careers Inquiry')}
            className="btn-shimmer px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#5F37D7] to-[#447FE7] hover:brightness-105 cursor-pointer"
          >
            Connect With Us
          </button>
        </DirectionalGlide>
      </section>
    </div>
  );
}
