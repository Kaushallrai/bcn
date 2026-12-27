import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, UsersRound } from "lucide-react";
import { DonateAction } from "./DonateAction";
import "./field-notes.css";

const projects = [
  {
    title: "Vultures, cows and people.",
    place: "Shuklaphanta, Nepal",
    image: "vulture.webp",
    width: 1227,
    height: 795,
    alt: "A vulture spreading its wings as it comes in to land",
    description: "Farmers and BCN are making community cow shelters safe places for vultures to feed.",
    detail: "The project brings together livestock farming, community cow shelters and vulture conservation in the park and its buffer zone. BCN works with partners to support livelihoods and safer feeding areas for vultures.",
    secondImage: "shuklaphanta-project.png",
    secondAlt: "Vultures gathered in grassland in the Shuklaphanta project image",
    number: "1,500",
    measure: "households benefit directly from the project.",
    qualifier: "Almost",
    href: "/news/vultures-cows-and-people-shuklaphanta",
  },
  {
    title: "The forests of Mai Valley.",
    place: "Ilam, Nepal",
    image: "ilam.webp",
    width: 862,
    height: 1275,
    alt: "Sunrise over the wooded hills and farms of Mai Valley",
    description: "Cardamom growers share proceeds from their harvest with a fund for bird conservation.",
    detail: "In Ilam, BCN works with three farmer groups on improved cardamom drying and conservation-friendly production. A benefit-sharing fund connects the value of the crop with care for the forest landscape.",
    secondImage: "mai-project.jpg",
    secondAlt: "Forest and water in the Mai Valley project image",
    number: "375",
    measure: "bird species recorded in the Mai Valley forest landscape.",
    href: "/news/mai-valley-sustainable-cardamom-finance",
  },
  {
    title: "Resunga and Madane forests.",
    place: "Gulmi, Nepal",
    image: "resunga.webp",
    width: 1600,
    height: 600,
    alt: "Spiny Babbler and mid-hill forest habitat in Gulmi",
    description: "Forest communities safeguard mid-hill habitat for Nepal’s endemic Spiny Babbler.",
    detail: "Through People Partner with Nature Phase III with DOF BirdLife Denmark, BCN strengthened dry-season fire prevention, sustainable non-timber livelihoods, and regional surveys published as Birds of Resunga and Birds of Madane.",
    secondImage: "hope-annapurna-forest.avif",
    secondAlt: "Dense Himalayan mid-hill woodland canopy",
    number: "2",
    measure: "regional bird guides published for Resunga and Madane in 2025.",
    href: "/news/resunga-madane-community-forest-stewardship",
  },
  {
    title: "Terai wetlands and grasslands.",
    place: "Lowland Terai, Nepal",
    image: "terai.webp",
    width: 1600,
    height: 600,
    alt: "Bengal Florican in open Terai grassland habitat",
    description: "Community user groups restore seasonal marshes and open grassland clearings for threatened birds.",
    detail: "Backed by the Darwin Initiative, BCN pairs invasive weed removal and grazing stewardship with sustainable wetland livelihoods—keeping lowland habitats intact for Bengal Florican, Sarus Crane, and winter waterbirds.",
    secondImage: "hope-valley.avif",
    secondAlt: "River valley and open landscape in Nepal",
    number: "3",
    measure: "flagship threatened species supported across restored Terai phantas.",
    href: "/news/wetlands-grasslands-biodiversity-livelihoods",
  },
  {
    title: "Sacred Flyways in Limi Valley.",
    place: "Humla, Nepal",
    image: "limi.webp",
    width: 1600,
    height: 600,
    alt: "High-altitude Himalayan bird conservation in Limi Valley",
    description: "Monitoring Nepal’s only known breeding population of the Black-necked Crane.",
    detail: "In partnership with the International Crane Foundation, BCN biologists document breeding status, wetland foraging ecology, and community stewardship along the Central Asian Flyway.",
    secondImage: "hope-forest-light.avif",
    secondAlt: "High-mountain forest light in the Himalaya",
    number: "1",
    measure: "remote alpine valley holding Nepal’s known Black-necked Crane breeding site.",
    href: "/news/sacred-flyways-black-necked-crane-limi-valley",
  },
  {
    title: "Mid-Winter Waterbird Census.",
    place: "Nepal Wetlands",
    image: "waterbird.webp",
    width: 1600,
    height: 600,
    alt: "Wetland waterbird conservation survey across Nepal",
    description: "Synchronized January counts track migratory ducks, storks, and waders nationwide.",
    detail: "Part of the Asian Waterbird Census, BCN coordinates ornithologists, students, and local bird clubs across Koshi Tappu, Chitwan, Jagadishpur, Ghodaghodi, and western river corridors.",
    secondImage: "community.webp",
    secondAlt: "Local community members collaborating on conservation monitoring",
    number: "3",
    measure: "major Ramsar and river corridor regions surveyed every January.",
    href: "/news/mid-winter-waterbird-census-nepal-wetlands",
  },
];

