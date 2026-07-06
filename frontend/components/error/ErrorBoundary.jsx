import React, { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null, 
      errorInfo: null,
      showDetails: false 
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error("💥 Senior Error Boundary caught an exception:", error, errorInfo);
    // Here, you can log error details to your backend reporting service (e.g. Sentry/LogRocket)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null, showDetails: false });
    window.location.reload(); // Reloading the window handles unstable React state better
  };

  handleCopy = () => {
    const errorLog = `
Error: ${this.state.error?.toString()}
Component Stack: ${this.state.errorInfo?.componentStack}
    `;
    navigator.clipboard.writeText(errorLog)
      .then(() => alert('คัดลอกรายละเอียดความเสียหายลงคลิปบอร์ดแล้ว (Copied to clipboard)'))
      .catch(err => console.error('Could not copy text: ', err));
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0F0F12', // Apple Deep Slate Dark
          color: '#FFFFFF',
          padding: '2rem',
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif'
        }}>
          <div style={{
            background: 'rgba(28, 28, 30, 0.7)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '28px',
            width: '100%',
            maxWidth: '650px',
            padding: '3rem',
            boxShadow: '0 30px 60px rgba(0, 0, 0, 0.4)',
            textAlign: 'center'
          }}>
            {/* Animated Crash Icon */}
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #FF9500, #FF3B30)', // Apple Warning gradient
              margin: '0 auto 2rem auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 12px 24px rgba(255, 59, 48, 0.25)'
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                <line x1="12" y1="9" x2="12" y2="13"></line>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
            </div>

            <span style={{
              fontSize: '0.8rem',
              fontWeight: 700,
              color: '#FF453A',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}>System Error Guard</span>
            
            <h1 style={{
              fontSize: '2rem',
              fontWeight: 800,
              marginTop: '0.75rem',
              marginBottom: '1rem',
              letterSpacing: '-0.5px'
            }}>การประมวลผลหน้าต่างนี้เสียหาย</h1>
            
            <p style={{
              fontSize: '1.05rem',
              color: '#8E8E93',
              lineHeight: '1.6',
              marginBottom: '2.5rem'
            }}>
              แอปพลิเคชันเกิดความเสียหายเนื่องจากรันไทม์ขัดข้อง (Runtime Exception) เพื่อความปลอดภัยระบบจึงทำการตัดการทำงานเพื่อป้องกันข้อมูลเสียหาย
            </p>

            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              marginBottom: '2.5rem'
            }}>
              <button 
                onClick={this.handleReset}
                style={{
                  flex: 1,
                  padding: '0.9rem',
                  borderRadius: '14px',
                  border: 'none',
                  backgroundColor: '#007AFF', // iOS Blue
                  color: '#FFFFFF',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  transition: 'background-color 0.2s',
                  boxShadow: '0 4px 12px rgba(0, 122, 255, 0.25)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0062CC'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#007AFF'}
              >
                ลองใหม่อีกครั้ง (Retry)
              </button>

              <a 
                href="/portal"
                style={{
                  flex: 1,
                  padding: '0.9rem',
                  borderRadius: '14px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'}
              >
                หน้าหลักเดฟ (Dev Portal)
              </a>
            </div>

            {/* Error Details Accordion */}
            <div style={{ textAlign: 'left' }}>
              <div 
                onClick={() => this.setState(prev => ({ showDetails: !prev.showDetails }))}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  padding: '1rem',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '12px',
                  fontSize: '0.9rem',
                  color: '#8E8E93',
                  fontWeight: 500
                }}
              >
                <span>🔍 ดูรายละเอียดข้อผิดพลาด (Technical Details)</span>
                <span>{this.state.showDetails ? '▲' : '▼'}</span>
              </div>

              {this.state.showDetails && (
                <div style={{
                  marginTop: '1rem',
                  padding: '1.5rem',
                  background: '#000000',
                  borderRadius: '14px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  maxHeight: '250px',
                  overflowY: 'auto',
                  fontFamily: 'SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace',
                  fontSize: '0.8rem',
                  color: '#FF453A'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: '#AEAEB2' }}>
                    <span>Crash Report:</span>
                    <button 
                      onClick={this.handleCopy}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#007AFF',
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: '0.8rem'
                      }}
                    >
                      Copy Log
                    </button>
                  </div>
                  <strong style={{ display: 'block', marginBottom: '0.5rem' }}>
                    {this.state.error && this.state.error.toString()}
                  </strong>
                  <pre style={{ color: '#E5E5EA', whiteSpace: 'pre-wrap' }}>
                    {this.state.errorInfo && this.state.errorInfo.componentStack}
                  </pre>
                </div>
              )}
            </div>

          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;