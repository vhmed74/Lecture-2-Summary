
import { Button } from "@/components/ui/button";
import { Download, Eye, EyeOff } from "lucide-react";

interface HomeHeaderProps {
  language: 'en' | 'ar';
  setLanguage: (lang: 'en' | 'ar') => void;
  showAnswers: boolean;
  setShowAnswers: (show: boolean) => void;
}

export function HomeHeader({ 
  language, 
  setLanguage, 
  showAnswers, 
  setShowAnswers 
}: HomeHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-700 to-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold">
              {language === 'en' 
                ? 'Biomedical Imaging Equipment' 
                : 'معدات التصوير الطبي الحيوي'}
            </h1>
            <p className="text-blue-100 mt-1">
              {language === 'en' 
                ? 'Lecture 2: Study Guide with Answers' 
                : 'المحاضرة 2: دليل الدراسة مع الإجابات'}
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Button
              onClick={() => setLanguage('en')}
              variant={language === 'en' ? 'default' : 'outline'}
              className={language === 'en' ? 'bg-white text-blue-700' : 'text-white border-white'}
            >
              English
            </Button>
            <Button
              onClick={() => setLanguage('ar')}
              variant={language === 'ar' ? 'default' : 'outline'}
              className={language === 'ar' ? 'bg-white text-blue-700' : 'text-white border-white'}
            >
              العربية
            </Button>
          </div>
        </div>
        <div className="flex gap-3 flex-wrap">
          <a href="/Imaging_Lecture_Summary.pdf" download>
            <Button variant="secondary" className="gap-2">
              <Download className="w-4 h-4" />
              {language === 'en' ? 'Download PDF' : 'تحميل PDF'}
            </Button>
          </a>
          <Button 
            variant="secondary" 
            className="gap-2"
            onClick={() => setShowAnswers(!showAnswers)}
          >
            {showAnswers ? (
              <>
                <EyeOff className="w-4 h-4" />
                {language === 'en' ? 'Hide Answers' : 'إخفاء الإجابات'}
              </>
            ) : (
              <>
                <Eye className="w-4 h-4" />
                {language === 'en' ? 'Show Answers' : 'عرض الإجابات'}
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
