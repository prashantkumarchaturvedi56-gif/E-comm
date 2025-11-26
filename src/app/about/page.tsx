
'use client';

import { MainLayout } from '@/components/layout/main-layout';
import { useLanguage } from '@/hooks/use-language';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle className="text-3xl font-bold font-headline text-center">
              {t('aboutUs')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-muted-foreground text-center">
              {t('aboutUsText')}
            </p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
