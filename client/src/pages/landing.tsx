import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Car, MapPin, Shield, Truck } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-black">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-sm border-b border-red-600/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Car className="h-8 w-8 text-red-500" />
              <h1 className="text-2xl font-bold text-white">TireMax Pro</h1>
            </div>
            <Button 
              onClick={() => window.location.href = '/api/login'}
              className="bg-red-600 hover:bg-red-700 text-white border-0"
            >
              Iniciar Sesión
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Llantas Profesionales
              <span className="text-red-500"> Para Tu Vehículo</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Accede a nuestro catálogo completo de llantas premium con inventario en tiempo real 
              desde múltiples centros de distribución en todo el país.
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Button 
                size="lg"
                onClick={() => window.location.href = '/api/login'}
                className="bg-red-600 hover:bg-red-700 text-white border-0 px-8 py-3 text-lg"
              >
                Ver Catálogo
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white px-8 py-3 text-lg"
              >
                Conocer Más
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-black/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-white mb-4">
              Sistema Profesional de Inventario
            </h3>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Plataforma completa para gestión de inventario de llantas con múltiples ubicaciones
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-gray-800/50 border-gray-700 hover:border-red-600/50 transition-colors">
              <CardHeader>
                <Car className="h-12 w-12 text-red-500 mb-4" />
                <CardTitle className="text-white">Catálogo Completo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  Miles de llantas de las mejores marcas con especificaciones detalladas y filtros avanzados.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 hover:border-red-600/50 transition-colors">
              <CardHeader>
                <MapPin className="h-12 w-12 text-red-500 mb-4" />
                <CardTitle className="text-white">Múltiples CEDIS</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  Consulta inventario en tiempo real desde nuestros centros de distribución en todo el país.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 hover:border-red-600/50 transition-colors">
              <CardHeader>
                <Shield className="h-12 w-12 text-red-500 mb-4" />
                <CardTitle className="text-white">Acceso Seguro</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  Autenticación segura requerida para acceder al catálogo y realizar pedidos.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 hover:border-red-600/50 transition-colors">
              <CardHeader>
                <Truck className="h-12 w-12 text-red-500 mb-4" />
                <CardTitle className="text-white">Entrega Rápida</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  Sistema de distribución optimizado para entregas rápidas desde el CEDIS más cercano.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-white mb-6">
            ¿Listo para acceder al catálogo?
          </h3>
          <p className="text-lg text-gray-300 mb-8">
            Inicia sesión para ver nuestro inventario completo y realizar pedidos desde múltiples ubicaciones.
          </p>
          <Button 
            size="lg"
            onClick={() => window.location.href = '/api/login'}
            className="bg-red-600 hover:bg-red-700 text-white border-0 px-8 py-4 text-lg"
          >
            Acceder Ahora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-red-400">Acerca de</a></li>
                <li><a href="#" className="hover:text-red-400">Contacto</a></li>
                <li><a href="#" className="hover:text-red-400">Ubicaciones</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Productos</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-red-400">Llantas Passenger</a></li>
                <li><a href="#" className="hover:text-red-400">Llantas SUV</a></li>
                <li><a href="#" className="hover:text-red-400">Llantas Truck</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Soporte</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-red-400">Ayuda</a></li>
                <li><a href="#" className="hover:text-red-400">Garantía</a></li>
                <li><a href="#" className="hover:text-red-400">Devoluciones</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-red-400">Términos</a></li>
                <li><a href="#" className="hover:text-red-400">Privacidad</a></li>
                <li><a href="#" className="hover:text-red-400">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-sm text-gray-400">
              © 2024 TireMax Pro. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
