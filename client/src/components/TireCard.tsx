import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Car, Star, MapPin, Truck } from "lucide-react";

interface TireCardProps {
  tire: {
    id: string;
    name: string;
    size: string;
    season: string;
    tireType: string;
    price: string;
    description?: string;
    features?: string[];
    imageUrl?: string;
    brand: {
      id: string;
      name: string;
      logoUrl?: string;
    };
    category: {
      id: string;
      name: string;
    };
    inventory?: Array<{
      quantity: number;
      distributionCenterId: string;
    }>;
  };
}

export default function TireCard({ tire }: TireCardProps) {
  const formatPrice = (price: string) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(parseFloat(price));
  };

  const getSeasonColor = (season: string) => {
    switch (season) {
      case 'summer':
        return 'bg-yellow-100 text-yellow-800';
      case 'winter':
        return 'bg-blue-100 text-blue-800';
      case 'all-season':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeasonLabel = (season: string) => {
    switch (season) {
      case 'summer':
        return 'Verano';
      case 'winter':
        return 'Invierno';
      case 'all-season':
        return 'Todo Tiempo';
      default:
        return season;
    }
  };

  const getTotalStock = () => {
    if (!tire.inventory || tire.inventory.length === 0) return 0;
    return tire.inventory.reduce((total, inv) => total + inv.quantity, 0);
  };

  const isInStock = getTotalStock() > 0;

  return (
    <Card className="group hover:shadow-lg transition-all duration-200 overflow-hidden border border-gray-200 hover:border-red-300">
      {/* Image Section */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        {tire.imageUrl ? (
          <img
            src={tire.imageUrl}
            alt={tire.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <Car className="h-16 w-16 text-gray-400" />
          </div>
        )}
        
        {/* Stock Badge */}
        <div className="absolute top-2 left-2">
          {isInStock ? (
            <Badge className="bg-green-600 hover:bg-green-700">
              En Stock
            </Badge>
          ) : (
            <Badge variant="destructive">
              Agotado
            </Badge>
          )}
        </div>

        {/* Season Badge */}
        <div className="absolute top-2 right-2">
          <Badge className={getSeasonColor(tire.season)}>
            {getSeasonLabel(tire.season)}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <CardContent className="p-4">
        {/* Brand */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-red-600 uppercase tracking-wide">
            {tire.brand.name}
          </span>
          <span className="text-xs text-gray-500">
            {tire.category.name}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 leading-tight">
          {tire.name}
        </h3>

        {/* Size */}
        <div className="flex items-center mb-2">
          <span className="text-sm font-mono bg-gray-100 px-2 py-1 rounded text-gray-700">
            {tire.size}
          </span>
        </div>

        {/* Type */}
        <p className="text-xs text-gray-600 mb-3 capitalize">
          {tire.tireType}
        </p>

        {/* Features */}
        {tire.features && tire.features.length > 0 && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {tire.features.slice(0, 2).map((feature, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {feature}
                </Badge>
              ))}
              {tire.features.length > 2 && (
                <Badge variant="outline" className="text-xs">
                  +{tire.features.length - 2} más
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Price and Stock Info */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-bold text-red-600">
            {formatPrice(tire.price)}
          </span>
          <div className="flex items-center text-xs text-gray-500">
            <MapPin className="h-3 w-3 mr-1" />
            {getTotalStock()} unidades
          </div>
        </div>

        {/* Rating (mock) */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="flex text-yellow-400 text-sm">
              <Star className="h-3 w-3 fill-current" />
              <Star className="h-3 w-3 fill-current" />
              <Star className="h-3 w-3 fill-current" />
              <Star className="h-3 w-3 fill-current" />
              <Star className="h-3 w-3" />
            </div>
            <span className="text-xs text-gray-500 ml-1">(4.2)</span>
          </div>
          <div className="flex items-center text-xs text-green-600">
            <Truck className="h-3 w-3 mr-1" />
            Envío gratis
          </div>
        </div>

        {/* Action Button */}
        <Button 
          className="w-full bg-red-600 hover:bg-red-700 text-white"
          disabled={!isInStock}
        >
          {isInStock ? "Ver Detalles" : "No Disponible"}
        </Button>
      </CardContent>
    </Card>
  );
}
