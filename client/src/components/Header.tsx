import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Car, User, Package, LogOut, Home } from "lucide-react";
import { Link } from "wouter";

export default function Header() {
  const { user } = useAuth();

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <Car className="h-8 w-8 text-red-600" />
            <h1 className="text-2xl font-bold text-gray-900">TireMax Pro</h1>
          </Link>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <span className="hidden md:inline text-sm text-gray-600">
              Hola, {user?.firstName || user?.email || 'Usuario'}
            </span>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user?.profileImageUrl || ""} alt={user?.firstName || "Usuario"} />
                    <AvatarFallback className="bg-red-600 text-white">
                      {user?.firstName?.charAt(0) || user?.email?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">{user?.firstName || "Usuario"}</p>
                    <p className="w-[200px] truncate text-sm text-gray-600">
                      {user?.email}
                    </p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/" className="flex items-center">
                    <Home className="mr-2 h-4 w-4" />
                    Inicio
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/catalog" className="flex items-center">
                    <Car className="mr-2 h-4 w-4" />
                    Catálogo
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Package className="mr-2 h-4 w-4" />
                  Mis Pedidos
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  Perfil
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  Cerrar Sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-8 py-2 overflow-x-auto border-t border-gray-100">
          <Link href="/" className="text-gray-600 hover:text-red-600 pb-2 whitespace-nowrap transition-colors">
            Inicio
          </Link>
          <Link href="/catalog" className="text-red-600 font-semibold border-b-2 border-red-600 pb-2 whitespace-nowrap">
            Catálogo Completo
          </Link>
          <button className="text-gray-600 hover:text-red-600 pb-2 whitespace-nowrap transition-colors">
            Passenger
          </button>
          <button className="text-gray-600 hover:text-red-600 pb-2 whitespace-nowrap transition-colors">
            SUV/Truck
          </button>
          <button className="text-gray-600 hover:text-red-600 pb-2 whitespace-nowrap transition-colors">
            Performance
          </button>
          <button className="text-gray-600 hover:text-red-600 pb-2 whitespace-nowrap transition-colors">
            Winter
          </button>
          <button className="text-gray-600 hover:text-red-600 pb-2 whitespace-nowrap transition-colors">
            Marcas
          </button>
        </div>
      </div>
    </header>
  );
}
