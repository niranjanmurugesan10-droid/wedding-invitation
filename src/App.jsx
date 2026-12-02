import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, MapPin, Navigation, Music2, Volume2, VolumeX, Heart, Home, Users, UserRound, MapPinned, ScrollText } from "lucide-react";
import { invitation as data } from "./data/invitationData";

const pages = [
  { id: "welcome", label: "அழைப்பிதழ்", icon: ScrollText },
  { id: "couple", label: "மணமக்கள்", icon: Heart },
  { id: "events", label: "நிகழ்ச்சிகள்", icon: CalendarDays },
  { id: "groom", label: "மணமகன் வீட்டார்", icon: UserRound },
  { id: "bride", label: "மணமகள் வீட்டார்", icon: Users },
  { id: "invites", label: "அழைப்போர்", icon: Home },
  { id: "location", label: "இடம்", icon: MapPinned }
];

function Cover({ onOpen }) {
  const [showArrow, setShowArrow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setShowArrow(true), 2000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <main className="cover-screen">
      <div className="cover-card">
        <div className="cover-ribbon ribbon-top" />
        <div className="cover-ribbon ribbon-bottom" />
        <div className="cover-flourish left-flourish">❧</div>
        <div className="cover-flourish right-flourish">❧</div>
        <p className="cover-script">Invitation</p>
        <div className="cover-bow">
          <span className="bow-wing bow-left">❧</span>
          <button className="open-circle" onClick={onOpen} aria-label="Open invitation">
            <span>OPEN</span>
          </button>
          <span className="bow-wing bow-right">❧</span>
        </div>
        <p className="cover-caption">திருமண வரவேற்பு விழா அழைப்பிதழ்</p>
        <div className={`cover-arrow ${showArrow ? "show" : ""}`}>
          <span className="arrow-line">↗</span>
          <small>OPEN-ஐ அழுத்தவும்</small>
        </div>
      </div>
    </main>
  );
}

function TempleDoors({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2350);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="temple-stage">
      <div className="temple-inner-glow"><span className="pillaiyar-suzhi">௳</span><p>சுபமங்களம்</p></div>
      <div className="temple-door door-left"><div className="door-emboss">❀</div><i /></div>
      <div className="temple-door door-right"><div className="door-emboss">❀</div><i /></div>
      <p className="door-message">இனிதே வருக!</p>
    </div>
  );
}

function SectionHeader({ eyebrow, title }) {
  return <header className="section-header"><span>{eyebrow}</span><h2>{title}</h2><div className="header-rule">✧ ───── ❀ ───── ✧</div></header>;
}

function CouplePage() {
  return <PageShell>
    <SectionHeader eyebrow="TWO HEARTS • ONE JOURNEY" title="மணமக்கள்" />
    <div className="couple-photo-frame">
      <img src={data.couplePhoto} alt="மணமக்கள் இருவரின் புகைப்படம்" onError={e => { e.currentTarget.style.display="none"; e.currentTarget.nextSibling.style.display="grid"; }} />
      <div className="photo-placeholder">மணமக்கள் இருவரின் பொதுவான புகைப்படத்தை<br/>public/assets/couple-photo.jpg என்ற பெயரில் சேர்க்கவும்</div>
    </div>
    <div className="couple-info-grid">
      {[data.groom, data.bride].map((person, i) => <article className="person-card" key={person.name}>
        <span>{person.label}</span><h3>{person.name}</h3><p>{person.qualification}</p><small>{person.parents}</small>
      </article>)}
    </div>
  </PageShell>;
}

function PageShell({ children }) { return <div className="paper-content">{children}</div>; }

function EventCard({ event, label }) {
  return <article className="event-card">
    <span className="event-label">{label}</span><h3>{event.heading}</h3>
    <p><Clock3 size={16}/>{event.time}</p><h4>{event.venue}</h4>
    <p><MapPin size={16}/>{event.address}</p>
    <a href={event.mapUrl} target="_blank" rel="noreferrer" className="map-link"><Navigation size={15}/> Map-ல் பார்க்க</a>
  </article>;
}

function EventsPage() {
  return <PageShell>
    <SectionHeader eyebrow="SAVE THE DATE" title="திருமண நிகழ்ச்சிகள்" />
    <div className="date-banner"><CalendarDays/><div><strong>{data.dateTamil} ({data.date})</strong><small>{data.day} • {data.auspiciousDetails}</small></div></div>
    <div className="event-stack">
      <EventCard event={data.wedding} label="முகூர்த்தம்"/>
      <EventCard event={data.reception} label="வரவேற்பு"/>
    </div>
  </PageShell>;
}

function RelativesPage({ title, groups }) {
  return <PageShell>
    <SectionHeader eyebrow="FAMILY & RELATIVES" title={title}/>
    <div className="relatives-groups">
      {groups.map((group, index) => <section className="relative-group" key={group.heading}>
        <h3><span>{String(index + 1).padStart(2, "0")}</span>{group.heading}</h3>
        <ul>{group.people.map((person, i) => <li key={`${person}-${i}`}>{person}</li>)}</ul>
      </section>)}
    </div>
  </PageShell>;
}

function InvitersPage() {
  return <PageShell>
    <SectionHeader eyebrow="CORDIALLY INVITING YOU" title="அன்புடன் அழைப்போர்"/>
    <div className="inviter-columns">
      <section className="inviter-card"><h3>மணமகன் வீட்டார்</h3>{data.groomInviters.map((x,i)=><p key={i}>{x}</p>)}</section>
      <section className="inviter-card"><h3>மணமகள் வீட்டார்</h3>{data.brideInviters.map((x,i)=><p key={i}>{x}</p>)}</section>
    </div>
    <p className="inviter-note">{data.closing}</p>
  </PageShell>;
}

