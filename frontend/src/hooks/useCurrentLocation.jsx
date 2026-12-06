import axios from "axios";
import { useState, useEffect } from "react";

/**
const GEO_ERRORS = {
  1: "Location permission denied. Enable it in your browser settings.",
  2: "Location unavailable. Check your GPS or network.",
  3: "Location request timed out. Try again.",
};

const readCache = () => {
  try {
    return localStorage.getItem("address");
  } catch {
    return null;
  }
};

const writeCache = (value) => {
  try {
    localStorage.setItem("address", value);
  } catch {
    // storage unavailable, app should still work
  }
};

const parseApiError = (err) => {
  if (err.message === "NO_ADDRESS") {
    return "Could not find an address for your location.";
  }
  if (axios.isAxiosError(err)) {
    if (err.code === "ECONNABORTED") return "Address request timed out.";
    if (err.response) {
      const { status } = err.response;
      if (status === 401 || status === 403) return "Location service key is invalid.";
      if (status === 429) return "Too many requests. Try again later.";
      return "Location service failed. Try again.";
    }
    if (err.request) return "No internet connection.";
  }
  return "Something went wrong while getting your location.";
};

const useCurrentLocation = () => {
  const [address, setAddress] = useState(readCache);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // use cache on first load, only refetch on manual retry
    if (attempt === 0 && readCache()) return;

    if (!navigator.geolocation) {
      setError("Your browser does not support location.");
      return;
    }

    const apiKey = import.meta.env.VITE_GEOAPIFY_API_KEY;
    if (!apiKey) {
      setError("Location service is not configured.");
      return;
    }

    const controller = new AbortController();
    let cancelled = false;

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const { data } = await axios.get(
            "https://api.geoapify.com/v1/geocode/reverse",
            {
              params: {
                lat: coords.latitude,
                lon: coords.longitude,
                format: "json",
                apiKey,
              },
              signal: controller.signal,
              timeout: 8000,
            },
          );

          const formatted = data?.results?.[0]?.formatted;
          if (!formatted) throw new Error("NO_ADDRESS");
          if (cancelled) return;

          writeCache(formatted);
          setAddress(formatted);
        } catch (err) {
          if (cancelled || axios.isCancel(err)) return;
          setError(parseApiError(err));
        } finally {
          if (!cancelled) setLoading(false);
        }
      },
      (geoError) => {
        if (cancelled) return;
        setError(GEO_ERRORS[geoError.code] ?? "Could not get your location.");
        setLoading(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 5 * 60 * 1000,
      },
    );

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [attempt]);

  const retry = () => setAttempt((a) => a + 1);

  return { address, loading, error, retry };
};

export default useCurrentLocation;
 */

const useCurrentLocation = () => {
  const [address, setAddress] = useState(
    () => localStorage.getItem("address") || "",
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const apiKey = import.meta.env.VITE_GEOAPIFY_API_KEY;
    // setLoading(true);
    // setError(null);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const { data } = await axios.get(
            "https://api.geoapify.com/v1/geocode/reverse",
            {
              params: {
                lat: coords.latitude,
                lon: coords.longitude,
                format: "json",
                apiKey,
              },
              signal: controller.signal,
              timeout: 8000,
            },
          );

          const formatted = data?.results?.[0]?.formatted;
          localStorage.setItem("address", formatted);
          setAddress(formatted);
        } catch (error) {
          console.log(error);
          setError(error.response);
        } finally {
          setLoading(false);
        }
      },
      (geoError) => {
        setError(geoError.message);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 5 * 60 * 1000,
      },
    );

    return () => controller.abort();
  }, [attempt]);

  const retry = () => setAttempt((a) => a + 1);
  return { address, loading, error, retry };
};

export default useCurrentLocation;