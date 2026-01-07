
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Section } from "@/lib/lectureDataUpdated";

interface LectureSectionCardProps {
  section: Section;
  language: 'en' | 'ar';
  isExpanded: boolean;
  onToggle: () => void;
  showAnswers: boolean;
}

export function LectureSectionCard({
  section,
  language,
  isExpanded,
  onToggle,
  showAnswers
}: LectureSectionCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div
        onClick={onToggle}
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
          {isExpanded ? (
            <ChevronUp className="w-6 h-6 text-blue-700" />
          ) : (
            <ChevronDown className="w-6 h-6 text-blue-700" />
          )}
        </div>
      </div>

      {isExpanded && (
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
  );
}
