
import { FiFileText, FiDownload } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

export default function MedicalReport() {
    const navigate = useNavigate()

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h1 className="page-title">Medical Report</h1>
                <p className="text-white/40 text-sm mt-1">
                    Generate and download your medical symptom analysis report
                </p>
            </div>

            {/* Report Card */}
            <div className="glass-card p-8 rounded-2xl text-center">

                <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center mx-auto mb-5">
                    <FiFileText size={30} className="text-blue-400" />
                </div>

                <h2 className="text-xl font-semibold text-white mb-2">
                    Medical Symptom Analysis Report
                </h2>

                <p className="text-white/50 text-sm max-w-md mx-auto mb-6">
                    Analyze your symptoms first to generate a personalized
                    medical report containing your reported symptoms and AI analysis.
                </p>

                <button
                    type="button"
                    onClick={() => navigate('/symptoms')}
                    className="btn-primary inline-flex items-center gap-2"
                >
                    <FiDownload size={16} />
                    Go to Symptom Checker
                </button>

            </div>

            {/* Information */}
            <div className="glass-card p-5 rounded-2xl">
                <h3 className="text-white font-medium mb-2">
                    How to generate your report
                </h3>

                <ol className="text-white/50 text-sm space-y-2 list-decimal list-inside">
                    <li>Open the Symptom Checker.</li>
                    <li>Select your symptoms and provide additional information.</li>
                    <li>Click Analyze Symptoms.</li>
                    <li>After analysis, click Download Medical Report.</li>
                    <li>Your PDF report will be downloaded.</li>
                </ol>
            </div>

        </div>
    )
}
