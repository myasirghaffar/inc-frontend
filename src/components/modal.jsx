const Modal = ({ isOpen, onClose, children, className = "", title = "" }) => {
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className={`bg-white rounded-lg shadow-2xl w-full max-w-5xl modal-content ${className}`}>
                {/* Modal Header */}
                {title && (
                    <div className="flex items-center justify-between p-6 border-b">
                        <h2 className="text-2xl font-bold" style={{ color: '#031F42' }}>
                            {title}
                        </h2>
                        <button 
                            onClick={onClose} 
                            className="text-gray-500 hover:text-gray-700 text-3xl font-bold leading-none transition-colors duration-200"
                        >
                            &times;
                        </button>
                    </div>
                )}
                
                {/* Modal Content */}
                <div className={title ? "" : "p-6"}>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Modal;
