"use client";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <div className="max-w-2xl">
      <div className="mb-3">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted text-sm mt-1">Manage your account and preferences.</p>
      </div>
      <p className="text-xs text-accent bg-accent-surface border border-accent/20 rounded-lg px-3 py-2 mb-8">
        Settings are read-only in this demo; changes are not saved.
      </p>

      <div className="space-y-6">
        <Card>
          <h2 className="font-semibold mb-4">Profile</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted block mb-1.5">Display name</label>
              <Input defaultValue="Colton" readOnly />
            </div>
            <div>
              <label className="text-sm text-muted block mb-1.5">Email</label>
              <Input defaultValue="colton@example.com" type="email" readOnly />
            </div>
            <Button size="sm" disabled>Save changes (demo)</Button>
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold mb-4">Data policies</h2>
          <p className="text-sm text-muted mb-4">
            Control which providers can process your requests. Prompts will only be routed to allowed providers.
          </p>
          <div className="space-y-2">
            {["OpenAI", "Anthropic", "Google", "Meta", "DeepSeek"].map((provider) => (
              <label key={provider} className="flex items-center gap-3 text-sm cursor-not-allowed">
                <input type="checkbox" defaultChecked disabled className="rounded accent-accent" />
                {provider}
              </label>
            ))}
          </div>
          <Button size="sm" className="mt-4" disabled>Update policies (demo)</Button>
        </Card>

        <Card>
          <h2 className="font-semibold mb-2 text-danger">Danger zone</h2>
          <p className="text-sm text-muted mb-4">Permanently delete your account and all associated data.</p>
          <Button variant="danger" size="sm" disabled>Delete account (demo)</Button>
        </Card>
      </div>
    </div>
  );
}
