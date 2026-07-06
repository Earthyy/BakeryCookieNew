import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import LoadingPopup from '../components/untils/popUp/loading';
import liff from '@line/liff'

const API_URL = import.meta.env.VITE_API_Port
const API_LINE_LOGIN = import.meta.env.VITE_LINE_LOGIN

//ระบบ login (Mocked to bypass database connection)
export const login = async (userName, passWord) => {
  try {
    // Return dummy login response for development bypass
    return {
      status: 200,
      data: {
        message: "login complete",
        token: "mocked-jwt-token-for-dev",
        tokenAdmin: "mocked-jwt-admin-token-for-dev",
        role: userName === 'admin' ? 'admin' : 'user'
      }
    };
  } catch (error) {
    throw error;
  }
};

export const loginLINE = async (profile) => {
  try {
    return {
      status: 200,
      data: {
        message: "login complete",
        token: "mocked-jwt-token-for-line-dev",
        role: "user"
      }
    };
  } catch (error) {
    throw error;
  }
};

export const logout = async () => {
  try {
    removeToken()
  } catch (error) {
    console.error("Error logout:", error);
    throw error;
  }
};

export const logoutAdmin = async () => {
  try {
    removeTokenAdmin()
  } catch (error) {
    console.error("Error logout:", error);
    throw error;
  }
};

// ==========================================
// 🛡️ AUTH BYPASS GUARDS (Senior Dev Development Mode)
// ==========================================

export const ProtectedRouteAdmin = () => {
  // บายพาสระบบล็อกอินทั้งหมดเพื่อให้เข้าถึงหน้าระบบด้วย URL ได้ทันที
  console.log("🛠️ Dev Mode: ProtectedRouteAdmin bypassed");
  return <Outlet />;
};

export const ProtectedRouteCustomer = () => {
  console.log("🛠️ Dev Mode: ProtectedRouteCustomer bypassed");
  return <Outlet />;
};

export const CheckRouteCustomer = () => {
  console.log("🛠️ Dev Mode: CheckRouteCustomer bypassed");
  return <Outlet />;
};

export const CheckRouteAdmin = () => {
  console.log("🛠️ Dev Mode: CheckRouteAdmin bypassed");
  return <Outlet />;
};

// ฟังก์ชันในการลบ token
function removeToken() {
  localStorage.removeItem('token');
  localStorage.removeItem('TOKEN_KEY');
  localStorage.removeItem('tokenPostManAPI');
  localStorage.removeItem('EXPIRATION_KEY');
  console.log('Token removed');
}

// ฟังก์ชันในการตรวจสอบและลบ token อัตโนมัติ
function autoRemoveToken(token) {
  // Bypassed in dev mode
}

function removeTokenAdmin() {
  localStorage.removeItem('tokenAdmin');
  localStorage.removeItem('TOKEN_KEY');
  localStorage.removeItem('tokenPostManAPI');
  localStorage.removeItem('EXPIRATION_KEY');
  console.log('Admin Token removed');
}

function autoRemoveTokenAdmin(token) {
  // Bypassed in dev mode
}