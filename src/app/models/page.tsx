"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { ModelCard } from "@/components/models/model-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { models, providers } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function ModelsPage() {
  const [query, setQuery] = useState("");
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [freeOnly, setFreeOnly] = useState(false);

  const filtered = useMemo(() => {
    let result = models;
    if (selectedProvider) {
      result = result.filter((m) => m.providerId === selectedProvider);
    }
    if (freeOnly) {
      result = result.filter((m) => m.free);
    }
    if (query) {
      const q = query.toLowerCase();
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.id.toLowerCase().includes(q) ||
          m.provider.toLowerCase().includes(q)
      );
    }
    return result;
  }, [query, selectedProvider, freeOnly]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">Models</h1>
        <p className="text-muted text-lg">
          Browse {models.length}+ models from {providers.length}+ providers
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-56 shrink-0 space-y-6">
          <div>
            <h3 className="text-sm font-medium text-muted mb-3 flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </h3>
            <button
              onClick={() => setFreeOnly(!freeOnly)}
              className={cn(
                "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors mb-2",
                freeOnly ? "bg-accent-muted text-accent" : "text-muted hover:bg-surface-elevated"
              )}
            >
              Free models only
            </button>
          </div>

          <div>
            <h3 className="text-sm font-medium text-muted mb-3">Providers</h3>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedProvider(null)}
                className={cn(
                  "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                  !selectedProvider ? "bg-surface-elevated text-foreground" : "text-muted hover:bg-surface-elevated"
                )}
              >
                All providers
              </button>
              {providers.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedProvider(p.id === selectedProvider ? null : p.id)}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2",
                    selectedProvider === p.id ? "bg-surface-elevated text-foreground" : "text-muted hover:bg-surface-elevated"
                  )}
                >
                  <span>{p.logo}</span>
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
            <Input
              placeholder="Search models by name, provider, or capability..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted">
              {filtered.length} model{filtered.length !== 1 ? "s" : ""} found
            </p>
            {(selectedProvider || freeOnly || query) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setQuery("");
                  setSelectedProvider(null);
                  setFreeOnly(false);
                }}
              >
                Clear filters
              </Button>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {filtered.map((model) => (
              <ModelCard key={model.id} model={model} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted">
              <p>No models match your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
