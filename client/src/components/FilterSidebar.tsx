import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { X, Filter } from "lucide-react";

interface FilterSidebarProps {
  filters: {
    search: string;
    brandId: string;
    categoryId: string;
    season: string;
    size: string;
    minPrice: string;
    maxPrice: string;
    distributionCenterId: string;
    sortBy: string;
  };
  brands: Array<{ id: string; name: string }>;
  categories: Array<{ id: string; name: string }>;
  distributionCenters: Array<{ id: string; name: string; city: string; state: string }>;
  onFilterChange: (key: string, value: string) => void;
  onClearFilters: () => void;
}

export default function FilterSidebar({
  filters,
  brands,
  categories,
  distributionCenters,
  onFilterChange,
  onClearFilters,
}: FilterSidebarProps) {
  const commonSizes = [
    "185/65R15", "195/65R15", "205/55R16", "215/60R16", "225/60R16",
    "235/60R16", "215/65R17", "225/65R17", "235/65R17", "245/65R17",
    "225/60R18", "235/60R18", "245/60R18", "255/60R18",
  ];

  const seasons = [
    { value: "summer", label: "Verano" },
    { value: "winter", label: "Invierno" },
    { value: "all-season", label: "Todo Tiempo" },
  ];

  const activeFiltersCount = Object.values(filters).filter(value => value && value !== "newest").length;

  return (
    <Card className="sticky top-24">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <Filter className="h-5 w-5 mr-2" />
            Filtros
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="ml-2">
                {activeFiltersCount}
              </Badge>
            )}
          </div>
          {activeFiltersCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Distribution Center Filter */}
        <div>
          <Label className="text-sm font-medium text-gray-900 mb-3 block">
            Centro de Distribución
          </Label>
          <Select value={filters.distributionCenterId} onValueChange={(value) => onFilterChange("distributionCenterId", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Todos los CEDIS" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Todos los CEDIS</SelectItem>
              {distributionCenters.map((center) => (
                <SelectItem key={center.id} value={center.id}>
                  {center.name} - {center.city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Brand Filter */}
        <div>
          <Label className="text-sm font-medium text-gray-900 mb-3 block">
            Marca
          </Label>
          <Select value={filters.brandId} onValueChange={(value) => onFilterChange("brandId", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Todas las marcas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Todas las marcas</SelectItem>
              {brands.map((brand) => (
                <SelectItem key={brand.id} value={brand.id}>
                  {brand.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Category Filter */}
        <div>
          <Label className="text-sm font-medium text-gray-900 mb-3 block">
            Categoría
          </Label>
          <Select value={filters.categoryId} onValueChange={(value) => onFilterChange("categoryId", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Todas las categorías" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Todas las categorías</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Season Filter */}
        <div>
          <Label className="text-sm font-medium text-gray-900 mb-3 block">
            Temporada
          </Label>
          <Select value={filters.season} onValueChange={(value) => onFilterChange("season", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Todas las temporadas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Todas las temporadas</SelectItem>
              {seasons.map((season) => (
                <SelectItem key={season.value} value={season.value}>
                  {season.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Size Filter */}
        <div>
          <Label className="text-sm font-medium text-gray-900 mb-3 block">
            Medida
          </Label>
          <Select value={filters.size} onValueChange={(value) => onFilterChange("size", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Todas las medidas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Todas las medidas</SelectItem>
              {commonSizes.map((size) => (
                <SelectItem key={size} value={size}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Price Range Filter */}
        <div>
          <Label className="text-sm font-medium text-gray-900 mb-3 block">
            Rango de Precio
          </Label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-xs text-gray-500">Desde</Label>
              <Input
                type="number"
                placeholder="$0"
                value={filters.minPrice}
                onChange={(e) => onFilterChange("minPrice", e.target.value)}
                className="text-sm"
              />
            </div>
            <div>
              <Label className="text-xs text-gray-500">Hasta</Label>
              <Input
                type="number"
                placeholder="$10,000"
                value={filters.maxPrice}
                onChange={(e) => onFilterChange("maxPrice", e.target.value)}
                className="text-sm"
              />
            </div>
          </div>
        </div>

        {/* Quick Price Filters */}
        <div>
          <Label className="text-sm font-medium text-gray-900 mb-3 block">
            Filtros Rápidos
          </Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="budget"
                checked={filters.maxPrice === "1000"}
                onCheckedChange={(checked) => {
                  if (checked) {
                    onFilterChange("minPrice", "");
                    onFilterChange("maxPrice", "1000");
                  } else {
                    onFilterChange("maxPrice", "");
                  }
                }}
              />
              <Label htmlFor="budget" className="text-sm text-gray-700">
                Hasta $1,000
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="mid-range"
                checked={filters.minPrice === "1000" && filters.maxPrice === "3000"}
                onCheckedChange={(checked) => {
                  if (checked) {
                    onFilterChange("minPrice", "1000");
                    onFilterChange("maxPrice", "3000");
                  } else {
                    onFilterChange("minPrice", "");
                    onFilterChange("maxPrice", "");
                  }
                }}
              />
              <Label htmlFor="mid-range" className="text-sm text-gray-700">
                $1,000 - $3,000
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="premium"
                checked={filters.minPrice === "3000"}
                onCheckedChange={(checked) => {
                  if (checked) {
                    onFilterChange("minPrice", "3000");
                    onFilterChange("maxPrice", "");
                  } else {
                    onFilterChange("minPrice", "");
                  }
                }}
              />
              <Label htmlFor="premium" className="text-sm text-gray-700">
                Más de $3,000
              </Label>
            </div>
          </div>
        </div>

        {/* Apply Filters Button */}
        <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
          Aplicar Filtros
        </Button>
      </CardContent>
    </Card>
  );
}
