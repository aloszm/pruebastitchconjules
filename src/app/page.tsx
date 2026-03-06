export default function LandingPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-text-main dark:text-slate-100 font-display antialiased transition-colors duration-200 min-h-screen">
      {/* Sticky Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/50 dark:border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-2xl">dentistry</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Confianza Suave</span>
            </div>
            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              <a className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Inicio</a>
              <a className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Servicios</a>
              <a className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Doctores</a>
              <a className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Contacto</a>
            </div>
            {/* CTA & Mobile Menu */}
            <div className="flex items-center gap-4">
              <button className="hidden md:flex bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30">
                Agendar Cita
              </button>
              {/* Mobile Hamburger */}
              <button className="md:hidden p-2 text-slate-600 hover:text-primary dark:text-slate-300">
                <span className="material-symbols-outlined">menu</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Layout */}
      <main className="relative pt-20 flex flex-col min-h-screen">
        {/* Hero Section */}
        <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="flex flex-col gap-8 max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wide w-fit mx-auto lg:mx-0">
                    <span className="material-symbols-outlined text-sm">verified</span>
                    Nueva Clínica en Reforma
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight">
                    Sonrisas sanas, <br/>
                    <span className="text-primary relative inline-block">
                      vidas felices.
                      <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/20 -z-10" preserveAspectRatio="none" viewBox="0 0 100 10">
                        <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="8"></path>
                      </svg>
                    </span>
                  </h1>
                  <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                    Odontología moderna con un toque humano. Tu salud dental en manos expertas sin el estrés de siempre.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <button className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl text-base font-bold transition-all shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">calendar_month</span>
                    Agendar Cita Ahora
                  </button>
                  <button className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 px-8 py-4 rounded-xl text-base font-semibold transition-all hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">call</span>
                    55-1234-5678
                  </button>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-500 dark:text-slate-400 pt-4">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                    <span>Aceptamos Seguros</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                    <span>Estacionamiento Gratis</span>
                  </div>
                </div>
              </div>

              {/* Right Image */}
              <div className="relative lg:h-[600px] w-full flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-[2rem] transform rotate-3 scale-95 opacity-50 blur-2xl"></div>
                <div className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/10 bg-slate-100">
                  <img alt="Smiling patient" className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7g4XFRoGy3OIu_6Uzg4sNWYTtpx8yvbMble9hEDJHWoBX5FZZ0Z86Wzpjfjq4MQuM4ZI2qJD2EhqEGP2Rd02OTyjrusJQaWcMOjHYkKXG7RKcyBtrTOmBXYQl0pkr7NwBhu50ypXOHRMi0zxbNPXorYNBh3f89kPSGhSwDe8bz2dcP5jsG3EGYDuOY5aJz6tJ1zaJ8Ykr5eHrGAPXglTIrko3nDWVlvzb9oFBE67NZ9lrI7snt1C7IwoJj9ul0oa3zW3flg8sczec" />
                  {/* Float Card */}
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 dark:bg-surface-dark/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white/20 flex items-center gap-4 animate-fade-in-up">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                      <span className="material-symbols-outlined">sentiment_very_satisfied</span>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">Experiencia sin dolor</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">98% de nuestros pacientes nos recomiendan</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-white dark:bg-surface-dark border-t border-slate-100 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Nuestros Servicios</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg">Cuidado dental integral para toda la familia en un ambiente diseñado para tu tranquilidad.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="group bg-background-light dark:bg-background-dark border border-slate-100 dark:border-slate-800 rounded-2xl p-8 transition-all duration-300 hover:shadow-soft hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="material-symbols-outlined text-3xl">clean_hands</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Limpieza General</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">Higiene bucal profunda para eliminar placa y sarro, previniendo enfermedades periodontales.</p>
                <a className="inline-flex items-center text-primary font-semibold hover:text-primary-hover transition-colors" href="#">
                  Saber más <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                </a>
              </div>
              {/* Card 2 */}
              <div className="group bg-background-light dark:bg-background-dark border border-slate-100 dark:border-slate-800 rounded-2xl p-8 transition-all duration-300 hover:shadow-soft hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="material-symbols-outlined text-3xl">sentiment_satisfied</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Ortodoncia</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">Alineación dental con las últimas tecnologías (Brackets o Invisalign) para una sonrisa funcional y estética.</p>
                <a className="inline-flex items-center text-primary font-semibold hover:text-primary-hover transition-colors" href="#">
                  Saber más <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                </a>
              </div>
              {/* Card 3 */}
              <div className="group bg-background-light dark:bg-background-dark border border-slate-100 dark:border-slate-800 rounded-2xl p-8 transition-all duration-300 hover:shadow-soft hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="material-symbols-outlined text-3xl">emergency_home</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Urgencias 24/7</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">Atención inmediata para dolor agudo, fracturas o cualquier emergencia dental en cualquier momento.</p>
                <a className="inline-flex items-center text-primary font-semibold hover:text-primary-hover transition-colors" href="#">
                  Saber más <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-background-light dark:bg-background-dark" id="doctores">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Nuestros Especialistas</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg">Contamos con un equipo de profesionales comprometidos con tu bienestar y salud dental.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Doctor 1 */}
              <div className="bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-card border border-slate-100 dark:border-slate-800">
                <div className="aspect-square bg-slate-200">
                  <img alt="Dr. Roberto Méndez" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/ALi7yYyNnd6rB_hL_B_jA87nQv8h5y2v_R_P_0_v_R_P_0_v_R_P_0_v_R_P_0" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Dr. Roberto Méndez</h3>
                  <p className="text-primary font-medium text-sm mb-3">Especialista en Rehabilitación Oral</p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">Más de 15 años transformando sonrisas con las técnicas más avanzadas.</p>
                </div>
              </div>
              {/* Doctor 2 */}
              <div className="bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-card border border-slate-100 dark:border-slate-800">
                <div className="aspect-square bg-slate-200">
                  <img alt="Dra. Ana Sofía Ruiz" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/ALi7yYyNnd6rB_hL_B_jA87nQv8h5y2v_R_P_0_v_R_P_0_v_R_P_0_v_R_P_0" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Dra. Ana Sofía Ruiz</h3>
                  <p className="text-primary font-medium text-sm mb-3">Ortodoncista</p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">Experta en ortodoncia invisible y técnicas de alineación dental acelerada.</p>
                </div>
              </div>
              {/* Doctor 3 */}
              <div className="bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-card border border-slate-100 dark:border-slate-800">
                <div className="aspect-square bg-slate-200">
                  <img alt="Dr. Carlos Valencia" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/ALi7yYyNnd6rB_hL_B_jA87nQv8h5y2v_R_P_0_v_R_P_0_v_R_P_0_v_R_P_0" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Dr. Carlos Valencia</h3>
                  <p className="text-primary font-medium text-sm mb-3">Cirujano Maxilofacial</p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">Especializado en implantes dentales y cirugía estética reconstructiva.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Treatments Grid */}
        <section className="py-20 bg-white dark:bg-surface-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Tratamientos Especializados</h2>
                <p className="text-slate-600 dark:text-slate-400 text-lg">
                  Ofrecemos una gama completa de servicios dentales bajo los más altos estándares de calidad y tecnología.
                </p>
                <div className="grid sm:grid-cols-2 gap-6 pt-4">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined">dentistry</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">Implantes</h4>
                      <p className="text-sm text-slate-500">Restauración dental permanente.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined">auto_fix_high</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">Blanqueamiento</h4>
                      <p className="text-sm text-slate-500">Sonrisa más blanca en una sesión.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined">shield_with_heart</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">Endodoncia</h4>
                      <p className="text-sm text-slate-500">Tratamientos sin dolor.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined">face</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">Odontopediatría</h4>
                      <p className="text-sm text-slate-500">Cuidado especial para niños.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img alt="Dental equipment" className="w-full h-full object-cover min-h-[400px]" src="https://lh3.googleusercontent.com/aida-public/ALi7yYyNnd6rB_hL_B_jA87nQv8h5y2v_R_P_0_v_R_P_0_v_R_P_0_v_R_P_0" />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-background-light dark:bg-background-dark" id="contacto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] overflow-hidden shadow-soft border border-slate-100 dark:border-slate-800">
              <div className="grid lg:grid-cols-5">
                <div className="lg:col-span-2 p-10 lg:p-16 flex flex-col justify-center">
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Nuestra Ubicación</h2>
                  <div className="space-y-8">
                    <div className="flex gap-4">
                      <span className="material-symbols-outlined text-primary">location_on</span>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">Dirección</p>
                        <p className="text-slate-600 dark:text-slate-400">Paseo de la Reforma #1234, Piso 5<br/>Col. Lomas de Chapultepec, CDMX</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <span className="material-symbols-outlined text-primary">schedule</span>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">Horarios</p>
                        <p className="text-slate-600 dark:text-slate-400">Lun - Vie: 9:00 AM - 7:00 PM<br/>Sáb: 10:00 AM - 2:00 PM</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <span className="material-symbols-outlined text-primary">mail</span>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">Contacto</p>
                        <p className="text-slate-600 dark:text-slate-400">hola@confianzasuave.com<br/>55-1234-5678</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-3 min-h-[400px] bg-slate-200 relative">
                  {/* Map Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-100 dark:bg-slate-800">
                    <div className="text-center">
                      <span className="material-symbols-outlined text-6xl text-primary/30">map</span>
                      <p className="mt-4 text-slate-400 font-medium">Mapa Interactivo</p>
                    </div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-xl animate-bounce">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Action Button (WhatsApp) */}
      <a className="fixed bottom-6 right-6 z-40 group animate-bounce-slow" href="#">
        <div className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 blur animate-pulse group-hover:opacity-100 transition-opacity"></div>
        <button className="relative bg-[#25D366] hover:bg-[#20bd5a] text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-transform transform group-hover:scale-110">
          <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path>
          </svg>
        </button>
      </a>
    </div>
  );
}
