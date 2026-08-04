import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Loader2, Pencil, Plus, RefreshCw, Trash2 } from "lucide-react";

import { api, listAll } from "@/lib/api";
import type { Resource, ResourceField } from "./resources";
import type { Row } from "./fields";
import { Button } from "./../../components/ui/button";
import { Input } from "./../../components/ui/input";
import { Badge } from "./../../components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./../../components/ui/alert-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./../../components/ui/table";

export function CrudPage({
  resource,
  title,
  subtitle,
  filter,
  readOnly = false,
}: {
  resource: Resource;
  title?: string;
  subtitle?: string;
  filter?: (row: Row) => boolean;
  readOnly?: boolean;
}) {
  const qc = useQueryClient();
  const idKey = resource.identifier ?? "id";
  const [search, setSearch] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<Row | null>(null);

  const queryKey = ["admin", resource.key];
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey,
    queryFn: () => listAll<Row>(resource.path),
    retry: false,
  });

  const deleteMutation = useMutation({
    mutationFn: async (row: Row) => {
      await api.delete(`${resource.path}${row[idKey]}/`);
    },
    onSuccess: () => {
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey });
      setConfirmDelete(null);
    },
    onError: (err: Error) => toast.error(err.message || "Delete failed"),
  });

  const listFields = resource.fields.filter((f) => f.listVisible).slice(0, 6);
  const rows = (data ?? [])
    .filter((r) => (filter ? filter(r) : true))
    .filter((r) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return Object.values(r).some((v) => v != null && String(v).toLowerCase().includes(q));
    });

  function cellValue(row: Row, f: ResourceField) {
    const v = row[f.name];
    if (f.type === "boolean") {
      return <Badge variant={v ? "default" : "secondary"}>{v ? "Yes" : "No"}</Badge>;
    }
    if (Array.isArray(v)) {
      return <span className="text-sm text-muted-foreground">{v.length} item(s)</span>;
    }
    if (f.type === "image" && typeof v === "string" && v) {
      return <img src={v} alt="" className="h-10 w-14 rounded-md object-cover" />;
    }
    return (
      <span className="line-clamp-2 text-sm">{v == null || v === "" ? "—" : String(v)}</span>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="rounded-2xl border border-border bg-card p-4 sm:rounded-3xl sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
              Manage
            </p>
            <h1 className="truncate text-lg font-bold sm:text-2xl">{title ?? resource.label}</h1>
            <p className="mt-1 truncate text-[11px] text-muted-foreground sm:text-xs">
              {subtitle ?? (
                <>
                  Connected to{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-primary sm:text-[11px]">
                    {resource.path}
                  </code>
                </>
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="min-w-0 flex-1 rounded-full sm:w-48 sm:flex-none"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={() => refetch()}
              className="shrink-0 rounded-full"
              aria-label="Refresh"
            >
              <RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
            </Button>
            {readOnly ? null : (
              <Button asChild className="shrink-0 rounded-full">
                <Link
                  to="/admin/$resource/new"
                  params={{ resource: resource.key }}
                >
                  <Plus className="mr-1 h-4 w-4" /> New
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      {error ? (
        <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm">
          <p className="font-medium text-destructive">Failed to load</p>
          <p className="break-words text-muted-foreground">{(error as Error).message}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            Check that your Django API is running and that <code>VITE_API_URL</code> points to it.
          </p>
        </div>
      ) : null}

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {isLoading ? (
          <div className="grid place-items-center rounded-2xl border border-border bg-card p-8">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : rows.length === 0 ? (
          <p className="rounded-2xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
            No records.
          </p>
        ) : (
          rows.map((row) => (
            <div
              key={String(row[idKey])}
              className="rounded-2xl border border-border bg-card p-4"
            >
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0 space-y-1">
                  {listFields.map((f) => (
                    <div key={f.name} className="flex min-w-0 gap-2 text-sm">
                      <span className="shrink-0 text-xs text-muted-foreground">{f.label}:</span>
                      <span className="min-w-0 break-words">{cellValue(row, f)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex shrink-0 gap-1">
                  {readOnly ? null : (
                    <Button asChild variant="ghost" size="icon" aria-label="Edit">
                      <Link
                        to="/admin/$resource/$id/edit"
                        params={{ resource: resource.key, id: String(row[idKey]) }}
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Delete"
                    onClick={() => setConfirmDelete(row)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto rounded-3xl border border-border bg-card md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">ID</TableHead>
              {listFields.map((f) => (
                <TableHead key={f.name} className="whitespace-nowrap">
                  {f.label}
                </TableHead>
              ))}
              <TableHead className="w-28 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={listFields.length + 2} className="text-center">
                  <Loader2 className="mx-auto h-5 w-5 animate-spin text-muted-foreground" />
                </TableCell>
              </TableRow>
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={listFields.length + 2}
                  className="text-center text-sm text-muted-foreground"
                >
                  No records.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) => (
                <TableRow key={String(row[idKey])}>
                  <TableCell className="text-xs text-muted-foreground">
                    {String(row[idKey] ?? "—")}
                  </TableCell>
                  {listFields.map((f) => (
                    <TableCell key={f.name} className="max-w-[220px]">
                      {cellValue(row, f)}
                    </TableCell>
                  ))}
                  <TableCell className="text-right">
                    {readOnly ? null : (
                      <Button asChild variant="ghost" size="icon" aria-label="Edit">
                        <Link
                          to="/admin/$resource/$id/edit"
                          params={{ resource: resource.key, id: String(row[idKey]) }}
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Delete"
                      onClick={() => setConfirmDelete(row)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={!!confirmDelete} onOpenChange={(o) => !o && setConfirmDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this record?</AlertDialogTitle>
            <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => confirmDelete && deleteMutation.mutate(confirmDelete)}
            >
              {deleteMutation.isPending ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}