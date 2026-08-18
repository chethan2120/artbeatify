import Image from 'next/image';
import Link from 'next/link';
import { collections } from '@/lib/collections';
import Marquee from '@/components/Marquee';
import FeaturedTrack from '@/components/FeaturedTrack';
import Testimonials from '@/components/Testimonials';
import Newsletter from '@/components/Newsletter';
import Pulse from '@/components/Pulse';

const hero = '/decor/hero.webp';
const portrait = '/decor/portrait-home.webp';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero" data-hero aria-label="Introduction">
        <div className="hero-media">
          <Image src={hero} alt="" fill priority sizes="100vw" />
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

      <Marquee />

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
                <Image src={c.cover} alt="" fill sizes="(max-width: 780px) 100vw, 50vw" />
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
            <Image
              src={portrait}
              alt="Manamita Datta in her Kolkata studio"
              width={900}
              height={1200}
              sizes="(max-width: 860px) 100vw, 40vw"
              data-parallax
            />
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
          <Testimonials limit={3} />
        </div>
      </section>

      <Newsletter />
    </>
  );
}
