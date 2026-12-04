import { useState, useEffect } from "react";
import axios from "../utils/axios";
export default function useAuth() {
  const [auth, setAuth] = useState(null);
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(function () {
    let pendingRenewal = null;

    function clearSession() {
      setAuth(null);
      setUser(null);
    }

    function renewSession() {
      if (!pendingRenewal) {
        pendingRenewal = axios
          .get("/users/refresh")
          .then(function (res) {
            setAuth(res.data.accessToken);
            setUser(res.data.user);
            return res.data.accessToken;
          })
          .finally(function () {
            pendingRenewal = null;
          });
      }
      return pendingRenewal;
    }

    async function handleAuthError(error) {
      const request = error.config;
      const status = error.response?.status;
      if (!request?.headers?.Authorization) throw error;
      if (status === 403) clearSession();
      if (status !== 401 || request.retried) throw error;
      let token;
      try {
        token = await renewSession();
      } catch (renewalError) {
        if ([401, 403].includes(renewalError.response?.status)) clearSession();
        throw error;
      }
      request.retried = true;
      request.headers.Authorization = `Bearer ${token}`;
      return axios(request);
    }

    const interceptor = axios.interceptors.response.use(undefined, handleAuthError);
    return function () {
      axios.interceptors.response.eject(interceptor);
    };
  }, []);

  useEffect(function () {
    axios
      .get("/users/refresh")
      .then(function (res) {
        setAuth(res.data.accessToken);
        setUser(res.data.user);
      })
      .catch(function (err) {
        console.log(err.response?.data?.message || err.message);
      })
      .finally(function () {
        setChecking(false);
      });
  }, []);

  return { auth, setAuth, user, setUser, checking };
}
