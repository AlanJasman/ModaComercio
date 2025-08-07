import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Header from "@/components/Header";
import FilterSidebar from "@/components/FilterSidebar";
import TireCard from "@/components/TireCard";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, SlidersHorizontal } from "lucide-react";

interface Filters {
  search: string;
  brandId: string;
  categoryId: string;
  season: string;
  size: string;
  minPrice: string;
  maxPrice: string;
  distributionCenterId: string;
  sortBy: string;
}

export default function Catalog() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    search: "",
    brandId: "",
    categoryId: "",
    season: "",
    size: "",
    minPrice: "",
    maxPrice: "",
    distributionCenterId: "",
    sortBy: "newest",
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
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
  }, [isAuthenticated, authLoading, toast]);

  // Fetch tires with filters
  const { data: tires, isLoading: tiresLoading, error } = useQuery({
    queryKey: ["/api/tires", filters],
    enabled: !!isAuthenticated,
    retry: false,
  });

  // Fetch brands for filter
  const { data: brands } = useQuery({
    queryKey: ["/api/brands"],
    enabled: !!isAuthenticated,
    retry: false,
  });

  // Fetch categories for filter
  const { data: categories } = useQuery({
    queryKey: ["/api/categories"],
    enabled: !!isAuthenticated,
    retry: false,
  });

  // Fetch distribution centers
  const { data: distributionCenters } = useQuery({
    queryKey: ["/api/distribution-centers"],
    enabled: !!isAuthenticated,
    retry: false,
  });

  // Handle unauthorized errors
  useEffect(() => {
    if (error && isUnauthorizedError(error)) {
      toast({
        title: "Sesión expirada",
        description: "Redirigiendo a inicio de sesión...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [error, toast]);

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      brandId: "",
      categoryId: "",
      season: "",
      size: "",
      minPrice: "",
      maxPrice: "",
      distributionCenterId: "",
      sortBy: "newest",
    });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-red-600 mx-auto mb-4"></div>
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
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="w-full mb-4"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              {showFilters ? "Ocultar Filtros" : "Mostrar Filtros"}
            </Button>
          </div>

          {/* Sidebar */}
          <div className={`lg:w-64 ${showFilters ? "block" : "hidden lg:block"}`}>
            <FilterSidebar
              filters={filters}
              brands={brands || []}
              categories={categories || []}
              distributionCenters={distributionCenters || []}
              onFilterChange={handleFilterChange}
              onClearFilters={clearFilters}
            />
          </div>

          {/* Main Content */}
          <main className="flex-1">
            {/* Search & Sort Header */}
            <Card className="mb-6">
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                  {/* Search */}
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Buscar llantas por modelo, marca..."
                      value={filters.search}
                      onChange={(e) => handleFilterChange("search", e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  {/* Results Count & Sort */}
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600">
                      {tires ? `${tires.length} resultados` : ""}
                    </span>
                    <Select value={filters.sortBy} onValueChange={(value) => handleFilterChange("sortBy", value)}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Ordenar por" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="newest">Más recientes</SelectItem>
                        <SelectItem value="price-low">Precio: menor a mayor</SelectItem>
                        <SelectItem value="price-high">Precio: mayor a menor</SelectItem>
                        <SelectItem value="name">Nombre A-Z</SelectItem>
                        <SelectItem value="brand">Marca A-Z</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Loading State */}
            {tiresLoading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <Skeleton className="w-full h-48" />
                    <CardContent className="p-4">
                      <Skeleton className="h-4 w-3/4 mb-2" />
                      <Skeleton className="h-4 w-1/2 mb-2" />
                      <Skeleton className="h-6 w-1/3" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Error State */}
            {error && !isUnauthorizedError(error) && (
              <Card>
                <CardContent className="p-8 text-center">
                  <p className="text-red-600 mb-4">Error al cargar las llantas</p>
                  <Button variant="outline" onClick={() => window.location.reload()}>
                    Reintentar
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Empty State */}
            {!tiresLoading && tires && tires.length === 0 && (
              <Card>
                <CardContent className="p-8 text-center">
                  <p className="text-gray-600 mb-4">No se encontraron llantas con los filtros seleccionados</p>
                  <Button variant="outline" onClick={clearFilters}>
                    Limpiar filtros
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Product Grid */}
            {!tiresLoading && tires && tires.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {tires.map((tire) => (
                  <TireCard key={tire.id} tire={tire} />
                ))}
              </div>
            )}

            {/* Pagination would go here */}
            {!tiresLoading && tires && tires.length > 0 && (
              <div className="flex items-center justify-center mt-8 space-x-2">
                <Button variant="outline" disabled>
                  Anterior
                </Button>
                <Button className="bg-red-600 hover:bg-red-700">1</Button>
                <Button variant="outline">2</Button>
                <Button variant="outline">3</Button>
                <span className="px-2 text-sm text-gray-500">...</span>
                <Button variant="outline">15</Button>
                <Button variant="outline">
                  Siguiente
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
