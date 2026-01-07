import { useState } from "react";
import { lectureDataUpdated } from "@/lib/lectureDataUpdated";
import { HomeHeader } from "@/components/home/HomeHeader";
import { SummaryCard } from "@/components/home/SummaryCard";
import { LectureSectionCard } from "@/components/home/LectureSectionCard";
import { HomeFooter } from "@/components/home/HomeFooter";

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
      <HomeHeader 
        language={language} 
        setLanguage={setLanguage} 
        showAnswers={showAnswers} 
        setShowAnswers={setShowAnswers} 
      />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Key Concepts Summary */}
        <section className="mb-12">
          <SummaryCard language={language} />
        </section>

        {/* Sections */}
        <section>
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            {language === 'en' ? 'Study Sections' : 'أقسام الدراسة'}
          </h2>
          <div className="space-y-4">
            {lectureDataUpdated.map((section) => (
              <LectureSectionCard
                key={section.id}
                section={section}
                language={language}
                isExpanded={isExpanded(section.id)}
                onToggle={() => toggleSection(section.id)}
                showAnswers={showAnswers}
              />
            ))}
          </div>
        </section>

        {/* Footer */}
        <HomeFooter language={language} />
      </main>
    </div>
  );
}
