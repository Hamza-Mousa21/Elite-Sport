import { Link } from "react-router";
import * as Icons from "lucide-react";

interface CategoryCardProps {
  name: string;
  icon: string;
}

export function CategoryCard({ name, icon }: CategoryCardProps) {
  const Icon = (Icons as any)[icon] || Icons.Package;

  return (
    <Link to={`/search?category=${encodeURIComponent(name)}`}>
      <div className="bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-all hover:scale-105 border border-border">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
            <Icon className="h-8 w-8 text-accent" />
          </div>
          <h3 className="font-semibold">{name}</h3>
        </div>
      </div>
    </Link>
  );
}
