export default function InventarioPage() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark font-body text-text-main antialiased selection:bg-primary/20 selection:text-primary">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-slate-200 bg-surface dark:bg-surface-dark dark:border-slate-800 lg:flex z-20">
        <div className="flex h-20 items-center gap-3 px-6 border-b border-slate-100 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <span className="material-symbols-outlined text-[24px]">dentistry</span>
          </div>
          <div className="flex flex-col">
            <h1 className="font-heading text-lg font-bold text-text-main dark:text-white leading-tight">Sonrisa Feliz</h1>
            <p className="text-xs font-medium text-primary">Clínica Dental</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
          <a className="flex items-center gap-3 rounded-btn px-4 py-3 text-text-muted transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-slate-400 group" href="#">
            <span className="material-symbols-outlined text-[22px] group-hover:text-text-main">grid_view</span>
            <span className="font-medium group-hover:text-text-main">Inicio</span>
          </a>
          <a className="flex items-center gap-3 rounded-btn px-4 py-3 text-text-muted transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-slate-400 group" href="#">
            <span className="material-symbols-outlined text-[22px] group-hover:text-text-main">calendar_month</span>
            <span className="font-medium group-hover:text-text-main">Agenda</span>
          </a>
          <a className="flex items-center gap-3 rounded-btn px-4 py-3 text-text-muted transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-slate-400 group" href="#">
            <span className="material-symbols-outlined text-[22px] group-hover:text-text-main">groups</span>
            <span className="font-medium group-hover:text-text-main">Pacientes</span>
          </a>

          {/* Active State Example */}
          <div className="flex items-center gap-3 rounded-btn bg-accent px-4 py-3 text-primary dark:bg-primary/20 dark:text-primary relative">
            <div className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-primary"></div>
            <span className="material-symbols-outlined text-[22px] fill-current">inventory_2</span>
            <span className="font-bold">Inventario</span>
          </div>

          <a className="flex items-center gap-3 rounded-btn px-4 py-3 text-text-muted transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-slate-400 group" href="#">
            <span className="material-symbols-outlined text-[22px] group-hover:text-text-main">payments</span>
            <span className="font-medium group-hover:text-text-main">Finanzas</span>
          </a>

          <div className="my-4 border-t border-slate-100 dark:border-slate-800"></div>

          <a className="flex items-center gap-3 rounded-btn px-4 py-3 text-text-muted transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-slate-400 group" href="#">
            <span className="material-symbols-outlined text-[22px] group-hover:text-text-main">settings</span>
            <span className="font-medium group-hover:text-text-main">Configuración</span>
          </a>
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <button className="flex w-full items-center gap-3 rounded-btn px-4 py-3 text-text-muted transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400">
            <span className="material-symbols-outlined text-[22px]">logout</span>
            <span className="font-medium">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden bg-background-light dark:bg-background-dark relative">
        {/* Mobile Header */}
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-surface px-4 dark:bg-surface-dark dark:border-slate-800 lg:hidden">
          <div className="flex items-center gap-3">
            <button className="flex items-center justify-center rounded-lg p-2 text-text-muted hover:bg-slate-100 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined">menu</span>
            </button>
            <span className="font-heading text-lg font-bold text-primary">Sonrisa Feliz</span>
          </div>
          <div className="h-8 w-8 rounded-full bg-slate-200 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDVb0BtCUoXjsWIRCzmY9ye6Mkh0BuTwikqJmmKTfgN_NoXGLBRyNZeHalbmXzHo_7_qjZFC9BiOIXArYNYo1tLo_qo-lpCiL-0n4nauSGTRkZYAcy11XGw6N7o33mAGLI89SCVW9XreGARjg3WylcPPoiF0UkWeE_G92sS7N3MKEQie7XHD559GWFlTDRwvTrOp0KrkDOytw6fFVsAP7zptWWSRfWtGREPlytBN5k9lufH5iU9Y53suRyFYjGS0ji4jj5qGd80UATG')" }}></div>
        </header>

        {/* Desktop Header */}
        <header className="hidden h-20 items-center justify-between border-b border-slate-200 bg-surface/50 px-8 backdrop-blur-sm dark:bg-surface-dark/50 dark:border-slate-800 lg:flex z-10 sticky top-0">
          <div>
            <h2 className="font-heading text-2xl font-bold text-text-main dark:text-white">Inventario Clínico</h2>
            <p className="text-sm text-text-muted">Gestión de suministros y consumibles</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 rounded-full bg-white border border-slate-200 pl-4 pr-1 py-1 shadow-sm dark:bg-slate-800 dark:border-slate-700">
              <div className="flex flex-col items-end mr-2">
                <span className="text-xs font-bold text-text-main dark:text-white leading-none">Dr. Alejandro</span>
                <span className="text-[10px] text-primary font-medium leading-none mt-1">Odontólogo General</span>
              </div>
              <div className="h-9 w-9 rounded-full bg-slate-200 bg-cover bg-center ring-2 ring-white dark:ring-slate-700" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuArT2c21FqyJjUnp3d_K7RfqMc2F1I07VlCe02caA6OmEO3KgV5XjiZ4w9Et98GSrrmK-fO-HFlLhROfHhcMErcTDBALdKviZYCjQI87oJFBaLELSEOgd7I3Gwt3cf7tW_GygXCS0kIr4yS6mn3GcjDBzHiZz9SHesB7N1Y1AaeezaSotF9-NV8SMTiv91TjjY2hqYsjxKSpn2DfQS5SDv_c5gIUfMtEoIoN2dh8yPt9n6Ku7iW8l2Ya_c5aPMxHfsHKw72HVfPupGJ')" }}></div>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {/* Controls & KPI */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
              {/* Search */}
              <div className="relative w-full sm:max-w-xs">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-[20px]">search</span>
                <input className="h-11 w-full rounded-btn border border-slate-200 bg-surface pl-10 pr-4 text-sm text-text-main placeholder-text-muted focus:border-primary focus:ring-primary dark:bg-slate-800 dark:border-slate-700 dark:text-white shadow-sm" placeholder="Buscar producto, SKU..." type="text" />
              </div>

              {/* Filter Dropdown */}
              <div className="relative w-full sm:w-auto">
                <select className="h-11 w-full appearance-none rounded-btn border border-slate-200 bg-surface px-4 pr-10 text-sm font-medium text-text-main focus:border-primary focus:ring-primary dark:bg-slate-800 dark:border-slate-700 dark:text-white shadow-sm sm:w-48 cursor-pointer bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M5%207.5L10%2012.5L15%207.5%22%20stroke%3D%22%2364748B%22%20stroke-width%3D%221.66667%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_1rem_center]">
                  <option>Todas las Categorías</option>
                  <option>Consumibles</option>
                  <option>Instrumental</option>
                  <option>Higiene</option>
                  <option>Ortodoncia</option>
                </select>
              </div>
            </div>

            {/* Add Button */}
            <button className="flex items-center justify-center gap-2 rounded-btn bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover hover:shadow-primary/30 active:translate-y-0.5 w-full sm:w-auto">
              <span className="material-symbols-outlined text-[20px]">add</span>
              <span>Agregar Producto</span>
            </button>
          </div>

          {/* Inventory Table Card */}
          <div className="rounded-card bg-surface shadow-sm border border-slate-100 dark:bg-surface-dark dark:border-slate-800 overflow-hidden">
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/50">
                    <th className="whitespace-nowrap px-6 py-4 text-xs font-bold uppercase tracking-wider text-text-muted">Producto</th>
                    <th className="whitespace-nowrap px-6 py-4 text-xs font-bold uppercase tracking-wider text-text-muted">Categoría</th>
                    <th className="whitespace-nowrap px-6 py-4 text-xs font-bold uppercase tracking-wider text-text-muted">SKU</th>
                    <th className="whitespace-nowrap px-6 py-4 text-xs font-bold uppercase tracking-wider text-text-muted text-center">Stock</th>
                    <th className="whitespace-nowrap px-6 py-4 text-xs font-bold uppercase tracking-wider text-text-muted">Estado</th>
                    <th className="whitespace-nowrap px-6 py-4 text-xs font-bold uppercase tracking-wider text-text-muted">Última Actualización</th>
                    <th className="whitespace-nowrap px-6 py-4 text-xs font-bold uppercase tracking-wider text-text-muted text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {/* Row 1: Low Stock */}
                  <tr className="group transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                          <span className="material-symbols-outlined">masks</span>
                        </div>
                        <div>
                          <p className="font-heading font-semibold text-text-main dark:text-white">Mascarillas Quirúrgicas N95</p>
                          <p className="text-xs text-text-muted">Caja x 50 unidades</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-main dark:text-slate-300">Protección</td>
                    <td className="px-6 py-4 text-sm font-mono text-text-muted">PRO-001</td>
                    <td className="px-6 py-4 text-center text-sm font-bold text-text-main dark:text-white">12</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-bold text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
                        Bajo Stock
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-muted">Hoy, 09:30 AM</td>
                    <td className="px-6 py-4 text-right">
                      <button className="rounded-lg p-2 text-text-muted transition-colors hover:bg-slate-100 hover:text-text-main dark:hover:bg-slate-700">
                        <span className="material-symbols-outlined text-[20px]">more_vert</span>
                      </button>
                    </td>
                  </tr>

                  {/* Row 2: Available */}
                  <tr className="group transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400">
                          <span className="material-symbols-outlined">water_drop</span>
                        </div>
                        <div>
                          <p className="font-heading font-semibold text-text-main dark:text-white">Anestesia Local (Lidocaína)</p>
                          <p className="text-xs text-text-muted">Ampollas 20ml</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-main dark:text-slate-300">Farmacia</td>
                    <td className="px-6 py-4 text-sm font-mono text-text-muted">FAR-203</td>
                    <td className="px-6 py-4 text-center text-sm font-bold text-text-main dark:text-white">45</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-800 dark:bg-green-900/30 dark:text-green-300">
                        Disponible
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-muted">12 Oct, 2023</td>
                    <td className="px-6 py-4 text-right">
                      <button className="rounded-lg p-2 text-text-muted transition-colors hover:bg-slate-100 hover:text-text-main dark:hover:bg-slate-700">
                        <span className="material-symbols-outlined text-[20px]">more_vert</span>
                      </button>
                    </td>
                  </tr>

                  {/* Row 3: Critical */}
                  <tr className="group transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400">
                          <span className="material-symbols-outlined">clean_hands</span>
                        </div>
                        <div>
                          <p className="font-heading font-semibold text-text-main dark:text-white">Guantes de Nitrilo (M)</p>
                          <p className="text-xs text-text-muted">Caja x 100 unidades</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-main dark:text-slate-300">Consumibles</td>
                    <td className="px-6 py-4 text-sm font-mono text-text-muted">CON-055</td>
                    <td className="px-6 py-4 text-center text-sm font-bold text-text-main dark:text-white">0</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-800 dark:bg-red-900/30 dark:text-red-300">
                        Agotado
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-muted">Ayer, 14:20 PM</td>
                    <td className="px-6 py-4 text-right">
                      <button className="rounded-lg p-2 text-text-muted transition-colors hover:bg-slate-100 hover:text-text-main dark:hover:bg-slate-700">
                        <span className="material-symbols-outlined text-[20px]">more_vert</span>
                      </button>
                    </td>
                  </tr>

                  {/* Row 4: Available */}
                  <tr className="group transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400">
                          <span className="material-symbols-outlined">dentistry</span>
                        </div>
                        <div>
                          <p className="font-heading font-semibold text-text-main dark:text-white">Resina Compuesta A2</p>
                          <p className="text-xs text-text-muted">Jeringa 4g</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-main dark:text-slate-300">Restauración</td>
                    <td className="px-6 py-4 text-sm font-mono text-text-muted">RES-102</td>
                    <td className="px-6 py-4 text-center text-sm font-bold text-text-main dark:text-white">8</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-800 dark:bg-green-900/30 dark:text-green-300">
                        Disponible
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-muted">10 Oct, 2023</td>
                    <td className="px-6 py-4 text-right">
                      <button className="rounded-lg p-2 text-text-muted transition-colors hover:bg-slate-100 hover:text-text-main dark:hover:bg-slate-700">
                        <span className="material-symbols-outlined text-[20px]">more_vert</span>
                      </button>
                    </td>
                  </tr>

                  {/* Row 5: Available */}
                  <tr className="group transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400">
                          <span className="material-symbols-outlined">cleaning_services</span>
                        </div>
                        <div>
                          <p className="font-heading font-semibold text-text-main dark:text-white">Esterilizador Líquido</p>
                          <p className="text-xs text-text-muted">Galón 5L</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-main dark:text-slate-300">Higiene</td>
                    <td className="px-6 py-4 text-sm font-mono text-text-muted">HIG-099</td>
                    <td className="px-6 py-4 text-center text-sm font-bold text-text-main dark:text-white">3</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-800 dark:bg-green-900/30 dark:text-green-300">
                        Disponible
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-muted">05 Oct, 2023</td>
                    <td className="px-6 py-4 text-right">
                      <button className="rounded-lg p-2 text-text-muted transition-colors hover:bg-slate-100 hover:text-text-main dark:hover:bg-slate-700">
                        <span className="material-symbols-outlined text-[20px]">more_vert</span>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="block md:hidden">
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {/* Card 1 */}
                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                        <span className="material-symbols-outlined">masks</span>
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-text-main dark:text-white">Mascarillas N95</p>
                        <p className="text-xs text-text-muted">SKU: PRO-001</p>
                      </div>
                    </div>
                    <button className="p-1 text-text-muted">
                      <span className="material-symbols-outlined text-[20px]">more_vert</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex flex-col">
                      <span className="text-xs uppercase text-text-muted font-bold">Categoría</span>
                      <span className="text-text-main dark:text-slate-300">Protección</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-xs uppercase text-text-muted font-bold">Stock</span>
                      <span className="font-bold text-text-main dark:text-white">12</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-bold text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
                      Bajo Stock
                    </span>
                    <span className="text-xs text-text-muted">Hoy, 09:30 AM</span>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400">
                        <span className="material-symbols-outlined">water_drop</span>
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-text-main dark:text-white">Anestesia Local</p>
                        <p className="text-xs text-text-muted">SKU: FAR-203</p>
                      </div>
                    </div>
                    <button className="p-1 text-text-muted">
                      <span className="material-symbols-outlined text-[20px]">more_vert</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex flex-col">
                      <span className="text-xs uppercase text-text-muted font-bold">Categoría</span>
                      <span className="text-text-main dark:text-slate-300">Farmacia</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-xs uppercase text-text-muted font-bold">Stock</span>
                      <span className="font-bold text-text-main dark:text-white">45</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-800 dark:bg-green-900/30 dark:text-green-300">
                      Disponible
                    </span>
                    <span className="text-xs text-text-muted">12 Oct, 2023</span>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400">
                        <span className="material-symbols-outlined">clean_hands</span>
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-text-main dark:text-white">Guantes Nitrilo</p>
                        <p className="text-xs text-text-muted">SKU: CON-055</p>
                      </div>
                    </div>
                    <button className="p-1 text-text-muted">
                      <span className="material-symbols-outlined text-[20px]">more_vert</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex flex-col">
                      <span className="text-xs uppercase text-text-muted font-bold">Categoría</span>
                      <span className="text-text-main dark:text-slate-300">Consumibles</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-xs uppercase text-text-muted font-bold">Stock</span>
                      <span className="font-bold text-text-main dark:text-white">0</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-800 dark:bg-red-900/30 dark:text-red-300">
                      Agotado
                    </span>
                    <span className="text-xs text-text-muted">Ayer, 14:20 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between border-t border-slate-100 bg-surface px-6 py-4 dark:border-slate-800 dark:bg-surface-dark">
              <div className="hidden text-sm text-text-muted sm:block">
                Mostrando <span className="font-bold text-text-main dark:text-white">1</span> a <span className="font-bold text-text-main dark:text-white">5</span> de <span className="font-bold text-text-main dark:text-white">48</span> resultados
              </div>
              <div className="flex flex-1 justify-between gap-2 sm:justify-end">
                <button className="inline-flex items-center justify-center rounded-btn border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-text-main shadow-sm hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700">
                  <span className="material-symbols-outlined mr-1 text-[18px]">chevron_left</span> Anterior
                </button>
                <button className="inline-flex items-center justify-center rounded-btn border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-text-main shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700">
                  Siguiente <span className="material-symbols-outlined ml-1 text-[18px]">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
