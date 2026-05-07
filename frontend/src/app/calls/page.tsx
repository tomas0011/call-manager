'use client';

import { useState } from 'react';
import { useCalls, useUpdateCallState, useDeleteCall } from '@/hooks/useApi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { CallForm } from '@/components/forms/call-form';
import { cn, getStateLabel, formatDate, getStateColor, getReasonLabel, getCallTypeLabel } from '@/lib/utils';
import { Plus, Search, Trash2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { CALL_STATES, CALL_REASONS } from '@/constants/call';

export default function CallsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState<string>('all');
  const [reasonFilter, setReasonFilter] = useState<string>('all');
  const [isNewCallOpen, setIsNewCallOpen] = useState(false);

  const { data, isLoading, refetch } = useCalls({
    page,
    limit: 10,
    ...(stateFilter && stateFilter !== 'all' && { state: stateFilter }),
    ...(reasonFilter && reasonFilter !== 'all' && { reason: reasonFilter }),
  });

  const updateState = useUpdateCallState();
  const deleteCall = useDeleteCall();

  const calls = data?.data || [];
  const meta = data?.meta;

  const handleStateChange = async (callId: string, newState: string) => {
    try {
      await updateState.mutateAsync({ id: callId, state: newState });
      toast({ title: 'Estado actualizado', variant: 'default' });
      refetch();
    } catch (error) {
      toast({ title: 'Error al actualizar estado', variant: 'destructive' });
    }
  };

  const handleDelete = async (callId: string) => {
    if (confirm('¿Estás seguro de eliminar esta llamada?')) {
      try {
        await deleteCall.mutateAsync(callId);
        toast({ title: 'Llamada eliminada', variant: 'default' });
        refetch();
      } catch (error) {
        toast({ title: 'Error al eliminar', variant: 'destructive' });
      }
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Llamadas</h1>
          <p className="text-muted-foreground">Gestión de llamadas del call center</p>
        </div>
        <Dialog open={isNewCallOpen} onOpenChange={setIsNewCallOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nueva Llamada
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Nueva Llamada</DialogTitle>
            </DialogHeader>
            <CallForm onSuccess={() => {
              setIsNewCallOpen(false);
              refetch();
            }} />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <Input
                placeholder="Buscar..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={stateFilter} onValueChange={setStateFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {CALL_STATES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {getStateLabel(s)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={reasonFilter} onValueChange={setReasonFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Tipo de Cliente" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {CALL_REASONS.map((r) => (
                  <SelectItem key={r} value={r}>
                    {getReasonLabel(r)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b">
                <tr className="text-left text-sm text-muted-foreground">
                  <th className="p-4">Fecha</th>
                  <th className="p-4">Tipo</th>
                  <th className="p-4">Subtipo</th>
                  <th className="p-4">Cliente</th>
                  <th className="p-4">Tipo Cliente</th>
                  <th className="p-4">Estado</th>
                  <th className="p-4">Nota</th>
                  <th className="p-4">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={8} className="p-4 text-center text-muted-foreground">
                      <div className="flex items-center justify-center gap-2">
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                        Cargando...
                      </div>
                    </td>
                  </tr>
                ) : calls.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-4 text-center text-muted-foreground">
                      No hay llamadas
                    </td>
                  </tr>
                ) : (
                  calls.map((call: any) => (
                    <tr key={call.id} className="border-b hover:bg-muted/50">
                      <td className="p-4 text-sm">{formatDate(call.createdAt)}</td>
                      <td className="p-4 text-sm">
                        <span className={cn(
                          'px-2 py-1 rounded-full text-xs',
                          call.callType === 'in' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                        )}>
                          {getCallTypeLabel(call.callType)}
                        </span>
                      </td>
                      <td className="p-4 text-sm">
                        <span className="px-2 py-1 rounded-full text-xs bg-muted">
                          {call.subtype}
                        </span>
                      </td>
                      <td className="p-4 text-sm font-medium">
                        {call.clientDetails?.name || call.client || '-'}
                      </td>
                      <td className="p-4 text-sm">
                        <span className="px-2 py-1 rounded-full text-xs bg-primary/20">
                          {getReasonLabel(call.reason)}
                        </span>
                      </td>
                      <td className="p-4">
                        <Select 
                          value={call.state || 'pending'} 
                          onValueChange={(v) => handleStateChange(call.id, v)}
                        >
                          <SelectTrigger className="w-[130px] h-8">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            {CALL_STATES.map((s) => (
                              <SelectItem key={s} value={s}>
                                {getStateLabel(s)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="p-4 text-sm text-muted-foreground max-w-[200px] truncate">
                        {call.note || '-'}
                      </td>
                      <td className="p-4">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => handleDelete(call.id)}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {meta && meta.totalPages > 1 && (
            <div className="flex items-center justify-between p-4 border-t">
              <p className="text-sm text-muted-foreground">
                Página {meta.page} de {meta.totalPages} ({meta.total} total)
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={meta.page <= 1}
                  onClick={() => setPage(page - 1)}
                >
                  Anterior
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={meta.page >= meta.totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  Siguiente
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}