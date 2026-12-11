function LoadingSpinner() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#101827]">
            <div className="text-center">
                <div className="w-12 h-12 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin mx-auto" />

                <p className="mt-4 text-sm text-slate-400">
                    Loading AI Medical Assistant...
                </p>
            </div>
        </div>
    )
}

export default LoadingSpinner
