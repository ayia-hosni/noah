const LoadingSpinner = () => {
    return (
        <div className="fixed inset-0 bg-black flex items-center justify-center">
            <div className="text-center">
                <div
                    className="w-12 h-12 border-4 border-amber-500/30 border-t-amber-500 rounded-full mx-auto mb-4"
                    style={{ animation: 'spin 1s linear infinite' }}
                />
                <p className="text-amber-500 font-arabic text-lg">جاري التحميل...</p>
            </div>
            <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};

export default LoadingSpinner;
