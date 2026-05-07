'use client';

import { useDashboard, useCalls, usePendingCallbacks } from '@/hooks/useApi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn, getStateLabel, formatDate, getReasonLabel, getCallTypeLabel } from '@/lib/utils';
import { Phone, Users, PhoneCall, PhoneOff, Clock, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { data: metrics, isLoading: metricsLoading } = useDashboard();
  const { data: callsData } = useCalls({ limit: 5 });
  const { data: pendingCallbacks, isLoading: callbacksLoading } = usePendingCallbacks();

  const stats = [
    {
      title: 'Ventas (Sells)',
      value: metrics?.sells ?? 0,
      icon: PhoneCall,
      color: 'text-green-500',
      bg: 'bg-green-500/10',
    },
    {
      title: 'No Ventas',
      value: metrics?.nosells ?? 0,
      icon: PhoneOff,
      color: 'text-red-500',
      bg: 'bg-red-500/10',
    },
    {
      title: 'Pendientes',
      value: metrics?.pending ?? 0,
      icon: Clock,
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/10',
    },
    {
      title: 'Callbacks',
      value: metrics?.pendingCallbacks ?? 0,
      icon: AlertCircle,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
    },
    {
      title: 'Llamadas Hoy',
      value: metrics?.todayCalls ?? 0,
      icon: Phone,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
    },
    {
      title: 'Completadas',
      value: metrics?.completed ?? 0,
      icon: Users,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Resumen de tu gestión de llamadas</p>
        </div>
        <Link
          href="/calls/new"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          + Nueva Llamada
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="hover:border-primary/50 transition-colors">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">
                    {metricsLoading ? '-' : stat.value}
                  </p>
                </div>
                <div className={cn('p-3 rounded-lg', stat.bg)}>
                  <stat.icon className={cn('w-5 h-5', stat.color)} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Últimas Llamadas</CardTitle>
            <Link href="/calls" className="text-sm text-primary hover:underline">
              Ver todas
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {callsData?.data?.slice(0, 5).map((call: any) => (
                <div
                  key={call.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div>
                    <p className="font-medium text-sm">{call.clientDetails?.name || call.client || 'Sin cliente'}</p>
                    <p className="text-xs text-muted-foreground">
                      {getCallTypeLabel(call.callType)} - {call.subtype}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs px-2 py-1 rounded-full bg-primary/20">
                      {getReasonLabel(call.reason)}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatDate(call.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
              {(!callsData?.data || callsData.data.length === 0) && (
                <p className="text-center text-muted-foreground py-4">
                  No hay llamadas registradas
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Callbacks Pendientes</CardTitle>
            <Link href="/calls?state=callback" className="text-sm text-primary hover:underline">
              Ver todos
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {callbacksLoading ? (
                <p className="text-center text-muted-foreground py-4">Cargando...</p>
              ) : pendingCallbacks && pendingCallbacks.length > 0 ? (
                pendingCallbacks.slice(0, 5).map((call: any) => (
                  <div
                    key={call.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div>
                      <p className="font-medium text-sm">{call.clientDetails?.name || call.client || 'Sin cliente'}</p>
                      {call.nextCallback && (
                        <p className="text-xs text-muted-foreground">
                          {formatDate(call.nextCallback)}
                        </p>
                      )}
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-400">
                      Callback
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-4">
                  No hay callbacks pendientes
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}