/* eslint-disable @next/next/no-img-element */
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BirdPreloader } from "@/components/home/BirdPreloader";
import { HeroCinematic } from "@/components/home/HeroCinematic";
import { StoryDirector } from "@/components/home/StoryDirector";
import Link from "next/link";
import { UsersRound } from "lucide-react";
import { DonateAction } from "@/components/home/DonateAction";
import { FieldNotes } from "@/components/home/FieldNotes";

export default function HomePage() {
  return (
    <>
      <BirdPreloader />
      <Navbar />
      <main className="homepage">
        <HeroCinematic />
        <StoryDirector>
          <section
            className="land frame"
            aria-label="Sunrise over Himalayan peaks and a layered forest"
          >
            <div className="world" aria-hidden="true">
              <canvas className="stars" />
              <div className="horizon" />
              <div className="sun" />
              <div className="terrain">
                <div className="plane summits" />
                <div className="mist" />
                <canvas className="birds birds-sky" />
                <div className="plane forest deep-1">
                  <img src="/images/connection/grove.webp" alt="" decoding="async" />
                </div>
                <div className="plane forest deep-6">
                  <img src="/images/connection/tree-right.webp" alt="" decoding="async" className="flip" />
                </div>
                <div className="plane forest deep-2">
                  <img src="/images/connection/tree-left.webp" alt="" decoding="async" className="flip" />
                </div>
                <div className="plane forest deep-3">
                  <img src="/images/connection/tree-right.webp" alt="" decoding="async" />
                </div>
                <div className="plane forest deep-4">
                  <img src="/images/connection/grove.webp" alt="" decoding="async" className="flip" />
                </div>
                <div className="plane forest deep-7">
                  <img src="/images/connection/tree-left.webp" alt="" decoding="async" />
                </div>
                <div className="plane forest deep-5">
                  <img src="/images/connection/tree-left.webp" alt="" decoding="async" />
                </div>
                <div className="plane forest far-1">
                  <img src="/images/connection/tree-left.webp" alt="" decoding="async" />
                </div>
                <div className="plane forest far-2">
                  <img src="/images/connection/grove.webp" alt="" decoding="async" className="flip" />
                </div>
                <div className="plane forest far-5">
                  <img src="/images/connection/grove.webp" alt="" decoding="async" />
                </div>
                <div className="plane forest far-3">
                  <img src="/images/connection/tree-right.webp" alt="" decoding="async" />
                </div>
                <div className="plane forest far-4">
                  <img src="/images/connection/pine.webp" alt="" decoding="async" className="flip" />
                </div>
                <canvas className="birds birds-canopy" />
                <div className="plane forest mid-left">
                  <img src="/images/connection/pine.webp" alt="" decoding="async" />
                </div>
                <div className="plane forest mid-right">
                  <img src="/images/connection/tree-right.webp" alt="" decoding="async" className="flip" />
                </div>
                <div className="plane forest west">
                  <img src="/images/connection/left.webp" alt="" decoding="async" />
                </div>
                <div className="plane forest east">
                  <img src="/images/connection/right.webp" alt="" decoding="async" />
                </div>
                <div className="plane forest pine">
                  <img src="/images/connection/pine.webp" alt="" decoding="async" />
                </div>
                <div className="plane forest grove">
                  <img src="/images/connection/grove.webp" alt="" decoding="async" />
                </div>
                <canvas className="birds birds-front" />
              </div>
              <div className="ash" />
              <div className="shadow" />
            </div>
            <div className="subtitles">
              <p className="sub sub-1">
                Before the valleys wake, first light touches the highest ridges
                of the Himalaya.
              </p>
              <p className="sub sub-2">
                Up here, above the treeline, Nepal’s mountain birds are already
                on the wing.
              </p>
              <p className="sub sub-3">
                Below the snow, old-growth forests of pine, oak, and
                rhododendron stretch across the slopes.
              </p>
              <p className="sub sub-4">
                For centuries, these canopies have sheltered hundreds of species
                in quiet balance.
              </p>
            </div>
          </section>
          <section className="frame silence">
            <h2 className="question">
              But what happens when the wild has nowhere left to <em>belong?</em>
            </h2>
          </section>
          <section className="frame clearing">
            <canvas className="clearing-canvas" aria-hidden="true" />
            <div className="words clearing-words-1">
              <h2>When the canopy falls, the silence spreads.</h2>
              <p>
                Cleared slopes, fractured valleys, and shrinking refuges leave
                Nepal’s wild birds with nowhere left to nest.
              </p>
            </div>
            <div className="words clearing-words-2">
              <h2>Every lost acre echoes across the sky.</h2>
              <p>
                From forest fires to cleared ridges, fragile habitats are
                vanishing faster than wildlife can adapt.
              </p>
            </div>
          </section>
          <section className="frame paper">
            <div className="turn">
              <h2>
                But the story <em>isn’t over</em>
              </h2>
              <div className="hope-actions">
                <DonateAction label="SUPPORT US" />
                <Link href="/get-involved#membership">
                  <UsersRound aria-hidden size={15} /> Join BCN
                </Link>
              </div>
            </div>
            <p className="hope-note">
              &ldquo;Charalai Char&rdquo; is a BCN initiative to save
              Nepal&rsquo;s endangered birds.
              <br />
              Even a small contribution helps us keep working to protect them.
            </p>
          </section>
        </StoryDirector>
        <FieldNotes />
      </main>
      <Footer />
    </>
  );
}
