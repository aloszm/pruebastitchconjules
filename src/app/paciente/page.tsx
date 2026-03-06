export default function PacientePage() {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-text-main dark:text-slate-100 flex overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-surface-light dark:bg-surface-dark border-r border-slate-200 dark:border-slate-700 flex flex-col h-screen fixed left-0 top-0 z-20 transition-all duration-300">
        {/* Brand */}
        <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-100 dark:border-slate-800">
          <div className="size-8 text-primary flex items-center justify-center bg-accent rounded-lg">
            <span className="material-symbols-outlined text-[24px]">dentistry</span>
          </div>
          <h1 className="text-lg font-bold text-text-main dark:text-white tracking-tight">Confianza Suave</h1>
        </div>

        {/* User Profile (Compact) */}
        <div className="p-4 mx-2 mt-2 mb-4 bg-background-light dark:bg-slate-800 rounded-xl flex items-center gap-3">
          <div className="size-10 rounded-full bg-cover bg-center border border-slate-200" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC3eXxd_m98tY-q7RlYHzEvyZ2G7-8TdxVArUZIe2aAvh_Z-EUWUPoeskibOHxiRXUERxjxbxU5X7CW8HNJ-8CROYHiI4a-7C5YUHJgknfqrixRi544Rr8YVzpUNsnRsL4Y1JnANf8zdaE77ZcJa-gTtUQ5DDglxGEaK2HgoEL00mpPbL4ECdr24U-vaqrJGyWKWSj9UgwkiTcx2ABoM45udbPb1ITqUIwo2pcQXdiYzeyQPIJcWYrKTbZ8_9IAlBbW9Z_hb3Jtwuh7')" }}></div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold truncate text-text-main dark:text-white">Dr. Alejandro</span>
            <span className="text-xs text-text-muted truncate">Ortodoncista</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-muted hover:bg-slate-50 hover:text-primary transition-colors group" href="#">
            <span className="material-symbols-outlined group-hover:text-primary">calendar_month</span>
            <span className="text-sm font-medium">Agenda</span>
          </a>
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent text-primary font-semibold transition-colors" href="#">
            <span className="material-symbols-outlined fill-1">group</span>
            <span className="text-sm">Pacientes</span>
          </a>
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-muted hover:bg-slate-50 hover:text-primary transition-colors group" href="#">
            <span className="material-symbols-outlined group-hover:text-primary">vital_signs</span>
            <span className="text-sm font-medium">Tratamientos</span>
          </a>
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-muted hover:bg-slate-50 hover:text-primary transition-colors group" href="#">
            <span className="material-symbols-outlined group-hover:text-primary">inventory_2</span>
            <span className="text-sm font-medium">Inventario</span>
          </a>
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-muted hover:bg-slate-50 hover:text-primary transition-colors group" href="#">
            <span className="material-symbols-outlined group-hover:text-primary">bar_chart</span>
            <span className="text-sm font-medium">Reportes</span>
          </a>
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-1">
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-muted hover:bg-slate-50 hover:text-primary transition-colors group" href="#">
            <span className="material-symbols-outlined group-hover:text-primary">settings</span>
            <span className="text-sm font-medium">Configuración</span>
          </a>
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-muted hover:bg-slate-50 hover:text-error transition-colors group" href="#">
            <span className="material-symbols-outlined group-hover:text-error">logout</span>
            <span className="text-sm font-medium">Cerrar Sesión</span>
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 p-8 overflow-y-auto h-screen bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Breadcrumb & Header */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <a className="hover:text-primary transition-colors flex items-center gap-1" href="#">
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Agenda
              </a>
              <span>/</span>
              <a className="hover:text-primary transition-colors" href="#">Pacientes</a>
              <span>/</span>
              <span className="text-text-main font-medium dark:text-white">María González</span>
            </div>

            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-display font-bold text-text-main dark:text-white">María González</h1>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-200">
                    34 Años
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-error text-xs font-bold border border-red-100">
                    <span className="material-symbols-outlined text-[16px]">warning</span>
                    ALERGIA: PENICILINA
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium border border-blue-100">
                    <span className="material-symbols-outlined text-[16px]">health_and_safety</span>
                    Hipertensión Controlada
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-text-main text-sm font-semibold shadow-sm hover:bg-slate-50 transition-colors">
                  <span className="material-symbols-outlined text-[20px]">print</span>
                  Imprimir Historia
                </button>
                <button className="flex items-center justify-center gap-2 px-5 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-soft hover:bg-primary-hover transition-colors">
                  <span className="material-symbols-outlined text-[20px]">add</span>
                  Nueva Consulta
                </button>
              </div>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Patient Profile Summary (1/3) */}
            <div className="lg:col-span-4 space-y-6">
              {/* Profile Card */}
              <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-card p-6 border border-slate-100 dark:border-slate-700">
                <div className="flex flex-col items-center text-center pb-6 border-b border-slate-100 dark:border-slate-700">
                  <div className="size-28 rounded-2xl bg-cover bg-center mb-4 shadow-sm" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDmOOjDhI7BwOh-Xg-rnDZLjXZmGnZgVGmdWbDFbXPGp9WrIjgbPo5KHePxdlAVKrB-M90qaXZiV8AyaNod5r2sbb9icggwhlhV8i5vihh38mCd0ru38zRG2qpC1bU-C2_jRa3iu7Zsueiyy492RgicSIU4M_lUQwoInxiR9jCsWoQQsLWWg3oPhmAHbxPKeqofP26vDaJ1krRCgsHPpXp6RcI1tOhJdUHYWp0bLKt5xPs9LmxZECGaz5GtXKgSK5YkxhXMJ8mtK8Im')" }}></div>
                  <h2 className="text-xl font-display font-bold text-text-main dark:text-white">María González</h2>
                  <p className="text-text-muted text-sm mt-1">Paciente desde Oct 2021</p>
                </div>

                <div className="pt-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-slate-50 text-text-muted">
                      <span className="material-symbols-outlined text-[20px]">call</span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-text-muted uppercase tracking-wide">Teléfono</p>
                      <p className="text-sm font-medium text-text-main dark:text-white">+52 555 123 4567</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-slate-50 text-text-muted">
                      <span className="material-symbols-outlined text-[20px]">mail</span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-text-muted uppercase tracking-wide">Email</p>
                      <p className="text-sm font-medium text-text-main dark:text-white">maria.gonzalez@email.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-slate-50 text-text-muted">
                      <span className="material-symbols-outlined text-[20px]">home</span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-text-muted uppercase tracking-wide">Dirección</p>
                      <p className="text-sm font-medium text-text-main dark:text-white">Av. Reforma 222, CDMX</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Next Appointment Widget */}
              <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-sm font-bold text-primary uppercase tracking-wide">Próxima Cita</h3>
                  <span className="material-symbols-outlined text-primary">event_upcoming</span>
                </div>
                <div className="flex items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 mb-3">
                  <div className="flex flex-col items-center justify-center bg-accent text-primary h-12 w-12 rounded-lg shrink-0">
                    <span className="text-xs font-bold uppercase">Oct</span>
                    <span className="text-lg font-bold leading-none">24</span>
                  </div>
                  <div>
                    <p className="font-bold text-text-main dark:text-white">Limpieza General</p>
                    <p className="text-sm text-text-muted">10:00 AM - Dr. Alejandro</p>
                  </div>
                </div>
                <button className="w-full py-2 text-sm font-semibold text-primary hover:text-primary-hover hover:bg-primary/5 rounded-lg transition-colors">
                  Reagendar Cita
                </button>
              </div>

              {/* Documents/Files Teaser */}
              <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-card p-6 border border-slate-100 dark:border-slate-700">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-display font-bold text-lg">Archivos</h3>
                  <button className="text-primary hover:bg-accent p-1 rounded transition-colors"><span className="material-symbols-outlined text-[20px]">upload</span></button>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center justify-between group cursor-pointer p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors -mx-2">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-slate-400">description</span>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-text-main group-hover:text-primary transition-colors">Radiografía Panorámica</span>
                        <span className="text-xs text-text-muted">12 Sep 2023 • 2.4 MB</span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-slate-300 text-[18px]">download</span>
                  </li>
                  <li className="flex items-center justify-between group cursor-pointer p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors -mx-2">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-slate-400">description</span>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-text-main group-hover:text-primary transition-colors">Consentimiento Informado</span>
                        <span className="text-xs text-text-muted">10 Ene 2022 • PDF</span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-slate-300 text-[18px]">download</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Tabs & Clinical Data (2/3) */}
            <div className="lg:col-span-8 space-y-6">
              {/* Tabs Navigation */}
              <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 px-2 overflow-x-auto scrollbar-hide">
                <nav aria-label="Tabs" className="flex space-x-8 min-w-max">
                  <button className="border-b-2 border-primary py-4 px-1 text-sm font-semibold text-primary flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">dentistry</span>
                    Odontograma & Historia
                  </button>
                  <button className="border-b-2 border-transparent py-4 px-1 text-sm font-medium text-text-muted hover:text-text-main hover:border-slate-300 transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">receipt_long</span>
                    Pagos y Facturas
                  </button>
                  <button className="border-b-2 border-transparent py-4 px-1 text-sm font-medium text-text-muted hover:text-text-main hover:border-slate-300 transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">note_alt</span>
                    Notas Administrativas
                  </button>
                </nav>
              </div>

              {/* Odontogram Visual */}
              <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-card p-6 border border-slate-100 dark:border-slate-700">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                  <h3 className="font-display font-bold text-lg text-text-main dark:text-white">Odontograma Visual</h3>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-text-muted">
                      <div className="size-2 rounded-full bg-slate-400"></div> Sano
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-text-muted">
                      <div className="size-2 rounded-full bg-yellow-400"></div> Tratamiento Pendiente
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-text-muted">
                      <div className="size-2 rounded-full bg-primary"></div> Tratado
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-text-muted">
                      <div className="size-2 rounded-full bg-error"></div> Urgente
                    </div>
                  </div>
                </div>

                {/* Simplified Odontogram Grid (Abstract Representation) */}
                <div className="relative w-full h-64 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 flex flex-col items-center justify-center gap-8 p-4 overflow-x-auto">
                  {/* Upper Arch */}
                  <div className="flex gap-2">
                    {/* Example Teeth - Right Quadrant */}
                    {[18, 17, 16, 15, 14, 13, 12, 11].map((tooth) => (
                      <button key={tooth} className="group relative flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all">
                        <span className="text-[10px] font-bold text-slate-400 group-hover:text-primary">{tooth}</span>
                        <div className={`w-8 h-10 rounded-md shadow-sm relative overflow-hidden transition-colors ${
                          tooth === 16 ? 'bg-primary/10 border-2 border-primary' :
                          tooth === 14 ? 'bg-yellow-50 border-2 border-yellow-400' :
                          'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 group-hover:border-primary'
                        }`}>
                          {tooth === 16 && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="size-3 bg-primary/30 rounded-full"></div>
                            </div>
                          )}
                        </div>
                      </button>
                    ))}

                    {/* Divider */}
                    <div className="w-px h-14 bg-slate-300 dark:bg-slate-600 mx-2"></div>

                    {/* Left Quadrant Start */}
                    {[21, 22, 23, 24].map((tooth) => (
                      <button key={tooth} className="group relative flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition-all">
                        <span className="text-[10px] font-bold text-slate-400 group-hover:text-primary">{tooth}</span>
                        <div className={`w-8 h-10 rounded-md shadow-sm transition-colors ${
                          tooth === 23 ? 'bg-red-50 border-2 border-error group-hover:border-red-600' :
                          'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 group-hover:border-primary'
                        }`}></div>
                      </button>
                    ))}
                  </div>

                  {/* Lower Arch */}
                  <div className="flex gap-2 opacity-50 hover:opacity-100 transition-opacity">
                    {[1, 2, 3, 4].map((i) => <button key={`l1-${i}`} className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded mx-1"></button>)}
                    <div className="w-px h-8 bg-slate-300 dark:bg-slate-600 mx-2"></div>
                    {[1, 2, 3, 4].map((i) => <button key={`l2-${i}`} className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded mx-1"></button>)}
                  </div>
                </div>

                <div className="mt-4 flex justify-center">
                  <button className="text-primary text-sm font-semibold flex items-center gap-1 hover:underline">
                    Ver Odontograma Completo <span className="material-symbols-outlined text-[16px]">open_in_full</span>
                  </button>
                </div>
              </div>

              {/* Clinical Timeline / History */}
              <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-card p-6 border border-slate-100 dark:border-slate-700">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                  <h3 className="font-display font-bold text-lg text-text-main dark:text-white">Historial Clínico</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-text-muted uppercase tracking-wide">Filtrar por:</span>
                    <select className="text-sm bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg py-1 px-3 focus:ring-primary focus:border-primary cursor-pointer text-text-main dark:text-white">
                      <option>Todo</option>
                      <option>Tratamientos</option>
                      <option>Consultas</option>
                      <option>Urgencias</option>
                    </select>
                  </div>
                </div>

                <div className="relative pl-4 space-y-8 before:absolute before:left-[27px] before:top-2 before:bottom-4 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-700 before:content-['']">
                  {/* Timeline Item 1 */}
                  <div className="relative pl-8">
                    <div className="absolute left-0 top-1 size-6 rounded-full bg-white dark:bg-slate-800 border-4 border-yellow-400 z-10"></div>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-700 hover:shadow-md transition-all cursor-pointer group">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-text-main dark:text-white">Consulta General + Diagnóstico</h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-100 text-yellow-800">Pendiente</span>
                        </div>
                        <p className="text-sm text-text-muted line-clamp-2">Paciente reporta sensibilidad en diente 14. Se detecta caries leve. Se agenda resina para próxima visita. Requiere limpieza general.</p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-text-muted">
                          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">person</span> Dr. Alejandro</span>
                          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span> 12 Oct 2023</span>
                        </div>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 text-primary hover:bg-accent p-2 rounded-lg transition-all">
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                    </div>
                  </div>

                  {/* Timeline Item 2 */}
                  <div className="relative pl-8">
                    <div className="absolute left-0 top-1 size-6 rounded-full bg-white dark:bg-slate-800 border-4 border-primary z-10"></div>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:shadow-md transition-all cursor-pointer">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-text-main dark:text-white">Tratamiento de Conducto (Endodoncia) - Diente 16</h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary">Completado</span>
                        </div>
                        <p className="text-sm text-text-muted">Procedimiento sin complicaciones. Se aplicó anestesia local. Paciente toleró bien el tratamiento.</p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-text-muted">
                          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">person</span> Dra. Sofia (Especialista)</span>
                          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span> 15 Sep 2023</span>
                        </div>
                      </div>
                      <button className="text-slate-300 hover:text-primary p-2">
                        <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                      </button>
                    </div>
                  </div>

                  {/* Timeline Item 3 */}
                  <div className="relative pl-8">
                    <div className="absolute left-0 top-1 size-6 rounded-full bg-white dark:bg-slate-800 border-4 border-slate-300 z-10"></div>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:shadow-md transition-all cursor-pointer">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-text-main dark:text-white">Primera Visita - Apertura de Expediente</h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">Admin</span>
                        </div>
                        <p className="text-sm text-text-muted">Registro de datos personales y antecedentes médicos. Alergia a penicilina registrada.</p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-text-muted">
                          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">person</span> Recepción</span>
                          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span> 10 Sep 2023</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 text-center border-t border-slate-100 dark:border-slate-700">
                  <button className="text-primary text-sm font-semibold hover:underline">Cargar historial anterior</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action Button for Mobile */}
      <div className="fixed bottom-6 right-6 lg:hidden">
        <button className="size-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-hover active:scale-95 transition-all">
          <span className="material-symbols-outlined text-[28px]">add</span>
        </button>
      </div>
    </div>
  );
}
