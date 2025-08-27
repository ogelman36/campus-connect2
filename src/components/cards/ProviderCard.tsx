import { Star, MapPin, Clock, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ServiceProvider } from "@/types";
import Link from "next/link";

interface ProviderCardProps {
  provider: ServiceProvider;
  onBook?: (providerId: string) => void;
  onView?: (providerId: string) => void;
}

export function ProviderCard({ provider, onBook, onView }: ProviderCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={provider.avatar} />
              <AvatarFallback>
                {provider.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-lg">{provider.name}</h3>
              <p className="text-sm text-gray-600">{provider.major}</p>
            </div>
          </div>
          {provider.verified && (
            <Badge variant="secondary" className="text-xs">
              Verified
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span>{provider.rating}</span>
            <span>({provider.reviewCount})</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="h-4 w-4" />
            <span>{provider.location}</span>
          </div>
        </div>

        <p className="text-sm text-gray-700 line-clamp-2">
          {provider.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1 text-sm">
            <DollarSign className="h-4 w-4" />
            <span className="font-medium">${provider.hourlyRate}/hr</span>
          </div>
          <div className="flex space-x-2">
            <Link href={`/provider/${provider.id}`}>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onView?.(provider.id)}
              >
                View
              </Button>
            </Link>
            <Button size="sm" onClick={() => onBook?.(provider.id)}>
              Book
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {provider.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
