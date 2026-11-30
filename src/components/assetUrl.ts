export const assetUrl = (src: string) => `${import.meta.env.BASE_URL}${src.replace(/^\//, "")}`;
