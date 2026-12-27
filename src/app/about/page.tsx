import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import {
  Chapters,
  Directory,
  ScrollToSectionLink,
  Timeline,
} from "./navigation";
import styles from "./page.module.css";

const description =
  "Since 1982, Bird Conservation Nepal has worked with communities to protect Nepal’s birds and the habitats they depend on.";
export const metadata = {
  title: "About Bird Conservation Nepal",
  description,
  openGraph: {
    title: "About Bird Conservation Nepal",
    description,
    images: ["/images/story/chitwan.avif"],
  },
};

const milestones = [
  [
    "1982",
    "The founding of BCN",
    "Bird Conservation Nepal was founded in 1982. As a membership organisation, BCN gives birdwatchers, students and researchers a say in which conservation issues it takes on.",
    "chitwan.avif",
  ],
  [
    "2022",
    "Counting birds close to home",
    "From 18 to 21 February, people across Nepal recorded the birds in their neighbourhoods for the first Chhimeki Chara bird count.",
    "waterbird.webp",
  ],
  [
    "2025",
    "Living alongside vultures",
    "In October, BCN joined RSPB and Renewable World in Shuklaphanta to help livestock farmers run community cow shelters where vultures can feed safely.",
    "vulture.webp",
  ],
  [
    "2026",
    "A guide to Mai Valley",
    "In November, BCN published Birds of Mai Valley, a guide to the birds of this forest landscape in eastern Nepal.",
    "mai-project.jpg",
  ],
  [
    "Today",
    "Conservation in the field",
    "Explore the places where local communities and BCN work together, from grasslands to high mountain wetlands.",
    "limi.webp",
  ],
];

