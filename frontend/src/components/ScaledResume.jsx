import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import RenderResume from './RenderResume';

// The templates shrink themselves with a CSS transform, which does not shrink
// the space they take up. This wrapper measures the width it really has, passes
// it to the template, and sets its own height to the scaled height so the page
// never spills out of its box.
const ScaledResume = ({ templateId, resumeData }) => {
    const outerRef = useRef(null);
    const innerRef = useRef(null);
    const [width, setWidth] = useState(0);
    const [height, setHeight] = useState(0);

    useEffect(() => {
        const el = outerRef.current;
        if (!el) return;
        const ro = new ResizeObserver(() => setWidth(el.clientWidth));
        ro.observe(el);
        setWidth(el.clientWidth);
        return () => ro.disconnect();
    }, []);

    // The template applies its scale in its own effect, and content edits change
    // its height, so watch its DOM and re-measure whenever it changes.
    useLayoutEffect(() => {
        const box = innerRef.current;
        if (!box) return;
        const measure = () => {
            const page = box.firstElementChild;
            if (!page) return;
            const h = page.getBoundingClientRect().height;
            setHeight(prev => (Math.abs(h - prev) > 1 ? h : prev));
        };
        measure();
        const mo = new MutationObserver(measure);
        mo.observe(box, { attributes: true, childList: true, subtree: true, characterData: true });
        const raf = requestAnimationFrame(measure);
        return () => { mo.disconnect(); cancelAnimationFrame(raf); };
    }, [width, templateId]);

    return (
        <div ref={outerRef} className='w-full min-w-0'>
            <div
                ref={innerRef}
                className='overflow-hidden rounded-md bg-white shadow-[0_20px_60px_-25px_rgba(0,0,0,0.8)]'
                style={{ height: height || undefined }}
            >
                {width > 0 && (
                    <RenderResume templateId={templateId} resumeData={resumeData} containerWidth={width} />
                )}
            </div>
        </div>
    );
};

export default ScaledResume;
