// Alleen voor verificatie. Geen advertentiecode en geen extern verzoek.
const account = process.env.BZZP_ADSENSE_PUBLISHER ?? "";
export const publisher = /^pub-[0-9]{16}$/.test(account) ? account : null;
