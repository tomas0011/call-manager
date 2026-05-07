'use client';

import { useCalls, useCallHistory } from '@/hooks/useApi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn, getStateLabel, formatDate, getReasonLabel, getCallTypeLabel } from '@/lib/utils';
import { History, Clock } from 'lucide-react';

export default function HistoryPage() {
  const { data: callsData, isLoading } = useCalls({ limit: 50 });

  const calls = callsData?.data || [];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Historial</h1>
        <p className="text-muted-foreground">Trazabilidad de todas las llamadas</p>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <p className="text-center text-muted-foreground py-8">Cargando...</p>
        ) : calls.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">No hay historial disponible</p>
        ) : (
          calls.map((call: any) => (
            <CallHistoryTimeline key={call.id} call={call} />
          ))
        )}
      </div>
    </div>
  );
}

function CallHistoryTimeline({ call }: { call: any }) {
  const { data: history } = useCallHistory(call.id);

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base">Llamada #{call.id.slice(-6)}</CardTitle>
            <p className="text-sm text-muted-foreground">
              {getCallTypeLabel(call.callType)} - {getReasonLabel(call.reason)}
            </p>
          </div>
          <span
            className={cn(
              'px-2 py-1 rounded text-xs',
              call.reason === 'sell' && 'bg-green-500/20 text-green-400',
              call.reason === 'nosell' && 'bg-red-500/20 text-red-400',
              call.reason === 'callback' && 'bg-purple-500/20 text-purple-400',
              call.reason === 'info' && 'bg-blue-500/20 text-blue-400',
              call.reason === 'support' && 'bg-orange-500/20 text-orange-400',
              call.reason === 'complaint' && 'bg-red-500/20 text-red-400'
            )}
          >
            {getReasonLabel(call.reason)}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        {history && history.length > 0 ? (
          <div className="relative pl-4 border-l-2 border-muted">
            {history.map((h: any, index: number) => (
              <div key={h.id} className="mb-4 relative">
                <div className="absolute -left-[21px] w-3 h-3 rounded-full bg-primary" />
                <div className="space-y-1">
                  <p className="text-sm font-medium flex items-center gap-2">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    {formatDate(h.timestamp)}
                  </p>
                  <p className="text-sm">
                    Estado: <span className="font-medium">{getStateLabel(h.state)}</span>
                  </p>
                  {h.note && <p className="text-xs text-muted-foreground">{h.note}</p>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Sin historial de cambios</p>
        )}
      </CardContent>
    </Card>
  );
}