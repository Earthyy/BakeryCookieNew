import React from 'react';
import { Link } from 'react-router-dom';

const DeveloperPortal = () => {
  const adminRoutes = [
    { name: 'Dashboard', path: '/dashboard', desc: 'หน้าแรกภาพรวมสถิติหลังบ้าน' },
    { name: 'List Materials', path: '/material', desc: 'รายการวัตถุดิบทั้งหมด' },
    { name: 'Create Material', path: '/material/create', desc: 'เพิ่มวัตถุดิบใหม่' },
    { name: 'List Shipping Costs', path: '/shipping', desc: 'รายการอัตราค่าขนส่ง' },
    { name: 'Create Shipping Cost', path: '/shipping/create', desc: 'เพิ่มขนส่งใหม่' },
    { name: 'Product Categories', path: '/category/prduct', desc: 'จัดการประเภทสินค้า' },
    { name: 'Package Categories', path: '/category/package', desc: 'จัดการประเภทบรรจุภัณฑ์' },
    { name: 'Order Status Categories', path: '/category/statusOrder', desc: 'ประเภทสถานะออเดอร์' },
    { name: 'List Products', path: '/product', desc: 'จัดการสินค้าทั้งหมด' },
    { name: 'Create Product', path: '/product/create', desc: 'สร้างสินค้าใหม่' },
    { name: 'List Packages', path: '/package', desc: 'จัดการบรรจุภัณฑ์' },
    { name: 'Admin Management', path: '/admin', desc: 'รายชื่อผู้ดูแลระบบ' },
    { name: 'Orders List', path: '/orderslist/all', desc: 'รายการคำสั่งซื้อของลูกค้า' },
    { name: 'Orders History', path: '/ordershistory', desc: 'ประวัติคำสั่งซื้อทั้งหมด' },
    { name: 'Order Statuses Management', path: '/status/orders', desc: 'จัดการสถานะคำสั่งซื้อ' },
    { name: 'Cart Statuses Management', path: '/status/cart', desc: 'จัดการสถานะตะกร้า' },
    { name: 'Customer Management', path: '/manager/customer', desc: 'จัดการข้อมูลลูกค้า' },
  ];

  const customerRoutes = [
    { name: 'Customer Home', path: '/home', desc: 'หน้าร้านค้าสำหรับลูกค้า' },
    { name: 'Guest Home', path: '/', desc: 'หน้าแรกบุคคลทั่วไป' },
    { name: 'Login Page', path: '/login', desc: 'หน้าเข้าสู่ระบบ' },
    { name: 'Sign Up Page', path: '/signup', desc: 'หน้าสมัครสมาชิก' },
    { name: 'Sign Up Step 2', path: '/signup/step2', desc: 'หน้าสมัครสมาชิก ขั้นตอนที่ 2' },
    { name: 'Customer Cart', path: '/cart/my-cart', desc: 'ตะกร้าสินค้าของฉัน' },
    { name: 'Customer Profile', path: '/profile', desc: 'ข้อมูลส่วนตัวของลูกค้า' },
    { name: 'Order Tracking', path: '/profile/orderTracking/my-orders', desc: 'ติดตามคำสั่งซื้อ' },
    { name: 'Order History', path: '/profile/orderHistory/my-history', desc: 'ประวัติสั่งซื้อลูกค้า' },
  ];

  return (
    <div style={{
      padding: '4rem 2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span style={{
          fontSize: '0.85rem',
          fontWeight: 600,
          color: '#007AFF',
          textTransform: 'uppercase',
          letterSpacing: '2px',
          background: 'rgba(0, 122, 255, 0.1)',
          padding: '0.5rem 1rem',
          borderRadius: '20px'
        }}>Developer Portal</span>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginTop: '1rem', letterSpacing: '-1px', color: 'var(--text-color)' }}>
          ทางเข้าด่วนทุกหน้าจอระบบ (Dev Route Links)
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginTop: '0.5rem' }}>
          หน้านี้ถูกสร้างขึ้นมาสำหรับการทดสอบเข้าสู่เมนูต่างๆ โดยไม่ต้องกรอกข้อมูลล็อกอินเนื่องจากยังไม่ได้เชื่อมต่อฐานข้อมูล
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem' }}>
        {/* Admin Section */}
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1.5rem', color: '#ff9500' }}>
            ⚙️ ระบบหลังบ้าน (Admin Operations)
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {adminRoutes.map((r, idx) => (
              <Link key={idx} to={r.path} style={{
                textDecoration: 'none',
                color: 'var(--text-color)',
                display: 'block',
                background: 'var(--active-bg)',
                border: '1px solid var(--border-color)',
                padding: '1.25rem',
                borderRadius: '16px',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 122, 255, 0.1)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = '#007AFF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--active-bg)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--border-color)';
              }}>
                <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{r.name}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{r.desc}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Customer Section */}
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1.5rem', color: '#34c759' }}>
            🛍️ ระบบหน้าร้านค้า (Customer & Guest)
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {customerRoutes.map((r, idx) => (
              <Link key={idx} to={r.path} style={{
                textDecoration: 'none',
                color: 'var(--text-color)',
                display: 'block',
                background: 'var(--active-bg)',
                border: '1px solid var(--border-color)',
                padding: '1.25rem',
                borderRadius: '16px',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 122, 255, 0.1)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = '#007AFF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--active-bg)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--border-color)';
              }}>
                <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{r.name}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{r.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperPortal;
