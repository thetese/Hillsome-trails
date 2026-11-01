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
      title: 'Community Impact — Hillsome Trails BRICK',
      description: 'One brick at a time, building a sustainable future. Partnering with vulnerable families in Rwanda through education, inclusive livelihoods, teen mothers support, family food security, and health & sanitation.',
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
    title: 'Give financially',
    text: 'Contribute towards an identified priority need, such as meals, a child’s education, support for a teen mother, or tools for inclusive livelihoods.',
    href: '/plan?interest=community&focus=general',
    action: 'Contribute financially',
  },
  {
    icon: Package,
    title: 'Donate items',
    text: 'Give goods from our priority material needs list (see Section 5).',
    href: '#material-needs',
    action: 'View priority material list',
  },
  {
    icon: Compass,
    title: 'Join a children’s trip',
    text: 'Sponsor or support a one-day children’s discovery, mentorship and learning trip to Akagera, Nyungwe or the Volcanoes.',
    href: '/plan?interest=community&focus=education',
    action: 'Support a discovery trip',
  },
  {
    icon: Heart,
    title: 'Travel with purpose',
    text: 'Join a Fundraising Trip to Rwanda: carry gifts and support to the families, meet them, and discover Rwanda’s nature and wildlife along the way.',
    href: '/plan?interest=community&focus=general',
    action: 'Plan a fundraising trip',
  },
  {
    icon: Handshake,
    title: 'Organize a collection',
    text: 'Run a collection or awareness-raising activity in your school, workplace, community or congregation.',
    href: '/plan?interest=community&focus=partnership',
    action: 'Organize a collection',
  },
  {
    icon: Megaphone,
    title: 'Spread the word',
    text: 'Share our initiative with people who may wish to become partners or supporters.',
    href: '/plan?interest=community&focus=partnership',
    action: 'Become a partner or supporter',
  },
] as const;

const financialPriorities = [
  {
    need: 'Meals & food security',
    support: 'Meals and food supplies for the children and families who need them most.',
    focus: 'food-security',
  },
  {
    need: 'Education',
    support: 'School fees, uniforms, stationery, books and other essentials that keep children in school.',
    focus: 'education',
  },
  {
    need: 'Teenage mothers',
    support: 'Essential needs, plus access to learning, mentorship or practical training.',
    focus: 'teen-mothers',
  },
  {
    need: 'Independence & inclusion',
    support: 'Tools, materials or activities, based on identified needs, that build skills and inclusive livelihoods.',
    focus: 'inclusive-livelihoods',
  },
] as const;

