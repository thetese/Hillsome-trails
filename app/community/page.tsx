import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';

import { LocalizedTag } from '@/components/localized-elements';

import { Text } from '@/components/language';
import Image from '@/components/localized-image';
import Link from 'next/link';
import { Heart, Users, Leaf, GraduationCap, HeartPulse, ArrowUpRight, Handshake, HandHeart, Package, Compass, Megaphone } from 'lucide-react';
import { communityAreas } from '@/lib/community';
import { communityProgrammes } from '@/lib/community-programmes';
import { FAQ } from '@/components/faq';
import { CommunityPhotoStory } from '@/components/community-photo-story';
import { CommunityHeroSlideshow } from '@/components/community-hero-slideshow';

export async function generateMetadata() {
  const { language } = await getLanguagePreference();
  return localizeMetadata(
    {
      title: 'Community Impact: Hillsome Trails Brick',
      description: 'Every journey lays a brick towards stronger families and lasting opportunity in Rwanda. Explore how Hillsome Trails Brick supports education, inclusive livelihoods, young mothers, food security and family health.',
    },
    language,
    '/community',
  );
}

const icons = {
  education: GraduationCap,
  people: Users,
  heart: Heart,
  leaf: Leaf,
  health: HeartPulse,
};

const waysToSupport = [
  {
    icon: HandHeart,
    title: 'Give towards a priority need',
    text: 'Direct a financial contribution to a confirmed family or youth need, whether school fees, nutritious meals, support for a young mother or livelihood tools.',
    href: '/plan?interest=community&focus=general',
    action: 'Discuss a financial gift',
  },
  {
    icon: Package,
    title: 'Contribute needed goods',
    text: 'Provide practical supplies from our material priority list, including school bags and books to kitchen staples, baby care and hygiene essentials.',
    href: '#material-needs',
    action: 'Explore needed items',
  },
  {
    icon: Compass,
    title: 'Sponsor a children’s discovery trip',
    text: 'Make a one-day mentorship and learning outing to Akagera, Nyungwe or the Volcanoes possible for children who rarely travel beyond their neighbourhood.',
    href: '/plan?interest=community&focus=education',
    action: 'Support a discovery outing',
  },
  {
    icon: Heart,
    title: 'Travel with purpose',
    text: 'Join a dedicated Rwanda journey where you can carry gifts, meet the families we walk alongside, and experience the country’s wildlife and landscapes.',
    href: '/plan?interest=community&focus=general',
    action: 'Plan a purposeful journey',
  },
  {
    icon: Handshake,
    title: 'Organize a community drive',
    text: 'Bring your school, workplace, congregation or local club together to collect essential supplies or raise awareness for a specific Brick initiative.',
    href: '/plan?interest=community&focus=partnership',
    action: 'Start a collection drive',
  },
  {
    icon: Megaphone,
    title: 'Share the story',
    text: 'Introduce Hillsome Trails Brick to friends, colleagues or organisations who care about thoughtful, community-rooted impact in Rwanda.',
    href: '/plan?interest=community&focus=partnership',
    action: 'Connect with our team',
  },
] as const;

const financialPriorities = [
  {
    need: 'Meals & household nutrition',
    support: 'Covers daily meals and wholesome food packages for vulnerable children and households facing immediate food insecurity.',
    focus: 'food-security',
  },
  {
    need: 'Keeping children in school',
    support: 'Covers tuition fees, uniforms, shoes, exercise books and classroom stationery so young people can continue learning without interruption.',
    focus: 'education',
  },
  {
    need: 'Walking beside young mothers',
    support: 'Provides infant care essentials alongside mentorship, returning-to-school support and practical vocational training.',
    focus: 'teen-mothers',
  },
  {
    need: 'Tools for independence & inclusion',
    support: 'Funds practical equipment, craft materials and tailored activities that help families and people with disabilities build steady livelihoods.',
    focus: 'inclusive-livelihoods',
  },
] as const;

