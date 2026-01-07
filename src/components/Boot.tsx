/**
 * Boot/Splash Screen - Ultra-lightweight for instant first paint
 * NO imports, NO hooks, NO complex CSS - just a simple div
 */
const Boot = () => {
    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#0a0a0a',
                color: '#D4AF37',
                fontFamily: 'system-ui, sans-serif',
                zIndex: 9999,
            }}
        >
            <div
                style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    marginBottom: '1rem',
                    textAlign: 'center',
                }}
            >
                ابن عالمين
            </div>
            <div
                style={{
                    fontSize: '0.875rem',
                    opacity: 0.7,
                }}
            >
                جاري التحميل...
            </div>
        </div>
    );
};

export default Boot;
