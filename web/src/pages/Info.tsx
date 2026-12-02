import {useApp} from '../state';import {H} from '../components/ui';import {LINKS} from '../config';
export function About(){const {t}=useApp();const steps=t('steps').split('|');
return <section className="sec page"><H light={t('story')} key_="brand"/><p>{t('p1')} {t('p2')}</p>
<h3>{t('process')}</h3><ol className="steps">{steps.map(s=><li className="card" key={s}>{s}</li>)}</ol>
<h3>{t('timeline')}</h3><ul className="tl">{[2016,2018,2020,2022,2024,2026].map(y=><li key={y}><b>{y}</b> — Placeholder milestone</li>)}</ul></section>;}
export function Contact(){const {t}=useApp();
return <section className="sec page"><H light={t('contact')} key_="us"/><div className="social">{Object.entries(LINKS).map(([k,v])=><a key={k} href={v} target="_blank" rel="noreferrer">{k} ↗</a>)}</div>
<p>{t('city')}</p><p>{t('deliver')}</p><p>{t('founder')}</p></section>;}