const materialNeeds = [
  {
    priority: '01',
    area: 'Classroom & learning',
    items: 'Sturdy school backpacks, exercise books, pens, pencils, erasers, rulers and reading books, along with school uniforms, shoes and socks.',
    focus: 'education',
  },
  {
    priority: '02',
    area: 'Kitchen staples & nutrition',
    items: 'Everyday household staples suited to local cooking, including rice, beans, maize or cassava flour, sugar, cooking oil and salt, along with nourishing food for young children.',
    focus: 'food-security',
  },
  {
    priority: '03',
    area: 'Hygiene & daily care',
    items: 'Bathing and laundry soap, toothbrushes, toothpaste, sanitary pads and other everyday personal hygiene supplies.',
    focus: 'health-sanitation',
  },
  {
    priority: '04',
    area: 'Mothers & infants',
    items: 'Baby clothing, blankets, nappies and gentle infant hygiene items matched to the confirmed needs of young mothers and their babies.',
    focus: 'teen-mothers',
  },
  {
    priority: '05',
    area: 'Skills & craft equipment',
    items: 'Practical materials and small hand tools used in vocational learning, artisan craftwork and small income-generating activities.',
    focus: 'inclusive-livelihoods',
  },
  {
    priority: '06',
    area: 'Accessibility & inclusion',
    items: 'Assistive items and practical supplies chosen in direct consultation with individuals living with disabilities so every item truly fits.',
    focus: 'inclusive-livelihoods',
  },
] as const;

