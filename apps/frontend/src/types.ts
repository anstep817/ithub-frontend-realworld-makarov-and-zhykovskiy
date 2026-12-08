export type ArcticleItem = {
  title: string;
  slug: string;
};

export type ArcticlesAll = {
  articles: ArcticleItem[];
};

export type RecordQueryParams = {
  accessToken: string | null;
  authorId: string | null;
};

export type UserSearch = {
  username?: string;
};


export type LoginResultData = {
  user: {
    username: string;
    email: string;
    token: string;
    bio?: string | null;
    image?: string | null;
  };
};

export type GetMeResultData = {
  username: string;
  role: "user" | "admin";
};

export type LoginMutationParams = {
  username: string;
  password: string;
};
