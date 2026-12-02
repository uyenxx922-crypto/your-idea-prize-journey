import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Compass, Flag, Heart, MapPin, Milestone, Share2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Guide } from '@/components/journey/guide';
import { StageCard } from '@/components/journey/stage-card';
import { parseJourneyRoute, programUrl, sharedStages, routeStages, stagesForRoute, type JourneyRoute } from '@/lib/journey';

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): { route?: JourneyRoute } => {
    const route = parseJourneyRoute(search['route']);
    return route ? { route } : {};
  },
  head: () => ({ meta: [
    { title: 'Your Idea Prize Journey | SFU Chang Institute' },
    { name: 'description', content: 'From your first question to your next step after the competition: explore stages, workshops, and support for the SFU Idea Prize.' },
    { property: 'og:title', content: 'Your Idea Prize Journey | SFU' },
    { property: 'og:description', content: 'Find what to do next and what support you can use throughout the Idea Prize.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

function scrollToStage(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
}

function Index() {
  const { route } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [active, setActive] = useState('discover');
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [forkVisible, setForkVisible] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const forkRef = useRef<HTMLElement>(null);
  const firstLoad = useRef(true);
  const selectedStages = stagesForRoute(route);
  const allStages = [...sharedStages, ...selectedStages];
  const activeIndex = Math.max(0, allStages.findIndex(s => s.id === active));
  const activeStage = allStages[activeIndex] ?? sharedStages[0];

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-stage]'));
    const updateActive = () => {
      const target = window.innerHeight * .32;
      const next = elements.find(el => { const box = el.getBoundingClientRect(); return box.top <= target && box.bottom > target; });
      if (next?.id) setActive(next.id);
      else {
        const nearest = elements.filter(el => el.getBoundingClientRect().top < target).at(-1);
        if (nearest?.id) setActive(nearest.id);
      }
    };
    const observer = new IntersectionObserver(updateActive, { rootMargin: '-20% 0px -45% 0px', threshold: [0, .1, .5, 1] });
    let frame = 0;
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(updateActive); };
    window.addEventListener('scroll', onScroll, { passive: true });
    elements.forEach(el => observer.observe(el));
    updateActive();
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [route]);

  useEffect(() => {
    const element = forkRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) setForkVisible(true);
    }, { threshold: .1 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      if (!route) return undefined;
    }
    if (route) {
      const frame = requestAnimationFrame(() => scrollToStage('selected-route'));
      return () => cancelAnimationFrame(frame);
    }
    return undefined;
  }, [route]);

  useEffect(() => {
    if (!menuOpen) return;
    menuRef.current?.querySelector<HTMLElement>('.jump-item')?.focus();
    const close = (event: MouseEvent) => { if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setMenuOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenuOpen(false); document.getElementById('stage-menu-button')?.focus(); } };
    document.addEventListener('click', close); document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('click', close); document.removeEventListener('keydown', escape); };
  }, [menuOpen]);

  const jump = (id: string) => { setMenuOpen(false); scrollToStage(id); };
  const selectRoute = (next: JourneyRoute) => { setCopied(false); if (next === route) scrollToStage('selected-route'); else void navigate({ search: { route: next }, resetScroll: false }); };
  const shareRoute = async () => {
    if (!route) return;
    try { await navigator.clipboard.writeText(`${window.location.origin}/?route=${route}`); setCopied(true); } catch { setCopied(false); }
  };

  return <>
    <a className="skip-link" href="#journey">Skip to the journey</a>
    <header className="site-header"><div className="header-inner">
      <Link to="/" search={{}} className="brand"><span className="sfu-mark">SFU</span><span className="brand-name">Charles Chang Institute<br/>for Entrepreneurship</span></Link>
      <div className="header-actions"><a className="header-program" href={programUrl} target="_blank" rel="noreferrer">Official program page <ArrowUpRight size={14}/></a>
        <div className="jump-wrap" ref={menuRef}><Button variant="outline" id="stage-menu-button" aria-expanded={menuOpen} aria-controls="stage-menu" onClick={() => setMenuOpen(!menuOpen)}>Jump to a stage <ChevronDown/></Button>
        {menuOpen && <nav id="stage-menu" className="jump-menu" aria-label="Journey stages"><div className="jump-menu-label">THE SHARED JOURNEY</div>{sharedStages.map(s => <Button variant="ghost" className="jump-item" key={s.id} onClick={() => jump(s.id)}><span>{s.number}</span>{s.title}</Button>)}<div className="jump-menu-label">AFTER YOUR RESULT</div><Button variant="ghost" className="jump-item" onClick={() => { setMenuOpen(false); selectRoute('finals'); }}><span>A</span>I’m advancing to finals</Button><Button variant="ghost" className="jump-item" onClick={() => { setMenuOpen(false); selectRoute('next-steps'); }}><span>B</span>I’m not advancing this round</Button>{selectedStages.map(s => <Button variant="ghost" className="jump-item" key={s.id} onClick={() => jump(s.id)}><span>{s.number}</span>{s.title}</Button>)}</nav>}
        </div>
      </div>
    </div></header>
    <main>
      <section className="hero" aria-labelledby="journey-title">
        <div className="hero-top"><div className="eyebrow hero-eyebrow"><span className="tiny-dot"/> SMALL IDEA. BIG POSSIBILITIES.</div><span className="hero-meta"><MapPin size={13}/> Simon Fraser University</span></div>
        <div className="hero-main"><h1 id="journey-title">Your Idea Prize<br/><span>Journey</span></h1><p className="hero-copy">Follow your idea from your first question to your next step after the competition.</p><div className="hero-controls"><Button className="hero-button" onClick={() => jump('discover')}>Start the journey <ArrowDown/></Button><a href="#stage-menu-button" className="hero-jump" onClick={event => { event.preventDefault(); setMenuOpen(true); }}>Jump to a stage</a></div>
        <div className="hero-guide-wrap"><Guide/><div className="guide-caption"><Sparkles size={14}/> Your journey guide</div></div></div>
        <div className="hero-rule"/><div className="overview"><div className="overview-item"><Milestone size={20}/><div><strong>One step at a time</strong>From curiosity to your next chapter</div></div><div className="overview-item"><Heart size={20}/><div><strong>Support along the way</strong>You don’t have to figure it out alone</div></div><div className="overview-item"><Compass size={20}/><div><strong>More than one path forward</strong>Your journey doesn’t end with a result</div></div></div>
      </section>
      <section id="journey" className="journey-band" aria-label="Your shared Idea Prize stages"><div className="journey-layout">
        <aside className="journey-sidebar" aria-label="Journey progress"><div className="eyebrow sidebar-label">FROM YOUR FIRST IDEA TO WHAT’S NEXT</div>
        <div className="path-map"><div className="path-track"><span className="path-fill" style={{height:`${Math.min(activeIndex,3) / 3 * 100}%`}}/></div>{sharedStages.map((s,i) => <div className={`path-row ${i <= activeIndex ? 'complete' : ''} ${s.id === active ? 'current' : ''}`} key={s.id}><span className="path-dot">{i < activeIndex ? <Check size={12}/> : s.number}</span><Button variant="ghost" className="path-stage" onClick={() => jump(s.id)} aria-current={s.id === active ? 'step' : undefined}>{s.title}</Button></div>)}</div>
        <div className="sidebar-guide" key={activeStage?.pose}><Guide pose={activeStage?.pose ?? 0} decorative/></div><div className="sidebar-bottom"><strong>{Math.min(activeIndex + 1,4)} of 4</strong> shared stages · Your pace, your path</div></aside>
        <div>{sharedStages.map(s => <StageCard stage={s} active={s.id === active} key={s.id}/>)}</div>
      </div></section>
      <section className="fork-section" id="choose-route" ref={forkRef} aria-labelledby="fork-title"><div className="fork-inner"><span className="eyebrow">A RESULT. TWO WAYS FORWARD.</span><h2 id="fork-title">Where do you go from here?</h2><p className="fork-intro">Once the competition team has shared your result, choose your route. There’s a meaningful next step on both paths.</p>
        <svg className="fork-drawing" viewBox="0 0 400 66" aria-hidden="true">{forkVisible && <><path d="M200 0 V24 Q200 40 177 40 H35 Q15 40 15 66"/><path d="M200 0 V24 Q200 40 223 40 H365 Q385 40 385 66"/></>}</svg>
        <div className="route-choices">{(['finals','next-steps'] as const).map((choice,i) => <div className={`route-choice ${route === choice ? 'selected' : ''}`} key={choice}><div className="route-guide"><Guide pose={i === 0 ? 3 : 2} decorative/></div><span className="eyebrow">{i === 0 ? 'THE FINALS PATH' : 'THE NEXT-CHAPTER PATH'}</span><h3>{i === 0 ? 'Take the stage' : 'Keep the idea moving'}</h3><p>{i === 0 ? 'Refine your pitch, make connections, and explore what comes next.' : 'Build on what you’ve learned and find your next opportunity.'}</p><Button className="route-button" onClick={() => selectRoute(choice)} aria-pressed={route === choice}>{i === 0 ? 'I’m advancing to finals' : 'I’m not advancing this round'}<ArrowRight/></Button></div>)}</div><p className="fork-caption"><Heart size={13}/> Different next steps. The same support for your potential.</p>
      </div></section>
      {route && <section className="selected-band" id="selected-route" aria-label={route === 'finals' ? 'Advancing to finals route' : 'Not advancing this round route'}><div className="selected-inner"><div className="route-topbar"><span className="eyebrow">{route === 'finals' ? 'YOUR FINALS PATH' : 'YOUR NEXT-CHAPTER PATH'}</span><div className="route-tools"><Button variant="link" onClick={() => selectRoute(route === 'finals' ? 'next-steps' : 'finals')}>Explore the other route <ArrowRight/></Button><Button variant="ghost" onClick={() => void shareRoute()} aria-label="Copy a shareable link to this route">{copied ? <Check/> : <Share2/>}<span role="status">{copied ? 'Link copied' : 'Copy route link'}</span></Button><Link className="route-share" to="/" search={{route}} aria-label="Direct link to this route" title="Direct link to this route"><ArrowUpRight size={15}/></Link></div></div>{selectedStages.map(s => <StageCard stage={s} active={s.id === active} key={s.id}/>)}<div className="journey-end"><Flag size={25}/><h2>Your idea has more places to go.</h2><p>One competition. Plenty of possibilities.</p><Button asChild variant="outline"><a href={programUrl} target="_blank" rel="noreferrer">Stay connected with the Chang Institute <ArrowUpRight/></a></Button></div></div></section>}
    </main>
    <footer className="site-footer"><div className="footer-inner"><div><strong>Charles Chang Institute for Entrepreneurship · Simon Fraser University</strong><br/>This journey is a guide. Check the official program page for current dates, offerings, and requirements.</div><a href={programUrl} target="_blank" rel="noreferrer">Idea Prize program page <ArrowUpRight size={13}/></a></div></footer>
  </>;
}
