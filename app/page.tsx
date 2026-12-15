import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { collections } from '@/lib/collections';
import FeaturedTrack from '@/components/FeaturedTrack';
import Testimonials from '@/components/Testimonials';
import Newsletter from '@/components/Newsletter';
import Pulse from '@/components/Pulse';
import { OPEN_GRAPH, whatsappUrl } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    ...OPEN_GRAPH,
    title: 'ARTbeatify — paintings by Manamita Datta',
    description:
      'Heart beats ART. Semi-realism and contemporary painting in oil and acrylic, from a studio in Kolkata.',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARTbeatify — paintings by Manamita Datta',
    description:
      'Original oil and acrylic paintings, collections, commissions and collector stories.',
  },
};

/* Art-directed, not just resized: the hero is a wide crop on desktop and a tall
   one on phones, and the portrait figure is cropped 4/5 on desktop but 3/2 on
   mobile (see .figure--portrait). next/image can't switch sources by viewport,
   so these two use <picture>; both files are already sized webp. */
const hero = '/decor/hero.webp';
const heroMobile = '/decor/hero-mobile.webp';
const portrait = '/decor/portrait-home.webp';
const portraitMobile = '/decor/portrait-home-mobile.webp';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero" data-hero aria-label="Introduction">
        <div className="hero-media">
          <picture>
            <source media="(max-width: 860px)" srcSet={heroMobile} />
            <img src={hero} alt="" fetchPriority="high" decoding="async" />
          </picture>
        </div>
        <div className="wrap hero-body">
          <h1>
            <span className="hero-line">
              <span data-hero-line>Heart beats</span>
            </span>
            <span className="hero-line">
              <span data-hero-line>
                <span className="script">ART.</span>
              </span>
            </span>
          </h1>
          <p>
            Original paintings by Manamita Datta — a mixture of semi-realism and contemporary art,
            created with oil and acrylic.
          </p>
          <p style={{ marginTop: '2.5rem' }}>
            <Link className="btn" href="/artworks">
              Shop now
            </Link>
          </p>
        </div>
      </section>


      {/* Prints — the affordable way in, sitting right under the hero's Shop now */}
      <section className="section prints" aria-labelledby="prints-home">
        <div className="wrap split">
          <div>
            <p className="eyebrow reveal" data-reveal>
              Prints
            </p>
            <h2 id="prints-home" className="reveal" data-reveal>
              Shop art <span className="script">prints.</span>
            </h2>
            <p className="prose reveal" data-reveal style={{ marginTop: '1.5rem' }}>
              Most of the originals can also be had as a print — giclée on archival cotton paper,
              signed by Manamita, in whatever size suits your wall. Tell her which painting you
              want and how big, and she will come back with sizes, paper and price.
            </p>
            <p style={{ marginTop: '2.5rem' }}>
              <a
                className="btn"
                href={whatsappUrl(
                  'Hi Manamita! I’d like a print. Which paintings are available as prints, and what sizes and prices do you offer?',
                )}
                target="_blank"
                rel="noreferrer"
              >
                Ask about prints
              </a>
            </p>
          </div>
          <ol className="steps reveal" data-reveal="stagger">
            <li>
              <span>01</span> Pick the painting from Artworks.
            </li>
            <li>
              <span>02</span> Say how large you want it.
            </li>
            <li>
              <span>03</span> She quotes paper, size and price.
            </li>
            <li>
              <span>04</span> Signed, packed flat and posted.
            </li>
          </ol>
        </div>
      </section>

      {/* Selected works — pinned horizontal rail on desktop */}
      <FeaturedTrack />

      {/* Collections */}
      <section className="section" aria-labelledby="collections">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow reveal" data-reveal>
                {collections.length} bodies of work
              </p>
              <h2 id="collections" className="reveal" data-reveal>
                Ways of <span className="script">looking</span>
              </h2>
            </div>
            <Link className="link" href="/collections">
              All collections
            </Link>
          </div>
          <div className="coll reveal" data-reveal="stagger">
            {collections.map((c) => (
              <Link key={c.id} href={`/collections/${c.id}`} className="coll-card">
                <Image src={c.cover} alt={`${c.title} — paintings by Manamita Datta`} fill sizes="(max-width: 780px) 100vw, 50vw" />
                <div className="coll-body">
                  <p className="script">{c.script}</p>
                  <h3>{c.title}</h3>
                  <p>{c.blurb}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About — portrait drifts, the quote carries the voice */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="about-home">
        <div className="wrap split">
          <figure className="figure figure--portrait reveal" data-reveal="image" style={{ margin: 0 }}>
            <picture>
              <source media="(max-width: 860px)" srcSet={portraitMobile} />
              <img
                src={portrait}
                alt="Manamita Datta on her balcony in Kolkata"
                width={900}
                height={1200}
                loading="lazy"
                decoding="async"
                data-parallax
              />
            </picture>
          </figure>
          <div>
            <p className="eyebrow reveal" data-reveal>
              About
            </p>
            <h2 id="about-home" className="reveal" data-reveal style={{ fontSize: 'var(--step-2)' }}>
              Manamita <span className="script">Datta</span>
            </h2>
            <blockquote className="pullquote reveal" data-reveal>
              Rooted in realism, always evolving — colour, texture and the quiet business of
              paying attention.
            </blockquote>
            <div className="prose reveal" data-reveal>
              <p>
                I’m a self-taught artist, zoology postgraduate and lifelong science enthusiast based
                in Kolkata, India. My work sits at the intersection of observation and imagination,
                and moves between semi-abstract form, texture and experimentation.
              </p>
              <p>
                I work primarily in oil and acrylic, with occasional forays into watercolour, across
                realistic and semi-realistic works, moody landscapes, outer space scenes, and
                increasingly art about human nature, psychology and emotion.
              </p>
            </div>
            <dl className="facts reveal" data-reveal="stagger">
              <div>
                <dt>Based in</dt>
                <dd>Kolkata, India</dd>
              </div>
              <div>
                <dt>Media</dt>
                <dd>Oil, acrylic, watercolour</dd>
              </div>
              <div>
                <dt>Ships</dt>
                <dd>Worldwide</dd>
              </div>
            </dl>
            <p style={{ marginTop: '2rem' }}>
              <Link className="link" href="/about">
                Read the full story
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Commission invitation — full-bleed band, the signature drawn in */}
      <section className="section band" aria-labelledby="commission-home">
        <div className="wrap band-inner">
          <div>
            <p className="eyebrow reveal" data-reveal>
              Commissions
            </p>
            <h2
              id="commission-home"
              className="reveal"
              data-reveal
              style={{ fontSize: 'var(--step-3)', maxWidth: '16ch' }}
            >
              Have something in mind? <span className="script">Tell me about it.</span>
            </h2>
            <p className="prose reveal" data-reveal style={{ marginTop: '1.5rem' }}>
              No rate cards and no forms to survive. Describe the painting in a few sentences, add a
              size, a medium and a rough deadline, and Manamita will write back personally to talk
              through everything else.
            </p>
            <p style={{ marginTop: '2.5rem' }}>
              <Link className="btn" href="/commissions">
                Start a commission
              </Link>
            </p>
          </div>
          <ol className="steps reveal" data-reveal="stagger">
            <li>
              <span>01</span> Tell her the idea, the room, the feeling.
            </li>
            <li>
              <span>02</span> She replies with size, medium, timeline and price.
            </li>
            <li>
              <span>03</span> Progress photos while it is painted.
            </li>
            <li>
              <span>04</span> Packed by hand and shipped to your door.
            </li>
          </ol>
        </div>
        <div className="band-pulse reveal" data-reveal="pulse" aria-hidden="true">
          <Pulse />
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" aria-labelledby="collectors-home">
        <div className="wrap">
          <div className="section-head">
            <h2 id="collectors-home" className="reveal" data-reveal>
              Where the paintings <span className="script">live now</span>
            </h2>
            <Link className="link" href="/testimonials">
              More collector stories
            </Link>
          </div>
          <Testimonials limit={4} />
        </div>
      </section>

      <Newsletter />
    </>
  );
}
