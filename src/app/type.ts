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
    location_name?: string;
    photo_url?: string;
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
    location_name: string;
};

export type User = {
    id: number;
    name: string;
    first_name?: string;
    last_name?: string;
    email?: string;
    path_image_profile?: string;
    points?: number;
    reviews_count?: number;
    likes_count?: number;
    checkins_count?: number;
    accepted_friends: Array<{
        id: number;
        name: string;
        path_image_profile: string | null;
    }>;
    pending_friends: Array<{
        id: number;
        name: string;
        path_image_profile: string | null;
    }>;
    latest_reviews: Reviews[];
    latest_likes: Likes[];
    latest_checkins: Checkins[];
    pending_friends_incoming: Array<{
        id: number;
        name: string;
        path_image_profile: string | null;
    }>;
    pending_friends_outgoing: Array<{
        id: number;
        name: string;
        path_image_profile: string | null;
    }>;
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

export type FriendItem = {
    id: number;
    name: string;
    path_image_profile: string | null;
};

export type Meta = {
    current_page: number;
    from: number;
    last_page: number;
    per_page: number;
    to: number;
    total: number;
};

export type FriendShip = {
    id: number;
    user_id: number;
    friend_id: number;
    status: string;
    created_at: string;
    updated_at: string;
};
export type Message = {
    type: string;
    message: string;
};
