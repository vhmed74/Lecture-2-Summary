
import { learningOutcomes } from "@/lib/lectureDataUpdated";

interface HomeFooterProps {
  language: 'en' | 'ar';
}

export function HomeFooter({ language }: HomeFooterProps) {
  return (
    <section className="mt-16 py-8 border-t border-gray-200">
      <div className={`text-center ${language === 'ar' ? 'text-right' : 'text-left'}`}>
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          {language === 'en' 
            ? 'Learning Outcomes' 
            : 'نتائج التعلم'}
        </h3>
        <ul className={`space-y-2 text-gray-700 max-w-3xl ${language === 'ar' ? 'mr-auto' : 'ml-auto'}`}>
          {(language === 'en' 
            ? learningOutcomes.english
            : learningOutcomes.arabic
          ).map((item, idx) => (
            <li key={idx} className="flex gap-3">
              <span className="text-blue-600 font-bold">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
