export type Location = {
    id: number;
    name: string;
    description: string;
    street: string;
    number: string;
    postal_code: string;
    city: string;
    province: string;
    photo: string;
    latitude: number;
    longitude: number;
    category: Category;
    checkins?: Checkins[];
    likes?: Likes[];
    reviews?: Reviews[];
    reviews_count?: number;
    likes_count?: number;
    checkins_count?: number;
    user_liked?: boolean;
    user_commented?: boolean;
    user_checkedin?: boolean;
    random_photos_user?: Photo[];
};

export type Category = {
    id: number;
    name: string;
    description: string;
    points: number;
    color: string;
    image: string;
};

export type Checkins = {
    id: number;
    location_id: number;
    user_id: number;
    created_at: string;
    updated_at: string;
};

export type Likes = {
    id: number;
    location_id: number;
    user_id: number;
    created_at: string;
    updated_at: string;
};

export type Reviews = {
    id: number;
    location_id: number;
    user_id: number;
    rating: number;
    comment: string;
    created_at: string;
    updated_at: string;
    user_name: string;
};

export type User = {
    id: number;
    name: string;
    first_name: string;
    last_name: string;
    email?: string;
    path_image_profile?: string;
    points?: number;
    reviews_count?: number;
    likes_count?: number;
    checkins_count?: number;
};

export type GeoLocation = {
    latitude: number;
    longitude: number;
};

export type Photo = {
    id: number;
    location_id?: number;
    url: string;
};
