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
    reviews: PaginatedReviews;
    reviews_count?: number;
    likes_count?: number;
    checkins_count?: number;
    photos_count?: number;
    user_liked?: boolean;
    user_commented?: boolean;
    user_checkedin?: boolean;
    user_photo?: boolean;
    random_photos_user?: Photo[];
    reviews_avg_rating?: number;
    points?: number;
};
type PaginatedReviews = {
    current_page: number;
    data: Reviews[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: PaginationLink[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
};
type PaginatedFriendsResponse = {
    current_page: number;
    data: Friend[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: PaginationLink[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
};
export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}
export type Category = {
    id: number;
    name: string;
    description: string;
    points: number;
    color: string;
    image: string;
    locations_count: number;
    checkins_count: number;
    likes_count: number;
    photos_count: number;
    reviews_count: number;
};

export type Checkins = {
    id: number;
    location_id: number;
    user_id: number;
    created_at: string;
    updated_at: string;
    location_name?: string;
    photo_url?: string;
    points_earned?: number;
    color?: string;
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
    photos_count?: number;
    checkins_count?: number;
    latest_reviews: Reviews[];
    latest_likes: Likes[];
    latest_checkins: Checkins[];
    suggestions?: Location[];
    photos?: Photo[];
    bio?: string;
    friends?: FriendsObject;
};

export type GeoLocation = {
    latitude: number;
    longitude: number;
};

export type Photo = {
    id: number;
    location_id?: number;
    url: string;
    user?: User;
    created_at?: string;
    review: string;
    rating: number;
    location_name?: string;
    color?: string;
};

export type Friend = {
    id: number;
    name: string;
    path_image_profile: string;
    status: "accepted" | "pending";
    friendship_id: number;
    points?: number;
};

export type FriendsObject = {
    accepted: Friend[];
    incoming: Friend[];
    outgoing: Friend[];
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

export type Achievements = {
    id: number;
    title: string;
    description: string;

    icon_url: string;
    seen: boolean;
};
