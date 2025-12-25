import React from 'react';

const StepIndicator = ({ steps, currentStep: step }) => {
    return (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {steps.map((stepNum, index) => (
                <React.Fragment key={stepNum}>
                    <div className="flex items-center">
                        <div
                            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-medium ${stepNum < step
                                ? 'bg-[#F39C12] border-[#F39C12] text-white'
                                : stepNum === step
                                    ? 'bg-[#F39C12] border-[#F39C12] text-white'
                                    : 'bg-white border-[#E5E7EB] text-[#6B7280]'
                                }`}
                        >
                            {stepNum}
                        </div>
                    </div>
                    {index < steps.length - 1 && (
                        <div
                            className={`w-12 sm:w-16 h-0.5 mx-2 ${stepNum < step ? 'bg-[#F39C12]' : 'bg-[#E5E7EB]'
                                }`}
                        />
                    )}
                </React.Fragment>
            ))}
        </div>
    );
};

export default StepIndicator;