function LocationPage() {
  return <PageShell>
    <SectionHeader eyebrow="JOIN US TO CELEBRATE" title="திருமண இடங்கள்"/>
    <div className="event-stack">
      <EventCard event={data.wedding} label="திருமண மண்டபம்"/>
      <EventCard event={data.reception} label="வரவேற்பு மண்டபம்"/>
    </div>
    <p className="location-note">வருகை தரும் முன் Google Maps-ல் வழியைச் சரிபார்த்துக் கொள்ளவும்.</p>
  </PageShell>;
}

function WelcomePage() {
  return <PageShell>
    <div className="welcome-content">
      <div className="suzhi-mark">௳</div>
      <p className="welcome-blessing">{data.blessing}</p>
      <p className="welcome-intro">{data.intro}</p>
      <h1>{data.title}</h1>
      <div className="header-rule">✧ ───── ❀ ───── ✧</div>
      <p className="welcome-date">{data.dateTamil} ({data.date}) • {data.day}</p>
      <p className="welcome-astro">{data.auspiciousDetails}</p>
      <p className="welcome-time"><Clock3 size={17}/>{data.muhurtham}</p>
      <div className="welcome-names">
        <div><span>மணமகன்</span><strong>{data.groom.name}</strong><small>{data.groom.qualification}</small></div>
        <Heart fill="currentColor"/>
        <div><span>மணமகள்</span><strong>{data.bride.name}</strong><small>{data.bride.qualification}</small></div>
      </div>
      <p className="welcome-closing">{data.closing}</p>
    </div>
  </PageShell>;
}

function PageContent({ page }) {
  switch(page) {
    case "welcome": return <WelcomePage/>;
    case "couple": return <CouplePage/>;
    case "events": return <EventsPage/>;
    case "groom": return <RelativesPage title="மணமகன் வீட்டார்" groups={data.groomRelatives}/>;
    case "bride": return <RelativesPage title="மணமகள் வீட்டார்" groups={data.brideRelatives}/>;
    case "invites": return <InvitersPage/>;
    case "location": return <LocationPage/>;
    default: return <WelcomePage/>;
  }
}

function InvitationBook({ musicRef }) {
  const [active, setActive] = useState("welcome");
  const [musicOn, setMusicOn] = useState(true);
  const hasMounted = useRef(false);
  const activeIndex = pages.findIndex(p => p.id === active);
  const go = (index) => setActive(pages[Math.max(0, Math.min(pages.length - 1, index))].id);
  useLayoutEffect(() => {
    if (hasMounted.current) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
      hasMounted.current = true;
    }
  }, [active]);
  const toggleMusic = () => {
    if (!musicRef.current) return;
    if (musicOn) musicRef.current.pause();
    else musicRef.current.play().catch(()=>{});
    setMusicOn(!musicOn);
  };
  return <main className="invitation-book">
    <button className="music-button" onClick={toggleMusic}>{musicOn ? <Volume2/> : <VolumeX/>}<span>{musicOn ? "இசை" : "இசை நிறுத்தம்"}</span></button>
    <div className="book-top"><span>௳</span><small>திருமண அழைப்பிதழ்</small></div>
    <AnimatePresence mode="wait">
      <motion.section key={active} className="page-stage" initial={{opacity:0,rotateY:8,x:24}} animate={{opacity:1,rotateY:0,x:0}} exit={{opacity:0,rotateY:-8,x:-24}} transition={{duration:.38,ease:"easeInOut"}}>
        <PageContent page={active}/>
      </motion.section>
    </AnimatePresence>
    <div className="page-controls">
      <button onClick={()=>go(activeIndex-1)} disabled={activeIndex===0}><ArrowLeft size={16}/> முந்தைய பக்கம்</button>
      <span>{activeIndex+1} / {pages.length}</span>
      <button onClick={()=>go(activeIndex+1)} disabled={activeIndex===pages.length-1}>அடுத்த பக்கம் <ArrowRight size={16}/></button>
    </div>
    <nav className="page-menu" aria-label="Invitation pages">
      {pages.map(({id,label,icon:Icon})=><button key={id} className={active===id?"active":""} onClick={()=>setActive(id)}><Icon size={17}/><span>{label}</span></button>)}
    </nav>
    <footer className="book-footer">அன்புடன் அழைக்கிறோம் • நல்வரவு</footer>
  </main>;
}

export default function App() {
  const [stage, setStage] = useState("cover");
  const doorSoundRef = useRef(null);
  const musicRef = useRef(null);
  const onCoverOpen = () => {
    if (doorSoundRef.current) {
      doorSoundRef.current.volume = 0.85;
      doorSoundRef.current.play().catch(()=>{});
    }
    setStage("doors");
  };
  const onDoorsDone = () => {
    setStage("book");
    if (musicRef.current) {
      musicRef.current.volume = 0.55;
      musicRef.current.play().catch(()=>{});
    }
  };
  return <>
    <audio ref={doorSoundRef} src="/assets/door-opening.mp3" preload="auto"/>
    <audio ref={musicRef} src="/assets/wedding-audio.mp3" loop preload="auto"/>
    <AnimatePresence mode="wait">
      {stage==="cover" && <motion.div key="cover" exit={{opacity:0}}><Cover onOpen={onCoverOpen}/></motion.div>}
      {stage==="doors" && <motion.div key="doors" exit={{opacity:0}}><TempleDoors onDone={onDoorsDone}/></motion.div>}
      {stage==="book" && <motion.div key="book" initial={{opacity:0}} animate={{opacity:1}}><InvitationBook musicRef={musicRef}/></motion.div>}
    </AnimatePresence>
  </>;
}