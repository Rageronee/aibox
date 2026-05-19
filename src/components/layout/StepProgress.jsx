import React from 'react';

const STEPS = [
  { num: 1, label: 'Idle' },
  { num: 2, label: 'Welcome' },
  { num: 3, label: 'Mode' },
  { num: 4, label: 'Payment' },
  { num: 5, label: 'Photo' },
  { num: 6, label: 'Filter' },
  { num: 7, label: 'Share' }
];

function StepProgress({ currentStep }) {
  // Map App steps (1-8) to Progress steps (1-7) where App step 2 = Progress step 1
  const activeProgressStep = currentStep - 1;

  return (
    <div className="fixed top-0 left-0 w-full z-[55] bg-surface-container-lowest/80 backdrop-blur-md border-b border-outline-variant/20 transition-all duration-500 shadow-sm">
      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop py-3 flex items-center justify-between overflow-x-auto hide-scrollbar gap-2 md:gap-4 text-[10px] md:text-xs font-label-sm uppercase tracking-wider">
        {STEPS.map((step, index) => {
          const isPassed = step.num < activeProgressStep;
          const isActive = step.num === activeProgressStep;
          const isFuture = step.num > activeProgressStep;

          let itemClass = "flex items-center gap-2 step-item transition-all ";
          let circleClass = "w-6 h-6 rounded-full flex items-center justify-center step-circle border-2 transition-all ";

          if (isPassed) {
            itemClass += "text-[#F99A03]";
            circleClass += "bg-[#F99A03] text-white border-[#F99A03]";
          } else if (isActive) {
            itemClass += "text-primary";
            circleClass += "bg-primary text-white border-primary ring-2 ring-primary/30 ring-offset-2";
          } else {
            itemClass += "text-on-surface-variant";
            circleClass += "bg-surface-container-high text-outline border-outline-variant";
          }

          return (
            <React.Fragment key={step.num}>
              <div className={itemClass}>
                <div className={circleClass}>{step.num}</div>
                <span className="hidden md:inline">{step.label}</span>
              </div>
              {index < STEPS.length - 1 && (
                <div className="flex-1 h-[2px] bg-outline-variant/30"></div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

export default StepProgress;
