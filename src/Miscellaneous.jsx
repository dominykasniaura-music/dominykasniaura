import { useEffect, useState } from 'react'
import './Miscellaneous.css'

const filters = [
  {
    "id": "all",
    "label": "All"
  },
  {
    "id": "soundtracks",
    "label": "Soundtracks"
  },
  {
    "id": "production",
    "label": "Production"
  },
  {
    "id": "remixes",
    "label": "Remixes"
  },
  {
    "id": "radio",
    "label": "Radio"
  },
  {
    "id": "bandwork",
    "label": "Band work"
  },
  {
    "id": "live",
    "label": "Live"
  }
]

const works = [
  {
    "year": "2026",
    "format": "Production · song",
    "title": "pjesė – kūnai",
    "credit": "Recording, production, mixing, and mastering",
    "category": "production",
    "href": "https://www.youtube.com/watch?v=WWmX9Bsy0fo",
    "cta": "Listen on YouTube",
    "image": "/misc-images/work-01.webp"
  },
  {
    "year": "2026",
    "format": "Radio",
    "title": "Neurastic Soundscapes or How to Make Ambient",
    "credit": "Hardware jam show on estakada99 · 15 episodes",
    "category": "radio",
    "href": "https://soundcloud.com/estakada99/sets/neurastic-soundscapes-or-how",
    "cta": "Listen on SoundCloud",
    "image": "/misc-images/work-02.webp"
  },
  {
    "year": "2025–2026",
    "format": "Radio",
    "title": "MISADVENTURES",
    "credit": "Talk show on estakada99 · 7 episodes",
    "category": "radio",
    "href": "https://soundcloud.com/estakada99/sets/misadventures",
    "cta": "Listen on SoundCloud",
    "image": "/misc-images/work-03.webp"
  },
  {
    "year": "2025",
    "format": "Soundtrack",
    "title": "„Tėvynės DNR“",
    "credit": "Original music for a promotional video",
    "category": "soundtracks",
    "href": "https://www.facebook.com/share/v/19bpqcfY7M/",
    "cta": "Watch on Facebook",
    "image": "/misc-images/work-04.webp"
  },
  {
    "year": "2025",
    "format": "Live",
    "title": "Pož(i)eminiai skaitymai XIII: Tas kitas Šopenas",
    "credit": "Live soundtrack for 11 poetry readings",
    "category": "live",
    "href": "https://www.youtube.com/watch?v=Oo6qtNCFh98",
    "cta": "Watch on YouTube",
    "image": "/misc-images/work-05.webp"
  },
  {
    "year": "2025",
    "format": "Soundtrack",
    "title": "„Samaningi kilometrai“",
    "credit": "Original music for a promotional video",
    "category": "soundtracks",
    "href": "https://www.youtube.com/watch?v=43Rxxy1sya8",
    "cta": "Watch on YouTube",
    "image": "/misc-images/work-06.webp"
  },
  {
    "year": "2024",
    "format": "Soundtrack",
    "title": "Privatus daželis ir mokykla „Saulės gojus“",
    "credit": "Soundtrack for a promotional video",
    "category": "soundtracks",
    "href": "https://www.facebook.com/watch/?v=2503385686531043",
    "cta": "Watch on Facebook",
    "image": "/misc-images/work-07.webp"
  },
  {
    "year": "2023",
    "format": "Production · song",
    "title": "dadcap – daugiau negu gana",
    "credit": "Additional production",
    "category": "production",
    "href": "https://www.youtube.com/watch?v=dCrvAZjDI8E",
    "cta": "Listen on YouTube",
    "image": "/misc-images/work-08.webp"
  },
  {
    "year": "2022",
    "format": "Remix",
    "title": "Sraigės Efektas – OCD",
    "credit": "Remix as Suicideoscope",
    "category": "remixes",
    "href": "https://www.youtube.com/watch?v=7EVdUNWLpwc",
    "cta": "Listen on YouTube",
    "image": "/misc-images/work-09.webp"
  },
  {
    "year": "2022",
    "format": "Soundtrack",
    "title": "Ramūnas Liutkevičius – Šokis įsuka šviesą",
    "credit": "Original soundtrack for a poetry book",
    "category": "soundtracks",
    "href": "https://www.youtube.com/watch?v=mnunMsMraj8",
    "cta": "Listen on YouTube",
    "image": "/misc-images/work-10.webp"
  },
  {
    "year": "2021",
    "format": "Soundtrack",
    "title": "Tušti narvai project „#NežinaiNeskauda“",
    "credit": "Original music for an animal rights awareness campaign",
    "category": "soundtracks",
    "href": "https://www.youtube.com/watch?v=29_2LVdwEK0",
    "cta": "Watch on YouTube",
    "image": "/misc-images/work-11.webp"
  },
  {
    "year": "2020",
    "format": "Production",
    "title": "Slinktys.lt project „Echogramos“",
    "credit": "Mixing for a contemporary Lithuanian poetry audio platform",
    "category": "production",
    "href": "https://www.lrt.lt/naujienos/kultura/12/1308354/nauja-ambicija-sukure-virtualia-erdve-literaturos-sklaidai-slinktys-lt",
    "cta": "Read on LRT",
    "image": "/misc-images/work-12.webp"
  },
  {
    "year": "2019",
    "format": "Production · album",
    "title": "kog leval – kraujo pelytė",
    "credit": "Mastering",
    "category": "production",
    "href": "https://www.youtube.com/watch?v=lQQ-mAP-dnw",
    "cta": "Listen on YouTube",
    "image": "/misc-images/work-13.webp"
  },
  {
    "year": "2019",
    "format": "Remix",
    "title": "Pindrops – Crystalgaze",
    "credit": "Remix as Nneura",
    "category": "remixes",
    "href": "https://www.youtube.com/watch?v=gh5F1gvvji0",
    "cta": "Listen on YouTube",
    "image": "/misc-images/work-14.webp"
  },
  {
    "year": "2019",
    "format": "Band work · song",
    "title": "dadcap – perfectly fine",
    "credit": "Bass guitar and backing vocals",
    "category": "bandwork",
    "href": "https://www.youtube.com/watch?v=8EIrZ3b13GQ",
    "cta": "Listen on YouTube",
    "image": "/misc-images/work-15.webp"
  },
  {
    "year": "2008",
    "format": "Band work · album",
    "title": "Arklio galia – Vienas rimtas",
    "credit": "Drums",
    "category": "bandwork",
    "href": "https://www.pakartot.lt/album/vienas-rimtas",
    "cta": "Listen on Pakartot",
    "image": "/misc-images/work-16.webp"
  }
]

