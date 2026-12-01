import { useState } from 'react';
import { ArrowRight, CheckCircle } from '@phosphor-icons/react';
import Logo from '@shared/Logo';

export default function App() {
    const [step, setStep] = useState(1);

    return (
        <div className="min-h-screen bg-beige-lighter">
            <header className="bg-white border-b border-brand-grey-200 px-4 py-3">
                <Logo style={{ height: 28 }} />
            </header>

            <main className="max-w-md mx-auto px-4 py-10">
                {step === 1 ? (
                    <div className="bg-white rounded-2xl shadow-xs p-6">
                        <h1 className="text-2xl font-bold mb-2">Book a private chef</h1>
                        <p className="text-new-copy mb-6">Replace this with the screen you want to test.</p>
                        <button
                            onClick={() => setStep(2)}
                            className="w-full flex items-center justify-center gap-2 bg-brand-primary text-white font-medium rounded-lg py-3">
                            Continue <ArrowRight weight="bold" />
                        </button>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-xs p-6 text-center">
                        <CheckCircle size={48} weight="fill" className="text-brand-violet-650 mx-auto mb-3" />
                        <h1 className="text-2xl font-bold mb-2">Done</h1>
                        <button onClick={() => setStep(1)} className="text-brand-violet-650 font-medium">
                            Start again
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}
