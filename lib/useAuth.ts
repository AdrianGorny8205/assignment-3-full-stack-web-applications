"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const useAuth = () => {
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        if (!supabase) return;

        supabase.auth.getSession().then(({ data }) => setIsAdmin(Boolean(data.session)));
        
        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            setIsAdmin(Boolean(session));
        });
        return () => listener.subscription.unsubscribe();
    }, []);

    return isAdmin;
};

export default useAuth;
