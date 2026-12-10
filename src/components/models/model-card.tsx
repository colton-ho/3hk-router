import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { Model, providers } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface ModelCardProps {
  model: Model;
  compact?: boolean;
}

export function ModelCard({ model, compact = false }: ModelCardProps) {
  // Look the logo up by providerId instead of a hardcoded ternary chain.
  const logo = providers.find((p) => p.id === model.providerId)?.logo;

  return (
    <Link href={`/models/${encodeURIComponent(model.id)}`}>
      <Card hover className={compact ? "p-4" : ""}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h3 className="font-semibold text-foreground truncate">{model.name}</h3>
              {model.free && <Badge variant="success">Free</Badge>}
              {model.trending && <Badge variant="accent">Trending</Badge>}
            </div>
            <p className="text-xs text-muted font-mono truncate">{model.id}</p>
          </div>
          <span className="text-lg shrink-0">{logo}</span>
        </div>

        {!compact && (
          <p className="mt-3 text-sm text-muted line-clamp-2">{model.description}</p>
        )}

        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          <div className="flex items-center gap-3">
            <span>{formatPrice(model.inputPrice)}/M in</span>
            <span>{formatPrice(model.outputPrice)}/M out</span>
          </div>
          <div className="flex items-center gap-1 text-accent">
            <Zap className="h-3 w-3" />
            <span>{model.throughput} t/s</span>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {model.capabilities.slice(0, 3).map((cap) => (
            <Badge key={cap} variant="outline">{cap}</Badge>
          ))}
        </div>
      </Card>
    </Link>
  );
}

export function FeaturedModelCard({ model }: { model: Model }) {
  return (
    <Link href={`/models/${encodeURIComponent(model.id)}`}>
      <Card hover className="relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <Badge variant="accent">Featured</Badge>
            <ArrowRight className="h-4 w-4 text-muted group-hover:text-accent transition-colors" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-1">{model.name}</h3>
          <p className="text-sm text-muted mb-4">{model.provider}</p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted text-xs">Context</p>
              <p className="font-medium">{(model.contextLength / 1000).toFixed(0)}K</p>
            </div>
            <div>
              <p className="text-muted text-xs">Latency</p>
              <p className="font-medium">{model.latency}s</p>
            </div>
            <div>
              <p className="text-muted text-xs">Input</p>
              <p className="font-medium">{formatPrice(model.inputPrice)}/M</p>
            </div>
            <div>
              <p className="text-muted text-xs">Output</p>
              <p className="font-medium">{formatPrice(model.outputPrice)}/M</p>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
