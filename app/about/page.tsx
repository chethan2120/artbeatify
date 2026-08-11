import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { bySlug } from '@/lib/artworks';
import Newsletter from '@/components/Newsletter';
import Pulse from '@/components/Pulse';

export const metadata: Metadata = {
  title: 'About Manamita',
  description:
    'Manamita Datta paints from a small studio in Kolkata — oil, acrylic and mixed media worked from memory rather than photographs.',
};

const studio = bySlug('studio-table')!;
const portrait = bySlug('in-her-own-light')!;

export default function AboutPage() {
  return (
    <>
      <section className="wrap pagehead">
        <p className="eyebrow">About</p>
        <h1>
          Manamita <span className="script">Datta</span>
        </h1>
        <p className="lede">
          Painter, Kolkata. Working in oil, acrylic and mixed media, mostly from memory, mostly
          slowly.
        </p>
      </section>

      <section className="wrap split" style={{ paddingBottom: 'var(--section)' }}>
        <figure className="figure figure--portrait reveal" data-reveal="image" style={{ margin: 0 }}>
          <Image
            src={portrait.file}
            alt="In Her Own Light — mixed media on canvas"
            width={1000}
            height={1000}
            sizes="(max-width: 860px) 100vw, 40vw"
          />
          <figcaption>{portrait.title}, 2025</figcaption>
        </figure>

        <div className="prose reveal" data-reveal>
          <p>
            I grew up in a house where the walls were never quite finished. There was always a patch
            of colour someone had tested and forgotten, and I spent a lot of my childhood decided
            that those patches were the most interesting part of any room. I still think that.
          </p>
          <p>
            I trained formally, and then spent several years unlearning enough of it to paint the
            way I actually see: in layers, from memory, with the drawing arriving late. Photographs
            are too accurate to be useful to me. What I want is the version a place turns into after
            a few months of being remembered — warmer, simpler, and honest about which part
            mattered.
          </p>
          <p>
            Bengal is in almost everything: the monsoon that reorganises a whole city’s mood in an
            afternoon, the short golden hour on the Hooghly, the plants my grandmother grew because
            they were useful before they were beautiful, and the women in my family who said very
            little and meant a great deal.
          </p>
          <p>
            I work on two or three canvases at once so one can dry while another argues with me. A
            painting is finished when I stop wanting to explain it.
          </p>
          <div style={{ marginTop: '2.5rem', maxWidth: 220 }}>
            <Pulse />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <figure className="figure figure--wide reveal" data-reveal="image" style={{ margin: 0 }}>
            <Image
              src={studio.file}
              alt="Studio Table — brushes, pigments and gathered leaves"
              width={1600}
              height={1000}
              sizes="100vw"
            />
            <figcaption>The studio table, painted at the end of a working day.</figcaption>
          </figure>

          <div className="split" style={{ marginTop: 'clamp(3rem, 6vw, 5rem)' }}>
            <h2 className="reveal" data-reveal style={{ fontSize: 'var(--step-2)' }}>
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
