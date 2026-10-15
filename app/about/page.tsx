import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import Newsletter from '@/components/Newsletter';
import Pulse from '@/components/Pulse';

export const metadata: Metadata = {
  alternates: { canonical: '/about/' },
  title: 'About Manamita',
  description:
    'Manamita Datta — self-taught artist and zoology postgraduate in Kolkata, working in oil and acrylic across realism, contemporary and semi-abstract painting.',
};

const studio = '/decor/studio.webp';
export default function AboutPage() {
  return (
    <>
      <section className="origin-story" aria-labelledby="origin-title">
        <figure className="origin-hero reveal" data-reveal="image">
          <Image
            src={studio}
            alt="A painted overhead view of Manamita Datta’s studio table — books, palette, tubes and a study in progress"
            fill
            priority
            sizes="100vw"
          />
        </figure>

        <div className="wrap origin-layout">
          <header className="origin-heading">
            <h1 id="origin-title">Where it <span>began</span></h1>
            <div className="origin-pulse"><Pulse width={340} /></div>
          </header>

          <div className="origin-column prose">
            <p>I’ve always been someone who needed to create.</p>
            <p>As a child I would watch art shows on television, find craft tutorials in children’s newspapers, and try to recreate them immediately. I was so insistent on it that I joined art school on my own initiative while still in kindergarten. Eventually the structured environment stopped feeling right — there were techniques to follow, rules to learn, and a prescribed way of making art, whereas I wanted to paint what I felt, not what I was told to paint. So I stopped going.</p>
          </div>

          <div className="origin-column prose">
            <p>For a while art disappeared from my life as academic pressure took over. Then, in late 2018, I found my way back to it. With no formal training, I taught myself through YouTube tutorials, starting with oil pastels and pencils before exploring soft pastels, other mediums and techniques, and eventually discovering acrylics. Something clicked.</p>
            <p>By 2020, art had become far more than a hobby. I began accepting commissions, initially at very modest prices, while constantly pushing myself to improve. I went on to start a small art business and take part in art markets, all while still only 18 years old. What began as experimentation has gradually become a visual language of my own — finer, more intentional, and increasingly personal every year.</p>
          </div>

          <aside className="origin-marks">
            <div className="origin-mark">
              <b>2018</b>
              <span>Found my way<br />back to art.</span>
            </div>
            <div className="origin-mark">
              <b>2020</b>
              <span>Turned passion<br />into purpose.</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="section about-chapters">
        <div className="wrap">
          <div className="split">
            <div>
              <p className="eyebrow">The practice</p>
              <h2>Art and <span className="script">science</span></h2>
            </div>
            <div className="prose">
              <p>My work exists at the intersection of observation and imagination — rooted in realism, yet constantly evolving through contemporary art, textured pieces, semi-abstract forms, colour and experimentation.</p>
              <p>Being an artist and a biologist may seem like two very different paths, but for me they are deeply connected. Zoology taught me to observe — to notice patterns, details, behaviour, relationships, and the world beyond the obvious. Art lets me translate that curiosity into something emotional and visual.</p>
            </div>
          </div>

          <div className="split" style={{ marginTop: 'clamp(3rem, 6vw, 5rem)' }}>
            <h2 className="reveal" data-reveal>
              Why I <span className="script">create</span>
            </h2>
            <div className="prose reveal" data-reveal>
              <p>
                What matters most to me is the connection between a work and the person looking at
                it. I love hearing what someone sees in a painting that I may never have consciously
                intended, and I love when a colour, expression, texture or tiny detail makes someone
                feel something. Talking about my art can still overwhelm me, simply because it means
                so much to me.
              </p>
              <p>
                I was born in 2004, and I’m still at the beginning of this journey. My style will
                likely keep changing, because I never want to stop experimenting or learning. But one
                thing has remained constant: I can’t imagine my life without creating. Art has
                followed me from childhood, through academic pressure, into adulthood, and alongside
                my journey in science. It isn’t simply something I do. It is where I belong.
              </p>
            </div>
          </div>

          <div className="split" style={{ marginTop: 'clamp(3rem, 6vw, 5rem)' }}>
            <h2 className="reveal" data-reveal>
              Working <span className="script">together</span>
            </h2>
            <div className="prose reveal" data-reveal>
              <p>
                Commissions are the part of this job I like most, because they start with someone
                else’s memory instead of mine. There is no rate card and no process to survive:
                describe what you want in a few sentences and we talk from there.
              </p>
              <p style={{ marginTop: '2rem' }}>
                <Link className="btn" href="/commissions">
                  Start a commission
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
