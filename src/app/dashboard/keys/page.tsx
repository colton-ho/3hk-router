"use client";

import { useState } from "react";
import { Copy, Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockApiKeys } from "@/lib/data";

export default function ApiKeysPage() {
  const [keys, setKeys] = useState(mockApiKeys);
  const [visible, setVisible] = useState<Record<string, boolean>>({});
  const [showCreate, setShowCreate] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [copyError, setCopyError] = useState(false);

  const createKey = () => {
    if (!newKeyName.trim()) return;
    const newKey = {
      id: `key-${Date.now()}`,
      name: newKeyName,
      key: `3hk-demo-${Math.random().toString(36).slice(2, 18)}`,
      created: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      lastUsed: "Never",
      requests: 0,
    };
    setKeys([newKey, ...keys]);
    setNewKeyName("");
    setShowCreate(false);
    setVisible({ ...visible, [newKey.id]: true });
  };

  const deleteKey = (id: string) => {
    setKeys(keys.filter((k) => k.id !== id));
  };

  const copyKey = async (key: string) => {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(key);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className="text-2xl font-bold">API Keys</h1>
          <p className="text-muted text-sm mt-1">Manage your API keys for accessing 3HK Router.</p>
        </div>
        <Button size="sm" onClick={() => setShowCreate(true)}>
          <Plus className="h-4 w-4" />
          Create Key
        </Button>
      </div>
      <p className="text-xs text-accent bg-accent-surface border border-accent/20 rounded-lg px-3 py-2 mb-8">
        Demo keys are generated in your browser and are not stored or valid for any API.
      </p>
      {copyError && (
        <p role="alert" className="text-xs text-danger mb-4">
          Copy failed — your browser blocked clipboard access. Select the key text manually instead.
        </p>
      )}

      {showCreate && (
        <Card className="mb-6">
          <h3 className="font-semibold mb-4">Create new API key</h3>
          <div className="flex gap-3">
            <Input
              placeholder="Key name (e.g. Production)"
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && createKey()}
            />
            <Button onClick={createKey}>Create</Button>
            <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
          </div>
        </Card>
      )}

      <div className="space-y-4">
        {keys.map((apiKey) => (
          <Card key={apiKey.id} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="font-semibold">{apiKey.name}</p>
                <p className="text-xs text-muted mt-1">Created {apiKey.created}</p>
                <div className="mt-3 flex items-center gap-2">
                  <code className="font-mono text-sm text-muted bg-background border border-border rounded px-3 py-1.5 flex-1 truncate">
                    {visible[apiKey.id] ? apiKey.key : apiKey.key.slice(0, 12) + "••••••••••••"}
                  </code>
                  <button
                    onClick={() => setVisible({ ...visible, [apiKey.id]: !visible[apiKey.id] })}
                    className="p-2 text-muted hover:text-foreground transition-colors"
                    aria-label={visible[apiKey.id] ? "Hide key" : "Show key"}
                  >
                    {visible[apiKey.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                  <button
                    onClick={() => copyKey(apiKey.key)}
                    className="p-2 text-muted hover:text-foreground transition-colors"
                    aria-label="Copy key"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <button
                onClick={() => deleteKey(apiKey.id)}
                className="p-2 text-muted hover:text-danger transition-colors"
                aria-label="Delete key"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 flex gap-4 text-xs text-muted">
              <span>{apiKey.requests.toLocaleString()} requests</span>
              <span>Last used: {apiKey.lastUsed}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