const materialNeeds = [
  {
    priority: '01',
    area: 'Education',
    items: 'School bags, exercise books, pens, pencils, erasers, rulers, books and learning materials; school uniforms, shoes and socks.',
    focus: 'education',
  },
  {
    priority: '02',
    area: 'Food',
    items: 'Rice, sugar, beans, flour, cooking oil, salt and other staples suited to local eating habits; nutritious food for children.',
    focus: 'food-security',
  },
  {
    priority: '03',
    area: 'Hygiene & essentials',
    items: 'Laundry and bathing soap, toothpaste, toothbrushes, sanitary products and other appropriate hygiene supplies.',
    focus: 'health-sanitation',
  },
  {
    priority: '04',
    area: 'Teen mothers & babies',
    items: 'Essential baby and childcare items, suitable clothing and hygiene products, according to confirmed needs.',
    focus: 'teen-mothers',
  },
  {
    priority: '05',
    area: 'Skills & livelihoods',
    items: 'Materials and small equipment for practical learning, training and income-generating activities.',
    focus: 'inclusive-livelihoods',
  },
  {
    priority: '06',
    area: 'Inclusion of people with disabilities',
    items: 'Assistive items and supplies suited to individual needs, identified together with the people concerned so donations are appropriate.',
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
          <span className="eyebrow"><Text>{"HILLSOME TRAILS  |  RWANDA"}</Text></span>
          <h1>
            <Text>{"Hillsome Trails BRICK"}</Text>
            <br />
            <em><Text>{"One brick at a time, building a sustainable future."}</Text></em>
          </h1>
          <p>
            <Text>
              {"Our Corporate Social Responsibility and community impact initiative: partnering with vulnerable families in Rwanda through education, livelihoods, health and food security."}
            </Text>
          </p>
          <a className="button cream" href="#hillsome-trails-brick">
            <Text>{"Discover Hillsome Trails BRICK "}</Text>
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      <section className="section community-program" id="hillsome-trails-brick">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><Text>{"1. WHO WE ARE"}</Text></span>
            <h2>
              <Text>{"One brick at a time,"}</Text>
              <br />
              <em><Text>{"building a sustainable future."}</Text></em>
            </h2>
          </div>
          <div>
            <p>
              <Text>
                {"Hillsome Trails BRICK is the Corporate Social Responsibility (CSR) and community impact initiative of Hillsome Trails Ltd, a tour and travel agency in Rwanda. It reflects our commitment to lasting improvements in the lives of vulnerable individuals and families, and to sustainable community development."}
              </Text>
            </p>
            <p>
              <Text>
                {"We believe tourism should go beyond discovering destinations. It should create meaningful connections, shared opportunities and positive change for the people and communities who call these destinations home."}
              </Text>
            </p>
            <p>
              <Text>
                {"Every journey organized by Hillsome Trails, and every act of support, adds another brick towards sustainable livelihoods, stronger families, healthier communities and a more inclusive society."}
              </Text>
            </p>
          </div>
        </div>

        <div className="community-care-panel community-approach-panel">
          <div>
            <span className="eyebrow"><Text>{"OUR APPROACH"}</Text></span>
            <h3><Text>{"Practical help today. Lasting empowerment tomorrow."}</Text></h3>
          </div>
          <div>
            <p>
              <Text>
                {"We combine practical help with immediate needs (food, education, health and sanitation) with long-term opportunities for learning, mentorship, skills development and economic empowerment."}
              </Text>
            </p>
            <p>
              <Text>
                {"We work with compassion, respect, responsibility and transparency, and we respond to the actual needs of the communities we serve."}
              </Text>
            </p>
          </div>
        </div>

        <div className="community-belief-banner">
          <span className="eyebrow"><Text>{"OUR BELIEF"}</Text></span>
          <p>
            <Text>
              {"Every journey is an opportunity to give back. Every contribution is a brick towards building a sustainable future."}
            </Text>
          </p>
        </div>

        <div className="community-focus-header">
          <span className="eyebrow"><Text>{"2. OUR FIVE FOCUS AREAS"}</Text></span>
          <h3><Text>{"Explore where every journey and contribution makes a difference"}</Text></h3>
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
                  <h3><Text>{"How we work in this area"}</Text></h3>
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
                    <h3><Text>{"Our goal & how you can help"}</Text></h3>
                    <p>{<Text>{programme.participation}</Text>}</p>
                  </div>
                  <Link className="text-link" href={`/plan?interest=community&focus=${programme.id}`}>
                    <Text>{"Support this focus area "}</Text>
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
            <span className="eyebrow"><Text>{"3. HOW YOU CAN SUPPORT BRICK"}</Text></span>
            <h2>
              <Text>{"There is a way for everyone"}</Text>
              <br />
              <em><Text>{"to add a brick."}</Text></em>
            </h2>
          </div>
          <p>
            <Text>
              {"Whether through financial contributions, needed items, sponsoring a children’s discovery trip, travelling with purpose, or organizing a collection in your community, every contribution builds lasting impact."}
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
            <span className="eyebrow"><Text>{"4. HOW FINANCIAL CONTRIBUTIONS HELP"}</Text></span>
            <h2>
              <Text>{"Responding to"}</Text>
              <br />
              <em><Text>{"priority needs."}</Text></em>
            </h2>
          </div>
          <p>
            <Text>
              {"Financial donations respond to priority needs identified together with families and beneficiaries. Amounts are based on actual costs and confirmed circumstances."}
            </Text>
          </p>
        </div>
        <div className="community-financial-grid">
          {
            <Text>
              {financialPriorities.map((item) => (
                <article key={item.need} className="community-financial-card">
                  <span className="eyebrow"><Text>{"PRIORITY NEED"}</Text></span>
                  <h3>{<Text>{item.need}</Text>}</h3>
                  <p>{<Text>{item.support}</Text>}</p>
                  <Link className="text-link" href={`/plan?interest=community&focus=${item.focus}`}>
                    <Text>{"Contribute to this need "}</Text>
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
            <span className="eyebrow"><Text>{"5. MATERIAL NEEDS: PRIORITY LIST"}</Text></span>
            <h2>
              <Text>{"Donations of goods"}</Text>
              <br />
              <em><Text>{"are just as valuable."}</Text></em>
            </h2>
          </div>
          <p>
            <Text>
              {"Donations of goods are just as valuable. This initial list will be adapted to the needs actually identified."}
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
                    <Text>{"Coordinate item donation "}</Text>
                    <ArrowUpRight size={16} />
                  </Link>
                </article>
              ))}
            </Text>
          }
        </div>
      </section>

      <section className="section community-next" id="our-commitment">
        <span className="eyebrow"><Text>{"6. OUR COMMITMENT"}</Text></span>
        <h2><Text>{"Responsibility, transparency and dignity."}</Text></h2>
        <ol className="participation-steps">
          <li>
            <h3><Text>{"Responsible use"}</Text></h3>
            <p>
              <Text>
                {"Every contribution is used responsibly and in line with identified needs."}
              </Text>
            </p>
          </li>
          <li>
            <h3><Text>{"Transparency"}</Text></h3>
            <p>
              <Text>
                {"We provide clear information, as far as possible, on how support is used and what activities are carried out."}
              </Text>
            </p>
          </li>
          <li>
            <h3><Text>{"Dignity and privacy"}</Text></h3>
            <p>
              <Text>
                {"The dignity, safety and privacy of the people we support are essential. Any photographs or personal stories shared with supporters respect consent and privacy, with particular care for children."}
              </Text>
            </p>
          </li>
        </ol>
        <div className="community-care-panel">
          <div>
            <span className="eyebrow"><Text>{"OUR BELIEF IN ACTION"}</Text></span>
            <h3>
              <Text>
                {"Every journey is a brick. Every contribution is a brick."}
              </Text>
            </h3>
          </div>
          <div>
            <p>
              <Text>
                {"Every positive change builds a healthier, stronger and more sustainable community."}
              </Text>
            </p>
            <p>
              <Text>
                {"Contributions and visits are arranged directly with the Hillsome Trails team. Confirm the priority need, intended use and practical arrangements before sending funds or bringing supplies."}
              </Text>
            </p>
          </div>
        </div>
      </section>

      <CommunityPhotoStory />

      <section className="community-invitation">
        <div>
          <span className="eyebrow"><Text>{"CONTACT HILLSOME TRAILS BRICK"}</Text></span>
          <h2>
            <Text>{"Add your brick"}</Text>
            <br />
            <Text>{"to a "}</Text>
            <em><Text>{"sustainable future."}</Text></em>
          </h2>
        </div>
        <div>
          <p>
            <Text>
              {"HILLSOME TRAILS BRICK is an initiative of Hillsome Trails Ltd. Reach out to discuss financial contributions, material donations, sponsoring a children’s discovery trip, or joining a Fundraising Trip to Rwanda."}
            </Text>
          </p>
          <Link className="button" href="/plan?interest=community&focus=partnership">
            <Text>{"Start a BRICK conversation "}</Text>
            <ArrowUpRight size={18} />
          </Link>
          <p className="fine-print">
            <Text>{"Email: "}</Text>
            <a href="mailto:info@hillsometrails.com?subject=Hillsome%20Trails%20BRICK%20community%20enquiry">
              <Text>{"info@hillsometrails.com"}</Text>
            </a>
            <Text>{" · Website: "}</Text>
            <a href="https://www.hillsometrails.com" target="_blank" rel="noopener noreferrer">
              <Text>{"www.hillsometrails.com"}</Text>
            </a>
            <Text>{" · "}</Text>
            <a href="https://wa.me/250788320805" target="_blank" rel="noopener noreferrer">
              <Text>{"Talk on WhatsApp"}</Text>
            </a>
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
              question: 'What does Hillsome Trails BRICK focus on?',
              answer: 'Hillsome Trails BRICK focuses on five areas: Education, Discovery & Mentorship; Inclusive Livelihoods (including people living with disabilities); Teen Mothers; Family Food Security; and Health & Sanitation (including Mutuelle de Santé health insurance, hygiene supplies and hygiene education).',
            },
            {
              question: 'How can I support Hillsome Trails BRICK?',
              answer: 'There are six ways to add a brick: give financially towards an identified priority need, donate items from our priority material needs list, sponsor or join a one-day children’s discovery trip, join a Fundraising Trip to Rwanda, organize a collection or awareness activity, or spread the word.',
            },
            {
              question: 'How do financial contributions help?',
              answer: 'Financial donations respond to priority needs identified together with families and beneficiaries — covering meals & food security, school fees and education essentials, support and training for teenage mothers, and tools or activities for independence & inclusive livelihoods. Amounts are based on actual costs and confirmed circumstances.',
            },
            {
              question: 'What material items are most needed?',
              answer: 'Our six priority areas for goods are: (1) Education supplies, uniforms, shoes and bags; (2) Staple and nutritious food; (3) Hygiene & essentials such as soap, toothbrushes, toothpaste and sanitary products; (4) Baby and childcare items for teen mothers; (5) Materials and small equipment for skills & livelihoods; and (6) Assistive items identified together with people with disabilities.',
            },
            {
              question: 'Can I travel with purpose or sponsor a children’s trip?',
              answer: 'Yes. You can sponsor or support a one-day children’s discovery, mentorship and learning trip to Akagera, Nyungwe or the Volcanoes, or join a Fundraising Trip to Rwanda where you carry gifts and support to families, meet them, and discover Rwanda’s nature and wildlife.',
            },
            {
              question: 'How do you ensure responsible use, transparency and privacy?',
              answer: 'Every contribution is used responsibly in line with identified needs, and we provide clear information on how support is used and what activities are carried out. Any photographs or personal stories shared respect written consent, dignity and privacy, with particular care for children.',
            },
          ]}
        />
      </section>

      <section className="section community-photo-credits" aria-labelledby="photo-credits">
        <h2 id="photo-credits"><Text>{"Photography, with context."}</Text></h2>
        <p>
          <Text>
            {"The Community Impact story, education and family wellbeing photographs were supplied by Hillsome Trails with care for dignity and privacy. The weaving and food photographs illustrate life in Rwanda; their source credits appear below."}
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
                    <Text>{" — "}</Text>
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
