import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Mail, Users, Calendar, Settings, Menu, X, LogOut, ChevronLeft, ChevronRight, BookOpen, HeartPulse, CreditCard } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

export function Layout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const navItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/comunicados', label: 'Comunicados', icon: Mail },
    { href: '/seguimiento', label: 'Académico', icon: BookOpen }, // Nuevo
    { href: '/observador', label: 'Observador', icon: HeartPulse }, // Nuevo
    { href: '/financiero', label: 'Financiero', icon: CreditCard }, // Nuevo
    { href: '/directorio', label: 'Directorio', icon: Users },
    { href: '/calendario', label: 'Calendario', icon: Calendar },
    { href: '/configuracion', label: 'Configuración', icon: Settings },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 bg-card border-r shadow-xl md:shadow-none transition-all duration-300 ease-in-out flex flex-col",
          mobileMenuOpen ? "translate-x-0 w-72" : "-translate-x-full w-72",
          "md:translate-x-0 md:static md:h-screen",
          isCollapsed ? "md:w-20" : "md:w-72"
        )}
      >
        {/* Sidebar Header with Toggle */}
        <div className={cn(
          "h-20 flex items-center border-b bg-primary/5 transition-all duration-300 relative",
          isCollapsed ? "justify-center px-0" : "justify-between px-6"
        )}>
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="h-8 w-8 min-w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl shadow-sm">
                C
              </div>
              <div className={cn("transition-all duration-300", isCollapsed ? "opacity-0 w-0 hidden" : "opacity-100")}>
                <h1 className="text-lg font-bold text-foreground tracking-tight leading-none">Conectate</h1>
                <span className="text-xs text-muted-foreground whitespace-nowrap">Plataforma Escolar</span>
              </div>
            </div>

            {/* Desktop Collapse Toggle (Top) */}
            <Button 
              variant="ghost" 
              size="icon" 
              className={cn(
                "hidden md:flex h-8 w-8 text-muted-foreground hover:bg-background shadow-none border-none",
                isCollapsed && "mt-0"
              )}
              onClick={() => setIsCollapsed(!isCollapsed)}
            >
              {isCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            </Button>

            {/* Mobile Close Button */}
            <Button variant="ghost" size="icon" className="md:hidden text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-2 overflow-y-auto overflow-x-hidden">
          <div className={cn(
            "text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider transition-all duration-300",
             isCollapsed ? "text-center opacity-0 h-0" : "px-4 opacity-100"
          )}>
            Menú Principal
          </div>
          
          {navItems.map((item) => {
             const Icon = item.icon;
             const isActive = location.pathname === item.href;
             return (
               <Link key={item.href} to={item.href} onClick={handleNavClick} title={isCollapsed ? item.label : undefined}>
                 <Button
                   variant={isActive ? "secondary" : "ghost"}
                   className={cn(
                     "w-full h-12 transition-all duration-300",
                     isCollapsed ? "justify-center px-2" : "justify-start gap-3 px-4",
                     isActive && "bg-primary/10 text-primary font-medium shadow-sm"
                   )}
                 >
                   <Icon className={cn("h-5 w-5 shrink-0", isActive ? "text-primary" : "text-muted-foreground")} />
                   <span className={cn(
                     "transition-all duration-300 whitespace-nowrap overflow-hidden",
                     isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"
                   )}>
                     {item.label}
                   </span>
                 </Button>
               </Link>
             )
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t bg-muted/30">
           <Button 
            variant="outline" 
            className={cn(
              "w-full text-red-600 hover:text-red-700 hover:bg-red-50 border-red-100 transition-all duration-300",
              isCollapsed ? "justify-center px-2" : "justify-start gap-3"
            )}
            title="Cerrar Sesión"
           >
            <LogOut className="h-4 w-4 shrink-0" />
            <span className={cn(
                 "transition-all duration-300 whitespace-nowrap overflow-hidden",
                 isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"
            )}>
              Cerrar Sesión
            </span>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden transition-all duration-300">
        <header className="h-16 border-b bg-card/80 backdrop-blur-sm sticky top-0 z-30 flex items-center px-4 md:px-8 justify-between">
           <div className="flex items-center gap-4">
             <Button variant="ghost" size="icon" className="md:hidden -ml-2" onClick={() => setMobileMenuOpen(true)}>
               <Menu className="h-6 w-6" />
             </Button>
             <h2 className="text-lg font-semibold md:hidden">
               {navItems.find(i => i.href === location.pathname)?.label || 'Conectate'}
             </h2>
           </div>

           <div className="flex items-center gap-4">
             <div className="flex flex-col items-end hidden md:flex">
               <span className="text-sm font-medium">Administrador Principal</span>
               <span className="text-xs text-muted-foreground">Sede Central</span>
             </div>
             <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-md ring-2 ring-background cursor-pointer hover:opacity-90 transition-opacity">
               AD
             </div>
           </div>
        </header>
        
        <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-muted/30">
          <div className="max-w-6xl mx-auto space-y-8 pb-10">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
