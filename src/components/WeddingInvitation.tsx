"use client";

import Image from "next/image";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowDown, Heart, MapPin, Navigation } from "lucide-react";
import { CompassRose, HeartStraight, Sparkle } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { weddingConfig } from "@/lib/wedding-config";

const newPhotos = [
  "/images/couple/new-story-01.jpeg",
  "/images/couple/new-story-02.jpeg",
  "/images/couple/new-story-03.jpeg",
  "/images/couple/new-story-04.jpeg",
  "/images/couple/western-05.jpeg",
  "/images/couple/new-story-06.jpeg",
  "/images/couple/new-story-07.jpeg",
  "/images/couple/new-story-08.jpeg",
  "/images/couple/new-story-09.jpeg",
];

const storyFrames = [
  {
    image: "/images/couple/little-moment-01.jpeg",
    note: "Two people who never stopped choosing the next adventure.",
  },
  {
    image: newPhotos[3],
    note: "The kind of laughter that makes every road feel shorter.",
  },
  {
    image: newPhotos[5],
    note: "Sunsets, music, and a co-pilot for life.",
  },
  {
    image: newPhotos[1],
    note: "A beautiful blend of old traditions and brand-new memories.",
  },
  {
    image: newPhotos[7],
    note: "The people and moments that feel like home.",
  },
  {
    image: newPhotos[0],
    note: "And now, one unforgettable new chapter.",
  },
];

const events = weddingConfig.ceremonies.filter((event) =>
  ["mehendi", "haldi", "wedding"].includes(event.key),
);

export function WeddingInvitation() {
  const [started, setStarted] = useState(false);

  const goTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user"><main className="ride-site">
      <AnimatePresence>
        {!started && <StartScreen onStart={() => setStarted(true)} />}
      </AnimatePresence>
      <Hero started={started} onNext={() => goTo("our-story")} />
      <StorySection onNext={() => goTo("date-reveal")} />
      <DateReveal onNext={() => goTo("the-weekend")} />
      <WeekendSection onNext={() => goTo("the-day")} />
      <WeddingSection onNext={() => goTo("where-to-go")} />
      <DestinationSection onNext={() => goTo("rsvp")} />
      <RSVPSection />
      <footer className="ride-footer">
        <Sparkle size={19} weight="fill" aria-hidden="true" />
        <p>With love, always · {weddingConfig.couple.hashtag}</p>
      </footer>
    </main></MotionConfig>
  );
}

function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      className="start-screen"
      exit={{ opacity: 0, transition: { delay: 0.8, duration: 0.25 } }}
    >
      <motion.div className="opening-panel opening-panel-left" exit={{ x: "-100%" }} transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }} aria-hidden="true"><span className="panel-border"><span className="panel-corner panel-corner-top">❧</span><span className="panel-corner panel-corner-bottom">❧</span></span></motion.div>
      <motion.div className="opening-panel opening-panel-right" exit={{ x: "100%" }} transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }} aria-hidden="true"><span className="panel-border"><span className="panel-corner panel-corner-top">❧</span><span className="panel-corner panel-corner-bottom">❧</span></span></motion.div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
        className="start-content"
      >
        <p className="start-kicker">A little something made with love</p>
        <div className="start-ganapati-mark" aria-hidden="true">
          <span className="ganapati-orbit" />
          <Image
            src="/images/ganapati-transparent.png"
            alt=""
            width={80}
            height={80}
            className="ganapati-icon"
          />
        </div>
        <p className="eyebrow">You are invited to the wedding of</p>
        <h1>
          {weddingConfig.couple.bride}
          <i>&amp;</i>
          {weddingConfig.couple.groom}
        </h1>
        <p className="start-copy">
          A celebration of love, laughter, and the people who mean the most.
        </p>
        <button className="start-button" onClick={onStart}>
          Open the invitation <Sparkle size={17} weight="fill" aria-hidden="true" />
        </button>
      </motion.div>
    </motion.div>
  );
}

