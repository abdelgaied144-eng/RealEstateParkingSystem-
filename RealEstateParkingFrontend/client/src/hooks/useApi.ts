import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api';

interface UseApiState<T> {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
}

export function useProperties() {
  const [state, setState] = useState<UseApiState<any[]>>({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const data = await apiClient.getProperties();
        setState({ data, isLoading: false, error: null });
      } catch (error) {
        setState({ data: null, isLoading: false, error: error as Error });
      }
    };

    fetchProperties();
  }, []);

  return state;
}

export function usePropertyById(id: string) {
  const [state, setState] = useState<UseApiState<any>>({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    if (!id) return;

    const fetchProperty = async () => {
      try {
        const data = await apiClient.getPropertyById(id);
        setState({ data, isLoading: false, error: null });
      } catch (error) {
        setState({ data: null, isLoading: false, error: error as Error });
      }
    };

    fetchProperty();
  }, [id]);

  return state;
}

export function useParkingSpots() {
  const [state, setState] = useState<UseApiState<any[]>>({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const fetchSpots = async () => {
      try {
        const data = await apiClient.getParkingSpots();
        setState({ data, isLoading: false, error: null });
      } catch (error) {
        setState({ data: null, isLoading: false, error: error as Error });
      }
    };

    fetchSpots();
  }, []);

  return state;
}

export function useAvailableParkingSpots() {
  const [state, setState] = useState<UseApiState<any[]>>({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const fetchSpots = async () => {
      try {
        const data = await apiClient.getAvailableParkingSpots();
        setState({ data, isLoading: false, error: null });
      } catch (error) {
        setState({ data: null, isLoading: false, error: error as Error });
      }
    };

    fetchSpots();
  }, []);

  return state;
}

export function useMyReservations() {
  const [state, setState] = useState<UseApiState<any[]>>({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const data = await apiClient.getMyReservations();
        setState({ data, isLoading: false, error: null });
      } catch (error) {
        setState({ data: null, isLoading: false, error: error as Error });
      }
    };

    fetchReservations();
  }, []);

  return state;
}

export function useDashboardStats() {
  const [state, setState] = useState<UseApiState<any>>({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await apiClient.getDashboardStats();
        setState({ data, isLoading: false, error: null });
      } catch (error) {
        setState({ data: null, isLoading: false, error: error as Error });
      }
    };

    fetchStats();
  }, []);

  return state;
}
