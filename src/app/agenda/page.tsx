export default function AgendaPage() {
  return (
    <div className="bg-background-light dark:bg-[#0f172a] text-text-main font-display h-screen flex overflow-hidden selection:bg-primary/20">
      {/* Sidebar */}
      <aside className="w-[260px] flex flex-col bg-surface border-r border-slate-100 dark:bg-[#1e293b] dark:border-slate-800 z-20 shadow-soft shrink-0">
        {/* Logo Area */}
        <div className="h-20 flex items-center gap-3 px-6 border-b border-slate-50 dark:border-slate-800 shrink-0">
          <div className="size-8 text-primary bg-accent-mint rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">dentistry</span>
          </div>
          <h1 className="text-text-main dark:text-white text-lg font-bold tracking-tight">Confianza Suave</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-1 p-4 overflow-y-auto">
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-muted hover:bg-slate-50 hover:text-text-main transition-colors group" href="#">
            <span className="material-symbols-outlined text-[22px] group-hover:text-primary transition-colors">dashboard</span>
            <span className="font-medium text-sm">Resumen</span>
          </a>

          {/* Active State */}
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl bg-accent-mint text-primary transition-colors relative overflow-hidden" href="#">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full"></div>
            <span className="material-symbols-outlined text-[22px] font-semibold">calendar_month</span>
            <span className="font-semibold text-sm">Agenda</span>
          </a>

          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-muted hover:bg-slate-50 hover:text-text-main transition-colors group" href="#">
            <span className="material-symbols-outlined text-[22px] group-hover:text-primary transition-colors">group</span>
            <span className="font-medium text-sm">Pacientes</span>
          </a>

          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-muted hover:bg-slate-50 hover:text-text-main transition-colors group" href="#">
            <span className="material-symbols-outlined text-[22px] group-hover:text-primary transition-colors">inventory_2</span>
            <span className="font-medium text-sm">Inventario</span>
          </a>

          <div className="my-2 border-t border-slate-100 dark:border-slate-700"></div>

          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-muted hover:bg-slate-50 hover:text-text-main transition-colors group" href="#">
            <span className="material-symbols-outlined text-[22px] group-hover:text-primary transition-colors">settings</span>
            <span className="font-medium text-sm">Configuración</span>
          </a>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors">
            <div className="relative">
              <img alt="Doctor profile" className="size-10 rounded-full object-cover border-2 border-white shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-Plw6BiEWT19QcPZK_k9E_UUBlmoi5lSS4GetGD90SZO16V8vdhc5P2zUvTVXvK3YFlN8y7gUxrFnsd_SDlNeqI5bNR36SfXGZpzgH5OYs5lx_s7NVLtf1Qu2zIU8FPJLf29Mt_gg6lSCuyQBby8wyguUh-teskuJGBLk06qeyWNqa--zcgmY4jOoiEzNKoZhRErVBLaC-OJAkJtfbHDhBBB3F3IRq8sTUOz9dhy5r9thPHfM5KMDKeX7k5JhVTp55g5omFXdlTpw" />
              <div className="absolute bottom-0 right-0 size-2.5 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="flex flex-col overflow-hidden">
              <p className="text-sm font-semibold text-text-main dark:text-white truncate">Dr. Ana Lopez</p>
              <p className="text-xs text-text-muted truncate">Odontóloga Principal</p>
            </div>
            <span className="material-symbols-outlined ml-auto text-text-muted text-[18px]">expand_more</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-[#0f172a] h-full relative">
        {/* Header */}
        <header className="h-20 bg-surface dark:bg-[#1e293b] border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-10 shadow-sm">
          {/* Left: Date Navigation */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 rounded-lg p-1 border border-slate-100 dark:border-slate-700">
              <button className="size-8 flex items-center justify-center rounded-md hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm text-text-muted hover:text-primary transition-all">
                <span className="material-symbols-outlined text-[20px]">chevron_left</span>
              </button>
              <button className="size-8 flex items-center justify-center rounded-md hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm text-text-muted hover:text-primary transition-all">
                <span className="material-symbols-outlined text-[20px]">chevron_right</span>
              </button>
            </div>
            <div className="flex flex-col">
              <h2 className="text-xl font-bold text-text-main dark:text-white leading-none">Hoy, 24 Octubre</h2>
              <span className="text-sm text-text-muted font-medium mt-1">Martes</span>
            </div>
            <button className="text-primary text-sm font-semibold hover:underline decoration-2 underline-offset-4 ml-2">Volver a Hoy</button>
          </div>

          {/* Right: Search & Actions */}
          <div className="flex items-center gap-4">
            <div className="relative group hidden md:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors text-[20px]">search</span>
              <input className="h-10 pl-10 pr-4 w-64 rounded-xl border-slate-200 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 focus:border-primary focus:ring-0 text-sm placeholder:text-slate-400 transition-all" placeholder="Buscar paciente..." type="text" />
            </div>
            <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-700 mx-2"></div>
            <button className="size-10 flex items-center justify-center rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-text-muted transition-colors relative">
              <span className="material-symbols-outlined text-[22px]">notifications</span>
              <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-800"></span>
            </button>
            <button className="h-10 px-5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center gap-2 transition-all active:scale-95">
              <span className="material-symbols-outlined text-[20px]">add</span>
              <span className="truncate">Agendar Cita</span>
            </button>
          </div>
        </header>

        {/* Calendar Grid Container */}
        <div className="flex-1 overflow-hidden flex flex-col relative">
          {/* Grid Header (Dentists/Rooms) */}
          <div className="flex border-b border-slate-200 dark:border-slate-700 bg-surface dark:bg-[#1e293b] shrink-0 ml-16 pr-4">
            <div className="flex-1 p-4 border-r border-slate-100 dark:border-slate-800 min-w-[200px]">
              <div className="flex items-center gap-3">
                <div className="size-2 bg-blue-500 rounded-full"></div>
                <div>
                  <p className="font-bold text-text-main dark:text-white text-sm">Sillón 1</p>
                  <p className="text-xs text-text-muted">Dr. Ana Lopez</p>
                </div>
              </div>
            </div>
            <div className="flex-1 p-4 border-r border-slate-100 dark:border-slate-800 min-w-[200px]">
              <div className="flex items-center gap-3">
                <div className="size-2 bg-purple-500 rounded-full"></div>
                <div>
                  <p className="font-bold text-text-main dark:text-white text-sm">Sillón 2</p>
                  <p className="text-xs text-text-muted">Dra. Clara Gomez</p>
                </div>
              </div>
            </div>
            <div className="flex-1 p-4 min-w-[200px]">
              <div className="flex items-center gap-3">
                <div className="size-2 bg-orange-500 rounded-full"></div>
                <div>
                  <p className="font-bold text-text-main dark:text-white text-sm">Sillón 3</p>
                  <p className="text-xs text-text-muted">Higienista</p>
                </div>
              </div>
            </div>
          </div>

          {/* Scrollable Grid Area */}
          <div className="flex-1 overflow-y-auto schedule-scroll relative bg-white dark:bg-[#1e293b]">
            {/* Current Time Indicator Line (Absolute) */}
            <div className="absolute w-full border-t-2 border-red-400 z-10 top-[280px] pointer-events-none flex items-center">
              <div className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-r ml-16 -mt-[1px]">10:45 AM</div>
              <div className="size-2 bg-red-500 rounded-full -ml-1 absolute left-[62px]"></div>
            </div>

            {/* Grid Rows */}
            <div className="flex relative min-h-[800px]">
              {/* Time Column */}
              <div className="w-16 shrink-0 flex flex-col bg-slate-50 dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 text-xs font-medium text-text-muted select-none sticky left-0 z-20">
                <div className="h-24 border-b border-slate-100 dark:border-slate-700 flex justify-center pt-2">08:00</div>
                <div className="h-24 border-b border-slate-100 dark:border-slate-700 flex justify-center pt-2">09:00</div>
                <div className="h-24 border-b border-slate-100 dark:border-slate-700 flex justify-center pt-2">10:00</div>
                <div className="h-24 border-b border-slate-100 dark:border-slate-700 flex justify-center pt-2">11:00</div>
                <div className="h-24 border-b border-slate-100 dark:border-slate-700 flex justify-center pt-2">12:00</div>
                <div className="h-24 border-b border-slate-100 dark:border-slate-700 flex justify-center pt-2">13:00</div>
                <div className="h-24 border-b border-slate-100 dark:border-slate-700 flex justify-center pt-2">14:00</div>
                <div className="h-24 border-b border-slate-100 dark:border-slate-700 flex justify-center pt-2">15:00</div>
                <div className="h-24 border-b border-slate-100 dark:border-slate-700 flex justify-center pt-2">16:00</div>
              </div>

              {/* Columns Container */}
              <div className="flex-1 flex relative">
                {/* Column Lines Background */}
                <div className="absolute inset-0 flex pointer-events-none">
                  <div className="flex-1 border-r border-slate-100 dark:border-slate-800 border-dashed"></div>
                  <div className="flex-1 border-r border-slate-100 dark:border-slate-800 border-dashed"></div>
                  <div className="flex-1"></div>
                </div>

                {/* Rows Lines Background */}
                <div className="absolute inset-0 flex flex-col pointer-events-none">
                  <div className="h-24 border-b border-slate-100 dark:border-slate-800"></div>
                  <div className="h-24 border-b border-slate-100 dark:border-slate-800"></div>
                  <div className="h-24 border-b border-slate-100 dark:border-slate-800"></div>
                  <div className="h-24 border-b border-slate-100 dark:border-slate-800"></div>
                  <div className="h-24 border-b border-slate-100 dark:border-slate-800"></div>
                  <div className="h-24 border-b border-slate-100 dark:border-slate-800"></div>
                  <div className="h-24 border-b border-slate-100 dark:border-slate-800"></div>
                  <div className="h-24 border-b border-slate-100 dark:border-slate-800"></div>
                  <div className="h-24 border-b border-slate-100 dark:border-slate-800"></div>
                </div>

                {/* Column 1 Events (Chair 1) */}
                <div className="flex-1 relative group/col">
                  {/* Ghost Hover State */}
                  <div className="absolute top-[384px] left-2 right-2 h-[90px] rounded-lg border-2 border-dashed border-slate-300 bg-slate-50/50 hidden group-hover/col:flex items-center justify-center cursor-pointer hover:bg-slate-100 transition-all z-0">
                    <span className="text-slate-400 font-medium flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">add</span> Agendar 12:00
                    </span>
                  </div>

                  {/* Card: Confirmed */}
                  <div className="absolute top-4 left-2 right-2 h-[88px] bg-accent-mint border-l-4 border-primary rounded-lg shadow-card p-3 cursor-pointer hover:shadow-md transition-all z-10 group">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-bold text-primary bg-white/60 px-2 py-0.5 rounded-md backdrop-blur-sm">08:00 - 09:00</span>
                      <span className="material-symbols-outlined text-primary opacity-0 group-hover:opacity-100 transition-opacity text-[16px]">more_horiz</span>
                    </div>
                    <h3 className="font-bold text-text-main text-sm truncate">Maria Gonzalez</h3>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="material-symbols-outlined text-primary text-[14px]">cleaning_services</span>
                      <p className="text-xs text-text-muted truncate">Limpieza General</p>
                    </div>
                  </div>

                  {/* Card: Pending */}
                  <div className="absolute top-[196px] left-2 right-2 h-[88px] bg-blue-50 border-l-4 border-blue-500 rounded-lg shadow-card p-3 cursor-pointer hover:shadow-md transition-all z-10">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-bold text-blue-700 bg-white/60 px-2 py-0.5 rounded-md backdrop-blur-sm">10:00 - 11:00</span>
                    </div>
                    <h3 className="font-bold text-text-main text-sm truncate">Juan Silva</h3>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="material-symbols-outlined text-blue-500 text-[14px]">dentistry</span>
                      <p className="text-xs text-text-muted truncate">Extracción Muela</p>
                    </div>
                  </div>
                </div>

                {/* Column 2 Events (Chair 2) */}
                <div className="flex-1 relative border-l border-slate-100 dark:border-slate-800">
                  {/* Card: In Progress */}
                  <div className="absolute top-[210px] left-2 right-2 h-[130px] bg-purple-50 border-l-4 border-purple-500 rounded-lg shadow-soft p-3 cursor-pointer hover:shadow-md transition-all z-10 ring-2 ring-purple-100">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-bold text-purple-700 bg-white/60 px-2 py-0.5 rounded-md backdrop-blur-sm animate-pulse">En curso • 10:15 - 11:45</span>
                    </div>
                    <h3 className="font-bold text-text-main text-sm truncate">Carlos Ruiz</h3>
                    <div className="flex items-center gap-1 mt-1 mb-2">
                      <span className="material-symbols-outlined text-purple-500 text-[14px]">medical_services</span>
                      <p className="text-xs text-text-muted truncate">Endodoncia</p>
                    </div>
                    <div className="flex items-center gap-2 mt-2 pt-2 border-t border-purple-200/50">
                      <img className="size-6 rounded-full object-cover" alt="Patient thumbnail" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMmjapjNxhe9wegfZkBQtjzkCrzjrkV4-P7uRPVeKyJU_zJIU1xsR0SO5GjL5kNTsHxbMCrsgy_Zg31hZLUmGi0armLHW1QD26nUd1GKjKu4BerxLre8OiWXuY9zNL0RtsOTAukBgI5zgQw3gkDHUenBw3l53Ivmgfo-nmO8rcZvVXiTvdg_pPoChhDGXNgq8nIcTQZabcHn4GNC56Xyf1J4GNOhiBBQvuFCVs77q5bBLrFHF0N04TzJc74KvsY0UMUz9Iuwtnyhv2" />
                      <span className="text-[10px] text-purple-700 font-medium">Primera vez</span>
                    </div>
                  </div>
                </div>

                {/* Column 3 Events (Chair 3) */}
                <div className="flex-1 relative border-l border-slate-100 dark:border-slate-800">
                  {/* Card: Cancelled */}
                  <div className="absolute top-[100px] left-2 right-2 h-[44px] bg-slate-100 dark:bg-slate-700 border-l-4 border-slate-400 rounded-lg opacity-70 p-2 cursor-pointer hover:opacity-100 transition-all z-10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-500 dark:text-slate-300 text-sm line-through decoration-slate-400">Pedro Pascal</h3>
                      <span className="text-[10px] bg-slate-200 dark:bg-slate-600 text-slate-500 dark:text-slate-300 px-1 rounded">Cancelado</span>
                    </div>
                  </div>

                  {/* Card: Confirmed short */}
                  <div className="absolute top-[484px] left-2 right-2 h-[44px] bg-accent-mint border-l-4 border-primary rounded-lg shadow-card p-2 cursor-pointer hover:shadow-md transition-all z-10 flex flex-col justify-center">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-text-main text-sm truncate">Sofia Vergara</h3>
                      <span className="text-xs text-primary font-medium">13:00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Right Drawer Preview (Simulated) */}
      <aside className="w-[360px] bg-surface dark:bg-[#1e293b] border-l border-slate-200 dark:border-slate-800 shadow-2xl z-30 hidden xl:flex flex-col animate-in slide-in-from-right duration-300 shrink-0">
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
          <h3 className="font-bold text-text-main dark:text-white">Detalle de Cita</h3>
          <button className="text-text-muted hover:text-text-main">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {/* Patient Mini Profile */}
          <div className="flex gap-4 items-start">
            <img className="size-14 rounded-full object-cover border border-slate-200 shadow-sm" alt="Patient portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8dehBdDCi5SMHcM6pk2R05QfkhX1DbQchRVbPUAGBYOn1U_uBNWqJB-AJ-MNapS73h37zxYqUQss_uijOFCnqSWDukzK2OyW8mY6Tev7NJYHlzCuGv911LxHLfennwRf18bGho0UW5iFjNedCjojuKXkW5n4dySUwGnoDP3esCJy9txK6wpSAryPLca1vWIDFrtXdjrThcX_2fynLVT_gc6LAoGsTcPJ2bUj6EGrAtxIsKNs5JE0cAjwdV7kVn1C8dbHLlGQPar7K" />
            <div>
              <h2 className="text-lg font-bold text-text-main dark:text-white">Juan Silva</h2>
              <p className="text-sm text-text-muted">32 Años • Masc. • <span className="text-primary font-medium">Paciente frecuente</span></p>

              <div className="flex gap-2 mt-2">
                <button className="size-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-text-muted transition-colors">
                  <span className="material-symbols-outlined text-[18px]">call</span>
                </button>
                <button className="size-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-text-muted transition-colors">
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                </button>
                <button className="px-3 h-8 rounded-full bg-blue-50 text-blue-700 text-xs font-bold flex items-center hover:bg-blue-100 transition-colors">
                  Ver Perfil
                </button>
              </div>
            </div>
          </div>

          {/* Status Card */}
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-white flex items-center justify-center text-blue-600 shadow-sm">
                <span className="material-symbols-outlined">event_available</span>
              </div>
              <div>
                <p className="text-xs font-bold text-blue-800 uppercase tracking-wide">Estado</p>
                <p className="font-bold text-blue-900">Confirmada</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-blue-700">Hoy</p>
              <p className="text-lg font-bold text-blue-900">10:00</p>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1 block">Procedimiento</label>
              <div className="flex items-center gap-2 p-3 border border-slate-200 rounded-lg bg-slate-50 dark:bg-slate-800 dark:border-slate-700">
                <span className="material-symbols-outlined text-text-muted">dentistry</span>
                <span className="text-sm font-medium">Extracción Muela (48)</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1 block">Notas Previas</label>
              <p className="text-sm text-text-main bg-white border border-slate-200 rounded-lg p-3 leading-relaxed dark:bg-[#1e293b] dark:border-slate-700">
                Paciente reporta sensibilidad leve en la zona inferior derecha. Se requiere radiografía previa.
              </p>
            </div>

            <div>
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1 block">Alertas Médicas</label>
              <div className="flex gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-50 text-red-700 border border-red-100 text-xs font-bold">
                  <span className="material-symbols-outlined text-[14px]">warning</span> Alergia: Penicilina
                </span>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-700 grid grid-cols-2 gap-3">
            <button className="h-12 rounded-xl border border-slate-200 text-text-main font-bold text-sm hover:bg-slate-50 transition-colors">
              Reprogramar
            </button>
            <button className="h-12 rounded-xl bg-primary text-white font-bold text-sm shadow-lg shadow-primary/20 hover:bg-primary-hover transition-colors">
              Comenzar Cita
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
