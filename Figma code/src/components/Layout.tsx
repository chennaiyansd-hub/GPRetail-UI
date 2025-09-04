import { useState } from 'react';
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from './ui/sidebar';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { 
  LayoutDashboard, 
  Warehouse, 
  Users, 
  ShoppingCart, 
  CreditCard, 
  Store,
  UserCheck,
  BarChart3,
  Database,
  Settings,
  LogOut,
  Menu
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
  forceCollapsed?: boolean;
  hideHeader?: boolean;
}

const menuItems = [
  { id: 'dashboards', label: 'Dashboards', icon: LayoutDashboard },
  { id: 'warehouse', label: 'Warehouse', icon: Warehouse },
  { id: 'crm', label: 'CRM', icon: Users },
  { id: 'sales', label: 'Sales', icon: ShoppingCart },
  { id: 'finance', label: 'Finance', icon: CreditCard },
  { id: 'store', label: 'Store', icon: Store },
  { id: 'hr', label: 'HR', icon: UserCheck },
  { id: 'analytical', label: 'Analytical', icon: BarChart3 },
  { id: 'master', label: 'Master', icon: Database },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Layout({ children, currentPage, onPageChange, forceCollapsed, hideHeader }: LayoutProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  // When forceCollapsed is true, prevent expansion on hover
  const shouldExpand = forceCollapsed ? false : isHovered;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <div 
          className={`transition-all duration-300 ease-in-out ${shouldExpand ? 'w-64' : 'w-16'} flex-shrink-0`}
          onMouseEnter={() => !forceCollapsed && setIsHovered(true)}
          onMouseLeave={() => !forceCollapsed && setIsHovered(false)}
        >
          <div className="h-full bg-sidebar border-r border-sidebar-border flex flex-col">
            {/* Header */}
            <div className="border-b border-sidebar-border p-4 flex items-center justify-center min-h-[80px]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Warehouse className="w-4 h-4 text-primary-foreground" />
                </div>
                {shouldExpand && (
                  <div className="whitespace-nowrap">
                    <h2 className="font-semibold text-sidebar-foreground">GpRetail</h2>
                    <p className="text-xs text-sidebar-foreground/70">Textile Billing</p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Navigation Menu */}
            <div className="flex-1 flex flex-col justify-center p-2">
              <div className="space-y-2">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onPageChange(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group
                      ${currentPage === item.id 
                        ? 'bg-sidebar-primary text-sidebar-primary-foreground' 
                        : 'hover:bg-sidebar-accent text-sidebar-foreground hover:text-sidebar-accent-foreground'
                      }
                      ${shouldExpand ? 'justify-start' : 'justify-center'}
                    `}
                  >
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    {shouldExpand && (
                      <span className="whitespace-nowrap font-medium">
                        {item.label}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Footer */}
            <div className="border-t border-sidebar-border p-4">
              <div className="flex items-center gap-3">
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarFallback className="text-xs">GP</AvatarFallback>
                </Avatar>
                {shouldExpand && (
                  <>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate text-sidebar-foreground">Admin User</p>
                      <p className="text-xs text-sidebar-foreground/70 truncate">admin@gpretail.com</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-sidebar-foreground/70 hover:text-sidebar-foreground">
                      <LogOut className="w-4 h-4" />
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <main className="flex-1 flex flex-col">
          {!hideHeader && (
            <header className="border-b border-border bg-background p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <h1 className="font-semibold capitalize">{currentPage}</h1>
                  <p className="text-sm text-muted-foreground">Manage your textile business</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">Professional</Badge>
                <Badge variant="outline">Live</Badge>
              </div>
            </header>
          )}
          
          <div className={`flex-1 ${hideHeader ? '' : 'p-6'} bg-muted/20`}>
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}