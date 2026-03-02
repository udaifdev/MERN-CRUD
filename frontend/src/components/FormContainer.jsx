import React from 'react';

const FormContainer = ({ children }) => {
    return (
        <div className="flex flex-col justify-center py-12 sm:px-6 lg:px-8 w-full relative z-10">
            <div className="sm:mx-auto sm:w-full sm:max-w-md w-full px-4 sm:px-0">
                <div className="bg-white/80 backdrop-blur-lg py-8 px-6 shadow-2xl sm:rounded-2xl sm:px-10 border border-white/40">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default FormContainer;
