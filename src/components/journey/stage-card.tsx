import { ArrowUpRight, Lightbulb, Users, Mic, Calculator, Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Guide } from './guide';
import { links, workshops, supportOpportunities, type Stage } from '@/lib/journey';
export function StageCard({ stage, active }: { stage: Stage; active: boolean }) {
 return <article id={stage.id} data-stage={stage.id} className={`stage-section ${active ? 'is-active' : ''}`} aria-labelledby={`${stage.id}-title`}>
   <div className="stage-heading"><span className="stage-number">{stage.number}</span><span className="eyebrow">YOUR NEXT STEP</span><Guide pose={stage.pose} className="mobile-guide" decorative /></div>
   <h2 id={`${stage.id}-title`}>{stage.title}</h2><p className="stage-intro">{stage.intro}</p>
   <div className="action-block"><div className="block-label"><ArrowRight size={17}/> What do I do next?</div><p>{stage.action}</p></div>
   {stage.id === 'develop' && <div className="workshop-grid">{workshops.map((w,i) => { const Icon = [Users,Mic,Calculator][i] ?? Users; return <a className="workshop-card" href={links.program} key={w.title} target="_blank" rel="noreferrer"><Icon size={22}/><span className="workshop-category">{w.category}</span><h3>{w.title}</h3><span className="takeaway"><Check size={13}/>{w.takeaway}</span></a>; })}</div>}
   <div className="support-block"><Lightbulb size={20}/><div><div className="block-label">What support can I use?</div><p>{stage.support}</p></div></div>
   {(stage.id === 'connected' || stage.id === 'growth') && <div className="support-opportunities">{supportOpportunities.map(opportunity => <div className="support-opportunity" key={opportunity.title}><h3>{opportunity.title}</h3><p>{opportunity.description}</p><Button asChild variant="link"><a href={opportunity.url} target="_blank" rel="noreferrer">{opportunity.title === 'Mentor Meet' ? 'Find a session' : opportunity.title === 'Catalyst' ? 'Explore Catalyst' : 'Find a workshop'}<ArrowUpRight/></a></Button></div>)}</div>}
   <Button asChild variant="link" className="stage-link"><a href={stage.link} target="_blank" rel="noreferrer">{stage.linkLabel}<ArrowUpRight/></a></Button>
   {stage.note && <p className="stage-note">{stage.note}<ArrowRight size={17}/></p>}
 </article>;
}
