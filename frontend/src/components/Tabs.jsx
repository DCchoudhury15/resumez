import React from 'react';

const Tabs = ({tabs, activeTab, setActiveTab}) => {
    return (
        <div className='w-full my-2'>
            <div className='flex flex-wrap bg-zinc-900 p-1 rounded-xl border border-zinc-800'>
{tabs.map((tab)=>(
    <button key ={tab.label}
    className={`relative flex-1 sm:flex-none px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-bold rounded-xl transition-all
        ${activeTab===tab.label? "bg-zinc-800 text-zinc-100"
            : "text-zinc-500 hover:text-zinc-200"}`}
          onClick={()=>setActiveTab(tab.label)}>
            <span className='relative z-10'>
                {tab.label}
                {activeTab === tab.label &&(
                    <div className='absolute inset-0 bg-violet-500/10 rounded-lg '>
                        
                    </div>
                )}
            </span>
          </button>
))}
            </div>
        </div>
    );
};

export default Tabs;