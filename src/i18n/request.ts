import { getRequestConfig } from "next-intl/server";
import { getSiteMessages } from "@/lib/supabase/queries/translations";
import { getServerLocale } from "./server";

export default getRequestConfig(async () => {
  const locale = await getServerLocale();
  const messages = await getSiteMessages(locale);

  return {
    locale,
    messages,
  };
});
