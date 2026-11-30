import VideoPlayer from '../../components/VideoPlayer/VideoPlayer';
import { SectionHeading } from '../../components/Common';
import { useGsap } from '../../hooks/useGsap';
import { reveal } from '../../animations/animationConfig';

export default function VideoSection() {
  // A one-time entrance, not a scroll-scrubbed clip-path: animating a clip over a playing video forces it to be
  // repainted on every scroll frame, which made playback stutter.
  const ref = useGsap((root, { reduced }) => {
    if (reduced) return;
    reveal(root.querySelector('[data-video]'), { y: 50, scale: 0.97, autoAlpha: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: root.querySelector('[data-video]'), start: 'top 85%' } });
  });
  return (
    <section ref={ref} id="watch" className="section section-navy scroll-mt-20 overflow-hidden" aria-labelledby="watch-title">
      <div className="container-x">
        <SectionHeading id="watch-title" eyebrow="Watch" title="See LinkLens in Action." lead="A calm, narrated tour of every tool - turn the sound on, or press CC for subtitles." />
        <div data-video className="mx-auto mt-14 max-w-5xl">
          <VideoPlayer
            title="LinkLens product demo"
            poster="/assets/images/video-poster.webp"
            captions="/assets/videos/linklens-product-demo-v4.en.vtt"
            sources={[
              // H.264 first: it decodes everywhere (incl. Safari); the player falls back to WebM on any error.
              // The -v4 suffix busts long-lived caches; bump it whenever the video changes (VIDEO_VERSION in scripts/audio.mjs).
              { src: '/assets/videos/linklens-product-demo-v4.mp4', type: 'video/mp4' },
              { src: '/assets/videos/linklens-product-demo-v4.webm', type: 'video/webm' },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
