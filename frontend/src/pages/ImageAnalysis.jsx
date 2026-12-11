
import { useState, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import ReactMarkdown from 'react-markdown'
import { toast } from 'react-hot-toast'
import {
    Upload,
    X,
    Image as ImageIcon,
    Sparkles,
    Loader2
} from 'lucide-react'

import imageService from '../services/imageService'

const IMAGE_TYPES = [
    { value: 'SKIN', label: 'Skin' },
    { value: 'EYE', label: 'Eye' },
    { value: 'TONGUE', label: 'Tongue' },
    { value: 'OTHER', label: 'Other' }
]

function ImageAnalysis() {

    const [file, setFile] = useState(null)
    const [preview, setPreview] = useState(null)
    const [imageType, setImageType] = useState('SKIN')
    const [analysis, setAnalysis] = useState('')
    const [loading, setLoading] = useState(false)

    // Clean up preview URL when component unmounts or preview changes
    useEffect(() => {
        if (!preview) return

        return () => {
            URL.revokeObjectURL(preview)
        }
    }, [preview])

    // Handle image upload
    const onDrop = (acceptedFiles) => {
        const selectedFile = acceptedFiles[0]

        if (!selectedFile) return

        setFile(selectedFile)
        setPreview(URL.createObjectURL(selectedFile))
        setAnalysis('')
    }

    // Remove selected image
    const clearImage = () => {
        setFile(null)
        setPreview(null)
        setAnalysis('')
    }

    // Dropzone configuration
    const {
        getRootProps,
        getInputProps,
        isDragActive
    } = useDropzone({
        onDrop,
        accept: {
            'image/jpeg': ['.jpg', '.jpeg'],
            'image/png': ['.png'],
            'image/webp': ['.webp']
        },
        maxFiles: 1,
        multiple: false
    })

    // Analyze uploaded image
    const handleAnalyze = async () => {

        if (!file) {
            toast.error('Please upload an image first')
            return
        }

        try {
            setLoading(true)
            setAnalysis('')

            const response = await imageService.analyzeImage(
                file,
                imageType
            )

            if (response.success) {
                setAnalysis(response.data)
                toast.success('Image analyzed successfully')
            } else {
                toast.error(response.message || 'Analysis failed')
            }

        } catch (error) {
            console.error('Image analysis error:', error)

            toast.error(
                error.response?.data?.message ||
                'Failed to analyze image'
            )

        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8">

            {/* Page Header */}
            <div>
                <div className="flex items-center gap-3 mb-2">

                    <div className="p-3 rounded-xl bg-purple-500/10">
                        <ImageIcon className="w-7 h-7 text-purple-400" />
                    </div>

                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            Image Analysis
                        </h1>

                        <p className="text-gray-400 mt-1">
                            Upload a medical image for AI-powered visual analysis
                        </p>
                    </div>

                </div>
            </div>

            {/* Image Type Selection */}
            <div className="bg-[#1e293b] border border-gray-700 rounded-2xl p-6">

                <h2 className="text-lg font-semibold text-white mb-4">
                    Select Image Type
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

                    {IMAGE_TYPES.map((type) => (
                        <button
                            key={type.value}
                            type="button"
                            onClick={() => setImageType(type.value)}
                            className={`p-4 rounded-xl border transition-all ${
                                imageType === type.value
                                    ? 'border-purple-500 bg-purple-500/10 text-purple-400'
                                    : 'border-gray-700 bg-[#101827] text-gray-300 hover:border-gray-500'
                            }`}
                        >
                            {type.label}
                        </button>
                    ))}

                </div>
            </div>

            {/* Image Upload */}
            <div className="bg-[#1e293b] border border-gray-700 rounded-2xl p-6">

                <h2 className="text-lg font-semibold text-white mb-4">
                    Upload Medical Image
                </h2>

                {!preview ? (

                    <div
                        {...getRootProps()}
                        className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${
                            isDragActive
                                ? 'border-purple-500 bg-purple-500/10'
                                : 'border-gray-600 hover:border-purple-500'
                        }`}
                    >
                        <input {...getInputProps()} />

                        <Upload className="w-12 h-12 text-purple-400 mx-auto mb-4" />

                        <p className="text-white font-medium">
                            {isDragActive
                                ? 'Drop your image here'
                                : 'Drag and drop your image here'}
                        </p>

                        <p className="text-gray-400 text-sm mt-2">
                            or click to browse files
                        </p>

                        <p className="text-gray-500 text-xs mt-4">
                            Supported formats: JPG, PNG, WEBP
                        </p>

                    </div>

                ) : (

                    <div className="relative">

                        <img
                            src={preview}
                            alt="Selected medical image"
                            className="max-h-96 w-full object-contain rounded-xl bg-[#101827]"
                        />

                        <button
                            type="button"
                            onClick={clearImage}
                            className="absolute top-3 right-3 p-2 rounded-full bg-red-500 text-white hover:bg-red-600"
                        >
                            <X size={20} />
                        </button>

                        <p className="text-gray-400 text-sm mt-3 text-center">
                            {file?.name}
                        </p>

                    </div>

                )}

            </div>

            {/* Analyze Button */}
            <button
                type="button"
                onClick={handleAnalyze}
                disabled={!file || loading}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold transition-all"
            >
                {loading ? (
                    <>
                        <Loader2 className="animate-spin" size={20} />
                        Analyzing Image...
                    </>
                ) : (
                    <>
                        <Sparkles size={20} />
                        Analyze Image
                    </>
                )}
            </button>

            {/* Analysis Result */}
            {analysis && (
                <div className="bg-[#1e293b] border border-gray-700 rounded-2xl p-6">

                    <div className="flex items-center gap-3 mb-5">

                        <Sparkles className="text-purple-400" size={24} />

                        <h2 className="text-xl font-bold text-white">
                            AI Analysis Result
                        </h2>

                    </div>

                    <div className="prose prose-invert max-w-none text-gray-300">
                        <ReactMarkdown>
                            {analysis}
                        </ReactMarkdown>
                    </div>

                    <div className="mt-6 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30">

                        <p className="text-yellow-300 text-sm">
                            ⚠️ This AI analysis is for informational purposes
                            only. It is not a medical diagnosis. Please consult
                            a qualified healthcare professional.
                        </p>

                    </div>

                </div>
            )}

        </div>
    )
}

export default ImageAnalysis
