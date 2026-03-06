export default function LoginPage() {
  return (
    <div className="flex flex-col md:flex-row h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark font-body antialiased text-text-main">
      {/* Left Section: Login Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-6 relative z-10 bg-white md:bg-transparent dark:bg-transparent">
        {/* Mobile Logo (Visible only on small screens) */}
        <div className="md:hidden mb-8 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-4xl">dentistry</span>
          <span className="font-display font-bold text-2xl text-primary">Sonrisa Feliz</span>
        </div>

        {/* Login Card */}
        <div className="w-full max-w-[384px] bg-white dark:bg-surface-dark rounded-2xl shadow-card p-8 md:p-10 border border-slate-100 dark:border-slate-800">
          {/* Desktop Logo (Inside card) */}
          <div className="flex flex-col items-center mb-8">
            <div className="h-12 w-12 bg-accent dark:bg-primary/20 rounded-xl flex items-center justify-center mb-4 text-primary">
              <span className="material-symbols-outlined text-3xl">dentistry</span>
            </div>
            <h1 className="font-display font-bold text-2xl text-text-main dark:text-white text-center">Bienvenido</h1>
            <p className="text-text-muted text-sm text-center mt-1">Acceso exclusivo para personal clínico</p>
          </div>

          {/* Form */}
          <form action="#" className="space-y-5">
            {/* Email Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-text-muted pl-1" htmlFor="email">Correo Electrónico</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-text-muted text-[20px]">mail</span>
                </div>
                <input
                  className="block w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 pl-10 pr-3 py-3 text-sm text-text-main dark:text-white placeholder-text-muted/70 focus:border-primary focus:ring-primary focus:bg-white dark:focus:bg-slate-900 transition-colors shadow-sm"
                  id="email"
                  placeholder="nombre@clinica.com"
                  required
                  type="email"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-text-muted pl-1" htmlFor="password">Contraseña</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-text-muted text-[20px]">lock</span>
                </div>
                <input
                  className="block w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 pl-10 pr-10 py-3 text-sm text-text-main dark:text-white placeholder-text-muted/70 focus:border-primary focus:ring-primary focus:bg-white dark:focus:bg-slate-900 transition-colors shadow-sm"
                  id="password"
                  placeholder="••••••••"
                  required
                  type="password"
                />
                <button className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-text-main dark:hover:text-white transition-colors" type="button">
                  <span className="material-symbols-outlined text-[20px]">visibility_off</span>
                </button>
              </div>
            </div>

            {/* Remember / Forgot Password */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center">
                <input className="h-4 w-4 text-primary focus:ring-primary border-gray-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800" id="remember-me" name="remember-me" type="checkbox" />
                <label className="ml-2 block text-sm text-text-muted" htmlFor="remember-me">Recordarme</label>
              </div>
              <div className="text-sm">
                <a className="font-medium text-primary hover:text-primary-hover transition-colors" href="#">¿Olvidaste tu contraseña?</a>
              </div>
            </div>

            {/* Submit Button */}
            <button className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-display font-semibold text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all transform active:scale-[0.98]" type="submit">
              Iniciar Sesión
              <span className="material-symbols-outlined text-lg">login</span>
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-xs text-text-muted">
              ¿Necesitas ayuda? <a className="text-primary font-medium hover:underline" href="#">Contactar soporte técnico</a>
            </p>
          </div>
        </div>

        {/* Footer Info */}
        <div className="absolute bottom-6 text-center text-xs text-text-muted/60 hidden md:block">
          © 2024 Confianza Suave. Sistema de Gestión Clínica v2.1.0
        </div>
      </div>

      {/* Right Section: Decorative Pattern */}
      <div className="hidden md:flex md:w-1/2 bg-primary relative overflow-hidden items-center justify-center">
        {/* Abstract Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.1) 2px, transparent 2px)", backgroundSize: "24px 24px" }}
        />
        {/* Large Gradient Blob for depth */}
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-accent rounded-full blur-3xl opacity-20 mix-blend-overlay"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#064E54] rounded-full blur-3xl opacity-40"></div>

        {/* Content on right side */}
        <div className="relative z-10 max-w-md px-12 text-white">
          <div className="mb-6 h-16 w-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20 shadow-xl">
            <span className="material-symbols-outlined text-4xl text-white">medical_services</span>
          </div>
          <h2 className="font-display font-bold text-3xl mb-4 leading-tight">Gestión clínica simplificada, atención humana garantizada.</h2>
          <p className="text-white/80 font-light text-lg mb-8 leading-relaxed">
            Optimiza el flujo de tu clínica y dedica más tiempo a lo que realmente importa: la sonrisa de tus pacientes.
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              <span className="material-symbols-outlined text-sm">security</span>
              <span className="text-sm font-medium">Datos Seguros</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              <span className="material-symbols-outlined text-sm">schedule</span>
              <span className="text-sm font-medium">Agenda Inteligente</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              <span className="material-symbols-outlined text-sm">inventory_2</span>
              <span className="text-sm font-medium">Inventario en Tiempo Real</span>
            </div>
          </div>
        </div>

        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 z-0 opacity-10 mix-blend-multiply bg-cover bg-center"
          data-alt="Abstract view of a clean modern dental clinic interior with teal accents"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCcujYpcqBTpiwKGa35ozQD-Hvnrzv8Lax_G_BXthYdVme4qdgTKUahJ2jX0rL0xLQyhlBQVihh2hw9w1x4ui3msPzmlgDt2tFWaCLBm7WrDvdrC89IGT96Eci8AvQNGJ-RFmcNTLs00-isuVPiB4ei3of3P1PoZmRZpWVnj3uo2AE_LTHG3Ycd2kqWgjYBPCLhyezVs_zA4Haf7mQZjlqKiWx5v4sNGoQiwSAd0aDMNhGZCX63fWyhb4Q3YgpRfL9ScGd40q697cHf')" }}
        />
      </div>
    </div>
  );
}
