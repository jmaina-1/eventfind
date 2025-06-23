import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

const AdminRoute = ({ children }) => {
  const [authorized, setAuthorized] = useState(null); // null = loading
  const navigate = useNavigate();

  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return navigate('/login');

      const { data: user } = await supabase
        .from('users')
        .select('role')
        .eq('id', session.user.id)
        .single();

      if (!user || user.role !== 'admin') {
        navigate('/');
      } else {
        setAuthorized(true);
      }
    };

    checkAdmin();
  }, [navigate]);

  if (authorized === null) return <p>Checking admin...</p>;

  return children;
};

export default AdminRoute;
