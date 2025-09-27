import { REACT_NATIVE_API_BASE_URL } from '@env';

export const API_CONFIG = {
    BASE_URL: REACT_NATIVE_API_BASE_URL || 'https://api.example.com',
    ENDPOINTS: {
        AUTH: {
            LOGIN: '/auth/login',
            REGISTER: '/auth/register',
        },
        AI: {
            FIRST_AID: '/ai/first-aid',
        },
        BOOKING: {
            SCHEDULE: '/booking/schedule',
            CANCEL: '/booking/cancel',
        },
        RESOURCES: {
            LIST: '/resources',
        },
        PEER_SUPPORT: {
            DISCUSSIONS: '/peer-support/discussions',
        },
    },
};

export const APP_SETTINGS = {
    APP_NAME: 'Digital Psychological Intervention',
    VERSION: '1.0.0',
    SUPPORT_EMAIL: 'support@digitalpsychintervention.com',
};