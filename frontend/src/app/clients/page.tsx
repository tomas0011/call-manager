'use client';

import { useState } from 'react';
import { useClients, useCreateClient, useUpdateClient, useDeleteClient } from '@/hooks/useApi';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Search, Trash2, Edit, Phone, Mail } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { formatDate } from '@/lib/utils';

const clientSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  phone: z.string().optional(),
  email: z.string().email('Email inválido').optional().or(z.literal('')),
  notes: z.string().optional(),
});

function ClientForm({ client, onSuccess }: { client?: any; onSuccess?: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const createClient = useCreateClient();
  const updateClient = useUpdateClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(clientSchema),
    defaultValues: client || {},
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      if (client?.id) {
        await updateClient.mutateAsync({ id: client.id, ...data });
        toast({ title: 'Cliente actualizado', variant: 'default' });
      } else {
        await createClient.mutateAsync(data);
        toast({ title: 'Cliente creado', variant: 'default' });
      }
      onSuccess?.();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Error al guardar',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label>Nombre</Label>
        <Input {...register('name')} placeholder="Nombre del cliente" />
        {errors.name && <p className="text-xs text-destructive">{String(errors.name.message)}</p>}
      </div>
      <div className="space-y-2">
        <Label>Teléfono</Label>
        <Input {...register('phone')} placeholder="Teléfono" />
      </div>
      <div className="space-y-2">
        <Label>Email</Label>
        <Input {...register('email')} placeholder="email@example.com" type="email" />
      </div>
      <div className="space-y-2">
        <Label>Notas</Label>
        <Textarea {...register('notes')} placeholder="Notas adicionales" />
      </div>
      <div className="flex justify-end gap-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando...' : client?.id ? 'Actualizar' : 'Crear'}
        </Button>
      </div>
    </form>
  );
}

export default function ClientsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<any>(null);

  const { data, isLoading, refetch } = useClients({ page, limit: 10, search });
  const deleteClient = useDeleteClient();

  const clients = data?.data || [];
  const meta = data?.meta;

  const handleDelete = async (id: string) => {
    if (confirm('¿Eliminar este cliente?')) {
      try {
        await deleteClient.mutateAsync(id);
        toast({ title: 'Cliente eliminado', variant: 'default' });
        refetch();
      } catch (error) {
        toast({ title: 'Error al eliminar', variant: 'destructive' });
      }
    }
  };

  const openEdit = (client: any) => {
    setEditingClient(client);
    setIsDialogOpen(true);
  };

  const openNew = () => {
    setEditingClient(null);
    setIsDialogOpen(true);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Clientes</h1>
          <p className="text-muted-foreground">Gestión de clientes del call center</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openNew}>
              <Plus className="w-4 h-4 mr-2" />
              Nuevo Cliente
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingClient ? 'Editar Cliente' : 'Nuevo Cliente'}</DialogTitle>
            </DialogHeader>
            <ClientForm
              client={editingClient}
              onSuccess={() => {
                setIsDialogOpen(false);
                setEditingClient(null);
                refetch();
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre, teléfono o email..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          <p className="col-span-full text-center text-muted-foreground py-8">Cargando...</p>
        ) : clients.length === 0 ? (
          <p className="col-span-full text-center text-muted-foreground py-8">No hay clientes</p>
        ) : (
          clients.map((client: any) => (
            <Card key={client.id} className="hover:border-primary/50 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg">{client.name}</h3>
                    {client.phone && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="w-4 h-4" />
                        {client.phone}
                      </div>
                    )}
                    {client.email && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="w-4 h-4" />
                        {client.email}
                      </div>
                    )}
                    {client.notes && (
                      <p className="text-sm text-muted-foreground mt-2">{client.notes}</p>
                    )}
                    <p className="text-xs text-muted-foreground mt-2">
                      Creado: {formatDate(client.createdAt)}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(client)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(client.id)}>
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Página {meta.page} de {meta.totalPages} ({meta.total} total)
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={meta.page <= 1} onClick={() => setPage(page - 1)}>
              Anterior
            </Button>
            <Button variant="outline" size="sm" disabled={meta.page >= meta.totalPages} onClick={() => setPage(page + 1)}>
              Siguiente
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}