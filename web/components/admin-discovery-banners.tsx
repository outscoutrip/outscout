"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  DISCOVERY_BANNER_ICONS,
  type DiscoveryBanner,
} from "@travel-board/shared";
import { ArrowLeft, ImageIcon, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { authFetch } from "@/lib/api";
import { listCatalogLabels } from "@/lib/catalog";

const selectStyle =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm";
type Draft = Omit<DiscoveryBanner, "id">;
const empty: Draft = {
  title: "",
  description: "",
  imageUrl: "",
  badge: "",
  icon: "adventure",
  citySlug: "",
  position: 0,
  active: false,
};
const route = "/admin/discovery-banners";

export function AdminDiscoveryBanners() {
  const client = useQueryClient();
  const [selected, setSelected] = useState<DiscoveryBanner | null>(null);
  const [draft, setDraft] = useState<Draft>(empty);
  const banners = useQuery({
    queryKey: [route],
    queryFn: () => authFetch<DiscoveryBanner[]>(route),
    retry: false,
  });
  const cities = useQuery({
    queryKey: ["catalog", "banner-cities"],
    queryFn: ({ signal }) => listCatalogLabels("cities", signal),
    enabled: banners.isSuccess,
  });
  const reset = () => {
    setSelected(null);
    setDraft(empty);
  };
  const save = useMutation({
    mutationFn: ({ id, body }: { id?: string; body: Draft }) =>
      authFetch<DiscoveryBanner>(id ? `${route}/${id}` : route, {
        method: id ? "PATCH" : "POST",
        body: JSON.stringify(body),
      }),
    onSuccess: () => {
      reset();
      void client.invalidateQueries({ queryKey: [route] });
    },
  });
  const remove = useMutation({
    mutationFn: (id: string) =>
      authFetch(`${route}/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      reset();
      void client.invalidateQueries({ queryKey: [route] });
    },
  });
  const options = cities.data?.items ?? [];

  return (
    <main className="mx-auto grid w-full max-w-5xl gap-5 px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <Button variant="ghost" size="sm" className="-ml-3" asChild>
            <Link href="/admin">
              <ArrowLeft /> Admin workspace
            </Link>
          </Button>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Discovery
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">
              Banner studio
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              Shape the place discovery carousel. Drafts stay hidden until
              published, and display order controls the sequence.
            </p>
          </div>
        </div>
        <Button
          onClick={() => {
            reset();
            save.reset();
            remove.reset();
          }}
        >
          Create banner
        </Button>
      </div>
      {banners.isPending ? (
        <div
          role="status"
          aria-label="Loading discovery banners"
          className="grid gap-4 md:grid-cols-2"
        >
          <Skeleton className="h-80 rounded-2xl" />
          <Skeleton className="h-80 rounded-2xl" />
        </div>
      ) : null}
      {banners.error ? <p role="alert">{banners.error.message}</p> : null}
      {banners.isSuccess ? (
        <div className="grid items-start gap-4 md:grid-cols-2">
          <Card className="overflow-hidden rounded-2xl">
            <CardHeader className="border-b border-border bg-muted/30">
              <CardTitle>
                Carousel lineup{" "}
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  {banners.data.length} banners
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2 p-3">
              {banners.data.length === 0 ? (
                <div className="grid justify-items-center gap-3 px-4 py-12 text-center">
                  <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-muted-foreground">
                    <ImageIcon />
                  </span>
                  <p className="font-semibold">Your carousel is empty</p>
                  <p className="max-w-xs text-sm text-muted-foreground">
                    Create a banner to introduce a destination or collection.
                  </p>
                </div>
              ) : null}
              {banners.data.map((banner) => (
                <div
                  key={banner.id}
                  className={`flex items-center gap-2 rounded-xl border p-2 transition-colors ${selected?.id === banner.id ? "border-primary/50 bg-primary/5" : "border-border hover:bg-muted/40"}`}
                >
                  <button
                    type="button"
                    className="flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1 text-left focus-visible:outline-2 focus-visible:outline-primary"
                    aria-pressed={selected?.id === banner.id}
                    onClick={() => {
                      const { id, ...fields } = banner;
                      setSelected({ id, ...fields });
                      setDraft(fields);
                      save.reset();
                      remove.reset();
                    }}
                  >
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                      <Image
                        src={banner.imageUrl}
                        alt=""
                        fill
                        unoptimized
                        sizes="48px"
                        className="object-cover"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">
                        {banner.title}
                      </span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {banner.citySlug} · Order {banner.position}
                      </span>
                    </span>
                    <span
                      className={`ml-auto shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${banner.active ? "bg-emerald-100 text-emerald-800" : "bg-muted text-muted-foreground"}`}
                    >
                      {banner.active ? "Published" : "Draft"}
                    </span>
                  </button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Delete ${banner.title}`}
                    disabled={remove.isPending}
                    onClick={() => {
                      if (window.confirm(`Delete “${banner.title}”?`))
                        remove.mutate(banner.id);
                    }}
                  >
                    <Trash2 className="text-destructive" />
                  </Button>
                </div>
              ))}
              {remove.error ? (
                <p role="alert" className="px-2 text-sm text-destructive">
                  {remove.error.message}
                </p>
              ) : null}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{selected ? "Edit banner" : "New banner"}</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                className="grid gap-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  save.mutate({ id: selected?.id, body: draft });
                }}
              >
                {(
                  [
                    ["title", "Title", 70],
                    ["description", "Description", 160],
                    ["badge", "Collection label", 32],
                    ["imageUrl", "HTTPS image URL", 2048],
                  ] as const
                ).map(([key, label, maxLength]) => (
                  <div key={key} className="grid gap-1.5">
                    <Label htmlFor={`banner-${key}`}>{label}</Label>
                    <Input
                      id={`banner-${key}`}
                      type={key === "imageUrl" ? "url" : "text"}
                      value={draft[key]}
                      maxLength={maxLength}
                      required={key === "title" || key === "imageUrl"}
                      onChange={(event) =>
                        setDraft({ ...draft, [key]: event.target.value })
                      }
                    />
                  </div>
                ))}
                <div className="grid gap-1.5">
                  <Label htmlFor="banner-icon">Pagination icon</Label>
                  <select
                    id="banner-icon"
                    className={selectStyle}
                    value={draft.icon}
                    onChange={(event) =>
                      setDraft({
                        ...draft,
                        icon: event.target.value as Draft["icon"],
                      })
                    }
                  >
                    {DISCOVERY_BANNER_ICONS.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="banner-destination">Destination</Label>
                  <select
                    id="banner-destination"
                    className={selectStyle}
                    required
                    value={draft.citySlug}
                    onChange={(event) =>
                      setDraft({ ...draft, citySlug: event.target.value })
                    }
                  >
                    <option value="">Select a destination</option>
                    {options.map(({ slug, name }) => (
                      <option key={slug} value={slug}>
                        {name}
                      </option>
                    ))}
                  </select>
                  {cities.isError ? (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => void cities.refetch()}
                    >
                      Retry destinations
                    </Button>
                  ) : null}
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="banner-position">Display order</Label>
                  <Input
                    id="banner-position"
                    type="number"
                    min={0}
                    max={999}
                    value={draft.position}
                    onChange={(event) =>
                      setDraft({
                        ...draft,
                        position: Number(event.target.value),
                      })
                    }
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="banner-status">Status</Label>
                  <select
                    id="banner-status"
                    className={selectStyle}
                    value={draft.active ? "published" : "draft"}
                    onChange={(event) =>
                      setDraft({
                        ...draft,
                        active: event.target.value === "published",
                      })
                    }
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
                {save.error ? (
                  <p role="alert" className="text-sm text-destructive">
                    {save.error.message}
                  </p>
                ) : null}
                {draft.imageUrl ? (
                  <div className="overflow-hidden rounded-xl border border-border bg-muted">
                    <div className="relative aspect-[2.15/1] w-full">
                      <Image
                        src={draft.imageUrl}
                        alt="Banner preview"
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="px-3 py-2 text-sm font-semibold">
                      {draft.badge || "Collection"} ·{" "}
                      {draft.title || "Banner title"}
                    </div>
                  </div>
                ) : null}
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="submit"
                    disabled={save.isPending || !draft.citySlug}
                  >
                    {save.isPending ? "Saving…" : "Save banner"}
                  </Button>
                  {selected ? (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        reset();
                        save.reset();
                      }}
                    >
                      New banner
                    </Button>
                  ) : null}
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </main>
  );
}
