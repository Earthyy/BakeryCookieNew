import React, { useState } from 'react';

const ErrorPopup = ({ onClose, handleConfirm, message, text }) => {
  const errorMessage = message?.response?.data?.message || message?.message || message || 'มีบางอย่างผิดพลาด กรุณารีเฟรชหน้าเว็บอีกครั้ง';
  const [showModal, setShowModal] = useState(true);

  const handleClose = () => {
    setShowModal(false);
    if (onClose) onClose();
  };

  const handleConfirmation = () => {
    setShowModal(false);
    if (handleConfirm) handleConfirm();
  };

  if (!showModal) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      animation: 'fadeIn 0.3s ease-out'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        width: '90%',
        maxWidth: '400px',
        borderRadius: '24px',
        padding: '2rem',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
        border: '1px solid rgba(255, 255, 255, 0.5)',
        textAlign: 'center',
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, sans-serif',
        animation: 'zoomIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)'
      }}>
        {/* iOS-Style Exclamation Circle */}
        <div style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          backgroundColor: '#FF3B30', // iOS System Red
          margin: '0 auto 1.25rem auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 16px rgba(255, 59, 48, 0.3)'
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
        </div>

        <h3 style={{
          fontSize: '1.2rem',
          fontWeight: 700,
          color: '#1C1C1E',
          marginBottom: '0.5rem',
          letterSpacing: '-0.3px'
        }}>{text || 'เกิดข้อผิดพลาด'}</h3>

        <p style={{
          fontSize: '0.95rem',
          color: '#3E3E42',
          lineHeight: '1.5',
          marginBottom: '1.75rem',
          wordBreak: 'break-word'
        }}>{errorMessage}</p>

        {import.meta.env.DEV && message?.serviceFile && (
          <p style={{
            fontSize: '0.85rem',
            color: '#FF3B30',
            fontWeight: '600',
            marginTop: '-1rem',
            marginBottom: '1.5rem',
            padding: '0.5rem 1rem',
            backgroundColor: '#FFEAEA',
            borderRadius: '8px',
            border: '1px solid #FFC1C1',
            display: 'inline-block',
            maxWidth: '100%',
            wordBreak: 'break-all'
          }}>
            Service: 📂 {message.serviceFile}
          </p>
        )}

        <div style={{
          display: 'flex',
          gap: '0.75rem',
          justifyContent: 'center'
        }}>
          <button 
            onClick={handleClose}
            style={{
              flex: 1,
              padding: '0.75rem',
              borderRadius: '14px',
              border: '1px solid rgba(0, 0, 0, 0.1)',
              backgroundColor: '#FFFFFF',
              color: '#1C1C1E',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'background-color 0.2s',
              fontSize: '0.9rem'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F2F2F7'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FFFFFF'}
          >
            Close
          </button>
          
          {handleConfirm && (
            <button 
              onClick={handleConfirmation}
              style={{
                flex: 1,
                padding: '0.75rem',
                borderRadius: '14px',
                border: 'none',
                backgroundColor: '#FF3B30',
                color: '#FFFFFF',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background-color 0.2s',
                fontSize: '0.9rem',
                boxShadow: '0 4px 12px rgba(255, 59, 48, 0.2)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E03B30'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FF3B30'}
            >
              Confirm
            </button>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes zoomIn {
          from { transform: scale(0.92); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ErrorPopup;
