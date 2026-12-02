import {useApp} from '../state';import {H} from '../components/ui';import {Field} from './Cart';
export default function Custom(){const {t}=useApp();
return <section className="sec page"><H light={t('custom')} key_="order"/>
<form className="card form" onSubmit={e=>e.preventDefault()}><label>{t('item')}<select><option>Turban</option><option>Scarf</option><option>Hat</option><option>Headband</option><option>Collar</option><option>Cuffs</option><option>Hijab accessory</option></select></label>
<Field l={t('color')}/><Field l={t('fabric')}/><Field l={t('meas')}/><label>{t('photo')}<input type="file" accept="image/*"/></label>
<Field l={t('name')}/><Field l={t('phone')}/><Field l={t('tgu')}/><Field l={t('notes')} area/><button className="btn">{t('send')}</button><small>{t('uiOnly')}</small></form></section>;}
