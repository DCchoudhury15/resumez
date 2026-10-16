import React, { useState } from 'react';
import { DUMMY_RESUME_DATA, resumeTemplates } from '../utils/data';
import Tabs from './Tabs';
import { Check } from 'lucide-react';
import { TemplateCard } from './Cards';
import ScaledResume from './ScaledResume';
const TAB_DATA=[{label:'Templates'}]
const ThemeSelector = ({selectedTheme, setSelectedTheme, resumeData, onClose}) => {

    const initialIndex=resumeTemplates.findIndex(t=>t.id===selectedTheme)
    const [selectedTemplate, setSelectedTemplate]=useState({
        theme:selectedTheme || resumeTemplates[0]?.id || "",
        index: initialIndex>=0 ? initialIndex:0
    })
    const [tabValue, setTabValue]=useState('Templates')
    const handleThemeSelection=()=>{
        setSelectedTheme(selectedTemplate.theme)
        onClose()

    }
    return (
        <div className='max-w-7xl mx-auto px-4'>
            <div className='flex flex-col sm:flex-row items-start  sm:items-center justify-between gap-4 mb-6 p-3 sm:p-4 bg-[#15121f] rounded-2xl border border-white/10'>
                <Tabs tabs={TAB_DATA}activeTab={tabValue} setActiveTab={setTabValue}/>
                <button
  className="w-full sm:w-auto whitespace-nowrap flex items-center justify-center gap-2 px-6 py-2.5
    bg-violet-500 hover:bg-violet-400
    text-white font-semibold rounded-xl
    shadow-lg transition-colors
    focus:outline-none focus:ring-2 focus:ring-violet-400 transition-all duration-150"
  onClick={handleThemeSelection}
>
  <Check size={18} className="mr-1" />
  Apply Changes
</button>
            </div>
           <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-start">
  <div className="min-w-0 lg:col-span-2 bg-[#15121f] rounded-2xl border border-white/10 p-4 sm:p-6">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[40vh] lg:max-h-[calc(80vh-200px)] overflow-auto p-2">
      {resumeTemplates.map((template, index) => (
        <TemplateCard
          key={`templates_${index}`}
          thumbnailImg={template.thumbnailImg}
          isSelected={selectedTemplate.index === index}
          onSelect={() =>
            setSelectedTemplate({
              theme: template.id,
              index,
            })
          }
        />
      ))}
    </div>
  </div>
  <div className="min-w-0 lg:col-span-3 bg-[#1b1727] rounded-2xl border border-white/10 p-4 sm:p-6 max-h-[60vh] lg:max-h-[calc(80vh-152px)] overflow-y-auto">
    <ScaledResume
      templateId={selectedTemplate?.theme || ""}
      resumeData={resumeData || DUMMY_RESUME_DATA}
    />
  </div>
</div>
        </div>
    );
};

export default ThemeSelector;