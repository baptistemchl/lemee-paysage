'use client';
import { useState } from 'react';

type Step = 1 | 2 | 3;
const services = ['Terrasse','Clôture & portail','Conception jardin','Entretien','Bassin','Autre'];

export default function ContactForm() {
  const [step, setStep]     = useState<Step>(1);
  const [service, setService] = useState('');
  const [form, setForm]     = useState({ nom:'', email:'', telephone:'', ville:'', message:'' });
  const [sent, setSent]     = useState(false);

  const upd = (k:string, v:string) => setForm(f=>({...f,[k]:v}));

  if (sent) return (
    <div className="bg-night-mid border border-lime/30 p-10 text-center">
      <div className="w-12 h-12 border-2 border-lime rounded-full flex items-center justify-center mx-auto mb-5">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-lime"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <h3 className="font-display text-snow text-2xl mb-3">Message envoyé !</h3>
      <p className="font-body text-silver">Nous vous répondons sous 24h pour organiser votre visite gratuite.</p>
    </div>
  );

  return (
    <div className="bg-night-mid border border-white/5 p-8 md:p-10">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {([1,2,3] as Step[]).map(s=>(
          <div key={s} className="flex items-center gap-2">
            <div className={`w-7 h-7 flex items-center justify-center text-xs font-sans font-semibold transition-all ${
              step >= s ? 'bg-lime text-night' : 'border border-white/20 text-muted'
            }`}>{s}</div>
            {s < 3 && <div className={`flex-1 h-px w-8 transition-all ${step > s ? 'bg-lime' : 'bg-white/10'}`}/>}
          </div>
        ))}
        <span className="font-sans text-[9px] text-muted uppercase tracking-widest ml-2">
          {step===1?'Votre projet':step===2?'Vos coordonnées':'Confirmation'}
        </span>
      </div>

      {step === 1 && (
        <div>
          <h3 className="font-display text-snow text-xl mb-2">Quel service vous intéresse ?</h3>
          <p className="font-body text-silver text-sm mb-6">Sélectionnez une ou plusieurs prestations</p>
          <div className="grid grid-cols-2 gap-3 mb-8">
            {services.map(s=>(
              <button key={s} type="button" onClick={()=>setService(s)}
                className={`p-4 border text-left transition-all duration-200 font-body text-base ${
                  service===s ? 'border-lime bg-lime/10 text-snow' : 'border-white/10 text-silver hover:border-lime/40'
                }`}>
                {s}
              </button>
            ))}
          </div>
          <button onClick={()=>setStep(2)} disabled={!service}
            className="btn-primary w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed">
            Continuer
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3 className="font-display text-snow text-xl mb-6">Vos coordonnées</h3>
          <div className="flex flex-col gap-6 mb-8">
            <div>
              <label className="font-sans text-[9px] text-muted uppercase tracking-widest block mb-2">Nom complet *</label>
              <input type="text" value={form.nom} onChange={e=>upd('nom',e.target.value)}
                placeholder="Jean Dupont" required className="form-input"/>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-sans text-[9px] text-muted uppercase tracking-widest block mb-2">Email *</label>
                <input type="email" value={form.email} onChange={e=>upd('email',e.target.value)}
                  placeholder="jean@email.fr" required className="form-input"/>
              </div>
              <div>
                <label className="font-sans text-[9px] text-muted uppercase tracking-widest block mb-2">Téléphone</label>
                <input type="tel" value={form.telephone} onChange={e=>upd('telephone',e.target.value)}
                  placeholder="06 XX XX XX XX" className="form-input"/>
              </div>
            </div>
            <div>
              <label className="font-sans text-[9px] text-muted uppercase tracking-widest block mb-2">Ville</label>
              <input type="text" value={form.ville} onChange={e=>upd('ville',e.target.value)}
                placeholder="Pléneuf-Val-André, Erquy, Lamballe..." className="form-input"/>
            </div>
            <div>
              <label className="font-sans text-[9px] text-muted uppercase tracking-widest block mb-2">Décrivez votre projet</label>
              <textarea value={form.message} onChange={e=>upd('message',e.target.value)} rows={4}
                placeholder="Terrasse 40m², clôture sur 30m, jardin à créer..." className="form-input resize-none"/>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={()=>setStep(1)} className="btn-outline px-5">←</button>
            <button onClick={()=>setStep(3)} disabled={!form.nom||!form.email}
              className="btn-primary flex-1 justify-center disabled:opacity-40 disabled:cursor-not-allowed">
              Vérifier ma demande
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h3 className="font-display text-snow text-xl mb-6">Récapitulatif</h3>
          <div className="bg-night border border-white/5 p-5 mb-6 flex flex-col gap-3">
            {[['Service',service],['Nom',form.nom],['Email',form.email],['Téléphone',form.telephone||'—'],['Ville',form.ville||'—']].map(([k,v])=>(
              <div key={k} className="flex justify-between items-baseline gap-4">
                <span className="font-sans text-[9px] text-muted uppercase tracking-wider">{k}</span>
                <span className="font-body text-silver text-right">{v}</span>
              </div>
            ))}
          </div>
          {form.message && (
            <div className="bg-night border border-white/5 p-5 mb-6">
              <p className="font-sans text-[9px] text-muted uppercase tracking-wider mb-2">Message</p>
              <p className="font-body text-silver text-sm">{form.message}</p>
            </div>
          )}
          <div className="flex gap-3">
            <button onClick={()=>setStep(2)} className="btn-outline px-5">←</button>
            <button onClick={()=>setSent(true)}
              className="btn-primary flex-1 justify-center">
              Envoyer ma demande
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
          <p className="font-sans text-[9px] text-muted text-center mt-4">Réponse garantie sous 24h ouvrées</p>
        </div>
      )}
    </div>
  );
}