function Hero({ started, onNext }: { started: boolean; onNext: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !started) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => {
      if (motionPreference.matches) { video.pause(); setVideoReady(false); }
      else {
        video.playbackRate = 0.65;
        void video.play().catch(() => {});
      }
    };
    updatePlayback();
    motionPreference.addEventListener("change", updatePlayback);
    return () => { motionPreference.removeEventListener("change", updatePlayback); video.pause(); };
  }, [started]);

  return (
    <section className="ride-hero">
      <Image
        src="/images/couple/invitation-film-poster.jpg"
        alt={`${weddingConfig.couple.bride} and ${weddingConfig.couple.groom}`}
        fill
        priority
        sizes="100vw"
        className="ride-hero-image"
      />
      <video ref={videoRef} className={`hero-video ${videoReady ? "hero-video-ready" : ""}`} src="/images/couple/invitation-film.mp4" muted loop playsInline preload="none" onPlaying={() => setVideoReady(true)} onError={() => setVideoReady(false)} aria-hidden="true" />
      <div className="hero-scrim" />
      <div className="hero-border" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="hero-content"
      >
        <p className="hero-intro">Together with their families</p>
        <p className="hero-names">
          {weddingConfig.couple.bride} <span>&amp;</span> {weddingConfig.couple.groom}
        </p>
        <h2>A beautiful <em>beginning.</em></h2>
        <RouteButton label="Discover our story" onClick={onNext} light />
      </motion.div>
    </section>
  );
}