export default function About() {
  return (
    <>
      <Navbar tone="light" />
      <main className={styles.page}>
        <section className={styles.cover} data-nav-theme="light">
          <Image
            className={styles.range}
            src="/images/story/hope-himalaya-sunrise.avif"
            fill
            priority
            loading="eager"
            sizes="100vw"
            alt=""
          />
          <div className={styles.coverInner}>
            <div className={styles.intro}>
              <p className={styles.label}>About us &nbsp; / &nbsp; Est. 1982</p>
              <h1>
                Bird
                <br />
                Conservation
                <br />
                <em>Nepal</em>
              </h1>
              <p>
                We work with communities across Nepal to protect birds and the
                places they call home.
              </p>
            </div>
            <figure className={styles.plate}>
              <Image
                src="/images/birds/monal-flight-bw.png"
                alt="Himalayan monal in flight"
                fill
                priority
                sizes="(max-width: 740px) 75vw, 52vw"
              />
            </figure>
            <div className={styles.legend}>
              <ScrollToSectionLink href="#story">
                <span>↓</span> Our story
              </ScrollToSectionLink>
              <div>
                Himalayan Monal · <span lang="ne">डाँफे</span>
                <i>Lophophorus impejanus</i>
              </div>
            </div>
          </div>
        </section>

        <Chapters />

        <section id="story" data-nav-theme="light" className={styles.spread}>
          <div>
            <p className={styles.label}>01 / Our story</p>
            <h2>
              A voice for <em>Nepal’s birds</em>
            </h2>
            <p>
              Where do Nepal’s birds nest, and what puts them at risk? Our
              members help choose which threats we tackle.
            </p>
            <p>
              Bird Conservation Nepal (BCN) shares its research with the
              Department of National Parks and Wildlife Conservation to guide
              decisions about bird habitats.
            </p>
          </div>
          <figure className={styles.field}>
            <Image
              src="/images/story/community.webp"
              width={1227}
              height={795}
              sizes="(min-width: 768px) 48vw, 90vw"
              alt="Community members working together on a hillside in Nepal"
            />
            <Image
              src="/images/story/hope-annapurna-forest-medium.avif"
              width={320}
              height={440}
              alt="Forested hills in morning light"
            />
            <figcaption>
              Community fieldwork
              <br /> Nepal
            </figcaption>
          </figure>
        </section>

        <section id="purpose" className={styles.purpose} data-nav-theme="dark">
          <div className={styles.wrap}>
            <div className={styles.statement}>
              <p className={styles.label}>02 / Our vision</p>
              <h2>
                Bird and biodiversity thriving in Nepal{" "}
                <em>and benefiting people.</em>
              </h2>
              <div className={styles.mission}>
                <h3 className={styles.label}>Our mission</h3>
                <p>
                  Bird Conservation Nepal is dedicated to conserving bird and
                  biodiversity while benefiting people.
                </p>
              </div>
            </div>
            <figure className={styles.landscape}>
              <Image
                src="/images/story/ilam.webp"
                fill
                sizes="(min-width: 768px) 39vw, 92vw"
                alt="Layers of forested hills in Ilam at sunrise"
              />
              <figcaption>
                <span>Ilam District</span>
                <strong>Mai Valley</strong>
                <p>
                  375 bird species have been recorded here. BCN works with local
                  communities to protect the forest they depend on.
                </p>
                <Link href="/our-work">Explore our work ↗</Link>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="history" className={styles.history} data-nav-theme="light">
          <div className={styles.wrap}>
            <p className={styles.label}>03 / History</p>
            <Timeline years={milestones.map(([year]) => year)}>
              {milestones.map(([year, title, copy, image]) => (
                <li key={year}>
                  <div className={styles.timelineMedia}>
                    <Image
                      src={"/images/story/" + image}
                      width={840}
                      height={525}
                      sizes="(min-width: 768px) 50vw, 90vw"
                      alt=""
                    />
                  </div>
                  <div className={styles.timelineBody}>
                    <span>{year}</span>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                    {year === "Today" && (
                      <Link href="/our-work">Explore our projects ↗</Link>
                    )}
                  </div>
                </li>
              ))}
            </Timeline>
          </div>
        </section>

        <section
          id="people"
          data-nav-theme="light"
          className="bg-parchment-deep"
        >
          <div className={styles.wrap}>
            <p className={styles.label}>04 / Governance and team</p>
            <div className={styles.team}>
              <Image
                src="/images/story/people.webp"
                alt="Participants at BCN’s Walk for Birds"
                fill
                sizes="(min-width: 1440px) 1328px, 92vw"
              />
              <h2>
                Our <em>people</em>
              </h2>
            </div>
            <Directory />
          </div>
        </section>

        <section id="partners" data-nav-theme="light" className={styles.spread}>
          <div>
            <p className={styles.label}>05 / Partnerships</p>
            <h2>Our partners</h2>
            <p>
              As BirdLife International’s partner in Nepal, BCN connects local
              conservation work with a worldwide network of national
              organisations. ZEISS is our optics partner.
            </p>
          </div>
          <div className={styles.partnerGrid}>
            <a
              href="https://www.birdlife.org/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.partnerCard}
              aria-label="BirdLife International — Global Network Partner"
            >
              <div className={styles.partnerLogoBox}>
                <Image
                  src="/images/partners/birdlife.svg"
                  alt="BirdLife International"
                  width={170}
                  height={80}
                  className={styles.partnerLogoBirdlife}
                />
              </div>
              <span className={styles.partnerMeta}>
                Global Network Partner ↗
              </span>
            </a>
            <a
              href="https://www.zeiss.com/consumer-products/int/nature-observation.html"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.partnerCard}
              aria-label="ZEISS — Official Optics Partner"
            >
              <div className={styles.partnerLogoBox}>
                <Image
                  src="/images/partners/zeiss.svg"
                  alt="ZEISS"
                  width={80}
                  height={80}
                  className={styles.partnerLogoZeiss}
                />
              </div>
              <span className={styles.partnerMeta}>
                Official Optics Partner ↗
              </span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
