
import { useState } from 'react'
import { FiX, FiPlus, FiSearch, FiDownload } from 'react-icons/fi'
import LoadingSpinner from '../components/LoadingSpinner'
import symptomService from '../services/symptomService'
import reportService from '../services/reportService'
import ReactMarkdown from 'react-markdown'
import toast from 'react-hot-toast'

const COMMON_SYMPTOMS = [
    'Fever', 'Headache', 'Cough', 'Sore Throat', 'Fatigue',
    'Body Pain', 'Nausea', 'Vomiting', 'Diarrhea', 'Chest Pain',
    'Shortness of Breath', 'Dizziness', 'Runny Nose',
    'Loss of Appetite', 'Rash', 'Joint Pain', 'Back Pain',
    'Stomach Pain', 'Chills', 'Night Sweats',
]

export default function SymptomChecker() {
    const [selected, setSelected] = useState([])
    const [custom, setCustom] = useState('')
    const [additionalInfo, setAdditionalInfo] = useState('')
    const [result, setResult] = useState(null)
    const [loading, setLoading] = useState(false)
    const [reportLoading, setReportLoading] = useState(false)

    const toggleSymptom = (symptom) => {
        setSelected((prev) =>
            prev.includes(symptom)
                ? prev.filter((s) => s !== symptom)
                : [...prev, symptom]
        )
        setResult(null)
    }

    const addCustom = () => {
        const trimmed = custom.trim()

        if (trimmed && !selected.some(
            (s) => s.toLowerCase() === trimmed.toLowerCase()
        )) {
            setSelected((prev) => [...prev, trimmed])
            setCustom('')
            setResult(null)
        }
    }

    const checkSymptoms = async () => {
        if (selected.length === 0) {
            toast.error('Please select at least one symptom')
            return
        }

        setLoading(true)
        setResult(null)

        try {
            const response = await symptomService.checkSymptoms(
                selected,
                additionalInfo
            )

            setResult(response)
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'Failed to analyze symptoms. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    const downloadReport = async () => {
        if (!result?.id) {
            toast.error('Analysis ID not found')
            return
        }

        setReportLoading(true)

        try {
            const pdfBlob = await reportService.downloadSymptomReport(result.id)

            const url = window.URL.createObjectURL(pdfBlob)
            const link = document.createElement('a')

            link.href = url
            link.download = 'medical-report.pdf'

            document.body.appendChild(link)
            link.click()
            link.remove()

            window.URL.revokeObjectURL(url)

            toast.success('Medical report downloaded successfully')
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'Failed to download medical report'
            )
        } finally {
            setReportLoading(false)
        }
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h1 className="page-title">Symptom Checker</h1>
                <p className="text-white/40 text-sm mt-1">
                    Select your symptoms for AI-powered analysis
                </p>
            </div>

            {/* Common Symptoms */}
            <div className="glass-card p-6 rounded-2xl">
                <h2 className="section-title mb-4">Select Symptoms</h2>

                <div className="flex flex-wrap gap-2">
                    {COMMON_SYMPTOMS.map((symptom) => (
                        <button
                            key={symptom}
                            type="button"
                            onClick={() => toggleSymptom(symptom)}
                            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
                                selected.includes(symptom)
                                    ? 'bg-blue-500/30 border-blue-500/60 text-blue-300'
                                    : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30 hover:text-white'
                            }`}
                        >
                            {selected.includes(symptom) ? '✓ ' : '+ '}
                            {symptom}
                        </button>
                    ))}
                </div>

                {/* Custom Symptom */}
                <div className="mt-4 flex gap-2">
                    <input
                        type="text"
                        placeholder="Add a custom symptom..."
                        className="input-field flex-1"
                        value={custom}
                        onChange={(e) => setCustom(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault()
                                addCustom()
                            }
                        }}
                    />

                    <button
                        type="button"
                        onClick={addCustom}
                        className="btn-secondary flex items-center gap-2 text-sm"
                    >
                        <FiPlus size={16} />
                        Add
                    </button>
                </div>
            </div>

            {/* Selected Symptoms */}
            {selected.length > 0 && (
                <div className="glass-card p-4 rounded-2xl">
                    <p className="text-white/50 text-xs uppercase font-semibold mb-3">
                        Selected ({selected.length})
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {selected.map((symptom) => (
                            <span
                                key={symptom}
                                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-sm"
                            >
                                {symptom}

                                <button
                                    type="button"
                                    onClick={() => toggleSymptom(symptom)}
                                    className="ml-1 hover:text-red-300"
                                    aria-label={`Remove ${symptom}`}
                                >
                                    <FiX size={12} />
                                </button>
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Additional Information */}
            <div className="glass-card p-6 rounded-2xl">
                <label className="block text-white/60 text-sm mb-2">
                    Additional Information (optional)
                </label>

                <textarea
                    rows={3}
                    placeholder="Describe when your symptoms started or provide other relevant details..."
                    className="input-field resize-none"
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                />
            </div>

            {/* Analyze Button */}
            <button
                type="button"
                onClick={checkSymptoms}
                disabled={loading || selected.length === 0}
                className="btn-primary flex items-center gap-2 disabled:opacity-50"
            >
                <FiSearch size={16} />
                {loading
                    ? 'Analyzing...'
                    : `Analyze ${selected.length} Symptom${selected.length !== 1 ? 's' : ''}`}
            </button>

            {/* Loading */}
            {loading && (
                <LoadingSpinner text="Analyzing your symptoms with AI..." />
            )}

            {/* AI Results */}
            {result && (
                <div className="glass-card p-6 rounded-2xl border border-blue-500/20">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-lg">
                            🤖
                        </div>

                        <h2 className="section-title">AI Analysis</h2>
                    </div>

                    <div className="prose prose-invert prose-sm max-w-none text-white/80 leading-relaxed">
                        <ReactMarkdown>{result.aiAnalysis}</ReactMarkdown>
                    </div>

                    {/* Download Medical Report */}
                    <button
                        type="button"
                        onClick={downloadReport}
                        disabled={reportLoading}
                        className="btn-primary flex items-center gap-2 mt-6 disabled:opacity-50"
                    >
                        <FiDownload size={16} />
                        {reportLoading
                            ? 'Downloading...'
                            : 'Download Medical Report'}
                    </button>

                    <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                        <p className="text-yellow-300/70 text-xs">
                            ⚠️ This is not a medical diagnosis. Consult a qualified
                            healthcare professional for medical concerns. For severe
                            symptoms such as chest pain or difficulty breathing, seek
                            emergency medical care.
                        </p>
                    </div>
                </div>
            )}

        </div>
    )
}