function StorySection({ onNext }: { onNext: () => void }) {
  return (
    <section id="our-story" className="story-section section-pad">
      <SectionIntro
        eyebrow="Chapter one"
        title={
          <>
            Two hearts.
            <br />
            <em>One beautiful story.</em>
          </>
        }
      />
      <p className="story-lede">
        {weddingConfig.couple.story} Together they have collected memories,
        laughter, and a whole lot of reasons to celebrate.
      </p>
      <motion.div className="story-quote" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
        <Sparkle size={18} weight="fill" aria-hidden="true" />
        <p>Every love story is a journey.<br /><em>We are so glad you are part of ours.</em></p>
      </motion.div>
      <div className="photo-route-wrap">
        <div className="story-ornament" aria-hidden="true"><span /><Sparkle size={20} weight="fill" /><span /></div>
        <div className="photo-route">
          {storyFrames.map((frame, index) => (
            <motion.figure
              key={frame.image}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.06 }}
              className={`route-frame route-frame-${index % 3}`}
            >
              <div className="route-photo">
                <motion.div className="photo-reveal" initial={{ scale: 1.1, opacity: 0.7 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.1, ease: "easeOut" }}>
                  <Image
                    src={frame.image}
                    alt={`A moment from ${weddingConfig.couple.bride} and ${weddingConfig.couple.groom}'s story`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
              </div>
              <figcaption><span className="memory-label">A little moment · {String(index + 1).padStart(2, "0")}</span>{frame.note}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
      <RouteButton label="Discover a surprise" onClick={onNext} />
    </section>
  );
}

function WeekendSection({ onNext }: { onNext: () => void }) {
  return (
    <section id="the-weekend" className="weekend-section section-pad">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Celebrate with us"
          title={
            <>
              Moments to
              <br />
              <em>remember.</em>
            </>
          }
        />
        <div className="event-route">
          {events.map((event, index) => (
            <motion.article
              key={event.key}
              initial={{ opacity: 0, x: index % 2 ? 22 : -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="event-stop"
            >
              <span className="stop-number">0{index + 1}</span>
              <div>
                <span className="event-ticket-label">You are invited <Sparkle size={14} weight="fill" aria-hidden="true" /></span>
                <p className="event-date">
                  {event.dateLabel} · {event.time}
                </p>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <p className="event-place">
                  <MapPin size={15} />
                  {event.venue.name}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
        <RouteButton label="The wedding day" onClick={onNext} light />
      </div>
    </section>
  );
}

function DateReveal({ onNext }: { onNext: () => void }) {
  return (
    <section id="date-reveal" className="reveal-section section-pad" aria-labelledby="reveal-heading">
      <div className="reveal-copy">
        <p className="eyebrow">A little keepsake</p>
        <h2 id="reveal-heading">A date to <em>remember.</em></h2>
        <p>Scratch each piece to reveal our special day.</p>
      </div>
      <div className="date-keepsake">
        <Sparkle size={22} weight="fill" aria-hidden="true" />
        <p className="date-keepsake-title">Save the date</p>
        <div className="scratch-pieces">
          <ScratchPiece label="Day" value="30" />
          <ScratchPiece label="Month" value="December" />
          <ScratchPiece label="Year" value="2026" />
        </div>
        <p className="date-keepsake-names">Pooja &amp; Kartik</p>
      </div>
      <RouteButton label="Explore the celebrations" onClick={onNext} />
    </section>
  );
}

function ScratchPiece({ label, value }: { label: string; value: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scratching = useRef(false);
  const previousPoint = useRef<{ x: number; y: number } | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#bd91c3");
    gradient.addColorStop(0.45, "#f1d2e7");
    gradient.addColorStop(1, "#c394b9");
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = "rgba(255,250,238,.4)";
    context.lineWidth = 2;
    context.strokeRect(16, 16, canvas.width - 32, canvas.height - 32);
    context.fillStyle = "#43213f";
    context.textAlign = "center";
    context.font = "bold 22px sans-serif";
    context.fillText(label.toUpperCase(), canvas.width / 2, 96);
    context.font = "18px sans-serif";
    context.fillText("Scratch here", canvas.width / 2, 132);
  }, [label]);

  const scratch = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!scratching.current) return;
    const canvas = event.currentTarget;
    const context = canvas.getContext("2d");
    if (!context) return;
    const bounds = canvas.getBoundingClientRect();
    const x = (event.clientX - bounds.left) * canvas.width / bounds.width;
    const y = (event.clientY - bounds.top) * canvas.height / bounds.height;
    context.globalCompositeOperation = "destination-out";
    context.lineWidth = 45;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(previousPoint.current?.x ?? x, previousPoint.current?.y ?? y);
    context.lineTo(x + 0.01, y + 0.01);
    context.stroke();
    previousPoint.current = { x, y };
  };

  const finishScratch = (event: React.PointerEvent<HTMLCanvasElement>) => {
    scratching.current = false;
    previousPoint.current = null;
    const canvas = event.currentTarget;
    const context = canvas.getContext("2d");
    if (!context) return;
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    for (let i = 3; i < pixels.length; i += 32) if (pixels[i] < 128) cleared++;
    if (cleared / (pixels.length / 32) > 0.3) setRevealed(true);
  };

  return (
    <div className="scratch-piece-group">
      <div className="scratch-piece">
        <span className="scratch-value" aria-hidden={!revealed}>{value}</span>
        {!revealed && <canvas ref={canvasRef} width={240} height={210} className="scratch-surface" aria-hidden="true" onPointerDown={(event) => { scratching.current = true; event.currentTarget.setPointerCapture(event.pointerId); scratch(event); }} onPointerMove={scratch} onPointerUp={finishScratch} onPointerCancel={() => { scratching.current = false; previousPoint.current = null; }} />}
      </div>
      {revealed ? <span className="scratch-piece-label">{label} revealed: {value}</span> : <button className="scratch-piece-button" onClick={() => setRevealed(true)}>Reveal {label.toLowerCase()}</button>}
    </div>
  );
}

function WeddingSection({ onNext }: { onNext: () => void }) {
  return (
    <section id="the-day" className="day-section">
      <div className="day-photo">
        <motion.div className="photo-reveal" initial={{ scale: 1.08, opacity: 0.75 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.2, ease: "easeOut" }}>
          <Image
            src={newPhotos[6]}
            alt="Pooja and Kartik together"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>
      </div>
      <div className="day-copy">
        <p className="eyebrow">Our wedding day</p>
        <h2>
          Meet us for
          <br />
          <em>our new beginning.</em>
        </h2>
        <p className="day-date">Wednesday · 30 December 2026 · Muhurta at 12:40 PM</p>
        <div className="family-blessings" aria-label="With the blessings of our parents">
          <p className="family-intro">With the blessings of our families</p>
          <div className="family-group">
            <h3>Daughter of</h3>
            {weddingConfig.couple.brideParents.replace(/^Daughter of\s+/i, "").split(/\s*&\s*/).map((name) => <p key={name}>{name}</p>)}
          </div>
          <span className="family-divider" aria-hidden="true">✦</span>
          <div className="family-group">
            <h3>Son of</h3>
            {weddingConfig.couple.groomParents.replace(/^Son of\s+/i, "").split(/\s*&\s*/).map((name) => <p key={name}>{name}</p>)}
          </div>
        </div>
        <div className="route-line">
          <Heart size={15} fill="currentColor" /> <span /> <Sparkle size={20} weight="fill" aria-hidden="true" />
        </div>
        <RouteButton label="Get the destination" onClick={onNext} />
      </div>
    </section>
  );
}

function DestinationSection({ onNext }: { onNext: () => void }) {
  const venue = weddingConfig.travel.venue;

  return (
    <section id="where-to-go" className="destination-section section-pad">
      <div className="destination-card">
        <div>
          <p className="eyebrow">Final stop</p>
          <h2>
            See you
            <br />
            <em>there.</em>
          </h2>
          <p className="destination-address">
            <MapPin size={20} />
            <span>
              <b>{venue.name}</b>
              <br />
              {venue.address}
            </span>
          </p>
          <a
            href={venue.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="map-link"
          >
            <Navigation size={16} />
            Open directions
          </a>
        </div>
        <div className="destination-image">
          <Image
            src="/images/couple/new-story-09.jpeg"
            alt="A celebration moment"
            fill
            sizes="(min-width: 768px) 34vw, 84vw"
            className="object-cover"
          />
        </div>
      </div>
      <RouteButton label="A message for you" onClick={onNext} />
    </section>
  );
}

function RSVPSection() {
  const shareInvitation = async () => {
    if (navigator.share) {
      await navigator.share({
        title: `${weddingConfig.couple.bride} & ${weddingConfig.couple.groom}`,
        text: "Save our wedding date",
        url: window.location.href,
      });
      return;
    }

    await navigator.clipboard?.writeText(window.location.href);
  };

  return (
    <section id="rsvp" className="rsvp-section section-pad">
      <FinaleDestination />
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="rsvp-card"
      >
        <CompassRose weight="duotone" className="rsvp-compass" />
        <p className="eyebrow-light">One last thing</p>
        <h2>
          Will you celebrate
          <br />
          <em>with us?</em>
        </h2>
        <p>
          Bring your smiles, your blessings, and your best stories. We cannot
          wait to celebrate with you.
        </p>
        <button className="rsvp-button" onClick={shareInvitation}>
          Share this invitation
        </button>
        <p className="hashtag">{weddingConfig.couple.hashtag}</p>
      </motion.div>
    </section>
  );
}

function FinaleDestination() {
  return (
    <div className="finale-destination" aria-hidden="true">
      <motion.div
        className="destination-orbit"
        initial={{ opacity: 0, rotate: -70, scale: 0.75 }}
        whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <CompassRose weight="thin" />
      </motion.div>
      <motion.div
        className="destination-heart"
        initial={{ opacity: 0, y: 22, scale: 0.45 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35, duration: 0.55, ease: "backOut" }}
      >
        <HeartStraight weight="fill" />
      </motion.div>
      <motion.div
        className="destination-spark destination-spark-one"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7, duration: 0.35 }}
      >
        <Sparkle weight="fill" />
      </motion.div>
      <motion.div
        className="destination-spark destination-spark-two"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.85, duration: 0.35 }}
      >
        <Sparkle weight="fill" />
      </motion.div>
    </div>
  );
}


function SectionIntro({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: React.ReactNode;
}) {
  return (
    <motion.div className="section-intro" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.65, ease: "easeOut" }}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </motion.div>
  );
}

function RouteButton({
  label,
  onClick,
  light = false,
}: {
  label: string;
  onClick: () => void;
  light?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`route-button ${light ? "route-button-light" : ""}`}
    >
      <span>{label}</span>
      <ArrowDown size={17} />
    </button>
  );
}
