import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// --- Interfaces (DTOs) ---
export interface PropertyDto {
    id: string;
    title: string;
    description: string;
    price: number;
    city: string;
    address: string;
    rooms: number;
    area: number;
    type: string;
    status: string;
    images: string[];
    amenities: string[];
    ownerId?: string;
}

export interface ParkingSpotDto {
    id: string;
    spotNumber: string;
    hourlyRate: number;
    dailyRate: number;
    monthlyRate: number;
    status: string;
}

export interface ReservationDto {
    id: string;
    spotId: string;
    startTime: string;
    endTime: string;
    amount: number;
    reservationType: string;
}

// --- The Client ---
class ApiClient {
    private client = axios.create({
        baseURL: API_URL,
        headers: { 'Content-Type': 'application/json' }
    });

    constructor() {
        this.client.interceptors.request.use((config) => {
            const token = localStorage.getItem('authToken');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        }, (error) => {
            return Promise.reject(error);
        });
    }

    // --- Auth Methods ---
    logout() {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userId');
        localStorage.removeItem('userRole');
    }

    async login(email: string, password: string) {
        const response = await this.client.post('/auth/login', { email, password });

        const { token, user } = response.data;

        localStorage.setItem('authToken', token);

        return response.data;
    }

    async register(email: string, password: string, name: string, role: string) {
        const response = await this.client.post('/auth/register', {
            email,
            password,
            name,
            role
        });
        return response.data;
    }

    // --- Properties ---
    async getProperties() {
        return (await this.client.get<PropertyDto[]>('/properties')).data;
    }

    async getPropertyById(id: string) {
        return (await this.client.get<PropertyDto>(`/properties/${id}`)).data;
    }

    async createProperty(data: any) {
        return (await this.client.post('/properties', data)).data;
    }

    async updateProperty(id: string, data: any) {
        return (await this.client.put(`/properties/${id}`, data)).data;
    }

    async deleteProperty(id: string) {
        return (await this.client.delete(`/properties/${id}`)).data;
    }

    async buyProperty(id: string) {
        return (await this.client.post(`/properties/${id}/buy`)).data;
    }

    // --- Parking ---
    async getParkingSpots() {
        return (await this.client.get<ParkingSpotDto[]>('/parking/spots')).data;
    }

    async getAvailableParkingSpots() {
        return (await this.client.get<ParkingSpotDto[]>('/parking/spots/available')).data;
    }

    async createParkingSpot(data: any) {
        return (await this.client.post('/parking/spots', data)).data;
    }

    async deleteParkingSpot(id: string) {
        return (await this.client.delete(`/parking/spots/${id}`)).data;
    }

    async createParkingReservation(data: any) {
        return (await this.client.post('/parking/reserve', data)).data;
    }

    async getMyReservations() {
        return (await this.client.get<ReservationDto[]>('/parking/my-reservations')).data;
    }

    async deleteReservation(id: string) {
        return (await this.client.delete(`/parking/reserve/${id}`)).data;
    }

    // --- Admin Methods ---
    async getAdminUsers() {
        return (await this.client.get('/admin/users')).data;
    }

    async getDashboardStats() {
        return (await this.client.get('/admin/dashboard-stats')).data;
    }

    async getTransactions() {
        return (await this.client.get('/admin/transactions')).data;
    }

    // ✅ DELETE USER (NEW 🔥)
    async deleteUser(id: string) {
        return (await this.client.delete(`/admin/users/${id}`)).data;
    }
}

export const apiClient = new ApiClient();