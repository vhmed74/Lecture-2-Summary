import { useState } from "react";
import { lectureDataUpdated, keyConceptsSummary } from "@/lib/lectureDataUpdated";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp, Download, Globe, Eye, EyeOff } from "lucide-react";

export default function Home() {
  const [expandedSections, setExpandedSections] = useState<number[]>([]);
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [showAnswers, setShowAnswers] = useState<boolean>(true);

  const toggleSection = (id: number) => {
    setExpandedSections(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const isExpanded = (id: number) => expandedSections.includes(id);

  return (
    <div className={`min-h-screen ${language === 'ar' ? 'rtl' : 'ltr'}`}>
      {/* Header */}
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

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Key Concepts Summary */}
        <section className="mb-12">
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
        </section>

        {/* Sections */}
        <section>
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            {language === 'en' ? 'Study Sections' : 'أقسام الدراسة'}
          </h2>
          <div className="space-y-4">
            {lectureDataUpdated.map((section) => (
              <Card 
                key={section.id} 
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div
                  onClick={() => toggleSection(section.id)}
                  className="p-6 cursor-pointer bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 transition-colors flex items-center justify-between"
                >
                  <div className={`flex-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <h3 className="text-xl font-bold text-blue-900">
                      {language === 'en' ? section.title : section.titleAr}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {language === 'en' 
                        ? `${section.questions.length} questions` 
                        : `${section.questions.length} أسئلة`}
                    </p>
                  </div>
                  <div className="ml-4">
                    {isExpanded(section.id) ? (
                      <ChevronUp className="w-6 h-6 text-blue-700" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-blue-700" />
                    )}
                  </div>
                </div>

                {isExpanded(section.id) && (
                  <CardContent className="p-6 border-t border-gray-200">
                    {/* Section Image */}
                    {section.image && (
                      <div className="mb-6">
                        <img 
                          src={section.image} 
                          alt={language === 'en' ? section.title : section.titleAr}
                          className="w-full max-h-96 object-contain rounded-lg border border-gray-200 shadow-md"
                        />
                      </div>
                    )}

                    {/* Simplified Explanation */}
                    <div className={`bg-blue-50 p-4 rounded-lg border border-blue-200 mb-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                      <h4 className="font-bold text-blue-900 mb-3">
                        {language === 'en' ? 'Explanation' : 'الشرح'}
                      </h4>
                      <p className="text-gray-700 leading-relaxed">
                        {language === 'en' 
                          ? section.englishExplanation 
                          : section.arabicExplanation}
                      </p>
                    </div>

                    {/* Questions and Answers */}
                    <div className="mt-8">
                      <h4 className="font-bold text-lg text-gray-800 mb-4">
                        {language === 'en' ? 'Study Questions & Answers' : 'أسئلة الدراسة والإجابات'}
                      </h4>
                      
                      <div className="space-y-4">
                        {section.questions.map((q, idx) => (
                          <div key={idx} className={`p-4 bg-gray-50 rounded-lg border border-gray-300 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                            {/* Question Type Badge */}
                            <div className="mb-3">
                              <Badge className={`
                                ${q.type === 'essay' ? 'bg-purple-600' : ''}
                                ${q.type === 'definition' ? 'bg-green-600' : ''}
                                ${q.type === 'enumeration' ? 'bg-amber-600' : ''}
                                ${q.type === 'completion' ? 'bg-cyan-600' : ''}
                              `}>
                                {q.type === 'essay' && (language === 'en' ? 'Essay/Why' : 'مقالية')}
                                {q.type === 'definition' && (language === 'en' ? 'Definition' : 'تعريف')}
                                {q.type === 'enumeration' && (language === 'en' ? 'Enumeration' : 'تعداد')}
                                {q.type === 'completion' && (language === 'en' ? 'Complete' : 'إكمال')}
                              </Badge>
                            </div>

                            {/* Question */}
                            <p className="text-gray-800 font-semibold mb-3">
                              {language === 'en' 
                                ? (Array.isArray(q.english) ? q.english[0] : q.english)
                                : (Array.isArray(q.arabic) ? q.arabic[0] : q.arabic)}
                            </p>

                            {/* Enumeration Items */}
                            {q.type === 'enumeration' && (
                              <div className={`mb-4 ${language === 'ar' ? 'mr-6' : 'ml-6'}`}>
                                <ol className="list-decimal space-y-1">
                                  {(Array.isArray(q.english) ? q.english : [q.english]).map((item, i) => (
                                    <li key={i} className="text-gray-700 text-sm">
                                      {language === 'en' ? item : (Array.isArray(q.arabic) ? q.arabic[i] : q.arabic)}
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            )}

                            {/* Answer */}
                            {showAnswers && (
                              <div className="mt-4 p-3 bg-green-50 rounded border border-green-300">
                                <p className="text-xs font-bold text-green-700 mb-2">
                                  {language === 'en' ? '✓ ANSWER:' : '✓ الإجابة:'}
                                </p>
                                {Array.isArray(q.answer) ? (
                                  <div className="space-y-2">
                                    {q.answer.map((ans, i) => (
                                      <div key={i} className={`text-sm text-gray-700 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                                        <p className="font-medium">
                                          {i + 1}. {language === 'en' ? ans.text : ans.textAr}
                                        </p>
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  <p className="text-sm text-gray-700 leading-relaxed">
                                    {language === 'en' ? q.answer.text : q.answer.textAr}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </section>

        {/* Footer */}
        <section className="mt-16 py-8 border-t border-gray-200">
          <div className={`text-center ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              {language === 'en' 
                ? 'Learning Outcomes' 
                : 'نتائج التعلم'}
            </h3>
            <ul className={`space-y-2 text-gray-700 max-w-3xl ${language === 'ar' ? 'mr-auto' : 'ml-auto'}`}>
              {(language === 'en' 
                ? [
                    "Understand how X-ray tubes work and produce X-rays",
                    "Know why focal spot size affects image quality",
                    "Recognize the anode heel effect and its causes",
                    "Understand the X-ray power supply system components",
                    "Know the advantages of modern high-frequency generators",
                    "Control radiation quantity and quality for optimal imaging"
                  ]
                : [
                    "فهم كيفية عمل أنابيب الأشعة السينية وإنتاج الأشعة السينية",
                    "معرفة لماذا يؤثر حجم البقعة البؤرية على جودة الصورة",
                    "التعرف على تأثير كعب الأنود وأسبابه",
                    "فهم مكونات نظام إمداد الطاقة للأشعة السينية",
                    "معرفة مزايا مولدات التردد العالي الحديثة",
                    "التحكم في كمية وجودة الإشعاع للحصول على صور مثالية"
                  ]
              ).map((item, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
