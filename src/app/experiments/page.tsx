import type { Metadata } from "next"
import Image from "next/image"
import { ExperimentVideo } from "@/components/experiment-video"
import { SiteHeader } from "@/components/site-header"
import { experimentVideos, experiments } from "@/data/experiments"

export const metadata: Metadata = {
  title: "Experiments",
  description: "Interface, visual, and interaction experiments by Rohitth.",
}

export default function ExperimentsPage() {
  return (
    <div className="app-shell experiments-shell">
      <main className="content-rail experiments-rail">
        <SiteHeader variant="page" title="Experiments" follow={false} />
        {experimentVideos.map((video) => (
          <figure
            className={video.uncropped ? "experiments-feature is-uncropped" : "experiments-feature"}
            key={video.id}
          >
            <ExperimentVideo
              src={video.src}
              mobileSrc={video.mobileSrc}
              uncropped={video.uncropped}
              label={video.alt}
            />
          </figure>
        ))}
        <section className="experiments-mosaic" aria-label="Experiments">
          {experiments.map((item) => (
            <figure className={`experiments-tile experiments-tile-${item.area}`} key={item.id}>
              <div className="experiments-tile-crop">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 720px) calc(100vw - 40px), 648px"
                />
              </div>
            </figure>
          ))}
        </section>
      </main>
    </div>
  )
}
