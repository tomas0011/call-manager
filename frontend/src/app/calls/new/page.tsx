'use client';

import { useRouter } from 'next/navigation';
import { CallForm } from '@/components/forms/call-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NewCallPage() {
  const router = useRouter();

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver
        </Button>
        <h1 className="text-3xl font-bold">Nueva Llamada</h1>
        <p className="text-muted-foreground">Registrar una nueva llamada</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detalles de la Llamada</CardTitle>
        </CardHeader>
        <CardContent>
          <CallForm onSuccess={() => router.push('/calls')} />
        </CardContent>
      </Card>
    </div>
  );
}