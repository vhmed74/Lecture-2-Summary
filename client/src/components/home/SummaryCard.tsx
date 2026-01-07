
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { keyConceptsSummary } from "@/lib/lectureDataUpdated";

interface SummaryCardProps {
  language: 'en' | 'ar';
}

export function SummaryCard({ language }: SummaryCardProps) {
  return (
    <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50">
      <CardHeader>
        <CardTitle className="text-2xl">
          {language === 'en' ? 'Quick Summary' : 'ملخص سريع'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {(language === 'en' 
            ? keyConceptsSummary.english 
            : keyConceptsSummary.arabic
          ).map((concept, idx) => (
            <div 
              key={idx} 
              className={`p-3 bg-white rounded-lg border border-blue-200 ${language === 'ar' ? 'text-right' : 'text-left'}`}
            >
              <p className="text-sm font-medium text-gray-700">{concept}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
