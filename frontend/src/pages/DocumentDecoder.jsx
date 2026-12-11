import { useState } from 'react'
import documentService from '../services/documentService.js'

function DocumentDecoder() {
    const [file, setFile] = useState(null)
    const [preview, setPreview] = useState(null)
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [error, setError] = useState('')

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0]

        if (!selectedFile) return

        const allowedTypes = ['image/jpeg', 'image/png']

        if (!allowedTypes.includes(selectedFile.type)) {
            setError('Only JPG and PNG images are supported.')
            return
        }

        if (selectedFile.size > 10 * 1024 * 1024) {
            setError('File size must be less than 10 MB.')
            return
        }

        setFile(selectedFile)
        setPreview(URL.createObjectURL(selectedFile))
        setResult(null)
        setError('')
    }

    const handleUpload = async () => {
        if (!file) {
            setError('Please select a document image first.')
            return
        }

        try {
            setLoading(true)
            setError('')
            setResult(null)

            const response = await documentService.uploadDocument(
                file,
                'DOCUMENT'
            )

            setResult(response)
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to analyze the document. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    const handleRemoveFile = () => {
        if (preview) {
            URL.revokeObjectURL(preview)
        }

        setFile(null)
        setPreview(null)
        setResult(null)
        setError('')
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="mx-auto max-w-4xl">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Document OCR
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Upload a medical document to extract its text
                        and get an AI-powered analysis.
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

                    <label className="mb-3 block font-semibold text-gray-700">
                        Upload Medical Document
                    </label>

                    <input
                        type="file"
                        accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                        onChange={handleFileChange}
                        className="block w-full rounded-lg border border-gray-300 p-3 text-sm"
                    />

                    {preview && (
                        <div className="mt-5">
                            <img
                                src={preview}
                                alt="Document preview"
                                className="max-h-80 rounded-lg border border-gray-200 object-contain"
                            />

                            <p className="mt-2 text-sm text-gray-600">
                                {file?.name}
                            </p>

                            <button
                                onClick={handleRemoveFile}
                                className="mt-2 text-sm font-medium text-red-600 hover:text-red-700"
                            >
                                Remove file
                            </button>
                        </div>
                    )}

                    {error && (
                        <p className="mt-4 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        onClick={handleUpload}
                        disabled={!file || loading}
                        className="mt-6 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                    >
                        {loading ? 'Analyzing Document...' : 'Analyze Document'}
                    </button>
                </div>

                {loading && (
                    <div className="mt-6 rounded-xl bg-white p-6 text-center shadow-sm">
                        <p className="text-gray-600">
                            Extracting text and analyzing your document...
                        </p>
                    </div>
                )}

                {result && (
                    <div className="mt-6 space-y-6">

                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-4 text-xl font-bold text-gray-800">
                                Extracted Text
                            </h2>

                            <pre className="whitespace-pre-wrap break-words rounded-lg bg-gray-50 p-4 text-sm text-gray-700">
                                {result.extractedText}
                            </pre>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-4 text-xl font-bold text-gray-800">
                                AI Document Analysis
                            </h2>

                            <div className="whitespace-pre-wrap text-sm leading-7 text-gray-700">
                                {result.aiAnalysis}
                            </div>
                        </div>

                        <p className="text-sm text-gray-500">
                            This AI-generated analysis is for informational
                            purposes only and is not a substitute for
                            professional medical advice.
                        </p>
                    </div>
                )}

            </div>
        </div>
    )
}

export default DocumentDecoder
