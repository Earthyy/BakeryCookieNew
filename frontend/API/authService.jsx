import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Navigate, Outlet } from 'react-router-dom';
import LoadingPopup from '../components/untils/popUp/loading';

const API_URL = import.meta.env.VITE_API_Port;

// Real login calling backend API
export const login = async (userName, passWord) => {
  try {
    const response = await axios.post(`${API_URL}/login`, { userName, passWord });
    return response;
  } catch (error) {
    throw error;
  }
};

export const loginLINE = async (profile) => {
  try {
    const response = await axios.post(`${API_URL}/login-line/customer`, { profile });
    return response;
  } catch (error) {
    throw error;
  }
};

export const logout = async () => {
  try {
    removeToken();
  } catch (error) {
    console.error("Error logout:", error);
    throw error;
  }
};

export const logoutAdmin = async () => {
  try {
    removeTokenAdmin();
  } catch (error) {
    console.error("Error logout:", error);
    throw error;
  }
};

// ==========================================
// 🛡️ AUTH GUARDS (Real Implementation)
// ==========================================

export const ProtectedRouteAdmin = () => {
  const [isAdmin, setIsAdmin] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const tokenAdmin = localStorage.getItem('tokenAdmin');

  useEffect(() => {
    const verify = async () => {
      if (!tokenAdmin) {
        setIsAdmin(false);
        setIsLoading(false);
        return;
      }
      try {
        const res = await axios.get(`${API_URL}/verifyAdmin`, {
          headers: {
            'authorization': `Bearer ${tokenAdmin}`
          }
        });
        if (res.status === 200 && res.data.isAdmin === 'admin') {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      } catch (err) {
        setIsAdmin(false);
      } finally {
        setIsLoading(false);
      }
    };
    verify();
  }, [tokenAdmin]);

  if (isLoading) {
    return <LoadingPopup isLoading={true} />;
  }

  return isAdmin ? <Outlet /> : <Navigate to="/login" replace />;
};

export const ProtectedRouteCustomer = () => {
  const [isCustomer, setIsCustomer] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const verify = async () => {
      if (!token) {
        setIsCustomer(false);
        setIsLoading(false);
        return;
      }
      try {
        const res = await axios.get(`${API_URL}/verifyCustomer`, {
          headers: {
            'authorization': `Bearer ${token}`
          }
        });
        if (res.status === 200 && res.data.isCustomer === 'customer') {
          setIsCustomer(true);
        } else {
          setIsCustomer(false);
        }
      } catch (err) {
        setIsCustomer(false);
      } finally {
        setIsLoading(false);
      }
    };
    verify();
  }, [token]);

  if (isLoading) {
    return <LoadingPopup isLoading={true} />;
  }

  return isCustomer ? <Outlet /> : <Navigate to="/login" replace />;
};

export const CheckRouteCustomer = () => {
  const [isCustomer, setIsCustomer] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const verify = async () => {
      if (!token) {
        setIsCustomer(false);
        setIsLoading(false);
        return;
      }
      try {
        const res = await axios.get(`${API_URL}/verifyCustomer`, {
          headers: {
            'authorization': `Bearer ${token}`
          }
        });
        if (res.status === 200 && res.data.isCustomer === 'customer') {
          setIsCustomer(true);
        } else {
          setIsCustomer(false);
        }
      } catch (err) {
        setIsCustomer(false);
      } finally {
        setIsLoading(false);
      }
    };
    verify();
  }, [token]);

  if (isLoading) {
    return <LoadingPopup isLoading={true} />;
  }

  return isCustomer ? <Navigate to="/home" replace /> : <Outlet />;
};

export const CheckRouteAdmin = () => {
  const [isAdmin, setIsAdmin] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const tokenAdmin = localStorage.getItem('tokenAdmin');

  useEffect(() => {
    const verify = async () => {
      if (!tokenAdmin) {
        setIsAdmin(false);
        setIsLoading(false);
        return;
      }
      try {
        const res = await axios.get(`${API_URL}/verifyAdmin`, {
          headers: {
            'authorization': `Bearer ${tokenAdmin}`
          }
        });
        if (res.status === 200 && res.data.isAdmin === 'admin') {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      } catch (err) {
        setIsAdmin(false);
      } finally {
        setIsLoading(false);
      }
    };
    verify();
  }, [tokenAdmin]);

  if (isLoading) {
    return <LoadingPopup isLoading={true} />;
  }

  return isAdmin ? <Navigate to="/admin/dashboard" replace /> : <Outlet />;
};

// Token removal helper functions
function removeToken() {
  localStorage.removeItem('token');
  localStorage.removeItem('TOKEN_KEY');
  localStorage.removeItem('tokenPostManAPI');
  localStorage.removeItem('EXPIRATION_KEY');
  console.log('Token removed');
}

function autoRemoveToken(token) {
  if (token) {
    const tokenExp = JSON.parse(atob(token.split('.')[1])).exp;
    if (Date.now() >= tokenExp * 1000) {
      removeToken();
    }
  }
}

function removeTokenAdmin() {
  localStorage.removeItem('tokenAdmin');
  localStorage.removeItem('TOKEN_KEY');
  localStorage.removeItem('tokenPostManAPI');
  localStorage.removeItem('EXPIRATION_KEY');
  console.log('Admin Token removed');
}

function autoRemoveTokenAdmin(token) {
  if (token) {
    const tokenExp = JSON.parse(atob(token.split('.')[1])).exp;
    if (Date.now() >= tokenExp * 1000) {
      removeTokenAdmin();
    }
  }
}