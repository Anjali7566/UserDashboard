export const getDaysSinceUTC = (dateStr) => {
    const now  = new Date();
    const nowUTC = Date.UTC(now.getUTCFullYear(),now.getUTCMonth(), now.getUTCDate())

    const date = new Date(dateStr);
    const dateUTC = Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate())

    const diffMs = nowUTC - dateUTC;
    return Math.floor(diffMs/ (1000 * 60 * 60 * 24));
}