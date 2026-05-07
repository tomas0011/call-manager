'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import api from '@/lib/api';

const CALL_TYPES = ['in', 'out'] as const;
const CALL_SUBTYPES = {
  in: ['azul (in)', 'verde (in)', 'violeta (in)', 'rojo (in)', 'otros (in)'],
  out: ['azul (out)', 'otros (out)'],
};
const CALL_REASONS = [
  'cliente combo',
  'cliente flow',
  'cliente hogar movil',
  'cliente internet',
  'cliente movil',
  'no cliente',
  'no responde',
  'rellamar interesado',
];

interface Client {
  id: string;
  name: string;
  phone?: string;
}

interface CallFormProps {
  onSuccess?: () => void;
}

export function CallForm({ onSuccess }: CallFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [callType, setCallType] = useState<'in' | 'out'>('in');
  const [subtype, setSubtype] = useState('');
  const [clientType, setClientType] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [clientSearch, setClientSearch] = useState('');
  const [clientResults, setClientResults] = useState<Client[]>([]);
  const [showClientResults, setShowClientResults] = useState(false);
  const [reason, setReason] = useState(CALL_REASONS[0]);
  const [note, setNote] = useState('');

  const availableSubtypes = CALL_SUBTYPES[callType];

  // Buscar clientes cuando cambia el search
  useEffect(() => {
    const searchClients = async () => {
      if (clientSearch.length < 2) {
        setClientResults([]);
        return;
      }

      try {
        const res = await api.get<{ success: boolean; data: Client[] }>('/clients/search', {
          params: { q: clientSearch, limit: 10 },
        });
        setClientResults(res.data.data || []);
      } catch (error) {
        console.error('Error searching clients:', error);
      }
    };

    const timeout = setTimeout(searchClients, 300);
    return () => clearTimeout(timeout);
  }, [clientSearch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!subtype) {
      toast({
        title: 'Error',
        description: 'Selecciona un subtipo/campaña',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        callType,
        subtype,
        reason,
        client: selectedClient?.id || null,
        note,
      };

      await api.post('/calls', payload);

      toast({
        title: 'Llamada creada',
        description: 'La llamada ha sido registrada exitosamente',
        variant: 'default',
      });

      onSuccess?.();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Error al crear la llamada',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label>Tipo de Llamada *</Label>
        <div className="flex gap-2">
          <Button
            type="button"
            variant={callType === 'in' ? 'default' : 'outline'}
            size="sm"
            onClick={() => {
              setCallType('in');
              setSubtype('');
            }}
          >
            Entrante
          </Button>
          <Button
            type="button"
            variant={callType === 'out' ? 'default' : 'outline'}
            size="sm"
            onClick={() => {
              setCallType('out');
              setSubtype('');
            }}
          >
            Saliente
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Subtipo / Campaña *</Label>
        <Select value={subtype} onValueChange={setSubtype}>
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar campaña" />
          </SelectTrigger>
          <SelectContent>
            {availableSubtypes.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Buscar Cliente (opcional)</Label>
        <div className="relative">
          <Input
            placeholder="Buscar por nombre o teléfono..."
            value={clientSearch}
            onChange={(e) => {
              setClientSearch(e.target.value);
              setShowClientResults(true);
            }}
            onFocus={() => setShowClientResults(true)}
          />
          {showClientResults && clientResults.length > 0 && (
            <div className="absolute z-10 mt-1 w-full max-h-40 overflow-auto rounded-md border bg-background shadow-md">
              {clientResults.map((client) => (
                <div
                  key={client.id}
                  className="cursor-pointer px-3 py-2 hover:bg-muted"
                  onClick={() => {
                    setSelectedClient(client);
                    setClientSearch(client.name);
                    setShowClientResults(false);
                  }}
                >
                  {client.name} {client.phone && `(${client.phone})`}
                </div>
              ))}
            </div>
          )}
        </div>
        {selectedClient && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setSelectedClient(null);
              setClientSearch('');
            }}
          >
            Limpiar cliente seleccionado
          </Button>
        )}
      </div>

      <div className="space-y-2">
        <Label>Tipo de Cliente *</Label>
        <Select value={reason} onValueChange={setReason}>
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar tipo" />
          </SelectTrigger>
          <SelectContent>
            {CALL_REASONS.map((r) => (
              <SelectItem key={r} value={r}>{r}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Nota</Label>
        <Textarea
          placeholder="Notas de la llamada..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="submit" disabled={isSubmitting || !subtype}>
          {isSubmitting ? 'Guardando...' : 'Crear Llamada'}
        </Button>
      </div>
    </form>
  );
}