import VideoPlayer from '../../components/VideoPlayer/VideoPlayer';
import { SectionHeading } from '../../components/Common';
import { useGsap } from '../../hooks/useGsap';
import { maskReveal } from '../../animations/scrollAnimations';

export default function VideoSection() {
  const ref = useGsap((root, o) => maskReveal(root.querySelector('[data-mask]'), o));
  return (
    <section ref={ref} id="watch" className="section section-navy scroll-mt-20 overflow-hidden" aria-labelledby="watch-title">
      <div className="container-x">
        <SectionHeading id="watch-title" eyebrow="Watch" title="LinkLens in Forty Seconds." lead="From a single hover to a copied card, an annotated screenshot and a full SEO read." />
        <div data-mask className="mx-auto mt-14 max-w-5xl">
          <VideoPlayer
            title="LinkLens product demo"
            poster="/assets/images/video-poster.webp"
            captions="/assets/videos/linklens-product-demo.en.vtt"
            sources={[
              // H.264 first: it decodes everywhere (incl. Safari); the player falls back to WebM on any error
              { src: '/assets/videos/linklens-product-demo.mp4', type: 'video/mp4' },
              { src: '/assets/videos/linklens-product-demo.webm', type: 'video/webm' },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