export default function Page() {
  return (
    <>
      <section className="community-hero">
        <CommunityHeroSlideshow />
        <div className="hero-shade" />
        <div className="community-hero-copy">
          <span className="eyebrow"><Text>{"HILLSOME TRAILS BRICK · RWANDA"}</Text></span>
          <h1>
            <Text>{"Every journey lays a brick."}</Text>
            <br />
            <em><Text>{"Every brick builds a future."}</Text></em>
          </h1>
          <p>
            <Text>
              {"Travel connects us to extraordinary landscapes. Through Hillsome Trails Brick, it also connects us to the families, young people and neighbours who call Rwanda home."}
            </Text>
          </p>
          <a className="button cream" href="#hillsome-trails-brick">
            <Text>{"Explore Hillsome Trails Brick "}</Text>
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      <section className="section community-program" id="hillsome-trails-brick">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><Text>{"OUR PURPOSE"}</Text></span>
            <h2>
              <Text>{"Beyond the trail."}</Text>
              <br />
              <em><Text>{"Closer to home."}</Text></em>
            </h2>
          </div>
          <div>
            <p>
              <Text>
                {"Hillsome Trails Brick is the social responsibility and community heart of Hillsome Trails. Born from our love for Rwanda and the people we meet along the way, it reflects a simple conviction: good tourism should leave the communities it touches stronger than it found them."}
              </Text>
            </p>
            <p>
              <Text>
                {"We believe travel is at its richest when it fosters genuine human connection, shared opportunity and lasting dignity for the families who live beside the routes we travel."}
              </Text>
            </p>
            <p>
              <Text>
                {"Every trip planned with Hillsome Trails, along with every act of generosity from our travellers and partners, helps place another brick towards steadier livelihoods, nourished homes, healthier children and a more inclusive society."}
              </Text>
            </p>
          </div>
        </div>

        <div className="community-care-panel community-approach-panel">
          <div>
            <span className="eyebrow"><Text>{"HOW WE WORK"}</Text></span>
            <h3><Text>{"Immediate care today. Lasting dignity tomorrow."}</Text></h3>
          </div>
          <div>
            <p>
              <Text>
                {"Meaningful support starts by listening to what families actually face. We pair practical help for urgent, everyday needs, including wholesome food, school essentials, health insurance and clean hygiene. We also create longer-term opportunities for mentorship, vocational skills and economic self-reliance."}
              </Text>
            </p>
            <p>
              <Text>
                {"Everything we do is guided by compassion, mutual respect, personal accountability and direct relationships with the communities we serve."}
              </Text>
            </p>
          </div>
        </div>

        <div className="community-belief-banner">
          <span className="eyebrow"><Text>{"OUR CONVICTION"}</Text></span>
          <p>
            <Text>
              {"Every journey is an opportunity to give back. Every contribution is a brick towards a healthier, stronger and more sustainable community."}
            </Text>
          </p>
        </div>

        <div className="community-focus-header">
          <span className="eyebrow"><Text>{"WHERE EVERY BRICK MATTERS"}</Text></span>
          <h3><Text>{"Five interconnected areas of community life"}</Text></h3>
        </div>
        <LocalizedTag as="nav" className="community-focus-nav" aria-label="Community focus areas">
          {
            <Text>
              {communityAreas.map((area) => {
                const Icon = icons[area.icon];
                return (
                  <a key={area.id} href={`#${area.id}`}>
                    <Icon size={22} strokeWidth={1.5} />
                    <span>{<Text>{area.title}</Text>}</span>
                    <ArrowUpRight size={17} />
                  </a>
                );
              })}
            </Text>
          }
        </LocalizedTag>
      </section>

      <div className="community-programme-list">
        {
          <Text>
            {communityProgrammes.map((programme, index) => (
              <section
                className="community-feature"
                id={programme.id}
                key={programme.id}
                aria-labelledby={`${programme.id}-title`}
              >
                <figure className="community-feature-figure">
                  <div className="community-feature-image">
                    <Image
                      src={programme.image}
                      alt={programme.alt}
                      fill
                      sizes="(max-width: 760px) 100vw, 48vw"
                      unoptimized={programme.image.startsWith('https://')}
                    />
                  </div>
                  <figcaption>{<Text>{programme.caption}</Text>}</figcaption>
                </figure>
                <div className="community-feature-copy">
                  <div className="community-feature-label">
                    <span className="eyebrow">{<Text>{programme.label}</Text>}</span>
                    <span>
                      <Text>{"0"}</Text>
                      {<Text>{index + 1}</Text>}
                    </span>
                  </div>
                  <h2 id={`${programme.id}-title`}>{<Text>{programme.title}</Text>}</h2>
                  <p>{<Text>{programme.introduction}</Text>}</p>
                  <h3><Text>{"What this looks like in practice"}</Text></h3>
                  <ul>
                    {
                      <Text>
                        {programme.priorities.map((priority) => (
                          <li key={priority}>{<Text>{priority}</Text>}</li>
                        ))}
                      </Text>
                    }
                  </ul>
                  <div className="community-support-note">
                    <h3><Text>{"Where your brick fits in"}</Text></h3>
                    <p>{<Text>{programme.participation}</Text>}</p>
                  </div>
                  <Link className="text-link" href={`/plan?interest=community&focus=${programme.id}`}>
                    <Text>{"Discuss this focus area "}</Text>
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </section>
            ))}
          </Text>
        }
      </div>

      <section className="section community-ways" id="get-involved">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><Text>{"YOUR PLACE IN THE STORY"}</Text></span>
            <h2>
              <Text>{"Many ways to care."}</Text>
              <br />
              <em><Text>{"Every contribution a brick."}</Text></em>
            </h2>
          </div>
          <p>
            <Text>
              {"You do not need a grand foundation to make a difference. Whether you give from afar, pack needed supplies in your luggage, or sponsor a day of discovery for young Rwandans, there is a natural way to take part."}
            </Text>
          </p>
        </div>
        <div className="community-way-grid">
          {
            <Text>
              {waysToSupport.map((way) => (
                <article key={way.title}>
                  <way.icon size={30} strokeWidth={1.4} />
                  <h3>{<Text>{way.title}</Text>}</h3>
                  <p>{<Text>{way.text}</Text>}</p>
                  {way.href.startsWith('#') ? (
                    <a className="text-link" href={way.href}>
                      {<Text>{way.action}</Text>} <ArrowUpRight size={17} />
                    </a>
                  ) : (
                    <Link className="text-link" href={way.href}>
                      {<Text>{way.action}</Text>} <ArrowUpRight size={17} />
                    </Link>
                  )}
                </article>
              ))}
            </Text>
          }
        </div>
      </section>

      <section className="section community-financial-section" id="financial-contributions">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><Text>{"PURPOSEFUL GIVING"}</Text></span>
            <h2>
              <Text>{"Where financial support"}</Text>
              <br />
              <em><Text>{"makes a direct difference."}</Text></em>
            </h2>
          </div>
          <p>
            <Text>
              {"Every financial gift is shaped around real priorities identified directly with families and beneficiaries. Contributions are matched to actual local costs and confirmed circumstances."}
            </Text>
          </p>
        </div>
        <div className="community-financial-grid">
          {
            <Text>
              {financialPriorities.map((item) => (
                <article key={item.need} className="community-financial-card">
                  <span className="eyebrow"><Text>{"DIRECT IMPACT"}</Text></span>
                  <h3>{<Text>{item.need}</Text>}</h3>
                  <p>{<Text>{item.support}</Text>}</p>
                  <Link className="text-link" href={`/plan?interest=community&focus=${item.focus}`}>
                    <Text>{"Support this priority "}</Text>
                    <ArrowUpRight size={16} />
                  </Link>
                </article>
              ))}
            </Text>
          }
        </div>
      </section>

      <section className="section community-material-section" id="material-needs">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><Text>{"GIVING IN KIND"}</Text></span>
            <h2>
              <Text>{"Thoughtful goods"}</Text>
              <br />
              <em><Text>{"for everyday life."}</Text></em>
            </h2>
          </div>
          <p>
            <Text>
              {"Practical supplies are just as meaningful as financial support. We keep this priority list grounded in what families, schoolchildren and artisans genuinely need. We confirm current priorities with you before you purchase or pack."}
            </Text>
          </p>
        </div>
        <div className="community-material-grid">
          {
            <Text>
              {materialNeeds.map((row) => (
                <article key={row.priority} className="community-material-card">
                  <div className="community-material-header">
                    <span className="eyebrow">
                      <Text>{"PRIORITY "}</Text>
                      {<Text>{row.priority}</Text>}
                    </span>
                    <h3>{<Text>{row.area}</Text>}</h3>
                  </div>
                  <p>{<Text>{row.items}</Text>}</p>
                  <Link className="text-link" href={`/plan?interest=community&focus=${row.focus}`}>
                    <Text>{"Arrange an item donation "}</Text>
                    <ArrowUpRight size={16} />
                  </Link>
                </article>
              ))}
            </Text>
          }
        </div>
      </section>

      <section className="section community-next" id="our-commitment">
        <span className="eyebrow"><Text>{"OUR STEWARDSHIP"}</Text></span>
        <h2>
          <Text>{"Guided by respect, "}</Text>
          <em><Text>{"honesty and care."}</Text></em>
        </h2>
        <ol className="participation-steps">
          <li>
            <h3><Text>{"Responsible stewardship"}</Text></h3>
            <p>
              <Text>
                {"Every contribution is directed carefully and used strictly in line with the real, identified needs of the families and young people we support."}
              </Text>
            </p>
          </li>
          <li>
            <h3><Text>{"Open communication"}</Text></h3>
            <p>
              <Text>
                {"We believe trust is built on clarity. We share straightforward information on how support is used and the activities carried out on the ground."}
              </Text>
            </p>
          </li>
          <li>
            <h3><Text>{"Dignity & child protection"}</Text></h3>
            <p>
              <Text>
                {"The safety, dignity and privacy of the people we walk alongside come first. Any story or photograph shared honours informed consent and protects children’s identities."}
              </Text>
            </p>
          </li>
        </ol>
        <div className="community-care-panel">
          <div>
            <span className="eyebrow"><Text>{"PEOPLE FIRST, ALWAYS"}</Text></span>
            <h3>
              <Text>
                {"Every journey is a brick. Every contribution is a brick."}
              </Text>
            </h3>
          </div>
          <div>
            <p>
              <Text>
                {"Community visits and contributions are arranged personally with the Hillsome Trails team so that every encounter is respectful, welcomed and genuinely helpful."}
              </Text>
            </p>
            <p>
              <Text>
                {"Before sending funds or bringing supplies, speak with our team to confirm current priorities and practical delivery arrangements. We do not take automated online donations on this website."}
              </Text>
            </p>
          </div>
        </div>
      </section>

      <CommunityPhotoStory />

      <section className="community-invitation">
        <div>
          <span className="eyebrow"><Text>{"BEGIN A CONVERSATION"}</Text></span>
          <h2>
            <Text>{"Bring your care."}</Text>
            <br />
            <Text>{"Let’s build "}</Text>
            <em><Text>{"together."}</Text></em>
          </h2>
        </div>
        <div>
          <p>
            <Text>
              {"Tell us which focus area speaks to you, whether you are thinking of a financial gift, needed supplies, a children’s discovery trip or a longer-term partnership. Our team in Kigali will gladly talk through current needs and next steps."}
            </Text>
          </p>
          <Link className="button" href="/plan?interest=community&focus=partnership">
            <Text>{"Start a community conversation "}</Text>
            <ArrowUpRight size={18} />
          </Link>
          <p className="fine-print">
            <Text>{"Prefer to write directly? Email "}</Text>
            <a href="mailto:info@hillsometrails.com?subject=Hillsome%20Trails%20Brick%20community%20enquiry">
              <Text>{"info@hillsometrails.com"}</Text>
            </a>
            <Text>{" or "}</Text>
            <a href="https://wa.me/250788320805" target="_blank" rel="noopener noreferrer">
              <Text>{"message us on WhatsApp"}</Text>
            </a>
            <Text>{"."}</Text>
          </p>
        </div>
      </section>

      <section className="section faq-section">
        <div>
          <span className="eyebrow"><Text>{"YOUR QUESTIONS, WELCOME"}</Text></span>
          <h2>
            <Text>{"Care, with"}</Text>
            <br />
            <em><Text>{"clarity."}</Text></em>
          </h2>
          <p><Text>{"A good partnership begins with an open conversation."}</Text></p>
        </div>
        <FAQ
          items={[
            {
              question: 'What does Hillsome Trails Brick focus on?',
              answer: 'Hillsome Trails Brick works across five interconnected areas: keeping children in school and taking them on discovery and mentorship outings; building inclusive livelihoods (including for artisans and people with disabilities); supporting teenage mothers and their infants; strengthening family food security; and improving household health and sanitation through Mutuelle de Santé insurance, hygiene supplies and youth health education.',
            },
            {
              question: 'How can I take part or contribute?',
              answer: 'You can contribute financially towards a confirmed priority need, donate practical items from our material priority list, sponsor a one-day children’s discovery trip to Rwanda’s national parks, join a purposeful fundraising journey to Rwanda, organize a collection drive at home, or connect us with like-minded partners.',
            },
            {
              question: 'How are financial contributions used?',
              answer: 'Financial gifts are matched to specific needs identified with families, such as school fees and uniforms, household meals, support and training for young mothers, Mutuelle de Santé health insurance, or livelihood tools. Amounts reflect real local costs discussed with you beforehand.',
            },
            {
              question: 'Should I check before bringing supplies or gifts?',
              answer: 'Yes, always check with our team first. Our priority list covers school supplies, staple foods, hygiene essentials, infant care items, craft tools and assistive equipment, and we will help you confirm what is most needed right now and how best to coordinate delivery.',
            },
            {
              question: 'Can I visit or join a community activity during my Rwanda trip?',
              answer: 'Yes, when arranged in advance. Whether you wish to carry supplies, meet families on a fundraising trip, or support a children’s educational outing, our team coordinates visits thoughtfully so they respect local schedules, dignity and privacy.',
            },
            {
              question: 'How do you protect families’ dignity and children’s privacy?',
              answer: 'The wellbeing, safety and privacy of the people we support always come before publicity. Photographs and stories are shared only with informed consent, and we take special care to protect children’s identities and personal details.',
            },
          ]}
        />
      </section>

      <section className="section community-photo-credits" aria-labelledby="photo-credits">
        <h2 id="photo-credits"><Text>{"Photography, with context."}</Text></h2>
        <p>
          <Text>
            {"The Community Impact photo story, education and family wellbeing photographs were supplied by Hillsome Trails with care for consent and dignity. The weaving and food photographs illustrate everyday life in Rwanda; their source credits appear below."}
          </Text>
        </p>
        <details>
          <summary><Text>{"View photographers, sources & licences"}</Text></summary>
          <ul>
            {
              <Text>
                {communityProgrammes.map((programme) => (
                  <li key={programme.id}>
                    {programme.source ? (
                      <a href={programme.source} target="_blank" rel="noopener noreferrer">
                        <Text>{programme.caption.split(' · ')[0]}</Text>
                      </a>
                    ) : (
                      <Text>{programme.caption.split(' · ')[0]}</Text>
                    )}
                    
                    <Text>{programme.credit}</Text>
                    {programme.licenseUrl && (
                      <>
                        <Text>{" · "}</Text>
                        <a href={programme.licenseUrl} target="_blank" rel="noopener noreferrer">
                          <Text>{programme.license}</Text>
                        </a>
                        <Text>{". Adapted images remain under their respective licences."}</Text>
                      </>
                    )}
                  </li>
                ))}
              </Text>
            }
          </ul>
        </details>
      </section>
    </>
  );
}