export function FieldNotes() {
  return (
    <div className="field-notes">
      <section id="work" tabIndex={-1} className="field-team" data-nav-theme="light">
        <div className="team-intro">
          <h2>Across Nepal,<br />people are working<br />to give nature<br /><em>a future.</em></h2>
          <div>
            <p>Conservation begins with the people who know these landscapes. Across Nepal, Bird Conservation Nepal works with local communities, researchers and partners to understand the pressures facing birds and the places they need.</p>
            <p>From observing birds in the field to supporting community stewardship, this work brings knowledge and care together. Each project responds to its own landscape and the people who live there.</p>
            <p>Birds are beautiful, aren&rsquo;t they? Become a member of BCN and join hands with people working to conserve Nepal&rsquo;s birds.</p>
            <div className="section-actions team-actions">
              <Link className="field-link" href="/get-involved#membership"><UsersRound aria-hidden size={15} /> Join BCN</Link>
              <DonateAction className="field-link" label="SUPPORT US" />
            </div>
          </div>
        </div>
        <div className="team-images">
          <figure><Image src="/images/story/community.webp" alt="Community members working together on a green hillside in Nepal" width={1227} height={795} sizes="(max-width: 767px) 90vw, 55vw" /><figcaption>Working together in the field</figcaption></figure>
          <figure><Image src="/images/story/people.webp" alt="Participants gathered at Bird Conservation Nepal’s Walk for Birds" width={1600} height={900} sizes="(max-width: 767px) 90vw, 35vw" /><figcaption>People coming together for birds</figcaption></figure>
        </div>
      </section>
      <div data-nav-theme="light">
        <section className="field-projects">
          <div className="projects-intro">
            <h2>Fieldwork across<br /><em>Nepal’s living<br />landscapes.</em></h2>
            <p>From lowland vulture safe zones and Terai grasslands to mid-hill Spiny Babbler forests and high-altitude crane wetlands, six active initiatives pair local stewardship with long-term bird science.</p>
          </div>
          <div className="project-spread">
            {projects.map((project, index) => {
              const row = Math.floor(index / 2);
              const showDonate = row % 2 === 0 ? index % 2 === 0 : index % 2 === 1;
              return (
              <article key={project.href} className="project-story">
                <div className="project-images">
                <Image
                  src={`/images/story/${project.image}`}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  quality={95}
                  sizes="(max-width: 767px) 92vw, (max-width: 1440px) 48vw, 720px"
                />
                <Image src={`/images/story/${project.secondImage}`} alt={project.secondAlt} width={470} height={300} sizes="(max-width: 767px) 40vw, 22vw" />
                </div>
                <div className="project-copy">
                  <p className="field-place">{project.place}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <p>{project.detail}</p>
                  <p className="field-stat">
                    <span>
                      {project.qualifier && <small>{project.qualifier} </small>}
                      {project.number}
                    </span>{" "}
                    {project.measure}
                  </p>
                  <div className="project-actions">
                    <Link className="project-story-link" href={project.href} aria-label={`Read the project story — ${project.title}`}>
                      Project story <ArrowUpRight aria-hidden size={18} />
                    </Link>
                    {showDonate &&
                      (row === 1 ? (
                        <Link
                          href="/get-involved#membership"
                          className="project-donate-btn"
                        >
                          <UsersRound aria-hidden size={15} /> Join BCN
                        </Link>
                      ) : (
                        <DonateAction
                          className="project-donate-btn"
                          label="SUPPORT US"
                        />
                      ))}
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
