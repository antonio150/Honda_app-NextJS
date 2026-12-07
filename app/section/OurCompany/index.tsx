"use client";

const videos = [
  {
    title: "MOBILITY",
    text: "We're creating tomorrow's world to elevate the joy and freedom of mobility for all.",
    poster:
      "/media/Honda-Homepage/Images/Homepage/Our-Company/desktop/homepage-p2-pillar-mobility-desktop-2019.jpg",
    sources: [
      {
        src: "/media/Honda-Homepage/Videos/Homepage/MP4/Mobility_2019.mp4",
        type: "video/mp4"
      },
      {
        src: "/media/Honda-Homepage/Videos/Homepage/OGV/Mobility_2019.webm",
        type: "video/webm"
      },
      {
        src: "/media/Honda-Homepage/Videos/Homepage/WEBM/Mobility.webm",
        type: "video/webm"
      }
    ]
  },
  {
    title: "ENVIRONMENT",
    text: "We're reducing our environmental footprint at every step to help preserve the planet for future generations.",
    poster:
      "/media/Honda-Homepage/Images/Homepage/Our-Company/desktop/homepage-p2-pillar-environment-desktop.avif",
    sources: [
      {
        src: "/media/Honda-Homepage/Videos/Homepage/MP4/Environment.mp4",
        type: "video/mp4"
      },
      {
        src: "/media/Honda-Homepage/Videos/Homepage/OGV/Environment.ogv",
        type: "video/ogg"
      },
      {
        src: "/media/Honda-Homepage/Videos/Homepage/WEBM/Environment.webm",
        type: "video/webm"
      }
    ]
  },
  {
    title: "COMMUNITY",
    text: "We've always been deeply involved in the communities where we work and live.",
    poster:
      "/media/Honda-Homepage/Images/Homepage/Our-Company/desktop/homepage-p2-pillar-community-desktop.avif",
    sources: [
      {
        src: "/media/Honda-Homepage/Videos/Homepage/MP4/Community.mp4",
        type: "video/mp4"
      },
      {
        src: "/media/Honda-Homepage/Videos/Homepage/OGV/Community.ogv",
        type: "video/ogg"
      },
      {
        src: "/media/Honda-Homepage/Videos/Homepage/WEBM/Community.webm",
        type: "video/webm"
      }
    ]
  },
  {
    title: "SAFETY",
    text: "Honda envisions a future where collisions are a thing of the past. See how we'll get there starting with our model year 2040 vehicles.",
    poster:
      "/media/Honda-Homepage/Images/Homepage/Our-Company/desktop/homepage-p2-pillar-safety-desktop.avif",
    sources: [
      {
        src: "/media/Honda-Homepage/Videos/Homepage/MP4/Safety.mp4",
        type: "video/mp4"
      }
    ]
  }
];

export default function OurCompany() {
  return (
    <section className="our-company" aria-labelledby="our-company-title">
      <h1 id="our-company-title" className="our-company-title">
        OUR COMPANY
      </h1>
      <div className="our-company-grid">
        {videos.map((video) => (
          <article className="our-company-card" key={video.title}>
            <video
              className="our-company-video"
              poster={video.poster}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              onMouseEnter={(event) => {
                void event.currentTarget.play().catch((error: unknown) => {
                  console.error(
                    `Impossible de lire la vidéo ${video.title}.`,
                    error
                  );
                });
              }}
              onMouseLeave={(event) => {
                event.currentTarget.pause();
                event.currentTarget.load();
              }}
            >
              {video.sources.map((source) => (
                <source src={source.src} type={source.type} key={source.src} />
              ))}
              Votre navigateur ne supporte pas la vidéo.
            </video>

            <div className="our-company-copy flex flex-col justify-between h-full ">
              <h2 className="text-center flex-1 flex items-center justify-center">
                {video.title}
              </h2>

              <p className="text-center w-full px-9">{video.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
