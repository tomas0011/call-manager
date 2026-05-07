'use client';

import { useState } from 'react';
import { useServices, useCreateService, useToggleService } from '@/hooks/useApi';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Package, CheckCircle, XCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

function ServiceForm({ onSuccess }: { onSuccess?: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState('');
  const createService = useCreateService();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    try {
      await createService.mutateAsync({ name, available: true });
      toast({ title: 'Servicio creado', variant: 'default' });
      setName('');
      onSuccess?.();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Error al crear',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label>Nombre del Servicio</Label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="ej. Internet 100Mbps"
        />
      </div>
      <div className="flex justify-end gap-2">
        <Button type="submit" disabled={isSubmitting || !name.trim()}>
          {isSubmitting ? 'Creando...' : 'Crear Servicio'}
        </Button>
      </div>
    </form>
  );
}

export default function ServicesPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { data, isLoading, refetch } = useServices({ limit: 100 });
  const toggleService = useToggleService();

  const services = data?.data || [];

  const handleToggle = async (id: string, currentAvailable: boolean) => {
    try {
      await toggleService.mutateAsync(id);
      toast({
        title: currentAvailable ? 'Servicio desactivado' : 'Servicio activado',
        variant: 'default',
      });
      refetch();
    } catch (error) {
      toast({ title: 'Error al cambiar disponibilidad', variant: 'destructive' });
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Servicios</h1>
          <p className="text-muted-foreground">Gestión de servicios disponibles para venta</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nuevo Servicio
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nuevo Servicio</DialogTitle>
            </DialogHeader>
            <ServiceForm onSuccess={() => {
              setIsDialogOpen(false);
              refetch();
            }} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          <p className="col-span-full text-center text-muted-foreground py-8">Cargando...</p>
        ) : services.length === 0 ? (
          <p className="col-span-full text-center text-muted-foreground py-8">
            No hay servicios. Crea el primero.
          </p>
        ) : (
          services.map((service: any) => (
            <Card key={service.id} className="hover:border-primary/50 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${service.available ? 'bg-green-500/10' : 'bg-muted'}`}>
                      <Package className={`w-5 h-5 ${service.available ? 'text-green-500' : 'text-muted-foreground'}`} />
                    </div>
                    <div>
                      <h3 className="font-medium">{service.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {service.available ? 'Disponible para venta' : 'No disponible'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {service.available ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-muted-foreground" />
                    )}
                    <Switch
                      checked={service.available}
                      onCheckedChange={() => handleToggle(service.id, service.available)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}