export default function MiscellaneousPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const visibleWorks = activeFilter === 'all'
    ? works
    : works.filter((work) => work.category === activeFilter)

  useEffect(() => {
    const oldTitle = document.title
    document.title = 'Miscellaneous | Dominykas Niaura'
    let robots = document.querySelector('meta[name="robots"]')
    const created = !robots
    if (!robots) {
      robots = document.createElement('meta')
      robots.name = 'robots'
      document.head.appendChild(robots)
    }
    const previousRobots = robots.content
    robots.content = 'noindex, nofollow'
    return () => {
      document.title = oldTitle
      if (created) robots.remove()
      else robots.content = previousRobots
    }
  }, [])

  return (
    <div className="misc-page">
      <section className="misc-intro">
        <div className="section-eyebrow accent">Selected work · 2008–2026</div>
        <h1 className="project-title">Miscellaneous</h1>
        <p>Commissions, production work, remixes, radio shows, band projects, and other sonic collaborations.</p>
      </section>

      <section className="misc-archive" aria-label="Selected works">
        <div className="misc-toolbar">
          <div className="misc-filters" role="group" aria-label="Filter works">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter.id}
                className={`misc-filter ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={activeFilter === filter.id}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <span className="misc-counter" role="status">
            {visibleWorks.length} {visibleWorks.length === 1 ? 'work' : 'works'}
          </span>
        </div>

        <div className="misc-grid">
          {visibleWorks.map((work) => (
            <a
              className="misc-work"
              key={work.href}
              href={work.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${work.title} · ${work.cta}`}
            >
              <div className="misc-art">
                <img
                  src={work.image}
                  alt={`Artwork for ${work.title}`}
                  loading="lazy"
                  width="500"
                  height="500"
                />
                <span className="misc-art-link" aria-hidden="true">↗</span>
              </div>

              <div className="misc-card-body">
                <div className="misc-meta">
                  <span>{work.year}</span>
                  <span className="misc-dot">·</span>
                  <span>{work.format}</span>
                </div>
                <h2>{work.title}</h2>
                <p className="misc-role">{work.credit}</p>
                <div className="misc-source">
                  {work.cta}<span aria-hidden="true">↗</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
