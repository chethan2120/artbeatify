import Image from 'next/image';
import Link from 'next/link';
import { featured, bySlug } from '@/lib/artworks';
import { collections } from '@/lib/collections';
import ArtworkCard from '@/components/ArtworkCard';
import Testimonials from '@/components/Testimonials';
import Newsletter from '@/components/Newsletter';
import Pulse from '@/components/Pulse';

const hero = bySlug('after-the-first-thunder')!;
const portrait = bySlug('reading-by-the-window')!;

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero" data-hero aria-label="Introduction">
        <div className="hero-media">
          <Image src={hero.file} alt="" fill priority sizes="100vw" />
        </div>
        <div className="wrap hero-body">
          <h1>
            <span className="hero-line">
              <span data-hero-line>Art with</span>
            </span>
            <span className="hero-line">
              <span data-hero-line>
                a <span className="script">pulse.</span>
              </span>
            </span>
          </h1>
          <p>
            Original paintings by Manamita Datta, created from memory, nature and the quiet emotions
            between moments.
          </p>
          <p style={{ marginTop: '2.5rem' }}>
            <Link className="link" href="/artworks" style={{ color: 'var(--paper)' }}>
              See the work
            </Link>
          </p>
        </div>
        <p className="hero-caption">
          {hero.title} — {hero.medium}, {hero.size}
        </p>
      </section>

      {/* Statement */}
      <section className="section" aria-labelledby="statement">
        <div className="wrap">
          <p className="eyebrow reveal" data-reveal>
            The studio
          </p>
          <h2 id="statement" className="reveal" data-reveal style={{ fontSize: 'var(--step-2)', maxWidth: '22ch' }}>
            I paint the minute before the rain and the minute after — never the storm.
          </h2>
          <div className="prose reveal" data-reveal style={{ marginTop: '2rem' }}>
            <p>
              Everything here is made by hand in a small Kolkata studio: oil, acrylic and mixed media
              on canvas, worked from memory rather than photographs. Bengal shows up constantly —
              its monsoon, its short golden hour, its plants, its women — but the subject is usually
              a feeling that arrived first and found a place to live afterwards.
            </p>
          </div>
          <div style={{ marginTop: '3rem', maxWidth: 220 }}>
            <Pulse />
          </div>
        </div>
      </section>

      {/* Selected artworks */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="selected">
        <div className="wrap">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              gap: '2rem',
              flexWrap: 'wrap',
              marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
            }}
          >
            <h2 id="selected" className="reveal" data-reveal style={{ fontSize: 'var(--step-2)' }}>
              Selected <span className="script">work</span>
            </h2>
            <Link className="link" href="/artworks">
              All 36 paintings
            </Link>
          </div>
          <div className="grid reveal" data-reveal="stagger">
            {featured().map((art) => (
              <ArtworkCard key={art.slug} art={art} />
            ))}
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="collections">
        <div className="wrap">
          <p className="eyebrow reveal" data-reveal>
            Six bodies of work
          </p>
          <h2
            id="collections"
            className="reveal"
            data-reveal
            style={{ fontSize: 'var(--step-2)', marginBottom: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Collections
          </h2>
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

      {/* About */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="about-home">
        <div className="wrap split">
          <figure className="figure figure--portrait reveal" data-reveal="image" style={{ margin: 0 }}>
            <Image
              src={portrait.file}
              alt="Painting from the Women & Inner Worlds collection"
              width={900}
              height={1200}
              sizes="(max-width: 860px) 100vw, 40vw"
            />
            <figcaption>{portrait.title} — from Women &amp; Inner Worlds</figcaption>
          </figure>
          <div>
            <p className="eyebrow reveal" data-reveal>
              About
            </p>
            <h2 id="about-home" className="reveal" data-reveal style={{ fontSize: 'var(--step-2)' }}>
              Manamita <span className="script">Datta</span>
            </h2>
            <div className="prose reveal" data-reveal style={{ marginTop: '1.5rem' }}>
              <p>
                I have been painting since I was old enough to be trusted with my mother’s sewing
                scissors and a jar of water. The work has stayed close to home: the light on our
                terrace, the plants my grandmother grew because they were useful, the women in my
                family who said very little and meant a great deal.
              </p>
              <p>
                I work slowly, in layers, usually on two or three canvases at once so one can dry
                while another argues with me.
              </p>
            </div>
            <p style={{ marginTop: '2rem' }}>
              <Link className="link" href="/about">
                Read the full story
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Commission invitation */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="commission-home">
        <div className="wrap">
          <hr className="rule" style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)' }} />
          <p className="eyebrow reveal" data-reveal>
            Commissions
          </p>
          <h2
            id="commission-home"
            className="reveal"
            data-reveal
            style={{ fontSize: 'var(--step-3)', maxWidth: '18ch' }}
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
      </section>

      {/* Testimonials */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="collectors-home">
        <div className="wrap">
          <p className="eyebrow reveal" data-reveal>
            Collectors
          </p>
          <h2
            id="collectors-home"
            className="reveal"
            data-reveal
            style={{ fontSize: 'var(--step-2)', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Where the paintings <span className="script">live now</span>
          </h2>
          <Testimonials limit={3} />
          <p style={{ marginTop: '3rem' }}>
            <Link className="link" href="/testimonials">
              More collector stories
            </Link>
          </p>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
