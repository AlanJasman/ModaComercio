import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Car, MapPin, Package, ShoppingCart, TrendingUp, Star } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Acceso no autorizado",
        description: "Redirigiendo a inicio de sesión...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Car className="h-16 w-16 text-red-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bienvenido, {user?.firstName || user?.email || 'Usuario'}
          </h1>
          <p className="text-gray-600">
            Accede a nuestro catálogo completo de llantas y gestiona tu inventario
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <Link href="/catalog">
              <CardContent className="p-6 text-center">
                <Car className="h-12 w-12 text-red-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-gray-900 mb-2">Ver Catálogo</h3>
                <p className="text-sm text-gray-600">Explora todas las llantas disponibles</p>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <CardContent className="p-6 text-center">
              <MapPin className="h-12 w-12 text-red-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-gray-900 mb-2">CEDIS</h3>
              <p className="text-sm text-gray-600">Consulta inventario por ubicación</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <CardContent className="p-6 text-center">
              <Package className="h-12 w-12 text-red-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-gray-900 mb-2">Mis Pedidos</h3>
              <p className="text-sm text-gray-600">Revisa el estado de tus órdenes</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <CardContent className="p-6 text-center">
              <ShoppingCart className="h-12 w-12 text-red-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-gray-900 mb-2">Carrito</h3>
              <p className="text-sm text-gray-600">Productos seleccionados</p>
            </CardContent>
          </Card>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Productos Disponibles</CardTitle>
              <Package className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2,847</div>
              <p className="text-xs text-gray-600">
                +20% desde el mes pasado
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">CEDIS Activos</CardTitle>
              <MapPin className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-gray-600">
                Centros de distribución
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Órdenes del Mes</CardTitle>
              <TrendingUp className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">574</div>
              <p className="text-xs text-gray-600">
                +12% vs mes anterior
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Featured Categories */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Star className="h-5 w-5 text-red-600 mr-2" />
              Categorías Destacadas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                variant="outline" 
                className="h-20 flex flex-col items-center justify-center border-gray-300 hover:border-red-600 hover:text-red-600"
              >
                <Car className="h-6 w-6 mb-2" />
                Passenger
              </Button>
              <Button 
                variant="outline" 
                className="h-20 flex flex-col items-center justify-center border-gray-300 hover:border-red-600 hover:text-red-600"
              >
                <Car className="h-6 w-6 mb-2" />
                SUV/Truck
              </Button>
              <Button 
                variant="outline" 
                className="h-20 flex flex-col items-center justify-center border-gray-300 hover:border-red-600 hover:text-red-600"
              >
                <Car className="h-6 w-6 mb-2" />
                Performance
              </Button>
              <Button 
                variant="outline" 
                className="h-20 flex flex-col items-center justify-center border-gray-300 hover:border-red-600 hover:text-red-600"
              >
                <Car className="h-6 w-6 mb-2" />
                Winter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Access to Catalog */}
        <Card className="bg-gradient-to-r from-red-600 to-red-800 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">¿Listo para explorar?</h3>
            <p className="mb-6 opacity-90">
              Descubre nuestro catálogo completo con más de 2,800 llantas de las mejores marcas
            </p>
            <Link href="/catalog">
              <Button size="lg" variant="secondary" className="bg-white text-red-600 hover:bg-gray-100">
                Ver Catálogo Completo
              </Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
