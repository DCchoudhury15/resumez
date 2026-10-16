import React from 'react';
import { Check } from 'lucide-react';

const StepProgress = ({ progress }) => {
    const label = progress < 25 ? "Getting started" : progress < 50 ? "Making progress" : progress < 75 ? "Almost there" : progress < 100 ? "Nearly done" : "All sections filled";
    return (
        <div className='px-6 pt-6 sm:px-8'>
            <div className='mb-2 flex items-center justify-between text-xs'>
                <span className='font-medium uppercase tracking-[0.16em] text-zinc-500'>{label}</span>
                <span className='flex items-center gap-1.5 font-semibold text-zinc-300'>
                    {progress === 100 && <Check size={12} className='text-emerald-400' />}
                    {progress}%
                </span>
            </div>
            <div className='h-1 w-full overflow-hidden rounded-full bg-white/10'>
                <div className='h-full rounded-full bg-violet-400 transition-all duration-700 ease-out' style={{ width: `${progress}%` }} />
            </div>
        </div>
    );
};

export default StepProgress;
