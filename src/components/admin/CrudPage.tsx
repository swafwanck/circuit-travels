import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Loader2, Pencil, Plus, RefreshCw, Trash2 } from "lucide-react";

import { api, listAll } from "./../../lib/api";
import type { Resource, ResourceField } from "./resources";
import { Button } from "./../../components/ui/button";
import { Input } from "./../../components/ui/input";
import { Textarea } from "./../../components/ui/textarea";
import { Switch } from "./../../components/ui/switch";
import { Label } from "./../../components/ui/label";
import { Badge } from "./../../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./../../components/ui/dialog";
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

type Row = Record<string, unknown> & { id?: number | string };

function fieldInitial(field: ResourceField): unknown {
  if (field.type === "boolean") return false;
  if (field.type === "number") return "";
  return "";
}

function buildInitialForm(fields: ResourceField[]): Row {
  const obj: Row = {};
  for (const f of fields) obj[f.name] = fieldInitial(f);
  return obj;
}

function normalizeSubmission(row: Row, fields: ResourceField[]): Row {
  const out: Row = {};
  for (const f of fields) {
    const v = row[f.name];
    if (f.type === "number") {
      if (v === "" || v === null || v === undefined) continue;
      const n = typeof v === "number" ? v : Number(v);
      if (!Number.isNaN(n)) out[f.name] = n;
    } else {
      out[f.name] = v;
    }
  }
  return out;
}

export function CrudPage({ resource }: { resource: Resource }) {
  const qc = useQueryClient();
  const idKey = resource.identifier ?? "id";
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Row | null>(null);
  const [form, setForm] = useState<Row>(buildInitialForm(resource.fields));
  const [confirmDelete, setConfirmDelete] = useState<Row | null>(null);

  const queryKey = ["admin", resource.key];
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey,
    queryFn: () => listAll<Row>(resource.path),
    retry: false,
  });

  useEffect(() => {
    if (editing) setForm({ ...buildInitialForm(resource.fields), ...editing });
    else setForm(buildInitialForm(resource.fields));
  }, [editing, resource]);

  const saveMutation = useMutation({
    mutationFn: async (payload: Row) => {
      const body = normalizeSubmission(payload, resource.fields);
      if (editing && editing[idKey] != null) {
        return api.patch<Row>(`${resource.path}${editing[idKey]}/`, body);
      }
      return api.post<Row>(resource.path, body);
    },
    onSuccess: () => {
      toast.success(editing ? "Updated" : "Created");
      qc.invalidateQueries({ queryKey });
      setDialogOpen(false);
      setEditing(null);
    },
    onError: (err: Error) => toast.error(err.message || "Save failed"),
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

  const listFields = resource.fields.filter((f) => f.listVisible);
  const rows = (data ?? []).filter((r) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return Object.values(r).some(
      (v) => v != null && String(v).toLowerCase().includes(q),
    );
  });

  function openCreate() {
    setEditing(null);
    setDialogOpen(true);
  }
  function openEdit(row: Row) {
    setEditing(row);
    setDialogOpen(true);
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="rounded-2xl sm:rounded-3xl bg-white border border-[#eceaf5] p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#7a7590]">Manage</p>
            <h1 className="truncate text-lg sm:text-2xl font-bold text-[#1a1730]">{resource.label}</h1>
            <p className="mt-1 truncate text-[11px] sm:text-xs text-[#7a7590]">
              Connected to{" "}
              <code className="rounded bg-[#f4f2fb] px-1.5 py-0.5 text-[10px] sm:text-[11px] text-[#7c5cfc]">
                {resource.path}
              </code>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="min-w-0 flex-1 sm:flex-none sm:w-48 rounded-full border-[#eceaf5] bg-[#faf9fe]"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={() => refetch()}
              className="shrink-0 rounded-full border-[#eceaf5]"
            >
              <RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
            </Button>
            <Button
              onClick={openCreate}
              className="shrink-0 rounded-full bg-[#7c5cfc] hover:bg-[#6a49f0] shadow-[0_10px_20px_-10px_rgba(124,92,252,0.7)]"
            >
              <Plus className="mr-1 h-4 w-4" /> New
            </Button>
          </div>
        </div>
      </div>

      {error ? (
        <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm">
          <p className="font-medium text-destructive">Failed to load</p>
          <p className="break-words text-muted-foreground">{(error as Error).message}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            Check that your Django API is running and that{" "}
            <code>VITE_API_URL</code> points to it.
          </p>
        </div>
      ) : null}

      <div className="rounded-2xl sm:rounded-3xl border border-[#eceaf5] bg-white overflow-x-auto">



        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">ID</TableHead>
              {listFields.map((f) => (
                <TableHead key={f.name}>{f.label}</TableHead>
              ))}
              <TableHead className="w-32 text-right">Actions</TableHead>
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
                <TableRow key={String(row[idKey] ?? Math.random())}>
                  <TableCell className="text-xs text-muted-foreground">
                    {String(row[idKey] ?? "—")}
                  </TableCell>
                  {listFields.map((f) => (
                    <TableCell key={f.name}>
                      {f.type === "boolean" ? (
                        <Badge variant={row[f.name] ? "default" : "secondary"}>
                          {row[f.name] ? "Yes" : "No"}
                        </Badge>
                      ) : (
                        <span className="line-clamp-2 text-sm">
                          {row[f.name] == null ? "—" : String(row[f.name])}
                        </span>
                      )}
                    </TableCell>
                  ))}
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openEdit(row)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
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

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editing ? `Edit ${resource.label}` : `New ${resource.label}`}
            </DialogTitle>
          </DialogHeader>
          <form
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              saveMutation.mutate(form);
            }}
          >
            {resource.fields.map((f) => (
              <div
                key={f.name}
                className={f.type === "textarea" ? "sm:col-span-2" : ""}
              >
                <Label htmlFor={f.name} className="mb-1 block">
                  {f.label}
                  {f.required ? <span className="text-destructive"> *</span> : null}
                </Label>
                {f.type === "textarea" ? (
                  <Textarea
                    id={f.name}
                    value={String(form[f.name] ?? "")}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, [f.name]: e.target.value }))
                    }
                    required={f.required}
                    rows={4}
                  />
                ) : f.type === "boolean" ? (
                  <div className="flex h-10 items-center">
                    <Switch
                      id={f.name}
                      checked={Boolean(form[f.name])}
                      onCheckedChange={(v) =>
                        setForm((p) => ({ ...p, [f.name]: v }))
                      }
                    />
                  </div>
                ) : (
                  <Input
                    id={f.name}
                    type={
                      f.type === "number"
                        ? "number"
                        : f.type === "email"
                          ? "email"
                          : f.type === "url"
                            ? "url"
                            : f.type === "date"
                              ? "date"
                              : "text"
                    }
                    value={String(form[f.name] ?? "")}
                    placeholder={f.placeholder}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, [f.name]: e.target.value }))
                    }
                    required={f.required}
                  />
                )}
              </div>
            ))}
            <DialogFooter className="sm:col-span-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={saveMutation.isPending}>
                {saveMutation.isPending && (
                  <Loader2 className="mr-1 h-4 w-4 animate-spin" />
                )}
                {editing ? "Save changes" : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!confirmDelete}
        onOpenChange={(o) => !o && setConfirmDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this record?</AlertDialogTitle>
            <AlertDialogDescription>
              This cannot be undone.
            </AlertDialogDescription>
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
