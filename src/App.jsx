import { useMemo, useState } from 'react';

const initialForm = {
  name: '',
  clinic: '',
  whatsapp: '',
  type: '',
  size: '',
  intent: ''
};

export default function App() {
  const [hasIdea, setHasIdea] = useState(false);
  const [ideaText, setIdeaText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [pay, setPay] = useState('');

  const firstName = useMemo(() => formData.name.trim().split(' ')[0], [formData.name]);

  const onInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const required = ['name', 'clinic', 'whatsapp', 'type', 'size', 'intent'];
    const isValid = required.every((field) => formData[field].trim());
    if (!isValid) return;
    setSubmitted(true);
  };

  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="brand" aria-label="Agendly">
            <span className="brand-name">Agendly</span>
          </a>
          <a href="#registro" className="nav-cta">Reservar mi lugar</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <span className="eyebrow">Para centros esteticos, medicos, dentales y mas</span>
              <h1 className="hero-title">
                Cada paciente que <span className="accent">no llega</span> es dinero que ya gastaste en traerlo.
              </h1>
              <p className="hero-sub">Agendly confirma, recuerda y reagenda a tus pacientes por WhatsApp, sin contratar a nadie mas.</p>
              <div className="cta-row">
                <a href="#registro" className="btn btn-primary">Quiero verlo funcionando</a>
                <a href="#como-funciona" className="btn btn-ghost">Ver como funciona</a>
              </div>
            </div>
            <div className="phone-preview">
              <p className="phone-title">Simulacion de WhatsApp</p>
              <div className="bubble in">Hola Maria, te recordamos tu cita de manana a las 10:30.</div>
              <div className="bubble out">Confirmar asistencia</div>
              <div className="bubble in">Listo, quedas confirmada.</div>
            </div>
          </div>
        </section>

        <section className="problem" id="problema">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">El problema real</span>
              <h2>El sillon vacio te cuesta mas de lo que parece.</h2>
            </div>
            <div className="problem-grid">
              <article className="problem-card"><h3>Pacientes que no se presentan</h3></article>
              <article className="problem-card"><h3>Recepcion ocupada confirmando</h3></article>
              <article className="problem-card"><h3>Citas perdidas sin reagendar</h3></article>
            </div>
          </div>
        </section>

        <section className="how" id="como-funciona">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Como funciona</span>
              <h2>Tres pasos. Sin cambiar como trabajas hoy.</h2>
            </div>
            <div className="steps">
              <article className="step"><div className="step-num">1</div><h3>El paciente agenda como siempre</h3></article>
              <article className="step"><div className="step-num">2</div><h3>Agendly confirma por WhatsApp</h3></article>
              <article className="step"><div className="step-num">3</div><h3>Si cancela, ofrece nueva hora</h3></article>
            </div>
          </div>
        </section>

        <section className="more" id="otra-necesidad">
          <div className="wrap">
            <div className="more-card">
              <label className="more-checkbox" htmlFor="hasIdea">
                <input
                  id="hasIdea"
                  type="checkbox"
                  checked={hasIdea}
                  onChange={(event) => setHasIdea(event.target.checked)}
                />
                <span>Tienes algo en mente?</span>
              </label>
              {hasIdea && (
                <div className="more-text show">
                  <textarea
                    placeholder="agente de gestion de facturas"
                    value={ideaText}
                    onChange={(event) => setIdeaText(event.target.value)}
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="cta" id="registro">
          <div className="wrap">
            {!submitted ? (
              <form className="form-card" onSubmit={onSubmit}>
                <h2>Reserva tu lugar</h2>
                <div className="field-grid two">
                  <input className="input" name="name" placeholder="Nombre" value={formData.name} onChange={onInputChange} required />
                  <input className="input" name="clinic" placeholder="Nombre de la clinica" value={formData.clinic} onChange={onInputChange} required />
                </div>
                <div className="field-grid two">
                  <input className="input" name="whatsapp" placeholder="WhatsApp" value={formData.whatsapp} onChange={onInputChange} required />
                  <select className="select" name="type" value={formData.type} onChange={onInputChange} required>
                    <option value="">Tipo de negocio</option>
                    <option value="dental">Clinica dental</option>
                    <option value="medica">Clinica medica</option>
                    <option value="estetica">Centro estetico</option>
                    <option value="otra">Otra</option>
                  </select>
                </div>
                <select className="select" name="size" value={formData.size} onChange={onInputChange} required>
                  <option value="">Tamano aproximado</option>
                  <option value="1">Soy el unico profesional</option>
                  <option value="2-3">2 a 3 profesionales</option>
                  <option value="4-6">4 a 6 profesionales</option>
                  <option value="10+">Mas de 10</option>
                </select>

                <div className="intent" role="radiogroup" aria-label="intencion">
                  {[
                    ['demo', 'Quiero verlo funcionando'],
                    ['piloto', 'Quiero probarlo en mi clinica'],
                    ['aviso', 'Avisenme cuando este listo']
                  ].map(([value, label]) => (
                    <label key={value} className={formData.intent === value ? 'selected' : ''}>
                      <input type="radio" name="intent" value={value} checked={formData.intent === value} onChange={onInputChange} required />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>

                <div className="submit-row">
                  <button className="btn-submit" type="submit">Reservar mi lugar</button>
                </div>
              </form>
            ) : (
              <div className="thanks show" id="thanks">
                <h2>
                  {firstName ? `Gracias, ${firstName}.` : 'Reservado.'} <span className="accent">Te escribimos en breve.</span>
                </h2>
                <p className="lede">Recibimos tu informacion. Te contactaremos por WhatsApp para coordinar el siguiente paso.</p>
                <div className="optional-block">
                  <h4>Como preferirias pagar Agendly si te convence?</h4>
                  <div className="pay-grid">
                    {['mensual', 'anual', 'uso', 'no-se'].map((option) => (
                      <label key={option} className={pay === option ? 'selected' : ''}>
                        <input
                          type="radio"
                          name="pay"
                          value={option}
                          checked={pay === option}
                          onChange={(event) => setPay(event.target.value)}
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                  {pay && <p className="pay-thanks show">Gracias por contarnos.</p>}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
